/* Español Akademie — Inhalts-Register.
   Jede Datei in content/ ruft AK.add('A1',[ {Thema}, … ]) auf.
   Schema: siehe CONTENT-GUIDE.md. */
(function (root) {
  const AK = {
    LEVELS: {
      A1: { name: 'Anfänger', desc: 'Erste Schritte', color: 'var(--teal)' },
      A2: { name: 'Grundlagen', desc: 'Vergangenheit & Pronomen', color: 'var(--green)' },
      B1: { name: 'Mittelstufe', desc: 'Zukunft & Subjuntivo', color: 'var(--blue)' },
      B2: { name: 'Aufbaustufe', desc: 'Komplexe Strukturen', color: 'var(--purple)' },
      C1: { name: 'Fortgeschritten', desc: 'Feinheiten & Stil', color: 'var(--rose)' },
      C2: { name: 'Meisterschaft', desc: 'Volle Beherrschung', color: 'var(--magenta)' },
    },
    TOPICS: { A1: [], A2: [], B1: [], B2: [], C1: [], C2: [] },
    byId: {},
    /* stabiler Kurz-Hash: Aufgaben-ID bleibt gleich, auch wenn Aufgaben umsortiert werden */
    hash(s) {
      let h = 5381;
      for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
      return h.toString(36);
    },
    itemKey(it) {
      return [it.type, it.q || '', it.instr || '', Array.isArray(it.answer) ? it.answer.join('/') : (it.answer || ''),
        (it.words || []).join(' '), (it.pairs || []).map(p => p[0]).join(','), (it.entries || []).map(e => e[0]).join(',')].join('§');
    },
    add(level, topics) {
      if (!AK.TOPICS[level]) throw new Error('Unbekanntes Niveau: ' + level);
      for (const t of topics) {
        if (AK.byId[t.id]) throw new Error('Doppelte Themen-ID: ' + t.id);
        t.level = level;
        const seen = {};
        (t.items || []).forEach(it => {
          let id = t.id + ':' + AK.hash(AK.itemKey(it));
          while (seen[id]) id += 'x';
          seen[id] = 1;
          it.id = id; it.topic = t.id;
        });
        AK.TOPICS[level].push(t);
        AK.byId[t.id] = t;
      }
    },
  };
  root.AK = AK;
  if (typeof module !== 'undefined') module.exports = AK;
})(typeof window !== 'undefined' ? window : globalThis);
