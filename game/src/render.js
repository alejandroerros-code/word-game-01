// The canvas renderer: paints the title screen (with the how-to-play panel),
// the round in progress (rack, typed word, timer, found words, feedback) and
// the end screen. Everything is drawn in a 1280x800 logical space and scaled
// to the window, so a screenshot at 1280x800 is exactly what a player sees.
import { FIELD, RACK_SIZE, ROUND_SECONDS } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const INK = '#20242a';
const CREAM = '#f5eeda';
const CREAM_DIM = '#cfc6a8';
const GOLD = '#f2b01e';
const GOLD_DARK = '#8a5a00';
const GOOD = '#7fd08a';
const BAD = '#ff6b5e';
const PANEL = '#0b1f20';
const PANEL_LINE = '#2c5a55';
const TEAL = '#123a3c';

const TILE = 96;
const TILE_GAP = 12;
const RACK_Y = 596;
const RACK_X = (FIELD.width - (RACK_SIZE * TILE + (RACK_SIZE - 1) * TILE_GAP)) / 2;

const BUTTONS = {
  start: { x: 490, y: 648, w: 300, h: 64 },
  again: { x: 490, y: 648, w: 300, h: 64 },
  shuffle: { x: 1064, y: 596, w: 176, h: 96 },
};

/** Tile rectangle for rack index `i`. */
function tileRect(i) {
  return { x: RACK_X + i * (TILE + TILE_GAP), y: RACK_Y, w: TILE, h: TILE };
}

