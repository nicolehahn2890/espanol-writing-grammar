/* Español Akademie — Oberfläche. Daten: AK (content-api.js), Logik: AKE (engine.js). */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const E = AKE, LV = AK.LEVELS;
  const ACCENTS = ['--rose', '--teal', '--purple', '--orange', '--blue', '--green', '--pink'];
  const TYPE_LABEL = { mc: 'Auswahl', bucket: 'Sortieren', pairs: 'Zuordnen', fill: 'Lücke', cloze: 'Lückentext', sort: 'Satzbau', error: 'Fehlerjagd', transform: 'Umformen', translate: 'Übersetzen' };
  const TYPE_INSTR = {
    mc: 'Wähle die richtige Antwort.', bucket: 'Ordne jeden Eintrag zu.', pairs: 'Tippe erst links, dann das passende Feld rechts.',
    fill: 'Setze die richtige Form ein.', cloze: 'Fülle alle Lücken.', sort: 'Bring die Wörter in die richtige Reihenfolge.',
    error: 'Ein Wort ist falsch. Tippe es an und schreibe es richtig.', transform: '', translate: 'Übersetze ins Spanische.',
  };
  const AREA_LABEL = { verbo: 'Verben', tiempos: 'Zeiten', modo: 'Modus', 'ser-estar': 'ser / estar', pronombres: 'Pronomen', articulo: 'Artikel', 'sustantivo-adjetivo': 'Nomen & Adjektive', preposiciones: 'Präpositionen', sintaxis: 'Satzbau', conectores: 'Konnektoren', ortografia: 'Schreibung', lexico: 'Wortschatz' };
  const DAY_NAMES = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  let currentLevel = 'A1', currentTopic = null, ses = null, lastFocus = null, navStack = [];
  const accentOf = t => { const i = AK.TOPICS[t.level].indexOf(t), li = Object.keys(LV).indexOf(t.level); return 'var(' + ACCENTS[(li + i) % ACCENTS.length] + ')'; };
  const numOf = t => String(AK.TOPICS[t.level].indexOf(t) + 1).padStart(2, '0');

  /* ---------------- Navigation ---------------- */
  function show(name, opts) {
    const cur = document.querySelector('.screen.active');
    const curName = cur ? cur.id.replace('screen-', '') : 'home';
    if (!(opts && opts.back) && curName !== name && curName !== 'exercise' && curName !== 'results') navStack.push(curName);
    if (name === 'home') navStack = [];
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $('screen-' + name).classList.add('active');
    $('btn-back').classList.toggle('hidden', name === 'home');
    $('btn-settings').classList.toggle('hidden', name === 'exercise');
    window.scrollTo(0, 0);
    if (name === 'home') renderHome();
    else if (name === 'level') renderLevel();
    else if (name === 'lesson') renderLesson();
    else if (name === 'settings') renderSettings();
  }
  function goBack() {
    const cur = document.querySelector('.screen.active').id.replace('screen-', '');
    if (cur === 'exercise' && ses && ses.idx > 0 && ses.idx < ses.queue.length && !confirm('Runde abbrechen? Bereits beantwortete Aufgaben bleiben gespeichert.')) return;
    let target;
    if ((cur === 'exercise' || cur === 'results') && ses && ses.kind === 'topic') {
      target = 'lesson'; if (navStack[navStack.length - 1] === 'lesson') navStack.pop();
    } else target = navStack.pop() || 'home';
    while (target === cur && navStack.length) target = navStack.pop();   // nie auf denselben Bildschirm «zurück»
    if (target === cur) target = 'home';
    show(target, { back: true });
  }

  /* ---------------- Start ---------------- */
  function renderHome() {
    const step = E.nextStep(), tot = E.totals(), nc = $('next-card');
    nc.innerHTML = '';
    const kicker = el('div', 'px kicker'), h = el('h1'), p = el('p'), b = el('button', 'btn btn-primary btn-big');
    if (step.kind === 'review') {
      kicker.textContent = 'Heute üben'; h.textContent = step.count + (step.count === 1 ? ' Aufgabe ist' : ' Aufgaben sind') + ' fällig';
      p.textContent = 'Eine gemischte Runde aus allem, was du schon gelernt hast – genau dann, wenn du es fast vergessen hättest.';
      b.textContent = 'Wiederholen ▶'; b.onclick = () => startSession('review');
    } else if (step.kind === 'topic') {
      const s = E.topicStats(step.topic.id);
      kicker.textContent = 'Weiter im Thema · ' + step.topic.level; h.textContent = step.topic.name; h.lang = 'es';
      p.textContent = step.topic.de + ' — noch ' + s.unseen + ' neue Aufgaben.';
      b.textContent = 'Weiter üben ▶'; b.onclick = () => { currentTopic = step.topic; startSession('topic', step.topic.id); };
    } else if (step.kind === 'lesson') {
      kicker.textContent = (tot.seen ? 'Neues Thema · ' : 'Los geht\'s · ') + step.topic.level; h.textContent = step.topic.name; h.lang = 'es';
      p.textContent = step.topic.de + ' — erst kurz lesen, dann 8 Aufgaben.';
      b.textContent = 'Lektion öffnen ▶'; b.onclick = () => openLesson(step.topic.id);
    } else {
      kicker.textContent = 'Alles erledigt'; h.textContent = 'Für heute ist nichts fällig';
      p.textContent = 'Du hast alle Themen begonnen und nichts steht zur Wiederholung an. Schau morgen wieder vorbei oder übe gezielt ein Thema.';
      b.textContent = 'Themen ansehen ▶'; b.onclick = () => { currentLevel = E.S.level; show('level'); };
    }
    nc.append(kicker, h, p, b);
    if (!tot.seen) {
      const pick = el('p', 'muted'); pick.style.fontSize = 'var(--fs-sm)';
      pick.append('Start-Stufe: ');
      const a = el('a', null, E.S.level + ' ändern'); a.href = '#'; a.onclick = e => { e.preventDefault(); show('settings'); };
      pick.append(a, E.S.hadLegacy ? ' · Hinweis: Die Aufgaben wurden komplett erneuert, dein Lernstand beginnt deshalb neu.' : '');
      nc.append(pick);
    }

    /* Woche */
    const w = E.week(), streak = E.weekStreak(), wk = $('week'); wk.innerHTML = '';
    const days = el('div', 'days');
    w.days.forEach((d, i) => { const x = el('div', 'd' + (d.active ? ' on' : '') + (d.today ? ' today' : '') + (d.future ? ' future' : '')); x.append(el('span', null, DAY_NAMES[i]), el('b')); days.append(x); });
    const txt = el('div', 'txt');
    const left = Math.max(0, w.goal - w.count);
    txt.append(el('b', null, w.count + ' von ' + w.goal + ' Tagen'), ' diese Woche' + (w.met ? ' – Wochenziel geschafft!' : left === 1 ? ' – noch 1 Tag bis zum Ziel.' : ' – noch ' + left + ' Tage bis zum Ziel.'));
    if (streak > 1) txt.append(el('br'), streak + ' Wochen in Folge.');
    if (tot.acc != null) txt.append(el('br'), el('span', 'muted', tot.seen + ' Aufgaben gelernt · ' + tot.safe + ' sicher · ' + tot.acc + ' % richtig'));
    wk.append(days, txt);

    /* Modi */
    const modes = $('modes'); modes.innerHTML = '';
    const weak = E.weakItems().length, tags = E.weakTags(), due = E.dueItems().length;
    const mode = (ic, color, title, desc, fn, off) => {
      const m = el('button', 'mode'); m.style.setProperty('--accent', 'var(' + color + ')'); m.disabled = !!off;
      const t = el('div'); t.append(el('h3', null, title), el('p', null, desc));
      m.append(el('div', 'ic', ic), t); m.onclick = fn; modes.append(m);
    };
    mode('↻', '--teal', 'Wiederholen', due ? due + ' fällig – gemischt aus allen Themen' : 'Gerade ist nichts fällig', () => startSession('review'), !due);
    mode('!', '--coral', 'Schwächen-Training', weak ? weak + ' wackelige Aufgaben' + (tags.length ? ' · vor allem ' + (AREA_LABEL[tags[0][0]] || tags[0][0]) : '') : 'Noch keine Fehler gesammelt', () => startSession('weak'), !weak);
    mode('♛', '--yellow', 'Stufen-Prüfung', '20 gemischte Aufgaben ohne Hilfen · ab 80 % bestanden', () => { currentLevel = E.S.level; show('level'); setTimeout(() => { const x = $('exam-card'); if (x) x.scrollIntoView({ block: 'center' }); }, 60); });

    /* Kompetenzkarte */
    const map = $('map'); map.innerHTML = '';
    for (const [lvl, info] of Object.entries(LV)) {
      const row = el('div', 'box map-row'); row.style.setProperty('--accent', info.color);
      row.setAttribute('role', 'button'); row.tabIndex = 0;
      const cells = el('div', 'cells'), ls = E.levelStats(lvl);
      for (const t of AK.TOPICS[lvl]) { const c = el('i', 'st-' + E.topicStats(t.id).color); c.title = t.name; cells.append(c); }
      const meta = el('div', 'meta'); meta.innerHTML = info.name + '<br>' + ls.strong + ' / ' + ls.total + ' sicher';
      row.append(el('div', 'lv', lvl), cells, meta);
      row.onclick = () => { currentLevel = lvl; show('level'); };
      row.onkeydown = e => { if (e.key === 'Enter') row.onclick(); };
      map.append(row);
    }

    /* Abzeichen */
    const bg = $('badges'); bg.innerHTML = '';
    for (const b2 of E.BADGES) {
      const on = !!E.S.badges[b2.id], d = el('div', 'badge' + (on ? '' : ' off')); d.title = b2.desc;
      d.append(el('div', 'ic', b2.icon), el('div', 'nm', b2.name)); bg.append(d);
    }
  }

  /* ---------------- Stufe ---------------- */
  function renderLevel() {
    const lvl = currentLevel, info = LV[lvl], topics = AK.TOPICS[lvl];
    $('screen-level').style.setProperty('--accent', info.color);
    $('lv-title').textContent = lvl + ' — ' + info.name;
    const n = topics.reduce((s, t) => s + t.items.length, 0);
    $('lv-intro').textContent = topics.length + ' Themen · ' + n + ' Aufgaben. Der farbige Streifen zeigt, wie sicher ein Thema sitzt.';
    const grid = $('card-grid'); grid.innerHTML = '';
    topics.forEach(t => {
      const st = E.topicStats(t.id), c = el('button', 'card st-' + st.color); c.style.setProperty('--accent', accentOf(t));
      const top = el('div', 'top'); const h = el('h3', null, t.name); h.lang = 'es'; top.append(el('div', 'num', numOf(t)), h);
      const foot = el('div', 'foot'); const pips = el('span', 'pips'); for (let i = 0; i < 5; i++) pips.append(el('i', i < st.pips ? 'on' : ''));
      foot.append(pips, el('span', null, st.seen ? st.seen + ' / ' + st.total + ' geübt' : st.total + ' Aufgaben'));
      c.append(top, el('div', 'de', t.de), el('div', 'blurb', t.desc || ''), foot);
      if (st.due) { const d = el('span', 'tag due', st.due + ' fällig'); d.style.setProperty('--accent', 'var(--yellow)'); c.append(d); }
      c.onclick = () => openLesson(t.id);
      grid.append(c);
    });
    const ex = E.S.exams[lvl], x = el('button', 'card st-' + (ex && ex.passed ? 'strong' : 'none')); x.id = 'exam-card'; x.style.setProperty('--accent', 'var(--yellow)');
    const top = el('div', 'top'); top.append(el('div', 'num', '♛'), el('h3', null, 'Stufen-Prüfung ' + lvl));
    const foot = el('div', 'foot'); foot.append(el('span', null, ex ? 'Bestes Ergebnis: ' + ex.best + ' %' : 'Noch nicht versucht'), el('span', null, ex && ex.passed ? 'Bestanden ✓' : ''));
    x.append(top, el('div', 'de', '20 gemischte Aufgaben'), el('div', 'blurb', 'Ohne Hilfen und ohne zweite Chance. Ab 80 % ist die Stufe bestanden.'), foot);
    x.onclick = () => startSession('exam', lvl);
    grid.append(x);
  }

  /* ---------------- Lektion ---------------- */
  function openLesson(id) { currentTopic = AK.byId[id]; currentLevel = currentTopic.level; show('lesson'); }
  function renderLesson() {
    const t = currentTopic, st = E.topicStats(t.id), acc = accentOf(t);
    $('screen-lesson').style.setProperty('--accent', acc);
    $('l-num').textContent = numOf(t);
    $('l-lvl').textContent = t.level + ' · ' + (AREA_LABEL[t.area] || LV[t.level].name);
    $('l-title').textContent = t.name; $('l-de').textContent = t.de;
    const bar = $('l-bar'); bar.innerHTML = '';
    const info = el('div', 'info'), pips = el('span', 'pips'); for (let i = 0; i < 5; i++) pips.append(el('i', i < st.pips ? 'on' : ''));
    info.append(pips, ' ', st.seen ? st.seen + ' von ' + st.total + ' Aufgaben geübt' + (st.due ? ' · ' + st.due + ' fällig' : '') : st.total + ' Aufgaben – los geht\'s mit 8 davon');
    const b = el('button', 'btn btn-primary', 'Üben ▶'); b.onclick = () => startSession('topic', t.id);
    bar.append(info, b);
    const art = $('l-article'); art.innerHTML = t.article;
    art.querySelectorAll('table').forEach(tb => { const w = el('div', 'table-wrap'); tb.parentNode.insertBefore(w, tb); w.append(tb); });
    art.querySelectorAll('.es').forEach(s => s.lang = 'es');
    $('l-start2').onclick = () => startSession('topic', t.id);
  }

  /* ---------------- Übungsrunde ---------------- */
  function startSession(kind, arg) {
    const queue = kind === 'custom' ? arg : E.session(kind, arg);   // 'custom' nur für tests/play-all.mjs
    if (!queue.length) { toast('i', 'Nichts zu tun', 'Dafür gibt es gerade keine Aufgaben.'); return; }
    ses = { kind, arg, queue: queue.map(item => ({ item, retry: false })), idx: 0, results: [], first: queue.length };
    if (kind === 'topic') currentTopic = AK.byId[arg];
    show('exercise'); renderItem();
  }
  const SES_LABEL = { review: 'Wiederholen', weak: 'Schwächen-Training', exam: 'Stufen-Prüfung', topic: '' };

  function renderItem() {
    const slot = ses.queue[ses.idx], it = slot.item, topic = AK.byId[it.topic];
    ses.input = null; ses.answered = false;
    $('ex-count').textContent = (ses.idx + 1) + ' / ' + ses.queue.length;
    $('ex-tag').textContent = TYPE_LABEL[it.type];
    $('ex-bar-fill').style.width = (ses.idx / ses.queue.length * 100) + '%';
    $('ex-from').textContent = (SES_LABEL[ses.kind] ? SES_LABEL[ses.kind] + ' · ' : '') + topic.level + ' · ' + topic.name + (slot.retry ? ' · zweiter Versuch' : '');
    $('ex-instr').textContent = it.type === 'transform' ? it.instr : TYPE_INSTR[it.type];
    const q = $('ex-q'); q.textContent = ''; q.lang = it.type === 'translate' ? 'de' : 'es';
    const hint = $('ex-hint'); hint.textContent = (it.hint && ses.kind !== 'exam') ? 'Hilfe: ' + it.hint : ''; hint.classList.toggle('hidden', !hint.textContent);
    const area = $('ex-area'); area.innerHTML = '';
    const fb = $('ex-fb'); fb.className = 'ex-fb'; fb.innerHTML = '';
    lastFocus = null;
    RENDER[it.type](it, q, area);
    const act = $('ex-actions'); act.innerHTML = '';
    if (it.type !== 'pairs') { const c = el('button', 'btn btn-primary', 'Prüfen'); c.id = 'ex-check'; c.onclick = () => submit(false); act.append(c); }
    const dk = el('button', 'btn', 'Weiß ich nicht'); dk.id = 'ex-skip'; dk.onclick = () => submit(true); act.append(dk);
    /* Lückentext: die Eingabefelder stehen in der Frage (#ex-q), nicht im Eingabebereich */
    const first = $('ex-q').querySelector('input') || area.querySelector('input'); if (first) setTimeout(() => first.focus(), 60);
  }

  function textInput(cls, placeholder) {
    const i = el('input', cls); i.type = 'text'; i.placeholder = placeholder || ''; i.lang = 'es';
    i.autocomplete = 'off'; i.setAttribute('autocorrect', 'off'); i.setAttribute('autocapitalize', 'off'); i.spellcheck = false;
    i.onfocus = () => { lastFocus = i; };
    i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (e.repeat) return; ses.answered ? next() : submit(false); } };
    return i;
  }
  function accentBar() {
    const bar = el('div', 'accents');
    for (const ch of ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡']) {
      const b = el('button', null, ch); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-label', ch + ' einfügen');
      b.onmousedown = e => e.preventDefault();
      b.onclick = () => {
        const i = lastFocus || document.querySelector('#ex-q input:not(:disabled), #ex-area input:not(:disabled)'); if (!i || i.disabled) return;
        const s = i.selectionStart ?? i.value.length, e2 = i.selectionEnd ?? i.value.length;
        i.value = i.value.slice(0, s) + ch + i.value.slice(e2); i.focus(); i.setSelectionRange(s + 1, s + 1);
      };
      bar.append(b);
    }
    return bar;
  }

  const RENDER = {
    mc(it, q, area) {
      q.textContent = it.q;
      const order = E.shuffle(it.choices.map((_, i) => i)), box = el('div', 'choices');
      order.forEach((ci, k) => {
        const b = el('button', 'choice-btn'); b.dataset.i = ci; b.lang = 'es';
        b.append(el('span', 'choice-letter', 'ABCD'[k]), el('span', null, it.choices[ci]));
        b.onclick = () => { if (ses.answered) return; ses.input = ci; box.querySelectorAll('.choice-btn').forEach(x => x.classList.toggle('sel', x === b)); };
        box.append(b);
      });
      area.append(box);
    },
    bucket(it, q, area) {
      q.textContent = it.q; q.lang = 'de';
      ses.input = it.entries.map(() => null);
      E.shuffle(it.entries.map((_, i) => i)).forEach(i => {
        const row = el('div', 'bucket-row'); row.dataset.i = i;
        const t = el('div', 't', it.entries[i][0]); t.lang = 'es';
        const opts = el('div', 'opts');
        it.buckets.forEach((name, bi) => {
          const b = el('button', 'chip', name); b.type = 'button';
          b.onclick = () => { if (ses.answered) return; ses.input[i] = bi; opts.querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x === b)); };
          opts.append(b);
        });
        row.append(t, opts); area.append(row);
      });
    },
    pairs(it, q, area) {
      q.textContent = it.q; q.lang = 'de';
      let sel = null, mistakes = 0, done = 0;
      const grid = el('div', 'pairs'), right = E.shuffle(it.pairs.map((_, i) => i));
      it.pairs.forEach((p, k) => {
        const l = el('button', 'chip', p[0]); l.type = 'button'; l.lang = 'es';
        l.onclick = () => { if (ses.answered) return; grid.querySelectorAll('.chip.sel').forEach(x => x.classList.remove('sel')); sel = { i: k, node: l }; l.classList.add('sel'); };
        const ri = right[k], r = el('button', 'chip', it.pairs[ri][1]); r.type = 'button'; r.lang = 'es';
        r.onclick = () => {
          if (ses.answered || !sel) return;
          if (sel.i === ri) { sel.node.classList.remove('sel'); sel.node.classList.add('done'); r.classList.add('done'); sel.node.disabled = r.disabled = true; sel = null; if (++done === it.pairs.length) { ses.input = mistakes; submit(false); } }
          else { mistakes++; r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); setTimeout(() => r.classList.remove('shake'), 350); }
        };
        grid.append(l, r);
      });
      area.append(grid);
    },
    fill(it, q, area) { q.textContent = it.q; area.append(textInput('ex-input', 'Deine Antwort …'), accentBar()); },
    translate(it, q, area) { q.textContent = it.q; area.append(textInput('ex-input', 'Auf Spanisch …'), accentBar()); },
    transform(it, q, area) { q.textContent = it.q; area.append(textInput('ex-input', 'Dein Satz …'), accentBar()); },
    cloze(it, q, area) {
      it.q.split(/(\{\d\})/).forEach(part => {
        const m = part.match(/^\{(\d)\}$/);
        if (m) { const g = textInput('gap'); g.dataset.k = +m[1] - 1; g.setAttribute('aria-label', 'Lücke ' + m[1]);
          /* Breite grob nach der längsten Lösung, damit auch Wortgruppen hineinpassen */
          const len = Math.max(...String(it.answer[+m[1] - 1] || '').split('|').map(a => a.trim().length));
          g.style.width = Math.min(24, Math.max(7, len + 3)) + 'ch'; q.append(g); }
        else q.append(part);
      });
      area.append(accentBar());
    },
    sort(it, q, area) {
      q.textContent = it.q || ''; q.lang = 'de';
      ses.input = [];
      const pool = el('div', 'chips pool'), ans = el('div', 'chips');
      E.shuffle(it.words).forEach(w => {
        const c = el('button', 'chip', w); c.type = 'button'; c.lang = 'es';
        c.onclick = () => {
          if (ses.answered) return;
          c.classList.add('used'); c.disabled = true; const p = el('button', 'chip placed', w); p.type = 'button'; p.lang = 'es';
          const entry = { w }; ses.input.push(entry);
          p.onclick = () => { if (ses.answered) return; ses.input.splice(ses.input.indexOf(entry), 1); p.remove(); c.classList.remove('used'); c.disabled = false; };
          ans.append(p);
        };
        pool.append(c);
      });
      area.append(el('div', 'lbl', 'Wörter:'), pool, el('div', 'lbl', 'Dein Satz (antippen zum Entfernen):'), ans);
    },
    error(it, q, area) {
      ses.input = { word: null, text: '' };
      const sent = el('div', 'err-sentence');
      it.q.split(/\s+/).forEach(tok => {
        const core = tok.replace(/^[¡¿"«(]+|[.,;:!?"»)]+$/g, ''), c = el('button', 'chip', tok); c.type = 'button'; c.lang = 'es';
        c.onclick = () => { if (ses.answered) return; ses.input.word = core; sent.querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x === c)); const i = area.querySelector('input'); i.placeholder = 'Statt „' + core + '" …'; i.focus(); };
        sent.append(c);
      });
      area.append(sent, el('div', 'lbl', 'Richtig wäre:'), textInput('ex-input', 'Erst das falsche Wort antippen'), accentBar());
    },
  };

  function collect(it) {
    const area = $('ex-area');
    switch (it.type) {
      case 'mc': return ses.input;
      case 'bucket': return ses.input.every(v => v != null) ? ses.input : null;
      case 'pairs': return ses.input;
      case 'sort': return ses.input.length ? ses.input.map(x => x.w) : null;
      case 'cloze': { const v = [...$('ex-q').querySelectorAll('.gap')].map(g => g.value.trim()); return v.every(Boolean) ? v : null; }
      case 'error': { const t = area.querySelector('input').value.trim(); return ses.input.word && t ? { word: ses.input.word, text: t } : null; }
      default: { const t = area.querySelector('input').value.trim(); return t || null; }
    }
  }
  const EMPTY = { mc: -1, bucket: [], pairs: 99, sort: [], cloze: [], error: { word: '', text: '' }, fill: '', transform: '', translate: '' };

  function submit(giveUp) {
    if (ses.answered) return;
    const slot = ses.queue[ses.idx], it = slot.item;
    let input = giveUp ? null : collect(it);
    if (!giveUp && input == null) { const c = $('ex-check'); if (c) { c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); } return; }
    if (giveUp) input = EMPTY[it.type];
    const res = E.check(it, input);
    ses.answered = true;
    let move = null;
    if (!slot.retry) { move = E.record(it, res.ok); ses.results.push({ item: it, ok: res.ok, solution: res.solution }); }
    if (!res.ok && !slot.retry && ses.kind !== 'exam') ses.queue.push({ item: it, retry: true });

    /* Markierungen */
    const area = $('ex-area');
    area.querySelectorAll('input').forEach(i => { i.disabled = true; i.classList.add(res.ok ? 'is-ok' : 'is-no'); });
    $('ex-q').querySelectorAll('.gap').forEach((g, k) => { g.disabled = true; g.classList.add(res.marks && res.marks[k] ? 'is-ok' : 'is-no'); });
    if (it.type === 'mc') area.querySelectorAll('.choice-btn').forEach(b => { b.disabled = true; const i = +b.dataset.i; b.classList.remove('sel'); if (i === it.correct) b.classList.add('is-ok'); else if (i === input) b.classList.add('is-no'); });
    if (it.type === 'bucket') area.querySelectorAll('.bucket-row').forEach(r => { const i = +r.dataset.i, ok = res.marks && res.marks[i]; r.classList.add(ok ? 'ok' : 'no'); r.querySelectorAll('.chip').forEach((c, bi) => { c.disabled = true; if (bi === it.entries[i][1]) c.classList.add('is-ok'); }); });
    if (it.type === 'error') area.querySelectorAll('.err-sentence .chip').forEach(c => { c.disabled = true; if (c.textContent.replace(/^[¡¿"«(]+|[.,;:!?"»)]+$/g, '') === it.bad) c.classList.add('is-no'); });
    area.querySelectorAll('.accents').forEach(a => a.classList.add('hidden'));

    /* Rückmeldung */
    const fb = $('ex-fb'); fb.className = 'ex-fb show ' + (res.ok ? 'ok' : 'no'); fb.innerHTML = '';
    fb.append(el('div', 'fb-head', res.ok ? '✓ ¡Correcto!' : (giveUp ? 'So wäre es richtig' : '✗ Nicht ganz')));
    if (!res.ok || it.type === 'error') { const s = el('div', 'sol'); s.append('Lösung: '); const b = el('b', null, res.solution); b.lang = 'es'; s.append(b); fb.append(s); }
    if (it.type === 'error' && !res.ok && !giveUp && !res.hit) fb.append(el('div', 'explain', 'Das falsche Wort war ein anderes.'));
    if (res.accent) { const a = el('div', 'acc'); a.append(res.ok ? 'Fast perfekt – achte auf die Akzente: ' : 'Hier fehlt ein Akzent: '); const b = el('b', null, res.solution); b.lang = 'es'; a.append(b); fb.append(a); }
    if (it.explain) fb.append(el('div', 'explain', it.explain));
    if (move && ses.kind !== 'exam') {
      const st = E.st(it.id), days = st.d - E.today();
      fb.append(el('div', 'box-move', res.ok
        ? (move.after > move.before ? 'Fach ' + move.after + ' von 5 · kommt wieder in ' + days + (days === 1 ? ' Tag' : ' Tagen')
          : move.due ? 'Bleibt im höchsten Fach · kommt wieder in ' + days + ' Tagen'
          : 'Heute schon geübt – zählt erst wieder am Termin (in ' + days + (days === 1 ? ' Tag)' : ' Tagen)'))
        : 'Kommt am Ende dieser Runde noch einmal und morgen wieder.'));
    }
    const act = $('ex-actions'); act.innerHTML = '';
    const last = ses.idx + 1 >= ses.queue.length, n = el('button', 'btn btn-primary', last ? 'Ergebnis ansehen ▶' : 'Weiter ▶'); n.id = 'ex-next'; n.onclick = next; act.append(n);
    setTimeout(() => n.focus(), 30);
  }
  function next() { ses.idx++; if (ses.idx >= ses.queue.length) results(); else renderItem(); }

  /* ---------------- Ergebnis ---------------- */
  function results() {
    const total = ses.results.length, right = ses.results.filter(r => r.ok).length, pct = total ? Math.round(right / total * 100) : 0;
    $('r-kicker').textContent = SES_LABEL[ses.kind] || (currentTopic ? currentTopic.name : '');
    $('r-score').textContent = right + ' / ' + total;
    let title, detail;
    if (ses.kind === 'exam') {
      const r = E.recordExam(ses.arg, right, total);
      title = r.passed ? '¡Aprobado! Prüfung ' + ses.arg + ' bestanden' : 'Noch nicht bestanden';
      detail = r.passed ? pct + ' % – stark. Die falschen Aufgaben kommen morgen in der Wiederholung.' : pct + ' % – für das Bestehen brauchst du 80 %. Die falschen Aufgaben kommen morgen in der Wiederholung.';
    } else {
      title = pct >= 85 ? '¡Excelente!' : pct >= 60 ? '¡Bien hecho!' : '¡Sigue así!';
      detail = pct >= 85 ? 'Das sitzt. Die Aufgaben kommen in größeren Abständen wieder.' : pct >= 60 ? 'Gute Runde. Was falsch war, kommt morgen wieder dran.' : 'Fehler gehören dazu – genau daraus lernst du. Lies bei Bedarf den Lehrtext noch einmal.';
    }
    $('r-title').textContent = title; $('r-detail').textContent = detail;
    const list = $('r-list'); list.innerHTML = '';
    ses.results.forEach(r => {
      const row = el('div', 'row ' + (r.ok ? 'ok' : 'no')), t = el('div');
      const b = el('b', null, r.solution); b.lang = 'es'; t.append(b);
      if (ses.kind !== 'topic') t.append(' · ', el('span', 'muted', AK.byId[r.item.topic].name));
      row.append(el('span', 'mk', r.ok ? '✓' : '✗'), t); list.append(row);
    });
    const act = $('r-actions'); act.innerHTML = '';
    const step = E.nextStep(), go = el('button', 'btn btn-primary btn-big');
    if (step.kind === 'review') { go.textContent = 'Wiederholen (' + step.count + ') ▶'; go.onclick = () => startSession('review'); }
    else if (step.kind === 'topic') { go.textContent = 'Weiter: ' + step.topic.name + ' ▶'; go.onclick = () => startSession('topic', step.topic.id); }
    else if (step.kind === 'lesson') { go.textContent = 'Nächstes Thema ▶'; go.onclick = () => openLesson(step.topic.id); }
    else { go.textContent = 'Zur Übersicht ▶'; go.onclick = () => show('home'); }
    const home = el('button', 'btn', 'Für heute fertig'); home.onclick = () => show('home');
    act.append(go, home);
    show('results');
    const got = E.checkBadges();
    if (got.length) { confetti(); got.forEach((b, i) => setTimeout(() => toast(b.icon, 'Abzeichen: ' + b.name, b.desc), i * 2600)); }
    else if (ses.kind === 'exam' && pct >= 80) confetti();
  }

  /* ---------------- Einstellungen ---------------- */
  function seg(id, options, current, onPick) {
    const box = $(id); box.innerHTML = '';
    options.forEach(([val, label]) => { const b = el('button', 'btn btn-small' + (val === current ? ' on' : ''), label); b.onclick = () => { onPick(val); E.save(); renderSettings(); }; box.append(b); });
  }
  function renderSettings() {
    seg('set-level', Object.keys(LV).map(l => [l, l]), E.S.level, v => { E.S.level = v; });
    seg('set-goal', [3, 4, 5, 7].map(n => [n, n + ' Tage']), E.S.goal, v => { E.S.goal = v; });
    let theme = 'auto'; try { theme = localStorage.getItem('espanol_theme') || 'auto'; } catch (e) {}
    seg('set-theme', [['auto', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']], theme, v => window.setTheme(v));
    seg('set-strict', [[false, 'Normal'], [true, 'Streng']], !!E.S.strict, v => { E.S.strict = v; });
    const topics = Object.values(AK.TOPICS).reduce((s, t) => s + t.length, 0), items = E.allItems().length;
    $('set-about').textContent = 'Español Akademie · Spanische Grammatik A1–C2 für Deutschsprachige. ' + topics + ' Themen, ' + items + ' Aufgaben. Läuft ohne Konto und ohne Internet-Dienste – dein Fortschritt bleibt in diesem Browser.';
  }
  function wireSettings() {
    $('set-reset').onclick = () => { if (confirm('Wirklich den gesamten Fortschritt löschen?')) { E.reset(); show('home'); } };
    $('set-export').onclick = () => {
      const a = el('a'); a.href = URL.createObjectURL(new Blob([E.exportData()], { type: 'application/json' }));
      a.download = 'espanol-akademie-sicherung.json'; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    };
    $('set-import').onclick = () => $('set-file').click();
    $('set-file').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { if (!confirm('Aktuellen Fortschritt durch die Sicherung ersetzen?')) return; E.importData(await f.text()); toast('✓', 'Sicherung geladen', 'Dein Fortschritt ist wieder da.'); show('home'); }
      catch (err) { alert('Diese Datei ist keine gültige Sicherung.'); }
      finally { e.target.value = ''; }
    };
  }

  /* ---------------- Toast + Konfetti ---------------- */
  let toastTimer = null;
  function toast(icon, title, text) {
    const t = $('toast'); t.innerHTML = ''; const d = el('div'); d.append(el('b', null, title), el('span', null, text || ''));
    t.append(el('div', 'ic', icon), d); t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }
  function confetti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['--pink', '--yellow', '--green', '--blue', '--purple', '--teal'];
    for (let i = 0; i < 28; i++) {
      const c = el('div', 'confetti'); c.style.left = (Math.random() * 100) + 'vw'; c.style.background = 'var(' + colors[i % colors.length] + ')';
      c.style.animationDelay = (Math.random() * 0.5) + 's'; document.body.append(c); setTimeout(() => c.remove(), 2200);
    }
  }

  /* ---------------- Start ---------------- */
  E.load();
  $('btn-back').onclick = goBack;
  $('btn-settings').onclick = () => show('settings');
  $('logo').onclick = $('brand').onclick = () => { if (document.querySelector('.screen.active').id !== 'screen-exercise') show('home'); };
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !$('screen-exercise').classList.contains('active') || e.target.tagName === 'INPUT') return;
    /* Prüfen/Weiter/Aufgeben lösen sich selbst aus; auf allen anderen Feldern (z. B. einer angeklickten Auswahl) prüft Enter */
    if (['ex-check', 'ex-next', 'ex-skip', 'btn-back'].includes(e.target.id)) return;
    e.preventDefault(); if (e.repeat) return;
    ses.answered ? next() : submit(false);
  });
  wireSettings();
  renderHome();
  window.AKUI = { show, startSession, openLesson };
  window.__ses = () => ses;   // nur für tests/smoke.mjs
})();
