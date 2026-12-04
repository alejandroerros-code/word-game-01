// A tiny seeded random source (mulberry32) so a ?seed=N run is the same every time.
export function createRandom(seed) {
  let state = seed >>> 0;
  return {
    next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    /** An integer from 0 (inclusive) to `max` (exclusive). */
    int(max) {
      return Math.floor(this.next() * max);
    },
  };
}

/** One letter drawn by weight: common letters come up most. */
export function drawWeightedLetter(rng, weights) {
  const letters = Object.keys(weights);
  let total = 0;
  for (const letter of letters) total += weights[letter];
  let roll = rng.next() * total;
  for (const letter of letters) {
    roll -= weights[letter];
    if (roll <= 0) return letter;
  }
  return 'E';
}