/** Which button or tile a logical point hits, or null. */
export function hitTest(x, y, screen) {
  const inside = (r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  if (screen === SCREEN_TITLE && inside(BUTTONS.start)) return 'start';
  if (screen === SCREEN_OVER && inside(BUTTONS.again)) return 'again';
  if (screen === SCREEN_PLAY) {
    if (inside(BUTTONS.shuffle)) return 'shuffle';
    for (let i = 0; i < RACK_SIZE; i += 1) if (inside(tileRect(i))) return `tile:${i}`;
  }
  return null;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  function fit() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const scale = Math.min(w / FIELD.width, h / FIELD.height) * dpr;
    const ox = (canvas.width - FIELD.width * scale) / 2;
    const oy = (canvas.height - FIELD.height * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
    return { scale, ox, oy };
  }

  function background() {
    const grad = ctx.createLinearGradient(0, 0, 0, FIELD.height);
    grad.addColorStop(0, '#0e2a2b');
    grad.addColorStop(1, TEAL);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }

  function text(str, x, y, size, color, align = 'center', weight = 'bold') {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(str, x, y);
  }

  function panel(x, y, w, h) {
    ctx.fillStyle = PANEL;
    ctx.strokeStyle = PANEL_LINE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.stroke();
  }

  function button(rect, label, enabled) {
    ctx.fillStyle = enabled ? GOLD : '#5a5142';
    ctx.strokeStyle = enabled ? GOLD_DARK : '#3a352a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 12);
    ctx.fill();
    ctx.stroke();
    text(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, 26, enabled ? INK : CREAM_DIM);
  }

  function drawTopBar(state, best) {
    text(`SCORE  ${state.score}`, 40, 42, 30, CREAM, 'left');
    text(`BEST  ${Math.max(best, state.score)}`, 1240, 42, 30, CREAM_DIM, 'right');
    const frac = state.timeLeft / ROUND_SECONDS;
    const barX = 470;
    const barW = 340;
    ctx.fillStyle = '#08181a';
    ctx.beginPath();
    ctx.roundRect(barX, 26, barW, 30, 8);
    ctx.fill();
    ctx.fillStyle = frac > 0.25 ? GOOD : BAD;
    ctx.beginPath();
    ctx.roundRect(barX, 26, Math.max(8, barW * frac), 30, 8);
    ctx.fill();
    text(`${Math.ceil(state.timeLeft)}s`, 640, 42, 24, '#0b1f20');
  }

  function drawRack(state) {
    const typedCounts = {};
    for (const ch of state.typed) typedCounts[ch] = (typedCounts[ch] || 0) + 1;
    const seen = {};
    for (let i = 0; i < RACK_SIZE; i += 1) {
      const tile = state.rack[i];
      const r = tileRect(i);
      const usedByTyped = (seen[tile.letter] = (seen[tile.letter] || 0) + 1) <= (typedCounts[tile.letter] || 0);
      ctx.fillStyle = tile.gold ? GOLD : CREAM;
      ctx.strokeStyle = usedByTyped ? GOOD : tile.gold ? GOLD_DARK : '#8f8672';
      ctx.lineWidth = usedByTyped ? 4 : 2;
      ctx.beginPath();
      ctx.roundRect(r.x, r.y + (usedByTyped ? -8 : 0), r.w, r.h, 12);
      ctx.fill();
      ctx.stroke();
      text(tile.letter, r.x + r.w / 2, r.y + r.h / 2 - 6 + (usedByTyped ? -8 : 0), 52, INK);
      text(String(tile.value), r.x + r.w - 14, r.y + r.h - 16 + (usedByTyped ? -8 : 0), 18, tile.gold ? GOLD_DARK : '#6b6350');
      if (tile.gold) text('★', r.x + 16, r.y + 16 + (usedByTyped ? -8 : 0), 18, GOLD_DARK);
    }
    button(BUTTONS.shuffle, `SHUFFLE (${state.shuffles})`, state.shuffles > 0);
  }

  function drawFound(state) {
    panel(920, 120, 320, 440);
    text('BANKED WORDS', 1080, 152, 22, CREAM_DIM);
    const shown = state.found.slice(-10);
    shown.forEach((entry, i) => {
      const y = 190 + i * 32;
      text(`${entry.chain ? '» ' : ''}${entry.word}`, 944, y, 22, CREAM, 'left');
      text(`+${entry.points}`, 1216, y, 22, entry.chain ? GOLD : GOOD, 'right');
    });
    if (state.found.length === 0) text('None yet — bank your first word!', 1080, 200, 19, CREAM_DIM);
    text(`${state.found.length} word${state.found.length === 1 ? '' : 's'} banked`, 1080, 528, 20, CREAM_DIM);
  }

  function drawTitle(state, best) {
    text('LETTER LOOT', 640, 118, 92, CREAM);
    text('The rack-refill word rush', 640, 178, 30, GOLD);
    panel(260, 224, 760, 380);
    text('HOW TO PLAY', 640, 262, 26, GOLD);
    const rules = [
      'Type words from the 7-letter rack (3+ letters), then press Enter to bank them.',
      'Every letter you use is replaced at once — the rack never runs dry.',
      '★ Gold tile: its letter pays DOUBLE.',
      '» Chain: a word starting with the last letter of the word before pays +50%.',
      '90 seconds on the clock. S or the SHUFFLE button re-deals the rack (3 per round).',
      'Controls: keyboard to type · Enter banks · Backspace deletes · S shuffles · P pauses.',
    ];
    rules.forEach((line, i) => text(line, 640, 306 + i * 42, 21, CREAM, 'center', 'normal'));
    button(BUTTONS.start, 'PLAY', true);
    text('or press SPACE', 640, 736, 20, CREAM_DIM, 'center', 'normal');
    if (best > 0) text(`Best score: ${best}`, 640, 40, 24, CREAM_DIM, 'center', 'normal');
  }

  function drawPlay(state, best) {
    drawTopBar(state, best);
    const word = state.typed === '' ? '—' : state.typed;
    text(word, 480, 210, 64, state.typed === '' ? CREAM_DIM : CREAM);
    const fbColor = state.feedback.kind === 'good' ? GOOD : state.feedback.kind === 'bad' ? BAD : CREAM_DIM;
    text(state.feedback.text, 480, 276, 26, fbColor, 'center', 'normal');
    if (state.lastLetter) {
      text(`» Chain: next word starts with ${state.lastLetter} for +50%`, 480, 322, 22, GOLD, 'center', 'normal');
    }
    text('Bank the letters, keep the chain going — every used tile refills fresh.', 480, 470, 20, CREAM_DIM, 'center', 'normal');
    drawFound(state);
    drawRack(state);
    text('Type letters · Enter banks the word · S shuffles · P pauses · click a tile to type it', 640, 748, 19, CREAM_DIM, 'center', 'normal');
  }

  function drawPaused(state, best) {
    drawPlay(state, best);
    ctx.fillStyle = 'rgba(8, 24, 26, 0.82)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    text('PAUSED', 640, 360, 72, CREAM);
    text('Press P or Space to keep playing', 640, 440, 26, CREAM_DIM, 'center', 'normal');
  }

  function drawOver(state, best) {
    const longest = state.found.reduce((a, b) => (b.word.length > a.word.length ? b : a), { word: '—', points: 0 });
    const bestWord = state.found.reduce((a, b) => (b.points > a.points ? b : a), { word: '—', points: 0 });
    text("TIME'S UP!", 640, 120, 80, CREAM);
    text(`Final score  ${state.score}`, 640, 210, 44, GOLD);
    panel(390, 268, 500, 300);
    const rows = [
      ['Words banked', String(state.found.length)],
      ['Longest word', `${longest.word} (${longest.word.length} letters)`],
      ['Best word', `${bestWord.word}  +${bestWord.points}`],
      ['Best score', String(Math.max(best, state.score))],
    ];
    rows.forEach(([label, value], i) => {
      const y = 312 + i * 52;
      text(label, 430, y, 24, CREAM_DIM, 'left', 'normal');
      text(value, 850, y, 24, CREAM, 'right');
    });
    button(BUTTONS.again, 'PLAY AGAIN', true);
    text('or press SPACE', 640, 736, 20, CREAM_DIM, 'center', 'normal');
  }

  return {
    /** Paint `state` on `screen`; `best` is the stored best score. */
    draw(state, screen, best) {
      const view = fit();
      background();
      if (screen === SCREEN_TITLE) drawTitle(state, best);
      else if (screen === SCREEN_PLAY) drawPlay(state, best);
      else if (screen === SCREEN_PAUSED) drawPaused(state, best);
      else drawOver(state, best);
      return view;
    },
    /** Convert a window point to logical playfield coordinates. */
    toLogical(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
      const ox = (rect.width - FIELD.width * scale) / 2;
      const oy = (rect.height - FIELD.height * scale) / 2;
      return { x: (clientX - rect.left - ox) / scale, y: (clientY - rect.top - oy) / scale, dpr };
    },
  };
}
