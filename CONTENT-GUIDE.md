# Inhalte schreiben — Español Akademie

Zielgruppe: **deutsche Muttersprachler**. Erklärungen auf Deutsch (Du-Form), alle Beispiele auf Spanisch (Spanien-Standard, `vosotros` inklusive) mit korrekten Akzenten und `¿ ¡`.

Jede Datei in `content/` registriert Themen:

```js
AK.add('A1', [
  {
    id: 'a1_ser',                 // klein, eindeutig, nie wieder ändern (Fortschritt hängt daran)
    name: 'El verbo ser',         // spanischer Titel
    de: 'Das Verb „sein" (ser)',  // deutscher Untertitel
    desc: 'Identität, Herkunft, Beruf',   // eine Zeile für die Karte
    area: 'verbo',                // Bereich, siehe Liste unten
    article: `…HTML…`,            // Lehrtext
    items: [ …Aufgaben… ],        // 26–30 Stück
  },
]);
```

`area` (auch Standard-Fehleretikett): `verbo`, `tiempos` (Zeiten), `modo` (Subjuntivo/Imperativ), `ser-estar`, `pronombres`, `articulo`, `sustantivo-adjetivo`, `preposiciones`, `sintaxis` (Satzbau/Wortstellung), `conectores`, `ortografia`, `lexico`.

## Lehrtext (`article`)

2.000–3.500 Zeichen HTML, als Template-String. Erlaubte Bausteine — sonst nichts:

- `<h3>` Abschnitt · `<p>` · `<ul><li>` · `<b>` Schlüsselform · `<span class="es">spanisch</span>`
- `<table><thead><tr><th>…</th></tr></thead><tbody>…</tbody></table>` (Formtabellen)
- `<div class="ex">Beispiel — Übersetzung</div>` · `<div class="tip"><b>Tipp:</b> …</div>`
- `<div class="de"><b>Anders als im Deutschen:</b> …</div>` — **Pflicht, mindestens einmal**: der typische Fehler deutscher Lerner bei diesem Thema.

Aufbau: 1. Wofür brauche ich das? 2. Bildung (Tabelle) 3. Gebrauch mit Beispielen 4. Deutsch-Vergleich 5. Stolperfallen. Einfache Sprache, kurze Sätze, keine Linguistik-Fachwörter ohne Erklärung.

## Aufgaben (`items`)

Jede Aufgabe hat `type`, `explain` (1–2 Sätze: **warum** ist das richtig — die Regel, nicht nur die Lösung) und optional `tag` (Fehleretikett, wenn es vom `area` des Themas abweicht, z. B. `'ser-estar'`).

| type | Felder | Bedeutung |
|---|---|---|
| `mc` | `q`, `choices` (3–4), `correct` (Index) | Auswahl. Falsche Optionen müssen plausible Fehler sein. |
| `bucket` | `q`, `buckets` (2–3 Namen), `entries` `[[text, bucketIndex], …]` (4–6) | In Eimer sortieren (ser/estar, el/la …). |
| `pairs` | `q`, `pairs` `[[links, rechts], …]` (4–5, alle Werte eindeutig) | Zuordnen. |
| `fill` | `q` mit genau einem `___`, `answer`, optional `hint` | Eine Lücke tippen. |
| `cloze` | `q` mit `{1}`, `{2}` … (2–4 Lücken, Zeilenumbruch `\n` erlaubt), `answer` als Array | Mini-Dialog oder Kurztext mit mehreren Lücken. |
| `sort` | `words` (Array), `answer`, optional `q` (deutsche Bedeutung) | Wörter ordnen. `words` ergibt zusammengesetzt genau `answer`. |
| `error` | `q` (Satz mit **genau einem** Fehler), `bad` (das falsche Wort, exakt wie im Satz, ein Wort ohne Satzzeichen), `answer` (Korrektur dieses Worts) | Fehlerjagd: falsches Wort antippen, richtig tippen. |
| `transform` | `instr` (Auftrag auf Deutsch), `q` (Ausgangssatz), `answer` | Satz umformen. |
| `translate` | `q` (deutscher Satz), `answer`, optional `hint` | Übersetzen DE→ES. |

Regeln:

- **Antworten:** Alternativen mit `|` trennen (`'Soy de Berlín|Yo soy de Berlín'`). Bei `translate`/`transform` **alle** gängigen richtigen Varianten angeben (mit/ohne Subjektpronomen, Wortstellung, Synonyme). Die erste Variante wird als Lösung gezeigt. Satzzeichen und Groß-/Kleinschreibung werden beim Prüfen ignoriert; fehlende Akzente zählen als richtig, werden aber angemerkt — also immer korrekt mit Akzenten schreiben.
- **Nichts verraten:** `q` und `hint` dürfen die Regel nicht vorsagen (falsch: „(Ort)" oder „Ort → estar"). Erlaubt in `q`: Grundform in Klammern `(tener)` oder Person `(nosotros)`. `hint` nur als Vokabelhilfe (`'Fenster = la ventana'`).
- **Eindeutigkeit:** Jede Lücke hat genau eine sinnvolle Lösung (oder alle sind als Alternativen angegeben). Kontext ergänzen, bis das stimmt.
- **Mischung pro Thema (26–30 Aufgaben):** ca. 6 `mc`, 2 `bucket`/`pairs`, 6 `fill`, 3 `cloze`, 2 `sort`, 3 `error`, 3 `transform`, 4 `translate`. Wo ein Typ nicht passt, durch einen anderen ersetzen.
- **Fehlerjagd und Übersetzung als Interferenzfallen:** typische Fehler deutscher Lerner einbauen (*Soy 20 años*, *Estoy profesora*, wörtliche Präpositionen).
- **Wortschatz** passend zum Niveau; nur Grammatik verwenden, die bis zu diesem Thema schon dran war.
- Sätze natürlich und alltagsnah, keine Wiederholung desselben Satzes in mehreren Aufgaben.

## Prüfen

```bash
node tests/validate-content.mjs
```

Der Prüfer meldet Formfehler (fehlende Felder, `sort`-Wörter passen nicht, `bad` nicht im Satz, Lückenzahl …). Sprachliche Richtigkeit prüft er nicht.
