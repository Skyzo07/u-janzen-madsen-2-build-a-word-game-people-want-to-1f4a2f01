// engine.js — the rules of The Vowel Heist, no DOM in here.
// A game is a run of words (10 in Case / Daily, endless in Endless). Each word
// shows with its vowels blanked; the player fills the blanks, presses Check,
// and scores on speed and streak. A wrong check costs 3 seconds; an empty
// timer costs a heart; three lost hearts end the case.

import { pickWords, lengthForRound, isVowel, VOWELS, decoyFor } from './words.js';
import { mulberry32 } from './random.js';

export const CASE_WORDS = 10;
export const MAX_HEARTS = 3;
export const HINT_COST = 50;
export const WRONG_TIME_COST = 3;
export const REVEAL_MS = 1500;

/** Seconds on the clock for a round (1-based): the clock tightens as words grow. */
export function timeForRound(round) {
  if (round <= 3) return 20;
  if (round <= 6) return 18;
  return 15;
}

export class VowelHeistGame {
  constructor() {
    this.screen = 'title'; // 'title' | 'play' | 'end'
    this.mode = 'case';
    this.seed = 0;
    this.words = [];
    this.round = 0; // 1-based while playing
    this.word = '';
    this.slots = []; // per-letter: { letter, blank, filled, hinted }
    this.selected = -1; // index of the selected blank, -1 when none
    this.hearts = MAX_HEARTS;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.hintsUsed = 0;
    this.hintThisWord = false;
    this.solved = []; // words solved, in order
    this.solvedLog = []; // { word, points } per solved word, for the case-file strip
    this.missed = []; // words missed (timer ran out)
    this.decoy = null; // the Informant's Tip: another word behind this skeleton
    this.timeLeft = 0;
    this.timeTotal = 0;
    this.phase = 'idle'; // 'playing' | 'revealed' | 'over'
    this.won = false;
    this.listeners = [];
  }

  /** Subscribe to game events: ('word' | 'fill' | 'wrong' | 'correct' | 'miss' | 'hint' | 'end' | ...). */
  on(fn) { this.listeners.push(fn); }
  emit(type, detail = {}) {
    for (const fn of this.listeners) fn(type, { game: this, ...detail });
  }

  /** Start a fresh run. `mode` is 'case' | 'endless' | 'daily'. */
  start(mode, seed) {
    this.mode = mode;
    this.seed = seed;
    const rand = mulberry32(seed);
    this.words = pickWords(rand, CASE_WORDS);
    this.round = 0;
    this.hearts = MAX_HEARTS;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.hintsUsed = 0;
    this.solved = [];
    this.solvedLog = [];
    this.missed = [];
    this.decoy = null;
    this.won = false;
    this.screen = 'play';
    this.nextWord();
    this.emit('start');
  }

  /** Deal the next word, or end the case when the run is done. */
  nextWord() {
    if (this.mode !== 'endless' && this.round >= CASE_WORDS) {
      this.endRun(true);
      return;
    }
    if (this.mode === 'endless' && this.round >= this.words.length) {
      // Endless keeps dealing: ten more words, longer as the rounds climb.
      const rand = mulberry32(this.seed + this.round);
      this.words.push(...pickWords(rand, CASE_WORDS, this.round + 1));
    }
    this.round += 1;
    this.word = this.words[this.round - 1];
    this.decoy = decoyFor(this.word);
    this.slots = [...this.word].map((letter) => ({
      letter,
      blank: isVowel(letter),
      filled: null,
      hinted: false,
    }));
    this.selected = this.firstEmptyBlank();
    this.timeTotal = timeForRound(this.round);
    this.timeLeft = this.timeTotal;
    this.hintThisWord = false;
    this.phase = 'playing';
    this.emit('word');
  }

  firstEmptyBlank() {
    return this.slots.findIndex((s) => s.blank && s.filled === null);
  }

  /** The blanks still empty, in order. */
  emptyBlanks() {
    return this.slots.map((s, i) => (s.blank && s.filled === null ? i : -1)).filter((i) => i >= 0);
  }

  /** Click a blank to select it (only vowel slots are selectable). */
  selectBlank(index) {
    if (this.phase !== 'playing') return;
    if (!this.slots[index] || !this.slots[index].blank) return;
    this.selected = index;
    this.emit('select');
  }

