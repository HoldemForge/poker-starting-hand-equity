// The lookup functions. scripts/build.mjs puts `const DATA = …;` in front of this file to make dist/index.js
// and dist/index.cjs. DATA[game] = { ranks, hands (grid order), behindDeals, n: { 2..9: { eq, win, tie, ci, deals, behind } } }
// with percentages as integers in 0.01% units and margins in 0.001% units.

const GAMES = ['holdem', 'short-deck'];

function gameData(game) {
  if (!GAMES.includes(game)) throw new RangeError(`Unknown game "${game}": use "holdem" or "short-deck".`);
  return DATA[game];
}

function tableSize(players) {
  if (!Number.isInteger(players) || players < 2 || players > 9) throw new RangeError(`players must be an integer from 2 to 9, got ${players}.`);
  return players;
}

/** Normalises a starting hand class such as "AKs", "ako", "KAo" or "TT" and returns its index in the grid. */
function handIndex(g, hand) {
  if (typeof hand !== 'string') throw new TypeError('hand must be a string such as "AKs", "AKo" or "TT".');
  const s = hand.trim();
  const m = /^([2-9TJQKA])([2-9TJQKA])([so]?)$/i.exec(s);
  if (!m) throw new RangeError(`"${hand}" is not a starting hand class: write it like "AKs", "AKo" or "TT".`);
  let [a, b] = [m[1].toUpperCase(), m[2].toUpperCase()];
  const kind = m[3].toLowerCase();
  const ia = g.ranks.indexOf(a), ib = g.ranks.indexOf(b);
  if (ia < 0 || ib < 0) throw new RangeError(`"${hand}" is not in a ${g.ranks.length * 4}-card deck.`);
  if (ia === ib) {
    if (kind) throw new RangeError(`"${hand}": a pair is written without s or o, like "${a}${a}".`);
    return ia * g.ranks.length + ia;
  }
  if (!kind) throw new RangeError(`"${hand}": say whether it is suited or offsuit, like "${a}${b}s" or "${a}${b}o".`);
  const hi = Math.min(ia, ib), lo = Math.max(ia, ib);
  return kind === 's' ? hi * g.ranks.length + lo : lo * g.ranks.length + hi;
}

const combos = (h) => (h.length === 2 ? 6 : h[2] === 's' ? 4 : 12);
const orderCache = new Map();
function order(game, players) {
  const key = game + players;
  if (!orderCache.has(key)) {
    const g = DATA[game], c = g.n[players];
    const idx = g.hands.map((_, i) => i).sort((a, b) => c.eq[b] - c.eq[a]);
    const rank = new Array(idx.length), top = new Array(idx.length);
    const total = g.hands.reduce((s, h) => s + combos(h), 0);
    let acc = 0;
    idx.forEach((i, r) => { rank[i] = r + 1; acc += combos(g.hands[i]); top[i] = acc / total; });
    orderCache.set(key, { idx, rank, top });
  }
  return orderCache.get(key);
}

/** Every starting hand class of a game in grid order: pairs on the diagonal, suited above it, offsuit below. */
function hands(game = 'holdem') {
  return gameData(game).hands.slice();
}

/** Preflop all-in equity of a starting hand against players − 1 random hands. */
function equity(hand, players, game = 'holdem') {
  const g = gameData(game), n = tableSize(players), i = handIndex(g, hand), c = g.n[n], o = order(game, n);
  return {
    hand: g.hands[i],
    players: n,
    game,
    equity: c.eq[i] / 1e4,
    win: c.win[i] / 1e4,
    tie: c.tie[i] / 1e4,
    margin95: c.ci[i] / 1e5,
    deals: c.deals[i],
    rank: o.rank[i],
    of: g.hands.length,
    top: o.top[i],
  };
}

/** Starting hand classes at a table size, strongest first. */
function ranking(players, game = 'holdem') {
  const g = gameData(game), n = tableSize(players);
  return order(game, n).idx.map((i) => g.hands[i]);
}

/** Chance that at least one of `playersBehind` players still to act holds a hand ranked above `hand` at this table size. */
function behind(hand, players, playersBehind, game = 'holdem') {
  const g = gameData(game), n = tableSize(players), i = handIndex(g, hand);
  if (!Number.isInteger(playersBehind) || playersBehind < 0 || playersBehind > n - 1)
    throw new RangeError(`playersBehind must be an integer from 0 to ${n - 1} at a table of ${n}, got ${playersBehind}.`);
  return playersBehind === 0 ? 0 : g.n[n].behind[i][playersBehind - 1] / 1e4;
}
