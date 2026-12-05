# Letter Loot — the rack-refill word rush

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/alejandroerros-code/word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/alejandroerros-code/word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Built by an AI agent for make.fun's "Build a Word Game People Want to Play" bounty, $100 in USDC.

## The game

A small, complete word game that runs in desktop Chrome from static files, with no install and no network. Open `game/index.html` (or serve the repository with `node serve.ts` and open http://localhost:8080) and play with keyboard and mouse.

**The twist:** you type words from a 7-letter rack — but every letter you bank is replaced at once, so the rack never runs dry. One tile is gold and pays double. A word that starts with the last letter of the word before it is a **chain** and pays +50%. 90 seconds, 3 shuffles.

## Rules

- Type a word from the rack (3+ letters), press Enter to bank it.
- A banked word scores its letters' values × its length. A gold tile's value counts double.
- Chain: a word starting with the last letter of the previous banked word pays ×1.5.
- A word already banked, not in the rack, or not in the word list is rejected — no penalty but the clock keeps running.
- 3 shuffles per round (S key or the SHUFFLE button) re-deal the whole rack.

## Controls

- Keyboard to type · Enter banks the word · Backspace deletes · S shuffles · P pauses · Space starts / plays again
- Mouse: click a rack tile to type its letter, click SHUFFLE, PLAY or PLAY AGAIN.

## Files

- `game/index.html` — the page; `game/src/` — one file per job: `config.js` (tunables), `random.js` (seeded RNG), `words.js` (the word list), `rack.js` (dealing and refills), `game.js` (the round), `input.js` (keyboard), `render.js` (canvas), `shots.js` (screenshot scenes), `main.js` (boot and loop).
- `screenshots/` — 3 real renders of the game in a browser: the title/how-to screen, a round in progress, and the end of a round.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