  /** Type a vowel into the selected blank (or the first empty one), then advance. */
  fillVowel(vowel) {
    if (this.phase !== 'playing') return false;
    if (!VOWELS.includes(vowel)) return false;
    let target = this.selected;
    if (target < 0 || !this.slots[target].blank || this.slots[target].filled !== null) {
      target = this.firstEmptyBlank();
    }
    if (target < 0) return false;
    this.slots[target].filled = vowel;
    const next = this.firstEmptyBlank();
    this.selected = next;
    this.emit('fill', { index: target, vowel });
    return true;
  }

  /** Backspace: clear the last filled blank that was not placed by a hint. */
  clearLast() {
    if (this.phase !== 'playing') return false;
    for (let i = this.slots.length - 1; i >= 0; i--) {
      const s = this.slots[i];
      if (s.blank && s.filled !== null && !s.hinted) {
        s.filled = null;
        this.selected = i;
        this.emit('clear', { index: i });
        return true;
      }
    }
    return false;
  }

  /** Are all blanks filled? */
  allFilled() {
    return this.slots.every((s) => !s.blank || s.filled !== null);
  }

  /** Check the word. Correct: score, streak, reveal. Wrong: -3s, streak lost. */
  check() {
    if (this.phase !== 'playing') return 'idle';
    if (!this.allFilled()) {
      this.emit('incomplete');
      return 'incomplete';
    }
    const wrong = [];
    this.slots.forEach((s, i) => {
      if (s.blank && s.filled !== s.letter) wrong.push(i);
    });
    if (wrong.length > 0) {
      this.streak = 0;
      this.timeLeft = Math.max(this.timeLeft - WRONG_TIME_COST, 1);
      this.emit('wrong', { wrong });
      return 'wrong';
    }
    // Solved: base 100, +10 per whole second left, +25 per streak step already chained.
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    const points = 100 + 10 * Math.ceil(this.timeLeft) + 25 * (this.streak - 1);
    this.score += points;
    this.solved.push(this.word);
    this.solvedLog.push({ word: this.word, points });
    this.phase = 'revealed';
    this.emit('correct', { points });
    return 'correct';
  }

  /** Reveal one unfilled vowel for 50 points (once per word). */
  useHint() {
    if (this.phase !== 'playing' || this.hintThisWord) return false;
    const empties = this.emptyBlanks();
    if (empties.length === 0) return false;
    const index = empties[Math.floor(Math.random() * empties.length)];
    this.slots[index].filled = this.slots[index].letter;
    this.slots[index].hinted = true;
    this.score = Math.max(0, this.score - HINT_COST);
    this.hintsUsed += 1;
    this.hintThisWord = true;
    this.selected = this.firstEmptyBlank();
    this.emit('hint', { index });
    return true;
  }

  /** Advance the clock by dt seconds; a timer at zero misses the word. */
  tick(dt) {
    if (this.screen !== 'play' || this.phase !== 'playing') return;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.missWord();
    }
  }

  /** The timer ran out: lose a heart, reveal the word, move on (or fail). */
  missWord() {
    this.hearts -= 1;
    this.streak = 0;
    this.missed.push(this.word);
    this.phase = 'revealed';
    this.emit('miss');
    if (this.hearts <= 0) this.endRun(false);
  }

  /** After a reveal, step to the next word (or the end screen). */
  advance() {
    if (this.phase !== 'revealed' || this.screen !== 'play') return;
    if (this.hearts <= 0) {
      this.endRun(false);
      return;
    }
    this.nextWord();
  }

  endRun(won) {
    this.won = won;
    this.phase = 'over';
    this.screen = 'end';
    this.emit('end', { won });
  }

  quitToTitle() {
    this.screen = 'title';
    this.phase = 'idle';
    this.emit('quit');
  }

  /** Snapshot for the probe and the debug hooks: plain data, no functions. */
  snapshot() {
    return {
      screen: this.screen,
      mode: this.mode,
      round: this.round,
      word: this.word,
      display: this.slots.map((s) => (s.blank ? (s.filled ?? '_') : s.letter)).join(''),
      blanks: this.slots.map((s, i) => (s.blank ? i : -1)).filter((i) => i >= 0),
      filledCount: this.slots.filter((s) => s.blank && s.filled !== null).length,
      blankCount: this.slots.filter((s) => s.blank).length,
      allFilled: this.allFilled(),
      hearts: this.hearts,
      score: this.score,
      streak: this.streak,
      bestStreak: this.bestStreak,
      hintsUsed: this.hintsUsed,
      solved: [...this.solved],
      solvedLog: this.solvedLog.map((entry) => ({ ...entry })),
      missed: [...this.missed],
      decoy: this.decoy,
      timeLeft: Math.ceil(this.timeLeft),
      timeTotal: this.timeTotal,
      phase: this.phase,
      won: this.won,
    };
  }
}
