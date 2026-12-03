import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { buildRound, categories, roundSize, scoreAnswer, shuffle } from '../src/game.ts';

// Let Node load the real question bank while Vite handles the same images in the browser.
const assets = registerHooks({
  load(url, context, nextLoad) {
    if (!url.endsWith('.jpg')) return nextLoad(url, context);
    const bytes = readFileSync(new URL(url));
    assert.deepEqual([...bytes.subarray(0, 3)], [255, 216, 255], url);
    return { format: 'module', source: `export default ${JSON.stringify(url)}`, shortCircuit: true };
  },
});
const { questions } = await import('../src/questions.ts');
assets.deregister();

test('the question bank has distinct prompts, four choices, feedback and real image assets', () => {
  assert.equal(questions.length, 24);
  assert.equal(new Set(questions.map(({ prompt }) => prompt)).size, questions.length);
  for (const question of questions) {
    assert.equal(new Set([question.answer, ...question.distractors]).size, 4, question.prompt);
    assert.ok(question.explanation.length > 20, question.prompt);
    assert.ok(question.photo.src && question.photo.alt, question.prompt);
    assert.ok(!question.prompt.toLowerCase().includes(question.answer.toLowerCase()), question.prompt);
  }
});

test('both modes keep eight unique questions and two from each category', () => {
  for (const mode of ['classic', 'challenge']) {
    for (let run = 0; run < 100; run++) {
      const round = buildRound(questions, mode);
      assert.equal(round.length, roundSize);
      assert.equal(new Set(round.map(({ prompt }) => prompt)).size, roundSize);
      for (const category of categories) {
        assert.equal(round.filter((question) => question.category === category).length, 2);
      }
      assert.equal(round.filter(({ level }) => level === 'hard').length, mode === 'classic' ? 4 : 8);
      round.forEach((question, i) => {
        assert.deepEqual([...question.options].sort(), [question.answer, ...question.distractors].sort());
        if (i > 0) assert.notEqual(round[i - 1].category, question.category);
      });
    }
  }
});

test('replay draws fresh questions whenever the selected mode permits it', () => {
  for (const mode of ['classic', 'challenge']) {
    const first = buildRound(questions, mode);
    const second = buildRound(questions, mode, first);
    const played = new Set(first.map(({ prompt }) => prompt));
    const repeats = second.filter(({ prompt }) => played.has(prompt));
    assert.equal(repeats.length, mode === 'classic' ? 0 : 4);
  }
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
