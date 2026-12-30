/* Español Akademie — Lernlogik (ohne Oberfläche, in Node testbar).
   Wiederholung mit Abstand (5 Fächer), Antwortprüfung, Sitzungen, Wochenziel, Abzeichen. */
(function (root) {
  const AK = root.AK || (typeof require !== 'undefined' ? require('./content-api.js') : null);
  const LS = 'espanol_akademie_v2';
  const OLD_KEYS = ['espanol_trainer_v1', 'espanol_v2'];
  /* Fach → Tage bis zur nächsten Abfrage */
  const INTERVAL = { 1: 1, 2: 3, 3: 7, 4: 16, 5: 35 };
  const SESSION_SIZE = 8;
  const STAGE = { mc: 1, bucket: 1, pairs: 1, fill: 2, cloze: 2, sort: 2, error: 2, transform: 3, translate: 3 };
  const TYPED = { fill: 1, cloze: 1, error: 1, transform: 1, translate: 1 };

  const fresh = () => ({ v: 2, items: {}, days: {}, goal: 4, level: 'A1', badges: {}, exams: {}, strict: false, fixed: 0 });
  let S = fresh();
  let store = null;
  let nowFn = () => new Date();

  const E = {
    LS, INTERVAL, SESSION_SIZE, STAGE, TYPED,
    get S() { return S; },
    /* ---------- Zeit ---------- */
    setNow(fn) { nowFn = fn; },
    today() { const d = nowFn(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); },
    weekday(day) { return ((day + 3) % 7 + 7) % 7; },          // 0 = Montag
    weekStart(day) { return day - E.weekday(day); },

    /* ---------- Speichern ---------- */
    load(storage) {
      /* Der Zugriff auf localStorage kann selbst eine Ausnahme werfen (z. B. Safari mit blockierten Websitedaten) */
      try { store = storage || (typeof localStorage !== 'undefined' ? localStorage : null); } catch (e) { store = null; }
      S = fresh();
      try {
        const raw = store && store.getItem(LS);
        if (raw) S = E.clean(JSON.parse(raw));
        else if (store) {
          for (const k of OLD_KEYS) {                           // alte Version: nur merken, dass es sie gab
            if (store.getItem(k)) { S.hadLegacy = true; break; }
          }
        }
      } catch (e) { console.warn('load', e); }
      S = E.clean(S);
      return S;
    },
    /* Macht aus beliebigen gespeicherten oder importierten Daten einen gültigen Stand */
    clean(d) {
      const s = Object.assign(fresh(), d && typeof d === 'object' ? d : {});
      for (const k of ['items', 'days', 'badges', 'exams']) if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {};
      for (const [id, x] of Object.entries(s.items)) {
        if (!x || typeof x !== 'object' || !Number.isFinite(x.b) || !Number.isFinite(x.d)) { delete s.items[id]; continue; }
        x.b = Math.max(0, Math.min(5, Math.round(x.b))); x.n = Number.isFinite(x.n) ? x.n : 1; x.w = Number.isFinite(x.w) ? x.w : 0;
      }
      for (const [day, x] of Object.entries(s.days)) if (!x || !Number.isFinite(x.n) || !Number.isFinite(x.c)) delete s.days[day];
      if (![3, 4, 5, 7].includes(s.goal)) s.goal = 4;
      if (!AK.LEVELS[s.level]) s.level = 'A1';
      s.strict = s.strict === true; s.fixed = Number.isFinite(s.fixed) ? s.fixed : 0; s.v = 2;
      return s;
    },
    save() { try { store && store.setItem(LS, JSON.stringify(S)); } catch (e) { console.warn('save', e); } },
    reset() { S = fresh(); E.save(); },
    exportData() { return JSON.stringify(S); },
    importData(text) {
      const d = JSON.parse(text);
      if (!d || typeof d !== 'object' || d.v !== 2 || !d.items || typeof d.items !== 'object' || Array.isArray(d.items)) throw new Error('Keine gültige Sicherung.');
      const next = E.clean(d);            // erst prüfen und bereinigen, dann den alten Stand ersetzen
      delete next.hadLegacy;
      S = next; E.save();
    },

    /* ---------- Antwortprüfung ---------- */
    norm(s) {
      return String(s || '').normalize('NFC').toLowerCase().replace(/[¡¿!?.,;:"'«»()\u2026\u2018\u2019\u201c\u201d\u201e]/g, ' ').replace(/[—–-]/g, ' ').replace(/%/g, ' % ').replace(/\s+/g, ' ').trim();
    },
    stripAccents(s) {
      return s.replace(/[áà]/g, 'a').replace(/[éè]/g, 'e').replace(/[íì]/g, 'i').replace(/[óò]/g, 'o').replace(/[úùü]/g, 'u');
    },
    /* Vergleicht Eingabe mit „a|b|c". Ergebnis: {ok, accent, shown} */
    matchText(input, spec) {
      const alts = String(spec).split('|').map(a => a.trim()).filter(Boolean);
      const u = E.norm(input);
      for (const a of alts) if (E.norm(a) === u) return { ok: true, accent: false, shown: a };
      const us = E.stripAccents(u);
      for (const a of alts) if (E.stripAccents(E.norm(a)) === us) return { ok: !S.strict, accent: true, shown: a };
      return { ok: false, accent: false, shown: alts[0] };
    },
    /* input je Typ: mc → Index · bucket → [Index je Eintrag] · pairs → Fehlversuche (Zahl)
       fill/transform/translate → Text · cloze → [Texte] · sort → [Wörter] · error → {word, text} */
    check(item, input) {
      switch (item.type) {
        case 'mc':
          return { ok: input === item.correct, solution: item.choices[item.correct] };
        case 'bucket': {
          const marks = item.entries.map((e, i) => input[i] === e[1]);
          return { ok: marks.every(Boolean), marks, solution: item.entries.map(e => e[0] + ' → ' + item.buckets[e[1]]).join(' · ') };
        }
        case 'pairs':
          return { ok: input === 0, solution: item.pairs.map(p => p[0] + ' – ' + p[1]).join(' · ') };
        case 'sort': {
          const r = E.matchText(input.join(' '), item.answer);
          return { ok: r.ok || r.accent, solution: r.shown };
        }
        case 'cloze': {
          const rs = item.answer.map((a, i) => E.matchText(input[i] || '', a));
          return { ok: rs.every(r => r.ok), accent: rs.some(r => r.accent), marks: rs.map(r => r.ok), solution: rs.map(r => r.shown).join(' · ') };
        }
        case 'error': {
          const hit = input.word === item.bad;
          let r = E.matchText(input.text || '', item.answer);
          if (E.norm(input.text || '') === E.norm(item.bad)) r = { ok: false, accent: false, shown: r.shown };   // das falsche Wort einfach abgetippt
          return { ok: hit && r.ok, accent: hit && r.accent, hit, solution: item.bad + ' → ' + r.shown };
        }
        default: {                                              // fill, transform, translate
          const r = E.matchText(input, item.answer);
          return { ok: r.ok, accent: r.accent, solution: r.shown };
        }
      }
    },

    /* ---------- Wiederholung mit Abstand ---------- */
    st(id) { return S.items[id]; },
    isDue(id, day) { const s = S.items[id]; return !!s && s.d <= (day == null ? E.today() : day); },
    record(item, ok) {
      const day = E.today();
      let s = S.items[item.id];
      const isNew = !s;
      if (!s) s = S.items[item.id] = { b: 0, d: day, n: 0, w: 0 };
      const due = isNew || s.d <= day;
      const before = s.b;
      s.n++;
      if (ok) {
        if (due) { s.b = Math.min(5, s.b + 1); s.d = day + INTERVAL[s.b]; }
        if (s.w > 0 && before < 3 && s.b >= 3) S.fixed = (S.fixed || 0) + 1;   // früherer Fehler jetzt sicher
      } else { s.w++; s.b = 1; s.d = day + 1; }
      const dl = S.days[day] || (S.days[day] = { n: 0, c: 0 });
      dl.n++; if (ok) dl.c++;
      E.save();
      return { before, after: s.b, isNew, due };
    },

    /* ---------- Auswertung ---------- */
    allItems(level) {
      const out = [];
      for (const [lvl, topics] of Object.entries(AK.TOPICS)) if (!level || lvl === level) for (const t of topics) out.push(...t.items);
      return out;
    },
    topicStats(id) {
      const t = AK.byId[id], day = E.today();
      let seen = 0, sum = 0, due = 0, low = 0, safe = 0;
      for (const it of t.items) {
        const s = S.items[it.id]; if (!s) continue;
        seen++; sum += s.b; if (s.d <= day) due++; if (s.b <= 1 && s.w > 0) low++; if (s.b >= 3) safe++;
      }
      const total = t.items.length, mean = total ? sum / total : 0;
      let color = 'none';
      if (seen > 0) {
        if (seen / total >= 0.8 && mean >= 2.5) color = 'strong';
        else if (seen >= 4 && low / seen >= 0.4) color = 'weak';
        else color = 'grow';
      }
      return { total, seen, unseen: total - seen, due, low, safe, mean, pips: Math.min(5, Math.floor(mean + 0.001)), color, pct: total ? Math.round(seen / total * 100) : 0 };
    },
    levelStats(level) {
      const c = { none: 0, weak: 0, grow: 0, strong: 0 };
      for (const t of AK.TOPICS[level]) c[E.topicStats(t.id).color]++;
      return Object.assign(c, { total: AK.TOPICS[level].length });
    },
    dueItems() { const day = E.today(); return E.allItems().filter(it => S.items[it.id] && S.items[it.id].d <= day); },
    weakItems() { return E.allItems().filter(it => { const s = S.items[it.id]; return s && s.w > 0 && s.b <= 2; }); },
    /* Fehler-Etiketten: wo liegen die Schwächen? */
    weakTags() {
      const m = {};
      for (const it of E.weakItems()) { const tag = it.tag || AK.byId[it.topic].area || 'lexico'; m[tag] = (m[tag] || 0) + 1; }
      return Object.entries(m).sort((a, b) => b[1] - a[1]);
    },
    totals() {
      let seen = 0, safe = 0, n = 0, c = 0;
      for (const it of E.allItems()) { const s = S.items[it.id]; if (!s) continue; seen++; if (s.b >= 4) safe++; }   // nur Aufgaben, die es noch gibt
      for (const d of Object.values(S.days)) { n += d.n; c += d.c; }
      return { seen, safe, answers: n, acc: n ? Math.round(c / n * 100) : null };
    },

    /* ---------- Sitzungen ---------- */
    shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; },
    session(kind, arg) {
      const day = E.today(), size = SESSION_SIZE;
      if (kind === 'review') {
        const due = E.dueItems().sort((a, b) => S.items[a.id].d - S.items[b.id].d).slice(0, size);
        return E.spread(due);
      }
      if (kind === 'weak') {
        let pool = E.weakItems();
        if (arg) pool = pool.filter(it => (it.tag || AK.byId[it.topic].area) === arg);
        return E.spread(pool.sort((a, b) => S.items[b.id].w - S.items[a.id].w).slice(0, size));
      }
      if (kind === 'exam') {
        /* 20 Aufgaben aus möglichst vielen Themen, gemischt über alle drei Schwierigkeitsstufen (6 / 8 / 6) */
        const n = 20, out = [], used = new Set();
        const want = E.shuffle([1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3]);
        const pools = AK.TOPICS[arg].map(t => E.shuffle(t.items.filter(it => it.type !== 'pairs'))).filter(p => p.length);
        for (let round = 0; out.length < n && round < 40 && pools.length; round++) {
          for (const p of E.shuffle(pools)) {
            if (out.length >= n) break;
            const st = want[out.length];
            const it = p.find(x => !used.has(x.id) && STAGE[x.type] === st) || p.find(x => !used.has(x.id));
            if (it) { used.add(it.id); out.push(it); }
          }
          if (pools.every(p => p.every(x => used.has(x.id)))) break;
        }
        return E.shuffle(out);
      }
      /* kind === 'topic' */
      const t = AK.byId[arg], q = [];
      const due = E.shuffle(t.items.filter(it => S.items[it.id] && S.items[it.id].d <= day)).slice(0, size / 2);
      q.push(...due);
      const unseen = t.items.filter(it => !S.items[it.id]);
      const byStage = { 1: [], 2: [], 3: [] }; unseen.forEach(it => byStage[STAGE[it.type]].push(it));
      const want = { 1: 3, 2: 3, 3: 2 }, pick = [];
      for (const st of [1, 2, 3]) pick.push(...byStage[st].splice(0, want[st]));
      const rest = [].concat(byStage[1], byStage[2], byStage[3]);
      while (pick.length < size - q.length && rest.length) pick.push(rest.shift());
      pick.sort((a, b) => STAGE[a.type] - STAGE[b.type]);
      q.push(...pick.slice(0, size - q.length));
      if (q.length < size) {
        const have = new Set(q.map(i => i.id));
        const others = E.shuffle(t.items.filter(it => !have.has(it.id))).sort((a, b) => (S.items[a.id] ? S.items[a.id].b : 0) - (S.items[b.id] ? S.items[b.id].b : 0));
        q.push(...others.slice(0, size - q.length));
      }
      return q;
    },
    /* mischt so, dass möglichst nie zwei Aufgaben desselben Themas hintereinander kommen */
    spread(items) {
      const pool = E.shuffle(items), out = [];
      while (pool.length) {
        const last = out.length ? out[out.length - 1].topic : null;
        let i = pool.findIndex(x => x.topic !== last); if (i < 0) i = 0;
        out.push(pool.splice(i, 1)[0]);
      }
      return out;
    },
    /* Der eine „Weiter"-Knopf: was ist jetzt am sinnvollsten? */
    nextStep() {
      const due = E.dueItems().length;
      if (due >= 3) return { kind: 'review', count: due };
      const order = Object.keys(AK.TOPICS), start = Math.max(0, order.indexOf(S.level));
      const seq = order.slice(start).concat(order.slice(0, start));
      /* Stufe für Stufe ab der Start-Stufe: erst ein angefangenes Thema, sonst das nächste neue.
         Einzelne Aufgaben aus einer Stufen-Prüfung (weniger als 3 gesehen) zählen noch nicht als «angefangen». */
      for (const lvl of seq) {
        let inProgress = null, fresh2 = null;
        for (const t of AK.TOPICS[lvl]) {
          const s = E.topicStats(t.id);
          if (!inProgress && s.seen >= 3 && s.unseen > 0) inProgress = t;
          if (!fresh2 && s.seen < 3 && s.unseen > 0) fresh2 = t;
        }
        if (inProgress) return { kind: 'topic', topic: inProgress, cont: true };
        if (fresh2) return { kind: 'lesson', topic: fresh2 };
      }
      if (due > 0) return { kind: 'review', count: due };
      return { kind: 'done' };
    },

    /* ---------- Wochenziel ---------- */
    MIN_PER_DAY: 5,
    dayActive(day) { const d = S.days[day]; return !!d && d.n >= E.MIN_PER_DAY; },
    week(day) {
      day = day == null ? E.today() : day;
      const start = E.weekStart(day), days = [];
      for (let i = 0; i < 7; i++) days.push({ day: start + i, active: E.dayActive(start + i), today: start + i === day, future: start + i > day });
      const count = days.filter(d => d.active).length;
      return { days, count, goal: S.goal, met: count >= S.goal };
    },
    weekStreak() {
      const cur = E.week(); let n = cur.met ? 1 : 0;
      for (let ws = E.weekStart(E.today()) - 7, guard = 0; guard < 520; ws -= 7, guard++) {
        if (E.week(ws).met) n++; else break;
      }
      return n;
    },

    /* ---------- Abzeichen (nur für Lernerfolge) ---------- */
    BADGES: [
      { id: 'start', icon: '★', name: 'Erster Schritt', desc: 'Erste Übungsrunde geschafft', test: x => x.t.answers >= E.SESSION_SIZE },
      { id: 'green1', icon: '◆', name: 'Erstes Thema sicher', desc: 'Ein Thema ist grün', test: x => x.green >= 1 },
      { id: 'green5', icon: '◆', name: 'Fünf Themen sicher', desc: 'Fünf Themen sind grün', test: x => x.green >= 5 },
      { id: 'green20', icon: '◆', name: 'Zwanzig Themen sicher', desc: 'Zwanzig Themen sind grün', test: x => x.green >= 20 },
      { id: 'safe50', icon: '▲', name: '50 Aufgaben sicher', desc: '50 Aufgaben im 4. Fach oder höher', test: x => x.t.safe >= 50 },
      { id: 'safe250', icon: '▲', name: '250 Aufgaben sicher', desc: '250 Aufgaben im 4. Fach oder höher', test: x => x.t.safe >= 250 },
      { id: 'fixed10', icon: '✓', name: '10 Fehler ausgemerzt', desc: 'Zehn frühere Fehler sitzen jetzt', test: x => (S.fixed || 0) >= 10 },
      { id: 'fixed50', icon: '✓', name: '50 Fehler ausgemerzt', desc: 'Fünfzig frühere Fehler sitzen jetzt', test: x => (S.fixed || 0) >= 50 },
      { id: 'week1', icon: '●', name: 'Wochenziel erreicht', desc: 'Zum ersten Mal das Wochenziel geschafft', test: x => x.streak >= 1 },
      { id: 'week4', icon: '●', name: 'Vier Wochen dran', desc: 'Vier Wochen in Folge das Wochenziel geschafft', test: x => x.streak >= 4 },
      ...['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => ({ id: 'exam' + l, icon: l, name: 'Prüfung ' + l + ' bestanden', desc: 'Stufen-Prüfung ' + l + ' mit mindestens 80 %', test: () => !!(S.exams[l] && S.exams[l].passed) })),
    ],
    checkBadges() {
      let green = 0;
      for (const topics of Object.values(AK.TOPICS)) for (const t of topics) if (E.topicStats(t.id).color === 'strong') green++;
      const ctx = { t: E.totals(), green, streak: E.weekStreak() }, got = [];
      for (const b of E.BADGES) if (!S.badges[b.id] && b.test(ctx)) { S.badges[b.id] = E.today(); got.push(b); }
      if (got.length) E.save();
      return got;
    },
    recordExam(level, correct, total) {
      const pct = Math.round(correct / total * 100), x = S.exams[level] || (S.exams[level] = { best: 0 });
      x.best = Math.max(x.best || 0, pct); x.last = pct;
      if (pct >= 80 && !x.passed) x.passed = E.today();
      E.save();
      return { pct, passed: pct >= 80 };
    },
  };
  root.AKE = E;
  if (typeof module !== 'undefined') module.exports = E;
})(typeof window !== 'undefined' ? window : globalThis);
