import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { createRound, historyLimit, parseConfig, parseName, quizVersion } from '../src/game.ts';
import type { RoundConfig } from '../src/game.ts';
import { bank, extraQuestions } from '../src/quiz-bank.ts';
import { recordRound, standings } from './leaderboard.ts';
import type { RankingStore } from './leaderboard.ts';

type Request = IncomingMessage & { body?: unknown };
type Ticket = { id: string; player: string; name: string; config: RoundConfig; seed: number; recent: number[]; expires: number; bankId: string };
const questions = [...bank, ...extraQuestions];
const bankId = createHash('sha256').update(JSON.stringify(questions)).digest('hex').slice(0, 18);
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const timeLimit = 4 * 60 * 60 * 1000;

function signature(data: string, secret: Buffer) {
  return createHmac('sha256', secret).update(data).digest();
}

function seal(ticket: Ticket, secret: Buffer) {
  const data = Buffer.from(JSON.stringify(ticket)).toString('base64url');
  return `${data}.${signature(data, secret).toString('base64url')}`;
}

function unseal(token: string, secret: Buffer): Ticket | null {
  if (!/^[\w-]{1,1600}\.[\w-]{43}$/.test(token)) return null;
  const [data, proof] = token.split('.');
  if (!timingSafeEqual(signature(data, secret), Buffer.from(proof, 'base64url'))) return null;
  const ticket = JSON.parse(Buffer.from(data, 'base64url').toString()) as Ticket;
  return ticket.expires > Date.now() && ticket.bankId === bankId ? ticket : null;
}

function json(response: ServerResponse, status: number, data: unknown) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(data));
}

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    let raw = request.body;
    if (raw === undefined) {
      const chunks = [];
      let size = 0;
      for await (const chunk of request) {
        size += Buffer.byteLength(chunk);
        if (size > 8192) return null;
        chunks.push(chunk);
      }
      raw = Buffer.concat(chunks).toString();
    }
    const value = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

export function createQuizHandler(store: RankingStore) {
  return async (request: Request, response: ServerResponse) => {
    try {
      if (request.method === 'GET') {
        const { value } = await store.read();
        return json(response, 200, { players: standings(value) });
      }
      if (request.method !== 'POST') return json(response, 405, { error: 'Método indisponível.' });
      const body = await readBody(request);
      if (body?.action === 'start') {
        const name = parseName(body.name);
        const config = parseConfig(body.config);
        if (!name || !config || typeof body.player !== 'string' || !uuid.test(body.player) || body.version !== quizVersion) {
          return json(response, 400, { error: 'Confira o apelido e as opções da rodada.' });
        }
        const recent = Array.isArray(body.recent)
          ? [...new Set(body.recent.slice(-historyLimit).filter((i): i is number => Number.isInteger(i) && i >= 0 && i < questions.length))]
          : [];
        const seed = randomBytes(4).readUInt32BE();
        const player = createHash('sha256').update(body.player.toLowerCase()).digest('hex');
        const ticket = seal({ id: randomUUID(), player, name, config, seed, recent, expires: Date.now() + timeLimit, bankId }, await store.secret());
        return json(response, 200, { seed, recent, ticket });
      }
      if (body?.action !== 'finish' || typeof body.ticket !== 'string' || !Array.isArray(body.choices)) {
        return json(response, 400, { error: 'Rodada inválida.' });
      }
      const ticket = unseal(body.ticket, await store.secret());
      if (!ticket) return json(response, 409, { error: 'Esta rodada expirou. Comece outra para entrar no placar.' });
      if (body.choices.length !== ticket.config.length || !body.choices.every((i) => Number.isInteger(i) && i >= 0 && i <= 3)) {
        return json(response, 400, { error: 'Complete a rodada antes de enviar.' });
      }
      const round = createRound(ticket.config, ticket.seed, ticket.recent.map((i) => questions[i].prompt));
      for (const index of body.choices) round.answer(round.next(questions), index);
      const total = await recordRound(store, ticket.player, ticket.id, ticket.expires, {
        name: ticket.name, points: round.score, correct: round.correct, rounds: 1,
      });
      return json(response, 200, { total, earned: round.score });
    } catch (error) {
      console.error('Could not access quiz leaderboard:', error instanceof Error ? error.name : 'Unknown error');
      return json(response, 503, { error: 'O placar está fora do ar. Tente de novo em instantes.' });
    }
  };
}
