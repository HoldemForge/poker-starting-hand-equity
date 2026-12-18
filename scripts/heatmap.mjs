// Draws the Texas Hold'em equity heat maps in docs/ from data/holdem-equity.csv.
// Usage: node scripts/heatmap.mjs   (writes docs/holdem-equity-2.svg and docs/holdem-equity-9.svg)
// Upper right = suited, lower left = offsuit, pairs on the diagonal. One blue hue, light to dark, by
// rank: the darker the cell, the stronger the hand at that table size (a quantile scale, so the few
// premium pairs don't squeeze everything else into the light end). The legend shows the equity at
// the weakest, quartile, median and strongest positions. Text is drawn in a dark or a
// white ink, whichever has the better contrast on the cell.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const RANKS = 'AKQJT98765432';
const RAMP = ['#cce3fd', '#b6d5f8', '#9dc8f7', '#84b9f3', '#6aabf1', '#519ced', '#338ced', '#257de0', '#2370cd', '#1b64be', '#1757ac', '#0f4a96', '#0e3d7e'];
const INK = '#111827', INK_ON_DARK = '#ffffff', SURFACE = '#ffffff', MUTED = '#4b5563';
const CELL = 54, GAP = 2, PAD = 24, TOP = 40, LEGEND = 92;

const rows = readFileSync(new URL('../data/holdem-equity.csv', import.meta.url), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const lum = (h) => { const [r, g, b] = hex(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
function colour(t) {
  const x = Math.min(Math.max(t, 0), 1) * (RAMP.length - 1), i = Math.min(Math.floor(x), RAMP.length - 2), f = x - i;
  const a = hex(RAMP[i]), b = hex(RAMP[i + 1]);
  return toHex(a.map((v, k) => v + (b[k] - v) * f));
}
const ink = (bg) => (contrast(bg, INK) >= contrast(bg, INK_ON_DARK) ? INK : INK_ON_DARK);

function draw(players) {
  const eq = new Map(rows.filter((r) => +r[0] === players).map((r) => [r[2], +r[3]]));
  if (eq.size !== 169) throw new Error(`expected 169 hands at ${players} players, got ${eq.size}`);
  const sorted = [...eq.values()].sort((a, b) => a - b), last = sorted.length - 1;
  const pos = (v) => { const lo = sorted.indexOf(v), hi = sorted.lastIndexOf(v); return (lo + hi) / 2 / last; };
  const size = 13 * CELL + 12 * GAP, W = size + PAD * 2, H = TOP + size + LEGEND;
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif">`);
  out.push(`<rect width="${W}" height="${H}" fill="${SURFACE}"/>`);
  out.push(`<text x="${PAD}" y="26" font-size="16" font-weight="600" fill="${INK}">Texas Hold'em · players = ${players}</text>`);
  for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
    const hand = i === j ? RANKS[i] + RANKS[i] : i < j ? RANKS[i] + RANKS[j] + 's' : RANKS[j] + RANKS[i] + 'o';
    const v = eq.get(hand), bg = colour(pos(v)), fg = ink(bg);
    const x = PAD + j * (CELL + GAP), y = TOP + i * (CELL + GAP);
    out.push(`<g><title>${hand}: ${v.toFixed(1)}%</title><rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="4" fill="${bg}"/>`
      + `<text x="${x + CELL / 2}" y="${y + 23}" text-anchor="middle" font-size="14" font-weight="600" fill="${fg}">${hand}</text>`
      + `<text x="${x + CELL / 2}" y="${y + 41}" text-anchor="middle" font-size="12" fill="${fg}">${v.toFixed(1)}</text></g>`);
  }
  // Legend: the ramp as a bar with the lowest, middle and highest equity at this table size.
  const ly = TOP + size + 22, lw = Math.min(360, size), lx = PAD;
  out.push('<defs><linearGradient id="ramp">' + RAMP.map((c, k) => `<stop offset="${(k / (RAMP.length - 1)).toFixed(3)}" stop-color="${c}"/>`).join('') + '</linearGradient></defs>');
  out.push(`<rect x="${lx}" y="${ly}" width="${lw}" height="12" rx="3" fill="url(#ramp)"/>`);
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    const label = sorted[Math.round(t * last)];
    const tx = lx + t * lw, anchor = t === 0 ? 'start' : t === 1 ? 'end' : 'middle';
    out.push(`<text x="${tx}" y="${ly + 30}" text-anchor="${anchor}" font-size="12" fill="${MUTED}">${label.toFixed(1)}%</text>`);
  }
  out.push(`<text x="${lx}" y="${ly + 52}" font-size="12" fill="${MUTED}">coloured by rank · equity %, all in preflop · upper right suited, lower left offsuit</text>`);
  out.push('</svg>');
  return out.join('\n') + '\n';
}

mkdirSync(new URL('../docs/', import.meta.url), { recursive: true });
for (const n of [2, 9]) {
  writeFileSync(new URL(`../docs/holdem-equity-${n}.svg`, import.meta.url), draw(n));
  console.log(`docs/holdem-equity-${n}.svg`);
}
