// render.js — everything the player sees: screens, tiles, HUD, feedback.
// It listens to the engine's events and never owns game rules.

import { HINT_COST, CASE_WORDS } from './engine.js';

const $ = (id) => document.getElementById(id);

export class Renderer {
  constructor(game) {
    this.game = game;
    this.feedbackTimer = 0;
    game.on((type, detail) => this.onEvent(type, detail));
  }

  onEvent(type, detail) {
    switch (type) {
      case 'start':
        this.showScreen('play');
        this.renderAll();
        break;
      case 'word':
        this.renderWord();
        this.renderHud();
        this.setFeedback('', '');
        break;
      case 'fill':
      case 'clear':
      case 'select':
        this.renderWord();
        break;
      case 'incomplete':
        this.setFeedback('Fill every blank first — the thief left no vowel unguarded.', 'bad');
        break;
      case 'wrong': {
        this.markWrong(detail.wrong);
        this.setFeedback(`Not quite — ${detail.wrong.length === 1 ? 'one vowel' : 'some vowels'} off. −3 seconds.`, 'bad');
        this.renderHud();
        break;
      }
      case 'correct':
        this.renderWord(true);
        this.setFeedback(`✓ Restored! +${detail.points} points`, 'good');
        this.renderHud();
        this.renderSolvedStrip();
        break;
      case 'miss':
        this.renderWord(false, true);
        this.setFeedback(`Time! The word was ${this.game.word} — a heart lost.`, 'bad');
        this.renderHud();
        break;
      case 'hint':
        this.renderWord();
        this.setFeedback(`Hint: one vowel revealed (−${HINT_COST} points).`, 'info');
        this.renderHud();
        break;
      case 'end':
        this.renderEnd(detail.won);
        break;
      case 'quit':
        this.showScreen('title');
        this.renderBestLine();
        break;
      default:
        break;
    }
  }

  showScreen(name) {
    for (const s of ['title', 'play', 'end']) {
      $(`screen-${s}`).classList.toggle('hidden', s !== name);
    }
  }

  /** Build the tile row for the current word. */
  renderWord(solved = false, revealed = false) {
    const tiles = $('tiles');
    tiles.innerHTML = '';
    this.game.slots.forEach((slot, i) => {
      const tile = document.createElement('div');
      tile.className = 'tile';
      tile.dataset.index = String(i);
      if (!slot.blank) {
        tile.classList.add('consonant');
        tile.textContent = slot.letter;
      } else if (slot.filled !== null) {
        tile.classList.add('blank', 'filled');
        tile.textContent = slot.filled;
        if (solved) tile.classList.add('correct');
        if (revealed) tile.classList.add('revealed');
      } else {
        tile.classList.add('blank');
        tile.textContent = revealed ? slot.letter : '?';
        if (revealed) tile.classList.add('revealed');
      }
      if (i === this.game.selected && this.game.phase === 'playing') {
        tile.classList.add('selected');
      }
      tile.addEventListener('click', () => this.game.selectBlank(i));
      tiles.appendChild(tile);
    });
    const total = this.game.mode === 'endless'
      ? `WORD ${this.game.round}`
      : `WORD ${this.game.round} / ${CASE_WORDS}`;
    const blanks = this.game.slots.filter((s) => s.blank).length;
    $('word-meta').textContent =
      `${total} · ${this.game.word.length} letters · ${blanks} vowel${blanks === 1 ? '' : 's'} stolen`;
    // The Informant's Tip: one other word behind the same skeleton (never the
    // answer), or a note when this skeleton has only one suspect.
    const decoy = this.game.decoy;
    $('decoy-line').textContent = decoy
      ? `🕵️ Informant's tip: this skeleton could also be ${decoy} — a second suspect, not the answer.`
      : `🕵️ Informant's tip: only one word fits this skeleton — a single suspect.`;
  }

  /** The case-file strip: every word cracked so far, with the points it earned. */
  renderSolvedStrip() {
    const g = this.game;
    const chips = $('solved-chips');
    chips.innerHTML = '';
    if (g.solvedLog.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'solved-empty';
      empty.textContent = 'Nothing cracked yet — the file is empty.';
      chips.appendChild(empty);
    } else {
      for (const entry of g.solvedLog) {
        const chip = document.createElement('span');
        chip.className = 'solved-chip';
        const word = document.createElement('b');
        word.textContent = entry.word;
        const pts = document.createElement('i');
        pts.textContent = `+${entry.points}`;
        chip.appendChild(word);
        chip.appendChild(document.createTextNode(' '));
        chip.appendChild(pts);
        chips.appendChild(chip);
      }
    }
    const total = g.mode === 'endless' ? '' : `/${CASE_WORDS}`;
    $('solved-strip-count').textContent = g.solvedLog.length > 0
      ? `(${g.solvedLog.length}${total})`
      : '';
  }

