// input.js — keyboard and mouse/touch controls for The Vowel Heist.
// Keys: A E I O U fill the selected blank, Backspace undoes, Enter checks,
// H spends a hint. Buttons mirror every key so the game is fully playable
// by mouse or touch alone.

import { VOWELS } from './words.js';

export function bindInput(game, renderer, sound) {
  const $ = (id) => document.getElementById(id);

  // Vowel buttons: one click fills the selected blank.
  for (const btn of document.querySelectorAll('.vowel-btn')) {
    btn.addEventListener('click', () => {
      if (game.screen !== 'play') return;
      game.fillVowel(btn.dataset.vowel);
      sound.blip();
    });
  }

  $('btn-check').addEventListener('click', () => {
    if (game.screen !== 'play') return;
    const result = game.check();
    if (result === 'correct') sound.correct();
    else if (result === 'wrong') sound.wrong();
    else sound.blip();
  });
  $('btn-backspace').addEventListener('click', () => {
    game.clearLast();
    sound.blip();
  });
  $('btn-hint').addEventListener('click', () => {
    if (game.useHint()) sound.hint();
  });
  $('btn-quit').addEventListener('click', () => game.quitToTitle());

  // Mode buttons on the title screen.
  for (const btn of document.querySelectorAll('.mode-btn[data-mode]')) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      const seed = mode === 'daily'
        ? dailySeedNumber()
        : (Math.random() * 0xffffffff) >>> 0;
      sound.start();
      game.start(mode, seed);
    });
  }

  $('btn-again').addEventListener('click', () => {
    const mode = game.mode;
    const seed = mode === 'daily'
      ? dailySeedNumber()
      : (Math.random() * 0xffffffff) >>> 0;
    sound.start();
    game.start(mode, seed);
  });
  $('btn-title').addEventListener('click', () => game.quitToTitle());

  // Keyboard: vowels fill, Backspace undoes, Enter checks, H hints.
  document.addEventListener('keydown', (event) => {
    if (game.screen !== 'play') return;
    const key = event.key.toUpperCase();
    if (VOWELS.includes(key) && key.length === 1) {
      event.preventDefault();
      if (game.fillVowel(key)) sound.blip();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      game.clearLast();
      sound.blip();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const result = game.check();
      if (result === 'correct') sound.correct();
      else if (result === 'wrong') sound.wrong();
      else sound.blip();
    } else if (key === 'H') {
      event.preventDefault();
      if (game.useHint()) sound.hint();
    } else if (event.key === 'Escape') {
      game.quitToTitle();
    }
  });

  // Keep the vowel buttons in step with the game: disabled while revealed.
  game.on((type) => {
    if (type === 'word' || type === 'correct' || type === 'miss' || type === 'end') {
      const disabled = game.phase !== 'playing';
      for (const btn of document.querySelectorAll('.vowel-btn')) btn.disabled = disabled;
    }
  });
}

/** Today's date as YYYYMMDD, matching random.js's dailySeed. */
function dailySeedNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return Number(`${y}${m}${d}`);
}
