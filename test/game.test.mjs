import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import {
  adjustDifficulty, buildRoute, drawQuestion, geographyTopics, historyLimit,
  readHistory, rememberQuestion, roundSize, scoreAnswer, shuffle, startingDifficulty,
} from '../src/game.ts';

// Let Node load the real question bank while Vite handles the same images in the browser.
const assets = registerHooks({
  load(url, context, nextLoad) {
    if (!/\.(jpg|png)$/.test(url)) return nextLoad(url, context);
    const bytes = readFileSync(new URL(url));
    const marker = url.endsWith('.jpg') ? [255, 216, 255] : [137, 80, 78, 71];
    assert.deepEqual([...bytes.subarray(0, marker.length)], marker, url);
    return { format: 'module', source: `export default ${JSON.stringify(url)}`, shortCircuit: true };
  },
});
const { questions } = await import('../src/questions.ts');
assets.deregister();

test('the question bank has distinct prompts, four choices, feedback and real image assets', () => {
  assert.equal(questions.length, 60);
  assert.equal(questions.filter(({ category }) => category === 'Geografia').length, 36);
  assert.equal(new Set(questions.map(({ prompt }) => prompt)).size, questions.length);
  for (const question of questions) {
    assert.equal(new Set([question.answer, ...question.distractors]).size, 4, question.prompt);
    assert.ok(question.explanation.length > 20, question.prompt);
    assert.ok(question.photo.src && question.photo.alt, question.prompt);
    assert.ok(!question.prompt.toLowerCase().includes(question.answer.toLowerCase()), question.prompt);
    assert.ok(question.prompt.length <= 95, question.prompt);
  }
});

test('both modes have eight questions and cover the promised topics', () => {
  for (const mode of ['classic', 'geography']) {
    let history = [];
    for (let run = 0; run < 128; run++) {
      const route = buildRoute(mode);
      assert.equal(route.length, roundSize);
      for (const topic of geographyTopics) {
        assert.equal(route.filter((slot) => slot === topic).length, mode === 'classic' ? 1 : 2);
      }
      const played = new Set();
      let difficulty = { level: startingDifficulty, run: 0 };
      route.forEach((slot, i) => {
        const question = drawQuestion(questions, slot, difficulty.level, played, history);
        assert.equal(question.topic ?? question.category, slot);
        assert.equal(question.level, difficulty.level);
        assert.ok(!played.has(question.prompt));
        played.add(question.prompt);
        history = rememberQuestion(history, question.prompt);
        difficulty = adjustDifficulty(difficulty, Boolean(run & (1 << i)));
        assert.deepEqual([...question.options].sort(), [question.answer, ...question.distractors].sort());
        if (i > 0) assert.notEqual(route[i - 1], slot);
      });
    }
  }
});

test('two matches change difficulty and alternating answers keep it steady', () => {
  let difficulty = { level: 1, run: 0 };
  const outcomes = [true, true, true, true, false, true, false, false, false, false, false, false, true, true];
  const levels = outcomes.map((correct) => {
    difficulty = adjustDifficulty(difficulty, correct);
    return difficulty.level;
  });
  assert.deepEqual(levels, [1, 2, 2, 2, 2, 2, 2, 1, 1, 0, 0, 0, 0, 1]);
});

test('a replay prefers fresh questions at the same level and uses the oldest as fallback', () => {
  const topic = 'Capitais e estados';
  const played = new Set();
  const first = drawQuestion(questions, topic, 1, played, []);
  const next = drawQuestion(questions, topic, 1, played, [first.prompt]);
  assert.notEqual(next.prompt, first.prompt);
  assert.equal(next.level, first.level);
  const recent = questions.filter((item) => item.topic === topic && item.level === 1).map(({ prompt }) => prompt);
  assert.equal(drawQuestion(questions, topic, 1, played, recent).prompt, recent[0]);
});

test('recent history survives reload, ignores invalid data and keeps the latest unique entries', () => {
  const history = Array.from({ length: historyLimit + 2 }, (_, i) => String(i));
  const restored = readHistory(JSON.stringify(history));
  assert.deepEqual(restored, history.slice(-historyLimit));
  assert.deepEqual(readHistory('{invalid'), []);
  assert.deepEqual(readHistory('[null, "P1", 1]'), ['P1']);
  const next = rememberQuestion(restored, restored[0]);
  assert.equal(next.at(-1), restored[0]);
  assert.equal(next.length, new Set(next).size);
});

test('streak, bonus, reset and perfect score match the published rules', () => {
  assert.deepEqual(scoreAnswer(true, 0), { points: 100, streak: 1 });
  assert.deepEqual(scoreAnswer(true, 1), { points: 125, streak: 2 });
  assert.deepEqual(scoreAnswer(false, 4), { points: 0, streak: 0 });
  assert.equal(Array.from({ length: roundSize }, (_, i) => scoreAnswer(true, i).points)
    .reduce((sum, points) => sum + points, 0), 975);
});

test('shuffling preserves the source array', () => {
  const source = Object.freeze([1, 2, 3, 4]);
  assert.deepEqual(shuffle(source).sort(), source);
});
