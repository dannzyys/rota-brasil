import type { Question } from './questions.ts';

export const categories = ['Destinos', 'Natureza', 'Cultura', 'Geografia'] as const;
export type Category = (typeof categories)[number];
export type Mode = 'classic' | 'challenge';
export type RoundQuestion = Question & { options: string[] };
export const roundSize = categories.length * 2;

export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildRound(bank: readonly Question[], mode: Mode, previous: readonly Question[] = []): RoundQuestion[] {
  const lastPrompts = new Set(previous.map(({ prompt }) => prompt));
  const choose = (category: Category, level: Question['level'], count: number) => {
    const eligible = shuffle(bank.filter((item) => item.category === category && item.level === level));
    const fresh = eligible.filter(({ prompt }) => !lastPrompts.has(prompt));
    const repeat = eligible.filter(({ prompt }) => lastPrompts.has(prompt));
    return [...fresh, ...repeat].slice(0, count);
  };
  const grouped = categories.map((category) => mode === 'challenge'
    ? choose(category, 'hard', 2)
    : [...choose(category, 'regular', 1), ...choose(category, 'hard', 1)]);
  const first = shuffle(grouped.map(([question]) => question));
  const second = shuffle(grouped.map(([, question]) => question));
  if (first[first.length - 1].category === second[0].category) {
    [second[0], second[1]] = [second[1], second[0]];
  }
  return [...first, ...second].map((question) => ({
    ...question,
    options: shuffle([question.answer, ...question.distractors]),
  }));
}

export function scoreAnswer(correct: boolean, currentStreak: number) {
  const streak = correct ? currentStreak + 1 : 0;
  return { streak, points: correct ? 100 + (streak > 1 ? 25 : 0) : 0 };
}
