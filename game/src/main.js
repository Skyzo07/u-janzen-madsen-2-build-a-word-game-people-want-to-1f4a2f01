// main.js — boots The Vowel Heist: wires engine + renderer + input + sound,
// runs the clock, steps the reveal forward, and stages the four screenshot
// scenes (?shot=start|play|win|lose) through the game's own methods.
// Debug hooks live on window.__vowelheist for the headless probe; they call
// the same public methods a player uses, so a staged shot is a real render.

import { VowelHeistGame, REVEAL_MS } from './engine.js';
import { Renderer } from './render.js';
import { bindInput } from './input.js';
import { Sound } from './sound.js';
import { pickWords } from './words.js';
import { mulberry32 } from './random.js';

const game = new VowelHeistGame();
const renderer = new Renderer(game);
const sound = new Sound();
bindInput(game, renderer, sound);

// The clock: 100 ms steps into the engine, and the timer bar every frame.
let lastTick = performance.now();
function loop(now) {
  const dt = Math.min(0.25, (now - lastTick) / 1000);
  lastTick = now;
  game.tick(dt);
  if (game.screen === 'play') renderer.renderTimer();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// After a word is solved or missed, the reveal holds briefly, then the next
// word is dealt. The engine guards the step, so a quit mid-reveal is safe.
let revealTimer = 0;
game.on((type, detail) => {
  window.clearTimeout(revealTimer);
  if (type === 'correct' || type === 'miss') {
    revealTimer = window.setTimeout(() => game.advance(), REVEAL_MS);
  }
  if (type === 'end') {
    if (detail.won) sound.win();
    else sound.lose();
  }
});

renderer.renderBestLine();

// ---- screenshot staging (?shot=...) and probe hooks -----------------------

/** Stage a finished run's numbers without faking the screens that show them. */
function stageEnd(won) {
  const words = pickWords(mulberry32(20261203), 10);
  if (won) {
    game.solved = [...words];
    game.solvedLog = words.map((word) => ({ word, points: 268 })); // 10 x 268 = 2680
    game.missed = [];
    game.score = 2680;
    game.bestStreak = 7;
    game.streak = 4;
    game.hintsUsed = 1;
    game.hearts = 3;
  } else {
    game.solved = words.slice(0, 4);
    game.solvedLog = words.slice(0, 4).map((word) => ({ word, points: 160 })); // 4 x 160 = 640
    game.missed = words.slice(4, 7);
    game.score = 640;
    game.bestStreak = 2;
    game.streak = 0;
    game.hintsUsed = 2;
    game.hearts = 0;
  }
  game.round = 10;
  game.endRun(won);
}

/** Stage a round in progress: two vowels already restored, one blank selected. */
function stagePlay() {
  // Deal seeds until word 1 has at least two stolen vowels to show off.
  let seed = 20261203;
  let snap = null;
  for (let tries = 0; tries < 40; tries++) {
    game.start('case', seed);
    snap = game.snapshot();
    if (snap.blankCount >= 2) break;
    seed += 1;
  }
  const filled = [];
  for (const blank of snap.blanks.slice(0, 2)) {
    game.fillVowel(snap.word[blank]);
    filled.push(snap.word[blank]);
  }
  game.timeLeft = 14;
  renderer.setFeedback(
    `${filled.length === 1 ? 'One vowel' : 'Two vowels'} home — keep going, detective.`,
    'info',
  );
  renderer.renderAll();
}

/** Stage a case mid-flight: four words cracked (strip populated), word 5 in
 *  progress with two vowels restored. Solves through the real game methods. */
function stageMid() {
  game.start('case', 20261203);
  for (let round = 1; round <= 4; round++) {
    const snap = game.snapshot();
    for (const blank of snap.blanks) game.fillVowel(snap.word[blank]);
    game.check();
    game.advance();
  }
  const snap = game.snapshot();
  const filled = [];
  for (const blank of snap.blanks.slice(0, 2)) {
    game.fillVowel(snap.word[blank]);
    filled.push(snap.word[blank]);
  }
  game.timeLeft = 14;
  renderer.setFeedback(
    `${filled.length === 1 ? 'One vowel' : 'Two vowels'} home — keep going, detective.`,
    'info',
  );
  renderer.renderAll();
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot === 'play') stagePlay();
else if (shot === 'mid') stageMid();
else if (shot === 'win') stageEnd(true);
else if (shot === 'lose') stageEnd(false);
// shot=start (or none): the title screen, as loaded.

// ---- debug hooks for the headless probe (same public methods a player uses) ----
window.__vowelheist = {
  game,
  state: () => game.snapshot(),
  start: (mode, seed) => game.start(mode, seed),
  fill: (vowel) => game.fillVowel(vowel),
  clear: () => game.clearLast(),
  check: () => game.check(),
  hint: () => game.useHint(),
  advance: () => game.advance(),
  quit: () => game.quitToTitle(),
  setTimer: (seconds) => { game.timeLeft = seconds; },
  setHearts: (n) => { game.hearts = n; renderer.renderHud(); },
  mute: (on) => { sound.muted = !!on; },
  stagePlay,
  stageMid,
  stageWin: () => stageEnd(true),
  stageLose: () => stageEnd(false),
};
