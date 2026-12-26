import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const read = (p) => readFileSync(p, 'utf8');
const { rankAnswers, areaScore, wingIndex, tokens } = runInNewContext(
  read('dist/app/core.js') + '\n;({rankAnswers,areaScore,wingIndex,tokens})',
);
const groups = [Array.from('abcde', (q) => [q, q])];
test('Stable priorities, correct totals and invalid responses', () => {
  const answers = [0, 2, 4, 4, 1];
  assert.equal(areaScore(groups, answers, 0), 11);
  assert.equal(rankAnswers(groups, answers, 0)[0].q, 'c');
  for (const invalid of [undefined, -1, 5, 1.5])
    assert.throws(() => rankAnswers(groups, [invalid, 1, 1, 1, 1], 0), /answer/);
});
test('Tara respects reduced motion and stays within both frame sets', () => {
  for (let t = 0; t < 10000; t += 17) {
    const frame = wingIndex(t, false, 11);
    assert.equal(wingIndex(t, true, 11), 0);
    assert.ok(Number.isInteger(frame) && frame >= 0 && frame < 11);
  }
  for (const pose of ['float', 'point'])
    for (let i = 0; i < 11; i++)
      assert.ok(
        existsSync('dist/assets/tara/' + pose + '-' + String(i).padStart(2, '0') + '.webp'),
      );
});
test('Help keyword extraction', () =>
  assert.equal(tokens('Please help with dreams').join(), 'dream'));
test('Local script and stylesheet references resolve', () => {
  for (const [, p] of read('dist/index.html').matchAll(
    /(?:src|href)="([^"]+\.(?:js|css|webp|png))"/g,
  ))
    assert.ok(existsSync('dist/' + p), p);
});
