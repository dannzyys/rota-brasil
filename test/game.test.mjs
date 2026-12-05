import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { registerHooks } from 'node:module';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import {
  adjustDifficulty, buildRoute, createRound, difficultyChoices, drawQuestion, geographyTopics, historyLimit,
  initialDifficulty, modes, parseName, quizVersion, readHistory, rememberQuestion, roundLengths, scoreAnswer, seededRandom, shuffle,
} from '../src/game.ts';
import { createQuizHandler } from '../server/quiz-api.ts';
import { memoryStore } from '../server/leaderboard.ts';

const assets = registerHooks({
  load(url, context, nextLoad) {
    if (!/\.(jpg|png)$/.test(url)) return nextLoad(url, context);
    const bytes = readFileSync(new URL(url));
    const marker = url.endsWith('.jpg') ? [255, 216, 255] : [137, 80, 78, 71];
    assert.deepEqual([...bytes.subarray(0, marker.length)], marker, url);
    return { format: 'module', source: `export default ${JSON.stringify(url)}`, shortCircuit: true };
  },
});
const { questions, photos } = await import('../src/questions.ts');
assets.deregister();

test('the expanded bank has unique, short prompts and four distinct alternatives', () => {
  assert.equal(questions.length, 123);
  assert.equal(questions.filter(({ category }) => category === 'Geografia').length, 60);
  assert.equal(new Set(questions.map(({ prompt }) => prompt)).size, questions.length);
  for (const question of questions) {
    assert.equal(new Set([question.answer, ...question.distractors]).size, 4, question.prompt);
    assert.ok(question.explanation.length > 20, question.prompt);
    assert.ok(photos[question.photo]?.src && photos[question.photo]?.alt, question.prompt);
    assert.ok(!question.prompt.toLowerCase().includes(question.answer.toLowerCase()), question.prompt);
    assert.ok(question.prompt.length <= 95, question.prompt);
  }
});

test('every theme, length and difficulty combination stays on level without repeated questions', () => {
  for (const mode of modes) {
    for (const length of roundLengths) {
      for (const choice of difficultyChoices) {
        let history = [];
        for (let seed = 0; seed < 18; seed++) {
          const route = buildRoute(mode, length, seededRandom(seed));
          assert.equal(route.length, length);
          assert.equal(route.filter((topic) => geographyTopics.includes(topic)).length, mode === 'classic' ? length / 2 : mode === 'geography' ? length : 0);
          const quiz = createRound({ mode, length, difficulty: choice }, seed, history);
          const seen = new Set();
          let difficulty = initialDifficulty(choice);
          for (const slot of route) {
            const question = quiz.next(questions);
            assert.equal(question.topic ?? question.category, slot);
            assert.equal(question.level, difficulty.level, question.prompt);
            assert.ok(!seen.has(question.prompt));
            seen.add(question.prompt);
            history = rememberQuestion(history, question.prompt);
            const correct = seed % 3 === 1 || (seed % 3 === 2 && seen.size % 5 < 3);
            const index = question.options.findIndex((option) => (option === question.answer) === correct);
            assert.equal(quiz.answer(question, index).correct, correct);
            if (choice === 'adaptive') difficulty = adjustDifficulty(difficulty, correct);
          }
          assert.equal(seen.size, length);
          assert.ok(route.every((topic, i) => topic !== route[i - 1]));
        }
      }
    }
  }
});

test('adaptive difficulty changes on streaks and all levels score with the same bonus', () => {
  let difficulty = initialDifficulty('adaptive');
  const endpoints = [true, true, true, true, false, false, false, false, false].map((correct) => {
    difficulty = adjustDifficulty(difficulty, correct);
    return difficulty.level;
  });
  assert.deepEqual(endpoints, [0, 1, 1, 2, 2, 1, 1, 0, 0]);
  assert.deepEqual(scoreAnswer(true, 0, 0), { points: 100, streak: 1 });
  assert.deepEqual(scoreAnswer(true, 1, 1), { points: 175, streak: 2 });
  assert.deepEqual(scoreAnswer(true, 1, 2), { points: 225, streak: 2 });
  assert.deepEqual(scoreAnswer(false, 4, 2), { points: 0, streak: 0 });
});

