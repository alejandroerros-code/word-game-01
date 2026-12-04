// The letter rack: seven tiles, one of them gold, dealt from a weighted bag.
// A word banks the tiles it uses, and each used tile is at once replaced by a
// fresh letter, so the rack keeps refilling as you play.
import { LETTER_VALUES, LETTER_WEIGHTS, RACK_SIZE } from './config.js';
import { drawWeightedLetter } from './random.js';

/** One tile: its letter, its point value, and whether it is the gold tile. */
export function makeTile(rng, gold) {
  const letter = drawWeightedLetter(rng, LETTER_WEIGHTS);
  return { letter, value: LETTER_VALUES[letter], gold };
}

/** A fresh rack: seven tiles, exactly one gold. */
export function dealRack(rng) {
  const goldAt = rng.int(RACK_SIZE);
  const tiles = [];
  for (let index = 0; index < RACK_SIZE; index += 1) tiles.push(makeTile(rng, index === goldAt));
  return tiles;
}

/** The rack's letters, in order. */
export function rackLetters(tiles) {
  return tiles.map((tile) => tile.letter);
}

/**
 * The tile indices a word uses, or null when the rack cannot spell it.
 * Picks gold tiles last, so the gold tile survives for a word that needs it.
 */
export function useIndices(word, tiles) {
  const picked = [];
  const free = tiles.map((tile, index) => ({ tile, index }));
  for (const ch of word) {
    free.sort((a, b) => (a.tile.gold ? 1 : 0) - (b.tile.gold ? 1 : 0));
    const at = free.findIndex((entry) => entry.tile.letter === ch);
    if (at === -1) return null;
    picked.push(free[at].index);
    free.splice(at, 1);
  }
  return picked;
}

/** Replace the used tiles with fresh letters, keeping exactly one gold tile. */
export function refillRack(tiles, used, rng) {
  for (const index of used) tiles[index] = makeTile(rng, false);
  if (!tiles.some((tile) => tile.gold)) tiles[rng.int(RACK_SIZE)].gold = true;
  return tiles;
}
