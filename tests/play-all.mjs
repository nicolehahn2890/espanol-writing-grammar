// Spielt JEDE Aufgabe einmal in der echten Oberfläche mit ihrer Musterlösung durch.
// Findet Aufgaben, die sich nicht lösen lassen (z. B. Satzbau-Chips, Fehlerjagd-Wort).  Aufruf: node tests/play-all.mjs [A1,A2]
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const levels = (process.argv[2] || 'A1,A2,B1,B2,C1,C2').split(',');
const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('file://' + path.join(root, 'index.html'));
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = s => new RegExp('^' + esc(s) + '$');
const first = s => String(s).split('|')[0];
const norm = s => s.toLowerCase().replace(/[¡¿!?.,;:"'«»()…]/g, ' ').replace(/[—–-]/g, ' ').replace(/\s+/g, ' ').trim();
const bad = []; let n = 0;
const topics = await p.evaluate(ls => ls.flatMap(l => AK.TOPICS[l].map(t => t.id)), levels);
for (const tid of topics) {
  await p.evaluate(id => { AKE.reset(); AKUI.startSession('custom', AK.byId[id].items); }, tid);
  const count = await p.evaluate(id => AK.byId[id].items.length, tid);
  for (let k = 0; k < count; k++) {
    const it = await p.evaluate(() => { const s = window.__ses(); return JSON.parse(JSON.stringify(s.queue[s.idx].item)); });
    n++;
    try {
      switch (it.type) {
        case 'mc': await p.click(`.choice-btn[data-i="${it.correct}"]`); break;
        case 'bucket': for (let i = 0; i < it.entries.length; i++) await p.locator(`.bucket-row[data-i="${i}"] .chip`).nth(it.entries[i][1]).click(); break;
        case 'pairs': for (let i = 0; i < it.pairs.length; i++) { await p.locator('.pairs .chip:nth-child(odd)').nth(i).click(); await p.locator('.pairs .chip:nth-child(even)', { hasText: exact(it.pairs[i][1]) }).click(); } break;
        case 'sort': {
          let rest = norm(first(it.answer)); const words = it.words.slice();
          while (rest.length && words.length) {
            const ks = words.map((w, i) => [norm(w), i]).filter(([w]) => w && (rest === w || rest.startsWith(w + ' '))).sort((a, b) => b[0].length - a[0].length);
            if (!ks.length) throw new Error('Chips ergeben die Lösung nicht');
            const w = words.splice(ks[0][1], 1)[0]; rest = rest.slice(norm(w).length).trim();
            await p.locator('.chips.pool .chip:not(.used)', { hasText: exact(w) }).first().click();
          }
          break; }
        case 'cloze': for (let i = 0; i < it.answer.length; i++) await p.locator('.gap').nth(i).fill(first(it.answer[i])); break;
        case 'error': {
          const idx = it.q.split(/\s+/).findIndex(t => t.replace(/^[¡¿"«(]+|[.,;:!?"»)]+$/g, '') === it.bad);
          await p.locator('.err-sentence .chip').nth(idx).click(); await p.fill('.ex-input', first(it.answer)); break; }
        default: await p.fill('.ex-input', first(it.answer));
      }
      if (it.type !== 'pairs') await p.click('#ex-check', { timeout: 3000 });
      await p.waitForSelector('#ex-fb.show', { timeout: 3000 });
      if (await p.locator('#ex-fb.ok').count() !== 1) throw new Error('Musterlösung als falsch gewertet');
    } catch (e) { bad.push(`${tid} (${it.type}) ${JSON.stringify(it.q || it.answer).slice(0, 70)} — ${e.message.split('\n')[0]}`); if (!(await p.locator('#ex-fb.show').count())) await p.click('#ex-skip'); }
    await p.click('#ex-next');
  }
}
await browser.close();
console.log(`${n} Aufgaben in ${topics.length} Themen durchgespielt.`);
if (errs.length) console.log('Skript-Fehler:', [...new Set(errs)].slice(0, 5).join(' | '));
if (bad.length || errs.length) { console.log(`\n${bad.length} PROBLEME:\n` + bad.join('\n')); process.exit(1); }
console.log('Alle Aufgaben sind mit ihrer Musterlösung lösbar.');
