// Prüft alle Inhalte in content/ auf Formfehler.  Aufruf: node tests/validate-content.mjs [--files=a1-1.js,b2-3.js]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const AK = require(path.join(root, 'js/content-api.js'));
globalThis.AK = AK;

const only = process.argv.find(a => a.startsWith('--files='));
const files = (only ? only.slice(8).split(',') : fs.readdirSync(path.join(root, 'content')).filter(f => f.endsWith('.js')).sort());
const errors = [], warns = [];
for (const f of files) {
  try { new Function('AK', fs.readFileSync(path.join(root, 'content', f), 'utf8'))(AK); }
  catch (e) { errors.push(`${f}: lädt nicht — ${e.message}`); }
}

const AREAS = ['verbo', 'tiempos', 'modo', 'ser-estar', 'pronombres', 'articulo', 'sustantivo-adjetivo', 'preposiciones', 'sintaxis', 'conectores', 'ortografia', 'lexico'];
const TYPES = ['mc', 'bucket', 'pairs', 'fill', 'cloze', 'sort', 'error', 'transform', 'translate'];
const ALLOWED_TAGS = /<\/?(h3|p|ul|li|b|i|span|table|thead|tbody|tr|th|td|div|br)(\s+(class="(es|ex|tip|de)"|(row|col)span="\d"))?\s*\/?>/g;
const norm = s => s.toLowerCase().replace(/[¡¿!?.,;:"'«»()—–…-]/g, ' ').replace(/\s+/g, ' ').trim();
const str = v => typeof v === 'string' && v.trim().length > 0;
const dupe = a => new Set(a).size !== a.length;

let nTopics = 0, nItems = 0; const typeCount = {};
for (const [lvl, topics] of Object.entries(AK.TOPICS)) {
  for (const t of topics) {
    nTopics++;
    const legacy = !!t.legacy;               // mildere Regeln für Altbestand — aktuell hat kein Thema dieses Kennzeichen
    const E = m => errors.push(`${t.id}: ${m}`), W = m => warns.push(`${t.id}: ${m}`);
    if (!/^[a-z0-9_]+$/i.test(t.id)) E('id-Format');
    for (const k of ['name', 'de', 'desc', 'article']) if (!str(t[k])) E(`Feld ${k} fehlt`);
    if (!legacy && !AREAS.includes(t.area)) E(`area ungültig: ${t.area}`);
    const art = t.article || '';
    const leftover = art.replace(ALLOWED_TAGS, '').match(/<[^>]*>/g);
    if (leftover) E('Lehrtext: unerlaubte Tags ' + [...new Set(leftover)].slice(0, 4).join(' '));
    for (const tag of ['div', 'table', 'ul', 'p', 'h3', 'span', 'b', 'tr', 'td', 'th', 'li']) {
      const o = (art.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length, c = (art.match(new RegExp(`</${tag}>`, 'g')) || []).length;
      if (o !== c) E(`Lehrtext: <${tag}> ${o}× geöffnet, ${c}× geschlossen`);
    }
    if (!legacy) {
      const len = art.replace(/<[^>]+>/g, '').length;
      if (len < 1500) E(`Lehrtext zu kurz (${len} Zeichen)`);
      if (!/class="de"/.test(art)) E('Lehrtext: Deutsch-Vergleich (div.de) fehlt');
      if ((t.items || []).length < 26) E(`nur ${(t.items || []).length} Aufgaben (mind. 26)`);
      const kinds = new Set((t.items || []).map(i => i.type));
      if (kinds.size < 6) W(`nur ${kinds.size} Aufgabentypen`);
    }
    const qs = [];
    (t.items || []).forEach((it, i) => {
      nItems++; typeCount[it.type] = (typeCount[it.type] || 0) + 1;
      const P = m => E(`#${i + 1} (${it.type}) ${m} — ${JSON.stringify(it.q || it.answer || '').slice(0, 60)}`);
      if (!TYPES.includes(it.type)) return P('unbekannter Typ');
      /* Aufgabentexte werden als reiner Text angezeigt: HTML würde sichtbar bleiben */
      for (const v of [it.q, it.explain, it.hint, it.instr, ...(it.choices || []), ...(it.words || [])]) if (typeof v === 'string' && /<\/?[a-z][^>]*>/i.test(v)) P('HTML im Aufgabentext');
      if (it.hint && ['fill', 'translate', 'transform'].includes(it.type)) { const a0 = norm(String(it.answer).split('|')[0]); if (a0.length > 3 && norm(it.hint).includes(a0)) P('hint enthält die Lösung'); }
      if (!str(it.explain)) P('explain fehlt');
      if (it.tag && !AREAS.includes(it.tag)) P('tag ungültig: ' + it.tag);
      qs.push(it.type + '|' + (it.q || '') + '|' + (it.words || []).join(' '));
      const alts = a => String(a).split('|').map(x => x.trim());
      const needAnswer = () => { if (!str(it.answer)) P('answer fehlt'); else if (alts(it.answer).some(a => !a)) P('leere Alternative'); };
      switch (it.type) {
        case 'mc':
          if (!str(it.q)) P('q fehlt');
          if (!Array.isArray(it.choices) || it.choices.length < 3 || it.choices.length > 4) P('choices: 3–4 nötig');
          else { if (dupe(it.choices.map(norm))) P('choices doppelt'); if (!(Number.isInteger(it.correct) && it.correct >= 0 && it.correct < it.choices.length)) P('correct ungültig'); }
          break;
        case 'bucket':
          if (!str(it.q)) P('q fehlt');
          if (!Array.isArray(it.buckets) || it.buckets.length < 2 || it.buckets.length > 3) P('buckets: 2–3 nötig');
          else if (!Array.isArray(it.entries) || it.entries.length < 4 || it.entries.length > 6) P('entries: 4–6 nötig');
          else {
            if (it.entries.some(e => !Array.isArray(e) || !str(e[0]) || !(e[1] >= 0 && e[1] < it.buckets.length))) P('entries fehlerhaft');
            if (new Set(it.entries.map(e => e[1])).size < 2) P('alle Einträge im selben Eimer');
            if (dupe(it.entries.map(e => e[0]))) P('entries doppelt');
          }
          break;
        case 'pairs':
          if (!str(it.q)) P('q fehlt');
          if (!Array.isArray(it.pairs) || it.pairs.length < 4 || it.pairs.length > 5) P('pairs: 4–5 nötig');
          else if (it.pairs.some(p => !Array.isArray(p) || !str(p[0]) || !str(p[1]))) P('pairs fehlerhaft');
          else if (dupe(it.pairs.map(p => norm(p[0]))) || dupe(it.pairs.map(p => norm(p[1])))) P('pairs: Werte nicht eindeutig');
          break;
        case 'fill':
          needAnswer();
          if (!str(it.q)) P('q fehlt');
          else if (!legacy && (it.q.match(/_{3,}/g) || []).length !== 1) P('q braucht genau ein ___');
          break;
        case 'cloze': {
          if (!str(it.q)) { P('q fehlt'); break; }
          const gaps = (it.q.match(/\{\d\}/g) || []);
          if (!Array.isArray(it.answer)) { P('answer muss Array sein'); break; }
          if (gaps.length < 2 || gaps.length > 4) P('2–4 Lücken nötig');
          if (gaps.length !== it.answer.length) P(`Lücken (${gaps.length}) ≠ Antworten (${it.answer.length})`);
          gaps.forEach((g, k) => { if (g !== `{${k + 1}}`) P('Lücken nicht fortlaufend nummeriert'); });
          if (it.answer.some(a => !str(a))) P('leere Antwort');
          break;
        }
        case 'sort': {
          needAnswer();
          if (!Array.isArray(it.words) || it.words.length < 3) { P('words fehlt'); break; }
          const w = norm(it.words.join(' ')).split(' ').sort().join(' ');
          for (const a of alts(it.answer || '')) if (norm(a).split(' ').sort().join(' ') !== w) P(`words passen nicht zu answer „${a}"`);
          break;
        }
        case 'error': {
          needAnswer();
          if (!str(it.q) || !str(it.bad)) { P('q/bad fehlt'); break; }
          if (/\s/.test(it.bad.trim())) P('bad muss ein einzelnes Wort sein');
          const toks = it.q.split(/\s+/).map(x => x.replace(/^[¡¿"«(]+|[.,;:!?"»)]+$/g, ''));
          const hits = toks.filter(x => x === it.bad).length;
          if (hits !== 1) P(`bad „${it.bad}" kommt ${hits}× im Satz vor (genau 1× nötig)`);
          if (alts(it.answer || '').some(a => norm(a) === norm(it.bad))) P('answer = bad');
          break;
        }
        case 'transform':
          needAnswer();
          if (!str(it.q) || !str(it.instr)) P('q/instr fehlt');
          break;
        case 'translate':
          needAnswer();
          if (!str(it.q)) P('q fehlt');
          break;
      }
      if (!legacy) {
        const hint = (it.hint || '');
        if (/→|->/.test(hint)) P('hint verrät die Regel (→)');
      }
    });
    if (dupe(qs)) W('doppelte Aufgaben: ' + qs.filter((q, i) => qs.indexOf(q) !== i).slice(0, 2).join(' / '));
  }
}
const perLevel = Object.entries(AK.TOPICS).map(([l, t]) => `${l}:${t.length}/${t.reduce((s, x) => s + (x.items || []).length, 0)}`).join('  ');
console.log(`${nTopics} Themen, ${nItems} Aufgaben  (Themen/Aufgaben je Stufe: ${perLevel})`);
console.log('Typen:', JSON.stringify(typeCount));
if (warns.length) console.log(`\n${warns.length} Hinweise:\n` + warns.join('\n'));
if (errors.length) { console.log(`\n${errors.length} FEHLER:\n` + errors.join('\n')); process.exit(1); }
console.log('\nOK — keine Formfehler.');
