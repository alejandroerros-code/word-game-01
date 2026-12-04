// Boot and the one loop: input is read every frame, the clock advances in
// fixed 1/60 s steps, and the renderer paints what is there. The game moves
// between four screens: title, play, paused and game over.
//
// ?seed=N fixes the dealt racks. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, ROUND_SECONDS, STEP } from './config.js';
import { createRandom } from './random.js';
import { createGame } from './game.js';
import { ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, hitTest } from './render.js';
import { stageShot } from './shots.js';

const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const game = createGame(createRandom(seed));
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, game);
  let painted = 0;
  function paint() {
    renderer.draw(game.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each banked word.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    game.reset();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce(`Playing. ${ROUND_SECONDS} seconds. Type a word from the rack, then Enter.`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (game.state.score > best) {
      best = game.state.score;
      saveBest(best);
    }
    announce(`Time's up. Final score ${game.state.score}. Best ${best}.`);
  }

  function handleActions() {
    const actions = input.take();
    if (screen === SCREEN_PLAY) {
      for (const ch of actions.letters) game.typeLetter(ch);
      for (let i = 0; i < actions.backspace; i += 1) game.backspace();
      for (let i = 0; i < actions.submit; i += 1) game.submit();
      for (let i = 0; i < actions.shuffle; i += 1) game.shuffle();
      if (actions.flags & ACTION_PAUSE) {
        screen = SCREEN_PAUSED;
        announce('Paused.');
      }
    } else if (actions.flags & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) {
      startGame();
    } else if (actions.flags & ACTION_PAUSE && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
    if (game.state.over && screen === SCREEN_PLAY) endGame();
  }

  canvas.addEventListener('click', (event) => {
    const point = renderer.toLogical(event.clientX, event.clientY);
    const hit = hitTest(point.x, point.y, screen);
    if (hit === 'start' || hit === 'again') startGame();
    else if (hit === 'shuffle' && screen === SCREEN_PLAY) game.shuffle();
    else if (hit !== null && hit.startsWith('tile:') && screen === SCREEN_PLAY) {
      const index = Number.parseInt(hit.slice(5), 10);
      game.typeLetter(game.state.rack[index].letter);
    }
  });

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_PLAY) {
      while (accumulator >= STEP && screen === SCREEN_PLAY) {
        game.step(STEP);
        accumulator -= STEP;
        if (game.state.over) endGame();
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(game.state, screen, best);
  }

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Letter Loot. Press Space or click to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
