import { BlobPreconditionFailedError, get, put } from '@vercel/blob';
import { randomBytes } from 'node:crypto';

export type Player = { name: string; points: number; correct: number; rounds: number };
export type Leaderboard = { players: Record<string, Player>; receipts: Record<string, number> };
type Versioned = { value: Leaderboard; revision?: string };
export type RankingStore = {
  secret(): Promise<Buffer>;
  read(): Promise<Versioned>;
  write(value: Leaderboard, revision?: string): Promise<boolean>;
};

function empty(): Leaderboard {
  return { players: {}, receipts: {} };
}

export function standings(value: Leaderboard) {
  return Object.values(value.players).sort((a, b) =>
    b.points - a.points || b.correct - a.correct || a.name.localeCompare(b.name, 'pt-BR'),
  ).slice(0, 30);
}

export async function recordRound(
  store: RankingStore, player: string, receipt: string, expires: number, result: Player,
) {
  for (let attempt = 0; attempt < 7; attempt++) {
    const { value, revision } = await store.read();
    if (Object.prototype.hasOwnProperty.call(value.receipts, receipt)) return value.players[player];
    const previous = value.players[player];
    const total = {
      name: result.name,
      points: result.points + (previous?.points ?? 0),
      correct: result.correct + (previous?.correct ?? 0),
      rounds: 1 + (previous?.rounds ?? 0),
    };
    const now = Date.now();
    const receipts = Object.fromEntries(Object.entries(value.receipts).filter(([, deadline]) => deadline > now));
    receipts[receipt] = expires;
    const next = { players: { ...value.players, [player]: total }, receipts };
    if (await store.write(next, revision)) return total;
    await new Promise((resolve) => setTimeout(resolve, 24 * (attempt + 1) + Math.random() * 30));
  }
  throw new Error('Ranking write conflict');
}

async function readBlob(path: string) {
  const result = await get(path, { access: 'private', useCache: false });
  if (!result || result.statusCode !== 200) return null;
  return { text: await new Response(result.stream).text(), revision: result.blob.etag };
}

async function writeBlob(path: string, body: string, revision?: string) {
  try {
    await put(path, body, {
      access: 'private', contentType: 'application/json', cacheControlMaxAge: 60,
      allowOverwrite: Boolean(revision), ifMatch: revision,
    });
    return true;
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) return false;
    // A concurrent first writer may have created the file before this request.
    if (!revision && (await readBlob(path)) !== null) return false;
    throw error;
  }
}

export function blobStore(environment: string): RankingStore {
  const root = environment === 'production' ? 'placar-v1' : 'placar-preview-v1';
  const path = `${root}/ranking.json`;
  const key = `${root}/key.json`;
  let secret: Promise<Buffer> | undefined;
  return {
    secret() {
      secret ??= (async () => {
        const existing = await readBlob(key);
        if (existing) return Buffer.from(JSON.parse(existing.text), 'hex');
        const created = randomBytes(32);
        if (await writeBlob(key, JSON.stringify(created.toString('hex')))) return created;
        const winner = await readBlob(key);
        if (!winner) throw new Error('Ranking signing key missing');
        return Buffer.from(JSON.parse(winner.text), 'hex');
      })().catch((error: unknown) => {
        secret = undefined;
        throw error;
      });
      return secret;
    },
    async read() {
      const doc = await readBlob(path);
      return doc ? { value: JSON.parse(doc.text) as Leaderboard, revision: doc.revision } : { value: empty() };
    },
    write: (value, revision) => writeBlob(path, JSON.stringify(value), revision),
  };
}

export function memoryStore(): RankingStore {
  const secret = randomBytes(32);
  let value = empty();
  let version = 0;
  return {
    secret: async () => secret,
    read: async () => ({ value, revision: String(version) }),
    async write(next, revision) {
      if (revision !== String(version)) return false;
      value = next;
      version++;
      return true;
    },
  };
}
