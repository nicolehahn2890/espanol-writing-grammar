// Tests der Lernlogik.  Aufruf: node tests/engine.test.mjs
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const AK = require(path.join(root, 'js/content-api.js'));
globalThis.AK = AK;
const E = require(path.join(root, 'js/engine.js'));

const mk = (i, type, extra) => Object.assign({ type, q: 'Frage ' + i + ' ___', explain: 'x' }, extra);
const items = n => Array.from({ length: n }, (_, i) => i % 3 === 0 ? mk(i, 'mc', { choices: ['a', 'b', 'c'], correct: 1 }) : i % 3 === 1 ? mk(i, 'fill', { answer: 'está|esta ahí' }) : mk(i, 'translate', { answer: 'El niño come' }));
AK.add('A1', [{ id: 't1', name: 'T1', de: 'd', desc: 'd', area: 'verbo', article: '<p>x</p>', items: items(12) },
              { id: 't2', name: 'T2', de: 'd', desc: 'd', area: 'tiempos', article: '<p>x</p>', items: items(12).map(x => ({ ...x, q: 'B' + x.q })) }]);

const mem = { m: {}, getItem(k) { return this.m[k] ?? null; }, setItem(k, v) { this.m[k] = v; } };
let now = new Date(2026, 11, 28, 9, 0);                       // Montag
E.setNow(() => now); E.load(mem);
const addDays = n => { now = new Date(now.getTime() + n * 864e5); };
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓ ' + name); };

