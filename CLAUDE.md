# CLAUDE.md

A course in Persian for Radin (age 9): computer basics, Scratch, electric circuits, AI, money. 30-minute sessions, twice a week. Dad sits beside him; Radin does the work himself. After each session they post the result in a family **Bale** group.
Live: https://mahditilab.github.io/radin-computer-club/ (GitHub Pages, `main` branch root).

## Rules

- **Edit content only in `build.py`.** The HTML files are generated: run `python3 build.py`, then commit both `build.py` and the generated HTML.
- All text a child reads is Persian, right-to-left, in short and friendly sentences. Use Persian digits through `fa()`.
- In Scratch, "costume" is **«شکلک»**, never «لباس».
- The Persian Scratch menu and block names here were written from memory. When the family reports the real wording, update it everywhere it appears.
- No frameworks or build tools. Plain Python, CSS and JavaScript.
- Check pages at 375px width: there must be no horizontal scrolling.
- After the family says a session was taught, bump `DONE` in `build.py`.

## Change loop

1. Edit `build.py`, `style.css` or `app.js`.
2. Run `python3 build.py`.
3. Preview with `python3 -m http.server 8766` and check desktop and phone widths.
4. Commit and push to `main`.
5. After about a minute, check the live page with `curl`, adding `?x=n` to skip the cache.

The CSS/JS links carry a `?v=` stamp (an md5 of `app.js` and `style.css`), so browsers fetch new files after every change.

## build.py map

- `S`: the list of session dicts (title, phase, goal, prep, steps, box, words, homework, bale_extra, links, and optionally fig, games, screen, guide, fixes, check). Sessions 9–20 come from `*SCRATCH`; sessions 27–34 are built with `ai(...)`, 35–40 with `money(...)`, 21–26 with `elec(...)` (reordered by one `S[20:] = ...` line), and added with `S += [...]` (after `flow` and `LABS`, because they use them). They carry their own `fig` and `games`.
- Parts on the main page come from consecutive `phase` values.
- `FIGS` and `LABS` map a session number to `(title, html)` for its pictures and labs.
- Scratch helpers:
  - `scratch(...)` builds a session dict with the fixed 5-row 30-minute plan and a ⭐ challenge box.
  - `blocks((cls, text, indent), ...)` draws a script figure; `b(cls, text)` draws one inline block. Colour classes: `ev` events, `mo` motion, `lo` looks, `ct` control, `sn` sound, `se` sensing, `op` operators, `va` variables.
  - `SCRATCH_SCREEN` is an HTML mock of the Scratch editor (shown on session 9).
  - Session 9 uses `GUIDE_9`, `FIXES_9` and `CHECK_9`. Sessions 10–20 take theirs from the `EXTRA` dict, using the helpers `OPEN`, `SAVE`, `NEW`, `TEST` and `DUP`.
- `extra_sections(s)` renders the screen map, the guide (`ol.guide`, one checkbox per step), the fixes (`dl.fixes`) and the end-of-session questions.

## app.js

Each lab is a small component that starts from its class name (`.sorter`, `.star-game`, `.typing`, `.lab-*`). Use `say(el, text, ok)` for feedback: `ok` = 1 shows green, `"bad"` shows red.

The keyboard (`KB_ROWS`, `makeKb`) follows the Windows US and legacy Windows Persian layouts. `codeOf(e)` falls back to `e.key` when `e.code` is empty.

## Electricity track (21–26)

- Every session must work **on screen alone**; the real-parts steps (marked 🔧, on-screen ones 🖥️) are optional and done with Dad.
- Safety on every page through `safe()`: 2×AA batteries (3 V) only, never mains, button or lithium batteries, never an LED without a resistor.
- The lab is `circuit(title, mode, note)` in `build.py` and `.lab-circuit` in `app.js`. `solveCircuit` does real nodal analysis on a 4×3 grid; missions per mode are in `MODES`.
- There is no course certificate (removed on request). A micro:bit follow-up was left for later.

## AI track (27–34)

- **Main principle: AI is a coach, not an answer machine.** Radin thinks first and writes his own ideas, then asks AI for questions and hints, then improves and chooses himself. Never write a step where AI gives him the solution before he has tried.
- Radin trains a model himself (28–31) before he uses a chatbot (32–33); 34 is his own project.
- Outside tools: Quick, Draw!, Teachable Machine, Machine Learning for Kids. The steps for 30–31 follow the site's own rock-paper-scissors worksheet (dated 2021). None of the steps has been clicked through on the live sites, so fix the wording when the family reports a difference.
- Webcam rule: hands and toys only, no faces. Chatbots: Dad's account, Dad types.
- Every guide has a fallback for when a site doesn't open.

## Money track (35–40)

- One running story: Radin designs a small business (38) and runs it for the family on market day (40). He makes the decisions; Dad only asks questions.
- Amounts are in **toman** through `T(n)`; in JS use `toman(n)`. Prices are examples and go out of date, so every page tells Dad to use today's prices.
- No stocks, crypto or loans.

## Status

- Sessions 1–14 are taught; session 15 is next.
- Each Scratch guide opens the project saved in the previous lesson:

| Sessions | Project file |
|---|---|
| 10 | «داستان من» |
| 11 | «کیبورد» |
| 12 | «حرکت نرم» |
| 13–14 | «ماز» |
| 15–19 | «سیب‌گیری» |
| 20 | Radin's own game |
