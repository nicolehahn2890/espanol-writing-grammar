# Español Akademie

Eine Web-App zum Lernen der spanischen Grammatik von **A1 bis C2** für Deutschsprachige. Zu jedem Thema gibt es einen **Lehrtext mit Deutsch-Vergleich** und Aufgaben in **neun Spielformen**. Die App merkt sich jede Aufgabe einzeln und fragt sie mit wachsendem Abstand wieder ab.

> Reines HTML/CSS/JS, kein Build, keine Abhängigkeiten, keine Anfragen an fremde Server. Der Fortschritt liegt lokal im Browser.

## Benutzung

Live: https://nicolehahn2890.github.io/espanol-writing-grammar/ — oder `index.html` lokal im Browser öffnen. Auf dem iPhone: in Safari öffnen → Teilen → „Zum Home-Bildschirm".

## So lernt man damit

- **„Weiter"-Knopf** auf der Startseite: wählt selbst den sinnvollsten nächsten Schritt — fällige Wiederholung, angefangenes Thema oder neues Thema.
- **Runden mit 8 Aufgaben**, von leicht (erkennen) über mittel (Lücke tippen) bis schwer (umformen, übersetzen).
- **Wiederholung mit Abstand:** Jede Aufgabe liegt in einem von 5 Fächern. Richtig → ein Fach höher und später wieder dran (nach 1, 3, 7, 16, 35 Tagen). Falsch → zurück in Fach 1, am Ende der Runde noch einmal und morgen wieder.
- **Wiederholen** mischt fällige Aufgaben aus allen Themen. **Schwächen-Training** holt gezielt frühere Fehler zurück.
- **Stufen-Prüfung** je Niveau: 20 gemischte Aufgaben ohne Hilfen, ab 80 % bestanden.
- **Kompetenzkarte:** jedes Thema ein Kästchen — offen, wackelig (rot), im Aufbau (gelb), sicher (grün).
- **Wochenziel** statt strenger Tages-Serie (Standard: 4 Tage pro Woche; ein Tag zählt ab 5 Aufgaben). **Abzeichen** gibt es nur für echte Lernerfolge.
- **Hell oder Dunkel:** folgt dem Gerät oder lässt sich in den Einstellungen fest einstellen.
- **Akzente:** Tasten für á é í ó ú ü ñ ¿ ¡ unter jedem Eingabefeld. Ein fehlender Akzent zählt als richtig, wird aber angemerkt (in den Einstellungen auf „streng" umstellbar). `ñ` ist immer Pflicht.

## Die neun Aufgabentypen

Auswahl · Sortieren in Eimer · Zuordnen · Lücke · Lückentext/Mini-Dialog · Satzbau · **Fehlerjagd** · Umformen · Übersetzen DE→ES

## Inhalt

- **150 Themen, rund 4.500 Aufgaben:** je 25 Themen pro Stufe von A1 bis C2, 26–32 Aufgaben pro Thema, ausgerichtet am Lehrplan des Instituto Cervantes.
- Gelehrt wird der Standard aus Spanien. Getippte Antworten lassen gängige richtige Varianten zu (z. B. lateinamerikanischer Zeitgebrauch, beide Subjuntivo-Formen auf -ra/-se). Ab C1 fragen Aufgaben ausdrücklich nach der Norm, wo Norm und Alltagssprache auseinandergehen.

Aktuelle Zahlen: `node tests/validate-content.mjs`

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Gerüst der Seiten, lädt alles Weitere |
| `css/akademie.css` | Design-System „Pixel, aber lesbar" (auch Vorlage für den Español Trainer) |
| `js/content-api.js` | Register für Inhalte (`AK.add`) |
| `js/engine.js` | Lernlogik: Fächer, Antwortprüfung, Runden, Wochenziel, Abzeichen |
| `js/app.js` | Oberfläche |
| `content/*.js` | Themen: Lehrtext + Aufgaben, eine oder mehrere Dateien pro Stufe |
| `fonts/`, `assets/` | Schriften (lokal) und Bilder |
| `tests/` | Inhalts-Prüfer, Logik-Tests, Klick-Test, Durchspiel-Test |
| `scripts/make-icon.py` | erzeugt das Home-Bildschirm-Icon |

## Entwicklung

- Inhalte schreiben: [`CONTENT-GUIDE.md`](./CONTENT-GUIDE.md)
- Architektur und Design-Regeln: [`ESPANOL-AKADEMIE-SKILL.md`](./ESPANOL-AKADEMIE-SKILL.md)

Alle Änderungen gehen direkt auf den `main`-Branch — keine weiteren Branches.

Vor jedem Commit:

```bash
node tests/validate-content.mjs
```

```bash
node tests/engine.test.mjs
```

```bash
node tests/smoke.mjs
```

Nach neuen oder geänderten Aufgaben zusätzlich (spielt jede Aufgabe in der App mit ihrer Musterlösung durch, dauert einige Minuten):

```bash
node tests/play-all.mjs
```

Nach Änderungen an CSS/JS/Inhalten die Versionsnummer `?v=N` in `index.html` erhöhen, damit Browser die neuen Dateien laden.

Schriften: Atkinson Hyperlegible, Jersey 20, Press Start 2P — alle unter der SIL Open Font License.