  /** Flash the wrong tiles red, then clear the flash. */
  markWrong(indexes) {
    const tiles = $('tiles').children;
    for (const i of indexes) {
      const tile = tiles[i];
      if (tile) tile.classList.add('wrong');
    }
    window.setTimeout(() => {
      for (const i of indexes) {
        const tile = tiles[i];
        if (tile) tile.classList.remove('wrong');
      }
    }, 450);
  }

  renderHud() {
    const g = this.game;
    $('hud-score').textContent = String(g.score);
    $('hud-hearts').textContent = '♥'.repeat(Math.max(0, g.hearts)) + '♡'.repeat(Math.max(0, 3 - g.hearts));
    $('hud-streak').textContent = String(g.streak);
    $('hud-streak-fire').classList.toggle('hidden', g.streak < 2);
    $('hud-round-label').textContent = g.mode === 'endless'
      ? `WORD ${g.round} · ENDLESS`
      : `WORD ${g.round} / ${CASE_WORDS}`;
    this.renderTimer();
    $('btn-hint').disabled = g.hintThisWord || g.phase !== 'playing';
    $('btn-check').disabled = g.phase !== 'playing';
  }

  /** The timer bar; called every animation frame while playing. */
  renderTimer() {
    const g = this.game;
    const frac = g.timeTotal > 0 ? Math.max(0, g.timeLeft / g.timeTotal) : 0;
    const fill = $('timer-fill');
    fill.style.width = `${(frac * 100).toFixed(1)}%`;
    fill.classList.toggle('low', frac < 0.3);
    $('timer-text').textContent = `${Math.ceil(Math.max(0, g.timeLeft))}s left`;
  }

  setFeedback(text, kind) {
    const el = $('feedback');
    el.textContent = text;
    el.className = `feedback${kind ? ` ${kind}` : ''}`;
    window.clearTimeout(this.feedbackTimer);
    if (text && kind !== 'good') {
      this.feedbackTimer = window.setTimeout(() => {
        if (el.textContent === text) { el.textContent = ''; el.className = 'feedback'; }
      }, 4000);
    }
  }

  renderAll() {
    this.renderWord();
    this.renderHud();
    this.renderSolvedStrip();
  }

  /** Fill the end screen: win ("case cracked") or lose ("case went cold"). */
  renderEnd(won) {
    const g = this.game;
    $('end-kicker').textContent = won ? 'CASE CLOSED · WORD CRIMES DIVISION' : 'CASE WENT COLD';
    $('end-title').textContent = won ? 'CASE CRACKED!' : 'THE THIEF GOT AWAY';
    $('end-tagline').textContent = won
      ? `Every vowel restored. The dictionary is safe tonight, detective — ${g.solved.length} words put back where they belong.`
      : `Three hearts gone and the vowels still missing. The thief slipped away — but the case file stays open.`;
    $('end-score').textContent = String(g.score);
    $('end-solved').textContent = String(g.solved.length);
    $('end-best-streak').textContent = String(g.bestStreak);
    $('end-hints').textContent = String(g.hintsUsed);
    $('end-missed').textContent = String(g.missed.length);
    const wordsEl = $('end-words');
    wordsEl.innerHTML = '';
    for (const w of g.solved) {
      const span = document.createElement('span');
      span.textContent = w;
      wordsEl.appendChild(span);
      wordsEl.appendChild(document.createTextNode(' '));
    }
    for (const w of g.missed) {
      const span = document.createElement('span');
      span.className = 'missed-word';
      span.textContent = w;
      wordsEl.appendChild(span);
      wordsEl.appendChild(document.createTextNode(' '));
    }
    if (g.solved.length === 0 && g.missed.length === 0) {
      wordsEl.textContent = 'No words this run.';
    }
    this.saveBest(g);
    this.showScreen('end');
    this.renderBestLine();
  }

  /** Best score per mode, kept in localStorage (best-effort: private mode may refuse). */
  bestKey(mode) { return `vowel-heist-best-${mode}`; }

  loadBest(mode) {
    try {
      const v = Number(window.localStorage.getItem(this.bestKey(mode)));
      return Number.isFinite(v) && v > 0 ? v : 0;
    } catch {
      return 0;
    }
  }

  saveBest(g) {
    try {
      const prev = this.loadBest(g.mode);
      if (g.score > prev) window.localStorage.setItem(this.bestKey(g.mode), String(g.score));
    } catch {
      // Storage unavailable: the game still works, the best line just stays blank.
    }
  }

  renderBestLine() {
    const bestCase = this.loadBest('case');
    const bestEndless = this.loadBest('endless');
    const bestDaily = this.loadBest('daily');
    const parts = [];
    if (bestCase > 0) parts.push(`Case best ${bestCase}`);
    if (bestEndless > 0) parts.push(`Endless best ${bestEndless}`);
    if (bestDaily > 0) parts.push(`Daily best ${bestDaily}`);
    const line = parts.length > 0 ? `🏆 Best scores — ${parts.join(' · ')}` : '';
    $('best-line').textContent = line;
    $('end-best-line').textContent = line;
  }
}
