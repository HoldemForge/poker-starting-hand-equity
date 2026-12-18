# poker-starting-hand-equity

**Preflop all-in equity of every Texas Hold'em and Short Deck starting hand at 2 to 9 players, accurate to ±0.05 percentage points, plus the chance that someone still to act holds a better hand.**
As CSV files, and as a small npm package that looks the numbers up. The script that produced them is included and reproduces them exactly.

[![CI](https://github.com/HoldemForge/poker-starting-hand-equity/actions/workflows/ci.yml/badge.svg)](https://github.com/HoldemForge/poker-starting-hand-equity/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/poker-starting-hand-equity.svg)](https://www.npmjs.com/package/poker-starting-hand-equity)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)

**See it as a chart:** the free [Poker Starting Hand Chart](https://holdemforge.com/poker-starting-hand-chart/) shows these numbers as a heat map and a sortable ranking, seat by seat.

**Also on Hugging Face:** [HoldemForge/poker-starting-hand-equity](https://huggingface.co/datasets/HoldemForge/poker-starting-hand-equity), where every CSV file can be browsed in the dataset viewer.

**And on Kaggle:** [holdemforge/poker-starting-hand-equity](https://www.kaggle.com/datasets/holdemforge/poker-starting-hand-equity).

[简体中文](README_zh-CN.md) · [繁體中文](README_zh-Hant.md)

| Hand | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AA | 85.2 | 73.5 | 63.8 | 55.8 | 49.2 | 43.5 | 38.7 | 34.6 |
| KK | 82.4 | 68.9 | 58.2 | 49.8 | 43.0 | 37.4 | 32.9 | 29.2 |
| QQ | 79.9 | 64.9 | 53.5 | 44.7 | 37.9 | 32.6 | 28.3 | 24.9 |
| AKs | 67.0 | 50.7 | 41.5 | 35.4 | 31.1 | 27.7 | 24.9 | 22.7 |
| AKo | 65.3 | 48.2 | 38.6 | 32.3 | 27.9 | 24.4 | 21.6 | 19.2 |
| JTs | 57.5 | 41.9 | 33.9 | 28.7 | 24.8 | 22.0 | 19.8 | 18.0 |
| 87s | 47.9 | 33.8 | 26.6 | 22.1 | 19.0 | 16.7 | 15.0 | 13.8 |
| 22 | 50.3 | 30.7 | 22.0 | 17.7 | 15.5 | 14.1 | 13.2 | 12.6 |
| 72o | 34.6 | 20.5 | 14.3 | 10.7 | 8.6 | 7.2 | 6.2 | 5.4 |

*Equity in percent, Texas Hold'em, by number of players at the table. All 169 hands are in the files.*

<p><img src="docs/holdem-equity-9.svg" alt="Heat map of preflop all-in equity for all 169 Texas Hold'em starting hands at a nine-player table" width="750"></p>

*Heat map, nine players: the darker the cell, the stronger the hand at that table size; suited hands sit above the diagonal, offsuit hands below. Redraw it with `npm run heatmap`.*

<details>
<summary>Heads-up heat map</summary>

<p><img src="docs/holdem-equity-2.svg" alt="Heat map of preflop all-in equity for all 169 Texas Hold'em starting hands, heads-up" width="750"></p>

</details>

## What's in it

| File | What it holds |
|---|---|
| `data/holdem-equity.csv` | 169 hands × 2–9 players: rank, equity, win, tie, 95% margin, simulated deals |
| `data/holdem-behind.csv` | 169 hands × 2–9 players × 1 to N−1 players behind: the chance at least one of them holds a better hand |
| `data/short-deck-equity.csv`, `data/short-deck-behind.csv` | the same for Short Deck (81 hands, 36 cards) |
| `data/raw/*.json` | the script's full output, unrounded |
| `scripts/compute.mjs` | the script that made them |

**Equity files** (`holdem-equity.csv`, `short-deck-equity.csv`): one row per hand and table size, strongest first within each table size.

| Column | Type | Meaning |
|---|---|---|
| `players` | integer, 2–9 | players at the table |
| `rank` | integer | the hand's rank at this table size, 1 = strongest |
| `hand` | text | hand class: `AA` (pair), `AKs` (suited), `AKo` (offsuit) |
| `equity_pct` | number | equity in percent: pots won plus the share of split pots |
| `win_pct` | number | percent of deals won outright |
| `tie_pct` | number | percent of deals in which it split the pot |
| `margin95_pct` | number | 95% margin of error of `equity_pct`, in percentage points |
| `deals` | integer | deals simulated for this row |

**"Someone behind" files** (`holdem-behind.csv`, `short-deck-behind.csv`):

| Column | Type | Meaning |
|---|---|---|
| `players` | integer, 2–9 | players at the table |
| `hand` | text | your hand class |
| `players_behind` | integer, 1 to players − 1 | players still to act after you |
| `someone_behind_better_pct` | number | the chance, in percent, that at least one of them holds a better hand |

## What the numbers mean

- **Equity** is the hand all-in before the flop against N−1 random hands, with the board run out to the river: the pots it wins plus its share of split pots, divided by the deals played. Nobody folds or raises, so it measures the cards, not the play. At a table of N, the average over all hands is exactly 1/N.
- **Someone behind is better.** A hand ranks above yours if its equity at the same table size is higher. For k players still to act, the files give the chance that at least one of them holds such a hand. Their cards are random; whether they would call is not modelled. Players who have already acted are not covered: if one of them raised, their hand is not random.
- **Short Deck** removes the 2s through 5s. A flush beats a full house, a straight beats three of a kind, and A-6-7-8-9 is a straight.

## Use it from JavaScript

```sh
npm install poker-starting-hand-equity
```

```js
import { equity, behind, ranking, hands } from 'poker-starting-hand-equity';

equity('AKs', 9);
// → { hand: 'AKs', players: 9, game: 'holdem', equity: 0.2265, win: 0.2178, tie: 0.0192,
//     margin95: 0.0005, deals: 2678522, rank: 4, of: 169, top: 0.0166 }

behind('QQ', 9, 8);          // → 0.0768: under the gun with QQ, someone behind has AA or KK
ranking(9).slice(0, 5);      // → ['AA', 'KK', 'QQ', 'AKs', 'JJ']
equity('JTs', 9, 'short-deck').rank;   // → 3
hands('short-deck').length;  // → 81
```

Hands are written as classes: `AKs` (suited), `AKo` (offsuit), `TT` (pair); case and card order do not matter. `players` is 2 to 9, the game `'holdem'` (default) or `'short-deck'`. Bad input throws a `RangeError` that says what is wrong. Works with `import` and `require`, ships its own TypeScript types, and has no dependencies: it is a lookup table, nothing is simulated when you call it.

The CSV files are in the package too, as `poker-starting-hand-equity/data/holdem-equity.csv` and so on.

## How they were made

- **Engine:** [holdem-core](https://github.com/HoldemForge/holdem-core) 0.4.0, our open-source poker library, verified against all 133,784,560 seven-card hands.
- **Equity:** Monte Carlo. Each cell first runs 200,000 deals to estimate the figure, then 0.78 to 3.84 million deals, chosen so the 95% margin of error is within ±0.05 percentage points (a deal's equity lies between 0 and 1, so its variance is at most p(1−p)).
- **Someone behind:** 4,000,000 deals per cell. Each deal records the first player behind you who holds a better hand, so every number of players behind comes from the same deals.
- **Fixed seeds:** every cell has its own named seed, so a rerun gives exactly the same files.
- **Checks** (`npm test`): heads-up Hold'em against the published exact values (AA 85.2%, KK 82.4%, 72o 34.6%, 32o 32.3%); every margin within ±0.05; the combination-weighted average equal to 1/N at every table size; "someone behind" against cases counted by hand (QQ at nine players, one behind: 12 of 1,225 hands).

## Reproduce the numbers

Requires Node.js 20 or later.

```sh
git clone https://github.com/HoldemForge/poker-starting-hand-equity.git
cd poker-starting-hand-equity
npm ci
npm run compute equity holdem        # about 20 minutes on a 10-core computer
npm run compute behind holdem        # about 30 minutes
npm run compute equity short-deck    # about 25 minutes
npm run compute behind short-deck    # about 10 minutes
npm test                             # rebuilds the CSV files and the package, then checks them
git diff --stat data/                # nothing changed: the same numbers, byte for byte
```

The equity step uses every core but one; the behind step uses one core.

Releases: bump the version in `package.json`, push a `vX.Y.Z` tag, and GitHub Actions runs the checks and stages the package on npm through Trusted Publishing (no token stored anywhere); a maintainer approves it on npmjs.com.

## Licence

MIT. Use the numbers anywhere; a link back to this repository or to the [chart](https://holdemforge.com/poker-starting-hand-chart/) is appreciated. To cite the data, use [`CITATION.cff`](CITATION.cff) or GitHub's “Cite this repository” button.

---

Made by [HoldemForge](https://holdemforge.com), an independent studio that builds poker software. Also free: the [Poker Odds Calculator](https://holdemforge.com/poker-odds-calculator/) ([source](https://github.com/HoldemForge/poker-odds-calculator)).