ok('IDs sind stabil und eindeutig', () => {
  const ids = E.allItems().map(i => i.id); assert.equal(new Set(ids).size, ids.length);
});
ok('Prüfung: Alternativen, Satzzeichen, Großschreibung', () => {
  const f = AK.byId.t1.items[1];
  assert.equal(E.check(f, 'está').ok, true);
  assert.equal(E.check(f, 'Esta ahí.').ok, true);
  assert.equal(E.check(f, 'estoy').ok, false);
  assert.equal(E.check({ type: 'translate', answer: 'El 20 % de los alumnos' }, 'el 20% de los alumnos').ok, true);
});
ok('Akzente: fehlend = richtig + Hinweis; ñ bleibt Pflicht; streng = falsch', () => {
  const f = AK.byId.t1.items[1], t = AK.byId.t1.items[2];
  let r = E.check(f, 'esta'); assert.equal(r.ok, true); assert.equal(r.accent, true); assert.equal(r.solution, 'está');
  assert.equal(E.check(t, 'el nino come').ok, false);
  assert.equal(E.check(t, '¡El niño come!').ok, true);
  E.S.strict = true; assert.equal(E.check(f, 'esta').ok, false); E.S.strict = false;
});
ok('Prüfung: bucket, cloze, error, sort, pairs', () => {
  assert.equal(E.check({ type: 'bucket', buckets: ['a', 'b'], entries: [['x', 0], ['y', 1]] }, [0, 1]).ok, true);
  assert.deepEqual(E.check({ type: 'bucket', buckets: ['a', 'b'], entries: [['x', 0], ['y', 1]] }, [0, 0]).marks, [true, false]);
  assert.equal(E.check({ type: 'cloze', q: '{1} {2}', answer: ['eres', 'Soy|Yo soy'] }, ['eres', 'yo soy']).ok, true);
  assert.equal(E.check({ type: 'cloze', q: '{1} {2}', answer: ['eres', 'Soy'] }, ['eres', 'es']).ok, false);
  const er = { type: 'error', q: 'Yo soy cansada.', bad: 'soy', answer: 'estoy' };
  assert.equal(E.check(er, { word: 'soy', text: 'estoy' }).ok, true);
  assert.equal(E.check(er, { word: 'cansada', text: 'estoy' }).ok, false);
  assert.equal(E.check({ type: 'error', q: '¿Tú hermano vive aquí?', bad: 'Tú', answer: 'Tu' }, { word: 'Tú', text: 'Tú' }).ok, false);
  assert.equal(E.check({ type: 'error', q: '¿Tú hermano vive aquí?', bad: 'Tú', answer: 'Tu' }, { word: 'Tú', text: 'tu' }).ok, true);
  assert.equal(E.check({ type: 'sort', words: ['el café', 'está', 'bueno'], answer: 'El café está bueno' }, ['el café', 'está', 'bueno']).ok, true);
  assert.equal(E.check({ type: 'pairs', pairs: [['a', 'b']] }, 0).ok, true);
  assert.equal(E.check({ type: 'pairs', pairs: [['a', 'b']] }, 2).ok, false);
});
ok('Erste Runde: 8 neue Aufgaben, leicht → schwer', () => {
  const s = E.session('topic', 't1'); assert.equal(s.length, 8);
  const st = s.map(i => E.STAGE[i.type]); assert.deepEqual(st, st.slice().sort());
  assert.ok(st.includes(1) && st.includes(2) && st.includes(3));
});
ok('Fächer: richtig → +1 mit Abstand, falsch → Fach 1 morgen', () => {
  const [a, b] = AK.byId.t1.items;
  E.record(a, true); assert.equal(E.st(a.id).b, 1); assert.equal(E.st(a.id).d, E.today() + 1);
  E.record(a, true); assert.equal(E.st(a.id).b, 1, 'nicht fällig → kein Aufstieg (kein Punkte-Sammeln)');
  E.record(b, false); assert.equal(E.st(b.id).b, 1); assert.equal(E.st(b.id).w, 1);
  assert.equal(E.dueItems().length, 0);
  addDays(1); assert.equal(E.dueItems().length, 2);
  E.record(a, true); assert.equal(E.st(a.id).b, 2); assert.equal(E.st(a.id).d, E.today() + 3);
});
ok('Wiederholung mischt Themen, Schwächen-Training findet Fehler', () => {
  for (const it of AK.byId.t2.items.slice(0, 4)) E.record(it, true);
  addDays(1);
  const r = E.session('review'); assert.ok(r.length >= 4);
  assert.ok(new Set(r.map(i => i.topic)).size === 2);
  assert.equal(E.session('weak').length, 1);
  assert.equal(E.weakTags()[0][0], 'verbo');
});
ok('Weiter-Knopf: fällig → Wiederholen, sonst Thema fortsetzen, sonst neues Thema', () => {
  assert.equal(E.nextStep().kind, 'review');
  for (const it of E.dueItems()) E.record(it, true);
  assert.equal(E.nextStep().kind, 'topic');
});
ok('Themenfarbe und Wochenziel', () => {
  assert.equal(E.topicStats('t1').color, 'grow');
  for (let d = 0; d < 40; d++) { for (const it of AK.byId.t1.items) if (!E.st(it.id) || E.isDue(it.id)) E.record(it, true); addDays(1); }
  assert.equal(E.topicStats('t1').color, 'strong');
  const w = E.week(); assert.equal(w.days.length, 7); assert.ok(w.count >= 0 && w.count <= 7);
  assert.ok(E.checkBadges().some(b => b.id === 'green1'));
});
ok('Prüfung und Sicherung', () => {
  const ex = E.session('exam', 'A1'); assert.equal(ex.length, 20);
  assert.equal(E.recordExam('A1', 17, 20).passed, true);
  const dump = E.exportData(); E.reset(); assert.equal(Object.keys(E.S.items).length, 0);
  E.importData(dump); assert.ok(Object.keys(E.S.items).length > 10);
  assert.throws(() => E.importData('{"v":1}'));
});
ok('Prüfung mischt alle drei Schwierigkeitsstufen', () => {
  const st = E.session('exam', 'A1').map(i => E.STAGE[i.type]);
  assert.ok(st.includes(1) && st.includes(2) && st.includes(3), 'Stufen: ' + st.join(''));
});
ok('Weiter-Knopf beachtet die Start-Stufe, auch nach einer Prüfung auf anderer Stufe', () => {
  AK.add('B1', [{ id: 'tb', name: 'TB', de: 'd', desc: 'd', area: 'verbo', article: '<p>x</p>', items: items(12).map(x => ({ ...x, q: 'C' + x.q })) }]);
  E.reset(); E.S.level = 'B1';
  E.record(AK.byId.t1.items[0], true); E.record(AK.byId.t2.items[0], true);      // wie nach einer A1-Prüfung
  const s = E.nextStep(); assert.equal(s.kind, 'lesson'); assert.equal(s.topic.id, 'tb');
});
ok('Kaputte oder präparierte Sicherungen richten keinen Schaden an', () => {
  E.reset(); E.record(AK.byId.t1.items[0], true);
  assert.throws(() => E.importData('{"v":2,"items":null}'));
  assert.equal(Object.keys(E.S.items).length, 1, 'alter Stand bleibt nach abgelehntem Import');
  E.importData('{"v":2,"items":{"x":{"b":99,"d":1},"y":"kaputt"},"days":null,"goal":"<img>","level":"Z9"}');
  assert.equal(E.S.goal, 4); assert.equal(E.S.level, 'A1'); assert.deepEqual(E.S.days, {}); assert.equal(E.S.items.x.b, 5); assert.equal(E.S.items.y, undefined);
  assert.equal(E.totals().seen, 0, 'Aufgaben, die es nicht mehr gibt, zählen nicht mit');
});
ok('Zerlegte Akzente (NFD) und typografische Zeichen werden erkannt', () => {
  assert.equal(E.matchText('esta\u0301', 'está').accent, false); assert.equal(E.matchText('esta\u0301', 'está').ok, true);
  assert.equal(E.matchText('\u201cHola\u201d', 'hola').ok, true);
});
console.log(`\n${n} Tests bestanden.`);
