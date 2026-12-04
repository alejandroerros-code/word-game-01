// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh rack for a fixed simulated time, steered by a
// simple autopilot (find the best word the rack can spell, favouring a chain
// word, bank it, repeat), so every frame is what a real round looks like and
// the same seed always gives the same frame.
import { LETTER_VALUES, STEP } from './config.js';
import { WORDS, formable } from './words.js';
import { useIndices } from './rack.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const PLAY_SECONDS = 40;
const TICK = 1 / 30;

/** Points a word would pay from this rack (chain words pay half as much again). */
function wordPoints(word, tiles, chain) {
  const used = useIndices(word, tiles);
  let sum = 0;
  for (const index of used) sum += tiles[index].gold ? tiles[index].value * 2 : tiles[index].value;
  return Math.round(sum * word.length * (chain ? 1.5 : 1));
}

/** The best word the rack can spell: chain words first, then most points. */
function findBestWord(state) {
  const letters = state.rack.map((tile) => tile.letter);
  let best = null;
  let bestScore = -1;
  for (const word of WORDS) {
    if (word.length < 3 || state.usedWords.has(word.toUpperCase())) continue;
    if (!formable(word.toUpperCase(), letters)) continue;
    const chain = state.lastLetter !== '' && word[0].toUpperCase() === state.lastLetter;
    const points = wordPoints(word.toUpperCase(), state.rack, chain);
    const ranked = points + (chain ? 1000 : 0);
    if (ranked > bestScore) {
      bestScore = ranked;
      best = word.toUpperCase();
    }
  }
  return best;
}

/** Bank one word with the autopilot, or shuffle when the rack holds no word. */
function autopilotMove(game) {
  const word = findBestWord(game.state);
  if (word === null) {
    if (game.state.shuffles > 0) {
      game.shuffle();
      return true;
    }
    return false;
  }
  for (const ch of word) game.typeLetter(ch);
  game.submit();
  return true;
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start)
 * and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, game) {
  game.reset();
  if (name !== 'play' && name !== 'end') return { screen: SCREEN_TITLE, best: 0 };
  const seconds = name === 'end' ? 90 : PLAY_SECONDS;
  let sinceMove = 0;
  for (let t = 0; t < seconds; t += TICK) {
    game.step(TICK);
    if (game.state.over) break;
    sinceMove += TICK;
    if (sinceMove >= 1.2) {
      sinceMove = 0;
      // A dead rack (no word, no shuffles) just idles: the clock keeps
      // running so the end scene always reaches a real time-up.
      autopilotMove(game);
    }
  }
  if (name === 'play' && !game.state.over) {
    // Leave a word half-typed, as a player mid-round looks.
    const next = findBestWord(game.state);
    if (next) {
      game.typeLetter(next[0]);
      game.typeLetter(next[1]);
    }
    return { screen: SCREEN_PLAY, best: game.state.score };
  }
  return { screen: SCREEN_OVER, best: game.state.score };
}
