// Klick-Test im Browser (Playwright).  Aufruf: node tests/smoke.mjs [--shots ordner]
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = 'file://' + path.join(root, 'index.html');
const shotDir = process.argv.includes('--shots') ? process.argv[process.argv.indexOf('--shots') + 1] : null;
const fail = []; const check = (c, m) => { if (!c) { fail.push(m); console.log('  ✗ ' + m); } else console.log('  ✓ ' + m); };

const browser = await chromium.launch();
async function run(scheme) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(url); await p.waitForTimeout(300);
  const shot = async n => { if (shotDir) await p.screenshot({ path: path.join(shotDir, `${scheme}-${n}.png`), fullPage: true }); };
  console.log(`\n[${scheme}]`);
  check(await p.locator('#next-card .btn-primary').isVisible(), 'Startseite zeigt den Weiter-Knopf');
  check(await p.locator('#map .map-row').count() === 6, 'Kompetenzkarte hat 6 Stufen');
  check(await p.evaluate(() => getComputedStyle(document.body).fontFamily.includes('Atkinson')), 'Leseschrift ist Atkinson Hyperlegible');
  await shot('1-home');
  await p.click('#next-card .btn-primary');
  check(await p.locator('#screen-lesson.active').count() === 1, 'Weiter öffnet die erste Lektion');
  check((await p.locator('#l-article').innerText()).length > 300, 'Lehrtext wird angezeigt');
  await shot('2-lesson');
  await p.click('#l-bar .btn-primary');
  check(await p.locator('#screen-exercise.active').count() === 1, 'Üben startet eine Runde');

  // Runde durchspielen: jede Aufgabe mit der richtigen Lösung beantworten (eine absichtlich falsch)
  const seen = new Set(); let guard = 0, wrongDone = false;
  while (await p.locator('#screen-exercise.active').count() && guard++ < 40) {
    const info = await p.evaluate(() => { const s = window.__ses(); const it = s.queue[s.idx].item; return JSON.parse(JSON.stringify(it)); });
    seen.add(info.type);
    if (!seen.has('shot-' + info.type)) { seen.add('shot-' + info.type); await shot('3-' + info.type); }
    const first = (s) => String(s).split('|')[0];
    const makeWrong = !wrongDone && ['fill', 'translate', 'transform'].includes(info.type);
    switch (info.type) {
      case 'mc': await p.click(`.choice-btn[data-i="${info.correct}"]`); break;
      case 'bucket': for (let i = 0; i < info.entries.length; i++) await p.locator(`.bucket-row[data-i="${i}"] .chip`).nth(info.entries[i][1]).click(); break;
      case 'pairs': for (const [l, r] of info.pairs) { await p.locator('.pairs .chip', { hasText: new RegExp('^' + l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); await p.locator('.pairs .chip:not(.done)', { hasText: new RegExp('^' + r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).last().click(); } break;
      case 'sort': {
        const norm = s => s.toLowerCase().replace(/[¡¿!?.,;:"']/g, '').trim();
        let rest = norm(first(info.answer)); const words = info.words.slice();
        while (rest.length && words.length) { const k = words.findIndex(w => rest.startsWith(norm(w)) && (rest.length === norm(w).length || rest[norm(w).length] === ' ')); if (k < 0) break; const w = words.splice(k, 1)[0]; rest = rest.slice(norm(w).length).trim(); await p.locator('.chips.pool .chip:not(.used)', { hasText: new RegExp('^' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); }
        break; }
      case 'cloze': for (let i = 0; i < info.answer.length; i++) await p.locator('.gap').nth(i).fill(first(info.answer[i])); break;
      case 'error': await p.locator('.err-sentence .chip').filter({ hasText: info.bad }).first().click(); await p.fill('.ex-input', first(info.answer)); break;
      default: await p.fill('.ex-input', makeWrong ? 'xxx' : first(info.answer));
    }
    if (makeWrong) wrongDone = true;
    if (info.type !== 'pairs') await p.click('#ex-check');
    await p.waitForSelector('#ex-fb.show');
    const good = await p.locator('#ex-fb.ok').count() === 1;
    if (!good && !makeWrong) check(false, `Aufgabe (${info.type}) mit Musterlösung als falsch gewertet: ${JSON.stringify(info.q || info.answer).slice(0, 70)}`);
    if (makeWrong) { check(!good, 'Falsche Antwort wird als falsch gewertet und erklärt'); await shot('4-feedback-wrong'); }
    await p.click('#ex-next');
  }
  check(await p.locator('#screen-results.active').count() === 1, 'Ergebnis-Seite erscheint');
  check(/7 \/ 8|8 \/ 8/.test(await p.locator('#r-score').innerText()), 'Ergebnis zählt richtig: ' + await p.locator('#r-score').innerText());
  await shot('5-results');
  await p.click('#r-actions .btn:not(.btn-primary)');
  check(/Weiter im Thema|Heute üben/i.test(await p.locator('#next-card').innerText()), 'Startseite kennt den nächsten Schritt');
  await p.reload(); await p.waitForTimeout(200);
  check(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('espanol_akademie_v2')).items).length) >= 8, 'Fortschritt übersteht Neuladen');
  await shot('6-home-after');
  await p.click('#map .map-row >> nth=2'); check(await p.locator('#card-grid .card').count() > 3, 'Stufen-Seite zeigt Themenkarten'); await shot('7-level');
  await p.click('#exam-card'); check(await p.locator('#screen-exercise.active').count() === 1, 'Stufen-Prüfung startet');
  p.once('dialog', d => d.accept()); await p.click('#btn-back');
  // Lückentext: Cursor steht im ersten Feld, Akzent-Tasten schreiben dort hinein
  await p.evaluate(() => AKUI.startSession('custom', [AKE.allItems().find(i => i.type === 'cloze')]));
  await p.waitForTimeout(150);
  await p.keyboard.type('a'); await p.locator('.accents button').first().click();
  check(await p.locator('.gap').first().inputValue() === 'aá', 'Lückentext: Cursor im ersten Feld, Akzent-Taste schreibt hinein');
  await p.click('#btn-back');
  await p.click('#logo'); await p.click('#btn-settings'); check(await p.locator('#set-level .btn').count() === 6, 'Einstellungen laden'); await shot('8-settings');
  await p.click('#set-theme .btn >> nth=' + (scheme === 'dark' ? 1 : 2));
  check(await p.evaluate(() => document.documentElement.dataset.theme) === (scheme === 'dark' ? 'light' : 'dark'), 'Umschalter Hell/Dunkel übersteuert die Geräte-Einstellung');
  await p.click('#set-theme .btn >> nth=0');
  check(errs.length === 0, 'Keine Skript-Fehler' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  await ctx.close();
}
await run('light'); await run('dark');
await browser.close();
if (fail.length) { console.log(`\n${fail.length} FEHLER`); process.exit(1); }
console.log('\nAlle Klick-Tests bestanden.');
