[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/aji-saputra/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/aji-saputra/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# The Vowel Heist

Somebody stole every vowel in the dictionary. You're the detective putting them back.

A word game about the vowels that vanished: each word shows with only its **consonant skeleton** — `C_T` could be CAT, COT or CUT — and you restore the stolen vowels against the clock. The twist is that you never see the vowels at all: one skeleton can hide several words, and only the fastest detective picks the right one.

## Rules

- **The thief left the consonants.** Each word shows with its vowels blanked out.
- **Put the vowels back.** Click a blank (or just start typing), then press **A E I O U** on your keyboard or the on-screen buttons. **Enter** checks the word.
- **Beat the clock.** Every word has a timer (20s early, 15s late). A wrong check costs 3 seconds; an empty timer costs a heart. Lose all 3 hearts and the case goes cold.
- **Chain the streak.** Solve words in a row for a growing bonus (+25 per chained word). A **Hint** reveals one vowel for 50 points.
- **Listen to the informant.** Under every word, a tip names *another* word that hides behind the same consonant skeleton — a second suspect, never the answer. When only one word fits a skeleton, the tip says so. Cracked words pile up in the case file under the controls, each with the points it earned.
- **Win the case** by solving all 10 words; **Endless Shift** keeps dealing words until your hearts run out; **Daily Case** deals the same words to everyone, every day.

## Controls

Keyboard: A E I O U to fill a blank · Backspace to undo · Enter to check · H for a hint · Esc to quit. Mouse / touch: click tiles and vowel buttons — fully playable without a keyboard.

## The wordplay at its heart

Most word games show you the letters and ask for the word. This one shows you the word with its vowels stolen and asks for the *letters* — the guess is not "what word is this" but "which vowels does this skeleton hide". A 4-letter skeleton like `_R_N` is a coin flip between several answers; a 9-letter one is a deduction puzzle. Words get longer and the clock tighter as the case goes on, and the 861-word built-in list (4–9 letters) means no two cases play alike.

## Play it

Serve `game/` with any static server and open `index.html` — no install, no network, no build step:

```
node serve.ts   # then open http://localhost:8080
```

## Files

- `game/index.html` — the page: title/how-to, play, and end screens
- `game/style.css` — the detective-noir theme
- `game/src/words.js` — the 861-word list, grouped by length, plus the picker and the Informant's Tip (words sharing a consonant skeleton)
- `game/src/random.js` — seeded RNG (mulberry32) for the Daily Case
- `game/src/engine.js` — the rules: rounds, timer, hearts, streaks, scoring, hints, the case-file log
- `game/src/render.js` — tiles, HUD, feedback, the Informant's Tip line, the case-file strip, end screen
- `game/src/input.js` — keyboard + mouse/touch controls
- `game/src/sound.js` — synthesized WebAudio sounds, no audio files
- `game/src/main.js` — bootstrap, the clock loop, screenshot staging, probe hooks
- `main.ts` — hands `game/` + `screenshots/` in as the entry (writes `dossier.json`)
- `screenshots/` — real renders of the game: title, mid-game, mid-case (case file populated), win, lose
