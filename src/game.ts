import type { Question } from './questions.ts';

export const categories = ['Destinos', 'Natureza', 'Cultura', 'Geografia'] as const;
export const geographyTopics = ['Capitais e estados', 'Fronteiras', 'Rios e relevo', 'Regiões e biomas'] as const;
export const difficultyLabels = ['Fácil', 'Médio', 'Desafio'] as const;
export type Category = (typeof categories)[number];
export type GeographyTopic = (typeof geographyTopics)[number];
export type Difficulty = 0 | 1 | 2;
export type DifficultyState = { level: Difficulty; run: number };
export type Mode = 'classic' | 'geography';
export type Slot = GeographyTopic | Exclude<Category, 'Geografia'>;
export type RoundQuestion = Question & { options: string[] };
export const startingDifficulty: Difficulty = 0;
export const roundSize = 8;
export const historyLimit = 24;

export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildRoute(mode: Mode): Slot[] {
  const geography = shuffle(geographyTopics);
  if (mode === 'classic') {
    const other = shuffle(['Destinos', 'Natureza', 'Cultura', 'Natureza'] as const);
    return geography.flatMap((topic, index) => [topic, other[index]]);
  }
  const second = shuffle(geographyTopics);
  if (geography[geography.length - 1] === second[0]) {
    [second[0], second[1]] = [second[1], second[0]];
  }
  return [...geography, ...second];
}

export function adjustDifficulty(state: DifficultyState, correct: boolean): DifficultyState {
  const direction = correct ? 1 : -1;
  const run = Math.sign(state.run) === direction ? state.run + direction : direction;
  if (Math.abs(run) < 2) return { level: state.level, run };
  const level = Math.min(2, Math.max(0, state.level + direction)) as Difficulty;
  return { level, run: 0 };
}

export function drawQuestion(
  bank: readonly Question[], slot: Slot, level: Difficulty, played: ReadonlySet<string>, history: readonly string[],
): RoundQuestion {
  const eligible = bank.filter((question) =>
    (question.category === 'Geografia' ? question.topic : question.category) === slot && !played.has(question.prompt),
  );
  if (!eligible.length) throw new Error(`Sem perguntas disponíveis para ${slot}`);
  const closest = Math.min(...eligible.map((item) => Math.abs(item.level - level)));
  const matching = eligible.filter((item) => Math.abs(item.level - level) === closest);
  const fresh = matching.filter(({ prompt }) => !history.includes(prompt));
  const question = fresh.length ? shuffle(fresh)[0] : matching.sort(
    (a, b) => history.indexOf(a.prompt) - history.indexOf(b.prompt),
  )[0];
  return { ...question, options: shuffle([question.answer, ...question.distractors]) };
}

export function rememberQuestion(history: readonly string[], prompt: string): string[] {
  return [...history.filter((item) => item !== prompt), prompt].slice(-historyLimit);
}

export function readHistory(value: string | null): string[] {
  if (!value) return [];
  try {
    const list: unknown = JSON.parse(value);
    return Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string').slice(-historyLimit) : [];
  } catch {
    return [];
  }
}

export function scoreAnswer(correct: boolean, currentStreak: number) {
  const streak = correct ? currentStreak + 1 : 0;
  return { streak, points: correct ? 100 + (streak > 1 ? 25 : 0) : 0 };
}
