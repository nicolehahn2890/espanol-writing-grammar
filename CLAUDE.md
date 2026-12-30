# Español Akademie

Spanisch-Grammatik A1–C2 für Deutschsprachige. Web-App ohne Build: `index.html` + `css/` + `js/` + `content/`. Live über GitHub Pages: https://nicolehahn2890.github.io/espanol-writing-grammar/

## Git-Regeln (WICHTIG)

- **Immer direkt auf `main` committen und pushen.** `main` ist die Live-Version.
- **Niemals Branches anlegen oder liegen lassen**, keine Pull Requests — außer es wird ausdrücklich verlangt.

## Wo steht was

- Architektur, Lernlogik, Design-Regeln: `ESPANOL-AKADEMIE-SKILL.md`
- Inhalte schreiben (Schema, Regeln je Stufe): `CONTENT-GUIDE.md`
- Überblick für Menschen: `README.md`
- Schwester-App mit demselben Design: Repo `espanol-trainer` (Konjugationen, eine einzige `index.html`). Design-Änderungen in `css/akademie.css` dort nachziehen.

## Vor jedem Commit

```bash
node tests/validate-content.mjs && node tests/engine.test.mjs && node tests/smoke.mjs
```

Nach Änderungen an Aufgaben oder an der Aufgaben-Oberfläche zusätzlich `node tests/play-all.mjs` (dauert rund 10 Minuten; einzelne Stufe: `node tests/play-all.mjs B1`).

Nach jeder Änderung an CSS, JS oder Inhalten die Versionsnummer `?v=N` in `index.html` an **allen** Stellen erhöhen, sonst zeigen Browser alte Dateien.

## Sprache

- Oberfläche und Erklärungen: Deutsch, Du-Form, einfache Sprache.
- Spanisch muss exakt stimmen (Akzente, ¿ ¡). Spanien-Standard, gängige Varianten in getippten Antworten zulassen.
- Aufgabentexte sind reiner Text (kein HTML); nur der Lehrtext (`article`) ist HTML mit den Bausteinen aus dem Guide.
