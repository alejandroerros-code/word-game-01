// The game world: one 90-second round of Letter Loot. The player types words
// from the rack and banks them with Enter. A banked word scores its letters'
// values times its length; a gold tile's value counts double; a word that
// starts with the last letter of the previous banked word is a chain and pays
// half as much again. Used tiles refill at once, so the rack never runs dry.
import { CHAIN_MULTIPLIER, MIN_WORD, RACK_SIZE, ROUND_SECONDS, SHUFFLES_PER_ROUND } from './config.js';
import { dealRack, rackLetters, refillRack, useIndices } from './rack.js';
import { formable, isWord } from './words.js';

/** Points for a word from the tiles it uses; `chain` pays the multiplier. */
export function scoreWord(word, tiles, chain) {
  const used = useIndices(word, tiles);
  let sum = 0;
  for (const index of used) sum += tiles[index].gold ? tiles[index].value * 2 : tiles[index].value;
  const points = Math.round(sum * word.length * (chain ? CHAIN_MULTIPLIER : 1));
  return { points, used };
}

export function createGame(rng) {
  const game = {
    rng,
    rack: dealRack(rng),
    typed: '',
    found: [],
    usedWords: new Set(),
    score: 0,
    timeLeft: ROUND_SECONDS,
    shuffles: SHUFFLES_PER_ROUND,
    feedback: { text: 'Type a word from the rack, then Enter.', kind: 'info' },
    lastLetter: '',
    over: false,
    elapsed: 0,
  };

  function setFeedback(text, kind) {
    game.feedback = { text, kind };
  }

  function typeLetter(ch) {
    if (game.over || game.typed.length >= RACK_SIZE) return;
    const letters = rackLetters(game.rack);
    const typedCount = game.typed.split('').filter((c) => c === ch).length;
    const rackCount = letters.filter((c) => c === ch).length;
    if (typedCount >= rackCount) {
      setFeedback(`No ${ch} left in the rack.`, 'bad');
      return;
    }
    game.typed += ch;
  }

  function backspace() {
    if (game.over) return;
    game.typed = game.typed.slice(0, -1);
  }

  function submit() {
    if (game.over) return;
    const word = game.typed.toUpperCase();
    if (word.length < MIN_WORD) {
      setFeedback(`Too short — words need ${MIN_WORD} letters or more.`, 'bad');
      return;
    }
    if (!formable(word, rackLetters(game.rack))) {
      setFeedback(`${word} is not in the rack.`, 'bad');
      return;
    }
    if (!isWord(word.toLowerCase())) {
      setFeedback(`${word} is not in the word list.`, 'bad');
      return;
    }
    if (game.usedWords.has(word)) {
      setFeedback(`${word} is already banked.`, 'bad');
      return;
    }
    const chain = game.lastLetter !== '' && word[0] === game.lastLetter;
    const { points, used } = scoreWord(word, game.rack, chain);
    game.score += points;
    game.usedWords.add(word);
    game.found.push({ word, points, chain });
    game.lastLetter = word[word.length - 1];
    game.rack = refillRack(game.rack, used, game.rng);
    game.typed = '';
    setFeedback(chain ? `CHAIN! ${word} +${points}` : `${word} +${points}`, 'good');
  }

  function shuffle() {
    if (game.over || game.shuffles <= 0) return;
    game.shuffles -= 1;
    game.rack = dealRack(game.rng);
    game.typed = '';
    setFeedback(`Rack shuffled — ${game.shuffles} shuffle${game.shuffles === 1 ? '' : 's'} left.`, 'info');
  }

  function reset() {
    game.rack = dealRack(game.rng);
    game.typed = '';
    game.found = [];
    game.usedWords = new Set();
    game.score = 0;
    game.timeLeft = ROUND_SECONDS;
    game.shuffles = SHUFFLES_PER_ROUND;
    game.lastLetter = '';
    game.over = false;
    game.elapsed = 0;
    setFeedback('Type a word from the rack, then Enter.', 'info');
  }

  function step(dt) {
    if (game.over) return;
    game.elapsed += dt;
    game.timeLeft = Math.max(0, ROUND_SECONDS - game.elapsed);
    if (game.timeLeft <= 0) {
      game.over = true;
      game.typed = '';
      setFeedback("Time's up!", 'info');
    }
  }

  return { state: game, typeLetter, backspace, submit, shuffle, reset, step };
}
