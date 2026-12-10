// Checks the package against known values and against itself. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { hands, equity, ranking, behind } from '../dist/index.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);

test('hand lists', () => {
  assert.equal(hands().length, 169);
  assert.equal(hands('short-deck').length, 81);
  assert.deepEqual(hands().slice(0, 3), ['AA', 'AKs', 'AQs']);
  assert.equal(hands()[13], 'AKo');
  assert.equal(hands()[168], '22');
  for (let n = 2; n <= 9; n++) assert.equal(new Set(ranking(n)).size, 169);
});

test('heads-up Hold\'em matches the published exact figures', () => {
  // Exact all-in equity against one random hand, enumerated by many independent tools.
  for (const [h, v] of [['AA', 0.8520], ['KK', 0.8240], ['72o', 0.3458], ['32o', 0.3230], ['22', 0.5033]])
    near(equity(h, 2).equity, v, 0.0012, h);
});

test('every cell is within ±0.05 points at 95% confidence', () => {
  for (const g of ['holdem', 'short-deck'])
    for (let n = 2; n <= 9; n++) for (const h of hands(g)) assert.ok(equity(h, n, g).margin95 <= 0.00051, `${g} ${n} ${h}`);
});

test('the combination-weighted average equity is the fair share 1/N', () => {
  const w = (h) => (h.length === 2 ? 6 : h[2] === 's' ? 4 : 12);
  for (const g of ['holdem', 'short-deck'])
    for (let n = 2; n <= 9; n++) {
      let s = 0, t = 0;
      for (const h of hands(g)) { s += equity(h, n, g).equity * w(h); t += w(h); }
      near(s / t, 1 / n, 0.0004, `${g} ${n} players`);
    }
});

test('someone behind: values that can be counted by hand', () => {
  // QQ at nine players: only AA and KK rank higher; 12 of the 1,225 hands an opponent can hold.
  near(behind('QQ', 9, 1), 12 / 1225, 0.0006, 'QQ, one behind');
  // KK in Short Deck: 6 aces combinations out of C(34, 2) = 561.
  near(behind('KK', 9, 1, 'short-deck'), 6 / 561, 0.0006, 'Short Deck KK, one behind');
  assert.equal(behind('AA', 9, 8), 0);
  assert.equal(behind('72o', 9, 0), 0);
  for (let k = 2; k <= 8; k++) assert.ok(behind('JJ', 9, k) >= behind('JJ', 9, k - 1));
});

test('hand names are normalised and bad input is refused', () => {
  assert.equal(equity('kas', 2).hand, 'AKs');
  assert.equal(equity(' tt ', 6).hand, 'TT');
  assert.throws(() => equity('AK', 2), RangeError);
  assert.throws(() => equity('AAs', 2), RangeError);
  assert.throws(() => equity('A2s', 2, 'short-deck'), RangeError);
  assert.throws(() => equity('AKs', 10), RangeError);
  assert.throws(() => behind('AKs', 6, 6), RangeError);
  assert.throws(() => equity('AKs', 2, 'omaha'), RangeError);
});

test('CommonJS build gives the same numbers', () => {
  const cjs = createRequire(import.meta.url)('../dist/index.cjs');
  assert.deepEqual(cjs.equity('AKs', 9), equity('AKs', 9));
});
