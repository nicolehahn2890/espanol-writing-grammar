---
name: espanol-akademie
description: Build and maintain the Español Akademie — a no-build Spanish grammar learning web app (A1–C2) for German speakers. Topics with teaching texts and nine exercise types, per-item spaced repetition (5 boxes), mixed review, level exams, weekly goal. Pure HTML/CSS/JS, localStorage, no network calls.
---

# Español Akademie Skill

## What this is
A Spanish grammar academy for German native speakers (UI in German, examples in Spanish). No build step, no dependencies, no network calls (fonts are self-hosted). State lives in `localStorage`.

## Files
- `index.html` — screen skeletons (`home`, `level`, `lesson`, `exercise`, `results`, `settings`) and the ordered list of `<script>` tags. **The order of the content script tags is the order of the topics.** Bump `?v=N` on all tags after changes (cache busting).
- `css/akademie.css` — the design system (tokens + components).
- `js/content-api.js` — `AK.add(level, topics)`, `AK.TOPICS`, `AK.byId`, `AK.LEVELS`. Assigns each item a stable id `topicId:hash(type+question+answer)`, so reordering or inserting items never loses progress; editing an item's question/answer resets only that item.
- `js/engine.js` — `AKE`: all learning logic, no DOM. Testable in Node.
- `js/app.js` — UI only. One renderer per exercise type in `RENDER`, input collection in `collect`, marking + feedback in `submit`. User-visible text is always set via `textContent`/`el()`; only the teaching text (`article`) is HTML. Back navigation uses `navStack` (`show`/`goBack`). Enter checks/advances from anywhere in an exercise (key repeat ignored).
- `content/*.js` — topics, three files per level (`a1-1.js` … `c2-3.js`). Schema and writing rules: `CONTENT-GUIDE.md` (binding).
- `CLAUDE.md` — short working rules for sessions (branch policy, tests, where things live).
- `tests/validate-content.mjs` (form checks on all content), `tests/engine.test.mjs` (logic), `tests/smoke.mjs` (Playwright click-through in light + dark, answers every item of a round with its model solution), `tests/play-all.mjs` (plays every single item in the real UI; run after content changes).

## Learning logic (`js/engine.js`)
- **State** `AKE.S` under key `espanol_akademie_v2`: `{v:2, items:{[itemId]:{b,d,n,w}}, days:{[dayNo]:{n,c}}, goal, level, badges, exams, strict, fixed}`. `b` box 0–5, `d` due day number (local days since 1970), `n` answers, `w` wrong answers. Old keys (`espanol_trainer_v1`, `espanol_v2`) are not migrated because every exercise changed; `hadLegacy` only triggers a one-line notice. Everything read from storage or from a backup file passes through `AKE.clean()` (drops malformed entries, clamps boxes, validates `goal`/`level`); an import is validated before the current state is replaced. The app also starts when `localStorage` is not accessible (progress is then not kept).
- **Boxes:** correct and due → box+1, next due after `INTERVAL` = 1/3/7/16/35 days. Correct but not due → unchanged (no farming). Wrong → box 1, due tomorrow; the UI also re-queues the item once at the end of the round (the retry is not recorded).
- **Sessions** (`AKE.session(kind,arg)`, 8 items): `topic` (up to 4 due, then unseen in a 3/3/2 ladder over stage 1 recognise → 2 type a gap → 3 transform/translate), `review` (due items of all topics, spread so topics alternate), `weak` (items with errors and box ≤ 2), `exam` (20 items of a level from as many topics as possible, mixed 6/8/6 over the three stages, no `pairs`, no hints, no retry, pass ≥ 80 %).
- **`nextStep()`** drives the single "Weiter" button: ≥3 due → review; otherwise level by level, beginning at the chosen start level: a topic in progress (≥3 items seen, some unseen) → continue; else the next new topic (fewer than 3 items seen, so stray exam items do not count as started) → lesson; when nothing is left, remaining dues.
- **Answer check** (`matchText`): alternatives separated by `|`; case and punctuation ignored; missing vowel accents count as correct but are flagged (`accent:true`) unless `S.strict`; `ñ` is always required; input is NFC-normalised, typographic quotes are ignored.
- **Topic colour** (`topicStats`): `none` (nothing seen), `strong` (≥80 % seen and mean box ≥2.5), `weak` (≥40 % of seen items are in box ≤1 with errors), else `grow`.
- **Weekly goal:** a day is active from 5 answers; `S.goal` days per week (Mon–Sun); streak counts weeks. No hearts, no leagues, no XP. **Badges** only for learning milestones (`AKE.BADGES`).

