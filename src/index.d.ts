/** "holdem" (52 cards) or "short-deck" (36 cards, 6+ Hold'em). */
export type Game = 'holdem' | 'short-deck';

export interface HandEquity {
  /** The hand class in standard form, e.g. "AKs". */
  hand: string;
  /** Players at the table, 2 to 9. */
  players: number;
  game: Game;
  /** Wins plus the share of split pots, 0 to 1. */
  equity: number;
  /** Share of deals won outright, 0 to 1. */
  win: number;
  /** Share of deals ending in a split pot, 0 to 1. */
  tie: number;
  /** Half-width of the 95% confidence interval of `equity`, 0 to 1 (at most 0.0005). */
  margin95: number;
  /** Simulated deals behind the figure. */
  deals: number;
  /** 1 = strongest at this table size. */
  rank: number;
  /** Number of hand classes: 169 in Hold'em, 81 in Short Deck. */
  of: number;
  /** Share of all two-card combinations ranked at or above this hand, 0 to 1. */
  top: number;
}

/** Every starting hand class of a game in grid order: pairs on the diagonal, suited above it, offsuit below. */
export function hands(game?: Game): string[];
/** Preflop all-in equity of a starting hand ("AKs", "AKo", "TT") against players − 1 random hands. */
export function equity(hand: string, players: number, game?: Game): HandEquity;
/** Starting hand classes at a table size, strongest first. */
export function ranking(players: number, game?: Game): string[];
/** Chance (0 to 1) that at least one of `playersBehind` players still to act holds a hand ranked above `hand` at this table size. */
export function behind(hand: string, players: number, playersBehind: number, game?: Game): number;