test('a replay prefers fresh prompts at the same level and uses the oldest as fallback', () => {
  const topic = 'Capitais e estados';
  const played = new Set();
  const first = drawQuestion(questions, topic, 1, played, []);
  const next = drawQuestion(questions, topic, 1, played, [first.prompt]);
  assert.notEqual(next.prompt, first.prompt);
  assert.equal(next.level, first.level);
  const recent = questions.filter((item) => item.topic === topic && item.level === 1).map(({ prompt }) => prompt);
  assert.equal(drawQuestion(questions, topic, 1, played, recent).prompt, recent[0]);
});

test('history and player input accept valid values and reject malformed values', () => {
  const history = Array.from({ length: historyLimit + 2 }, (_, i) => String(i));
  const restored = readHistory(JSON.stringify(history));
  assert.deepEqual(restored, history.slice(-historyLimit));
  assert.deepEqual(readHistory('{invalid'), []);
  assert.deepEqual(readHistory('[null, "P1", 1]'), ['P1']);
  assert.equal(rememberQuestion(restored, restored[0]).at(-1), restored[0]);
  assert.equal(parseName('  Joana   Sá '), 'Joana Sá');
  assert.equal(parseName('<script>'), null);
  assert.equal(parseName(' '), null);
  const source = Object.freeze([1, 2, 3, 4]);
  assert.deepEqual(shuffle(source).sort(), source);
});

test('global API checks the signed round and adds concurrent submissions exactly once', async (t) => {
  const store = memoryStore();
  const serve = createServer(createQuizHandler(store));
  await new Promise((resolve) => serve.listen(0, '127.0.0.1', resolve));
  t.after(() => serve.close());
  const base = `http://127.0.0.1:${serve.address().port}`;
  const post = (body) => fetch(base, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
  const chart = () => fetch(base).then((response) => response.json());
  assert.deepEqual(await chart(), { players: [] });

  const config = { mode: 'geography', length: 8, difficulty: 'hard' };
  const explorer = randomUUID();
  const begin = { action: 'start', version: quizVersion, player: explorer, name: 'Exploradora', config, recent: [2, 3] };
  const start = async (body) => {
    const response = await post(body);
    assert.equal(response.status, 200);
    const ticket = await response.json();
    const quiz = createRound(config, ticket.seed, ticket.recent.map((i) => questions[i].prompt));
    const choices = Array.from({ length: config.length }, () => {
      const question = quiz.next(questions);
      const index = question.options.indexOf(question.answer);
      quiz.answer(question, index);
      return index;
    });
    return { action: 'finish', ticket: ticket.ticket, choices, points: 999999 };
  };

  assert.equal((await post({ ...begin, name: '<test>' })).status, 400);
  const first = await start(begin);
  const second = await start(begin);
  assert.equal((await post({ ...first, choices: [0] })).status, 400);
  assert.equal((await post({ ...first, ticket: first.ticket.replace(/^./, first.ticket[0] === 'A' ? 'B' : 'A') })).status, 409);
  const responses = await Promise.all([post(first), post(second), post(first)]);
  assert.deepEqual(responses.map((response) => response.status), [200, 200, 200]);
  for (const response of responses) assert.equal((await response.json()).earned, 1775);
  const other = await start({ ...begin, player: randomUUID(), name: 'Outro jogador' });
  assert.equal((await post(other)).status, 200);
  assert.deepEqual((await chart()).players, [
    { name: 'Exploradora', points: 3550, correct: 16, rounds: 2 },
    { name: 'Outro jogador', points: 1775, correct: 8, rounds: 1 },
  ]);
});