## Exercise types
`mc`, `bucket`, `pairs` (stage 1) · `fill`, `cloze`, `sort`, `error` (stage 2) · `transform`, `translate` (stage 3). Fields: see `CONTENT-GUIDE.md`. To add a type: `STAGE` in engine, `check()` case, `RENDER`/`collect`/marking in app, rule in the validator, row in the guide.

## Content status
- All six levels A1–C2: rewritten (25 topics each, 26–32 items, all nine types, German-contrast box in every teaching text). Topic selection follows the Plan Curricular del Instituto Cervantes (grammar inventories A1–A2, B1–B2, C1–C2), with common course-book placements where they differ (e.g. `ir a` + infinitive already in A1). Spain standard is taught; typed answers accept common correct variants (Latin American tense use, leísmo `le` for a male person, both -ra/-se subjunctive forms).
- From C1 on, items ask for the norm explicitly («normgerecht», «in gepflegter Schriftsprache») where norm and usage differ; regional variants are never called wrong. No topic is flagged `legacy` any more (the validator still knows the flag and would apply relaxed rules).
- Not built: a dedicated timeline exercise type for the past tenses (currently covered by `bucket` and story `cloze`).

## Design system "Pixel, aber lesbar" (`css/akademie.css`)
Shared with the Español Trainer (which inlines the same tokens in its single `index.html`).
1. **The pixel look comes from shape, not from the reading font:** 3px ink outlines, hard offset shadows without blur, square corners, stepped motion (`steps()`), pastel-rainbow surfaces, confetti tile background.
2. **Three fonts with fixed roles** (self-hosted in `fonts/`): `--font-body` Atkinson Hyperlegible for everything that is read or typed (teaching text, questions, choices, inputs, tables, Spanish headings via `lang="es"`); `--font-display` Jersey 20 for German UI headings and buttons (single weight 400 — never set bold); `--font-pixel` Press Start 2P only for tiny accents (tags, counters). Do not bring back Pixelify Sans: its C/G/Z glyphs read as O/8/2.
3. **Contrast:** all text ≥ 4.5:1. Pastel colours are surfaces only. Coloured text uses `--rose-ink`, `--ok-ink`, `--err-ink`. Text on pastel surfaces uses `--on-accent` (dark in both modes, because `--ink` turns light in dark mode).
4. **Light + dark** through the same tokens. The inline script in `<head>` sets `data-theme` on `<html>` (auto = `prefers-color-scheme`, or fixed light/dark from `localStorage.espanol_theme`; the Español Trainer uses the same key, so the choice carries over within one browser — home-screen apps on iOS keep separate storage, there each app is set on its own); dark styles hang on `:root[data-theme="dark"]`, never on media queries; dark mode uses `assets/bg-tile-dark.png` (same confetti, stronger alpha). Free-standing text over the pattern sits in a small outlined box (`.sec-intro`, `.legend`).
5. Status colours of the competence map via `.st-none/.st-weak/.st-grow/.st-strong` (`--st`).
- Responsive: one `@media(max-width:600px)` block; tables with ≥4 columns scroll sideways, narrower ones wrap. `openLesson` wraps every table in `.table-wrap`.

## Home-screen icon
`apple-touch-icon.png` (180×180, same as `assets/icon-180.png`): pixel-art "Ñ" on solid lavender, generated by `python3 scripts/make-icon.py` (36×36 grid, nearest-neighbour ×5). Bump `?v=N` on the icon links when it changes.

## Conventions
- German UI labels (Du), Spanish examples with correct accents, plain language.
- No frameworks, no network calls, no build.
- Run the tests before committing (see README); after content changes also `tests/play-all.mjs`.
- Known limits: accent-only differences cannot be tested in typed answers (by design); language correctness of the ~4,500 items was spot-checked, not fully proofread.
- **Branch policy: commit and push to `main` only. Never create or leave other branches** (explicit instruction of the owner).
