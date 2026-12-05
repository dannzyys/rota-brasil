import type { QuestionData } from './quiz-bank.ts';

export const categories = ['Destinos', 'Natureza', 'Cultura', 'Geografia'] as const;
export const geographyTopics = ['Capitais e estados', 'Fronteiras', 'Rios e relevo', 'Regiões e biomas'] as const;
export const difficultyLabels = ['Fácil', 'Médio', 'Difícil'] as const;
export const modes = ['classic', 'geography', 'travel'] as const;
export const modeNames = { classic: 'Teste geral', geography: 'Só geografia', travel: 'Viagem e cultura' } as const;
export const difficultyChoices = ['adaptive', 'easy', 'medium', 'hard'] as const;
export const choiceLabels = { adaptive: 'Adaptável', easy: 'Fácil', medium: 'Médio', hard: 'Difícil' } as const;
export const roundLengths = [8, 12, 16, 20] as const;
export const basePoints = [100, 150, 200] as const;
export const quizVersion = 1;
export type Category = (typeof categories)[number];
export type GeographyTopic = (typeof geographyTopics)[number];
export type Difficulty = 0 | 1 | 2;
export type DifficultyState = { level: Difficulty; run: number };
export type Mode = (typeof modes)[number];
export type DifficultyChoice = (typeof difficultyChoices)[number];
export type RoundLength = (typeof roundLengths)[number];
export type RoundConfig = { mode: Mode; difficulty: DifficultyChoice; length: RoundLength };
export type Slot = GeographyTopic | Exclude<Category, 'Geografia'>;
export type RoundQuestion<T extends QuestionData = QuestionData> = T & { options: string[] };
type Random = () => number;
export const historyLimit = 36;

export function parseConfig(value: unknown): RoundConfig | null {
  if (!value || typeof value !== 'object') return null;
  const { mode, difficulty, length } = value as RoundConfig;
  return modes.includes(mode) && difficultyChoices.includes(difficulty) && roundLengths.includes(length)
    ? { mode, difficulty, length } : null;
}

export function parseName(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const name = value.normalize('NFC').trim().replace(/\s+/g, ' ');
  return /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .'-]{1,23}$/u.test(name) ? name : null;
}

// Both the browser and server use the same sequence to reproduce a completed round.
export function seededRandom(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildRoute(mode: Mode, length: RoundLength, random: Random): Slot[] {
  const geography = shuffle(geographyTopics, random);
  const travel = shuffle(['Destinos', 'Natureza', 'Cultura'] as const, random);
  if (mode === 'geography') return Array.from({ length }, (_, index) => geography[index % geography.length]);
  if (mode === 'travel') return Array.from({ length }, (_, index) => travel[index % travel.length]);
  return Array.from({ length }, (_, index) =>
    index % 2 === 0 ? geography[(index / 2) % geography.length] : travel[((index - 1) / 2) % travel.length],
  );
}

export function initialDifficulty(choice: DifficultyChoice): DifficultyState {
  return { level: choice === 'hard' ? 2 : choice === 'medium' ? 1 : 0, run: 0 };
}

export function adjustDifficulty(state: DifficultyState, correct: boolean): DifficultyState {
  const direction = correct ? 1 : -1;
  const run = Math.sign(state.run) === direction ? state.run + direction : direction;
  if (Math.abs(run) < 2) return { level: state.level, run };
  const level = Math.min(2, Math.max(0, state.level + direction)) as Difficulty;
  return { level, run: 0 };
}

export function drawQuestion<T extends QuestionData>(
  bank: readonly T[], slot: Slot, level: Difficulty, played: ReadonlySet<string>, history: readonly string[], random = Math.random,
): RoundQuestion<T> {
  const eligible = bank.filter((question) => (question.topic ?? question.category) === slot && !played.has(question.prompt));
  if (!eligible.length) throw new Error(`Sem perguntas disponíveis para ${slot}`);
  const closest = Math.min(...eligible.map((item) => Math.abs(item.level - level)));
  const matching = eligible.filter((item) => Math.abs(item.level - level) === closest);
  const fresh = matching.filter(({ prompt }) => !history.includes(prompt));
  const question = fresh.length ? shuffle(fresh, random)[0] : matching.sort(
    (a, b) => history.indexOf(a.prompt) - history.indexOf(b.prompt),
  )[0];
  return { ...question, options: shuffle([question.answer, ...question.distractors], random) };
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

export function scoreAnswer(correct: boolean, currentStreak: number, level: Difficulty) {
  const streak = correct ? currentStreak + 1 : 0;
  return { streak, points: correct ? basePoints[level] + (streak > 1 ? 25 : 0) : 0 };
}

export function createRound(config: RoundConfig, seed: number, history: readonly string[]) {
  const random = seededRandom(seed);
  const route = buildRoute(config.mode, config.length, random);
  const played = new Set<string>();
  let difficulty = initialDifficulty(config.difficulty);
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let correct = 0;

  return {
    get score() { return score; },
    get streak() { return streak; },
    get bestStreak() { return bestStreak; },
    get correct() { return correct; },
    next<T extends QuestionData>(bank: readonly T[]) {
      const question = drawQuestion(bank, route[played.size], difficulty.level, played, history, random);
      played.add(question.prompt);
      return question;
    },
    answer(question: RoundQuestion, choiceIndex: number) {
      const choice = question.options[choiceIndex];
      const right = choice === question.answer;
      const earned = scoreAnswer(right, streak, question.level);
      if (config.difficulty === 'adaptive') difficulty = adjustDifficulty(difficulty, right);
      correct += Number(right);
      score += earned.points;
      streak = earned.streak;
      bestStreak = Math.max(bestStreak, streak);
      return { choice, correct: right, points: earned.points };
    },
  };
}
