/* A2 — Teil 2: Vergangenheitszeiten, Imperativ, Verbgefüge, Vergleich, Indefinita. */
AK.add('A2', [
{
  id: 'a2_indefinido_irreg',
  name: 'Pretérito indefinido: verbos irregulares',
  de: 'Indefinido: unregelmäßige Formen',
  desc: 'fui, tuve, hice, dije — die wichtigsten Verben der Vergangenheit',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit dem Indefinido erzählst du, was <b>passiert ist</b>: gestern, letzte Woche, 2019. Leider sind gerade die häufigsten Verben unregelmäßig: <span class="es">ser, ir, tener, estar, hacer, poder, decir …</span> Ohne sie kannst du kaum von deinem Wochenende erzählen. Die gute Nachricht: Es gibt nur wenige Muster.</p>
<h3>1. ser und ir: dieselben Formen</h3>
<table>
<thead><tr><th>Person</th><th>ser / ir</th><th>dar</th><th>ver</th></tr></thead>
<tbody>
<tr><td>yo</td><td>fui</td><td>di</td><td>vi</td></tr>
<tr><td>tú</td><td>fuiste</td><td>diste</td><td>viste</td></tr>
<tr><td>él/ella/usted</td><td>fue</td><td>dio</td><td>vio</td></tr>
<tr><td>nosotros</td><td>fuimos</td><td>dimos</td><td>vimos</td></tr>
<tr><td>vosotros</td><td>fuisteis</td><td>disteis</td><td>visteis</td></tr>
<tr><td>ellos/ustedes</td><td>fueron</td><td>dieron</td><td>vieron</td></tr>
</tbody>
</table>
<div class="ex">Ayer <b>fui</b> al cine. — Gestern bin ich ins Kino gegangen. (ir)<br>La película <b>fue</b> muy buena. — Der Film war sehr gut. (ser)</div>
<p>Ob <span class="es">fue</span> von <span class="es">ser</span> oder <span class="es">ir</span> kommt, zeigt dir der Satz: Nach <span class="es">ir</span> steht meistens <span class="es">a</span> + Ort.</p>
<h3>2. Die starken Verben: neuer Stamm + eigene Endungen</h3>
<p>Diese Verben bekommen einen neuen Stamm. Die Endungen sind für alle gleich: <b>-e, -iste, -o, -imos, -isteis, -ieron</b>.</p>
<table>
<thead><tr><th>Infinitiv</th><th>Stamm</th><th>yo</th><th>él/ella</th></tr></thead>
<tbody>
<tr><td>tener</td><td>tuv-</td><td>tuve</td><td>tuvo</td></tr>
<tr><td>estar</td><td>estuv-</td><td>estuve</td><td>estuvo</td></tr>
<tr><td>poder</td><td>pud-</td><td>pude</td><td>pudo</td></tr>
<tr><td>poner</td><td>pus-</td><td>puse</td><td>puso</td></tr>
<tr><td>saber</td><td>sup-</td><td>supe</td><td>supo</td></tr>
<tr><td>querer</td><td>quis-</td><td>quise</td><td>quiso</td></tr>
<tr><td>venir</td><td>vin-</td><td>vine</td><td>vino</td></tr>
<tr><td>hacer</td><td>hic-</td><td>hice</td><td><b>hizo</b></td></tr>
<tr><td>decir</td><td>dij-</td><td>dije</td><td>dijo</td></tr>
<tr><td>traer</td><td>traj-</td><td>traje</td><td>trajo</td></tr>
</tbody>
</table>
<ul>
<li><b>Kein Akzent!</b> Regelmäßig heißt es <span class="es">hablé, habló</span>, aber stark: <span class="es">tuve, tuvo</span>. Auch <span class="es">fui, fue, di, dio, vi, vio</span> schreibt man ohne Akzent.</li>
<li><span class="es">hacer</span>: In der 3. Person wird c zu z: <span class="es">hizo</span> (sonst würde man es wie k sprechen).</li>
<li>Stamm auf <b>j</b>: In der 3. Person Plural fällt das i weg: <span class="es">dijeron, trajeron</span> (nicht <span class="es">dijieron</span>).</li>
</ul>
<h3>3. Stammwechsel nur in der 3. Person</h3>
<p>Einige Verben auf -ir ändern nur bei <span class="es">él/ella</span> und <span class="es">ellos/ellas</span> den Vokal: e wird zu i, o wird zu u. Die Endungen bleiben regelmäßig.</p>
<div class="ex">pedir: pedí, pediste, <b>pidió</b>, pedimos, pedisteis, <b>pidieron</b><br>dormir: dormí, dormiste, <b>durmió</b>, dormimos, dormisteis, <b>durmieron</b></div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagst du für beides „war": „Ich war im Kino" und „Der Film war gut". Im Spanischen musst du überlegen: Bin ich irgendwohin <b>gegangen</b> (<span class="es">fui al cine</span>), war ich an einem <b>Ort</b> (<span class="es">estuve en el cine</span>) oder beschreibe ich, <b>wie etwas war</b> (<span class="es">fue interesante</span>)?</div>
<div class="tip"><b>Tipp:</b> Lerne die starken Verben als Paar <span class="es">yo – él</span>: tuve – tuvo, hice – hizo, dije – dijo. Dann kannst du alle anderen Formen ableiten.</div>
`,
  items: [
    { type: 'mc', q: 'Ayer (yo) ___ al cine con mis amigos.', choices: ['fui', 'fue', 'fuí', 'voy'], correct: 0, explain: 'ir im Indefinido: yo fui. Die Form hat nur eine Silbe und trägt deshalb keinen Akzent.' },
    { type: 'mc', q: '¿Qué ___ (tú) el sábado por la noche?', choices: ['haciste', 'hiciste', 'hizo', 'hicistes'], correct: 1, explain: 'hacer hat den starken Stamm hic-. Die tú-Endung ist -iste, ohne s am Ende: hiciste.' },
    { type: 'mc', q: 'Ayer mi hermano no ___ venir a la fiesta.', choices: ['podió', 'pude', 'pudo', 'puedo'], correct: 2, explain: 'poder hat den Stamm pud-. Für él ist die Endung -o ohne Akzent: pudo.' },
    { type: 'mc', q: 'Al final mis amigos me ___ la verdad.', choices: ['dijieron', 'decieron', 'dijo', 'dijeron'], correct: 3, explain: 'decir hat den Stamm dij-. Nach j fällt in der 3. Person Plural das i weg: dijeron.' },
    { type: 'mc', q: 'Welche Form ist richtig geschrieben? Anoche Marta ___ la mesa.', choices: ['puso', 'pusó', 'ponió', 'puse'], correct: 0, explain: 'poner hat den Stamm pus-. Starke Formen haben keinen Akzent: puso. (puse wäre yo.)' },
    { type: 'mc', q: 'Anoche el niño ___ diez horas.', choices: ['dormió', 'durmió', 'durmó', 'dormí'], correct: 1, explain: 'dormir wechselt in der 3. Person von o zu u, die Endung bleibt regelmäßig: durmió.' },
    { type: 'pairs', q: 'Ordne dem Infinitiv die yo-Form im Indefinido zu.', pairs: [['tener', 'tuve'], ['estar', 'estuve'], ['poder', 'pude'], ['saber', 'supe'], ['querer', 'quise']], explain: 'Starke Stämme: tuv-, estuv-, pud-, sup-, quis-. Die yo-Endung ist immer -e ohne Akzent.' },
    { type: 'bucket', q: 'Wer hat das getan: yo oder él/ella?', buckets: ['yo', 'él / ella'], entries: [['hice', 0], ['hizo', 1], ['vino', 1], ['vine', 0], ['dije', 0], ['dio', 1]], explain: 'Starke Verben: yo endet auf -e (hice, vine, dije), él/ella auf -o (hizo, vino). Bei dar: yo di, él dio.' },
    { type: 'fill', q: 'Ayer (yo) ___ que trabajar hasta las diez. (tener)', answer: 'tuve', explain: 'tener hat den Stamm tuv-: yo tuve, ohne Akzent.' },
    { type: 'fill', q: 'El fin de semana pasado mis padres ___ en Sevilla. (estar)', answer: 'estuvieron', explain: 'estar hat den Stamm estuv-. Für ellos ist die Endung -ieron: estuvieron.' },
    { type: 'fill', q: '¿Por qué no ___ (vosotros) a la cena de anoche? (venir)', answer: 'vinisteis', explain: 'venir hat den Stamm vin-. Für vosotros ist die Endung -isteis: vinisteis.' },
    { type: 'fill', q: 'Anoche Marta ___ una tortilla para todos. (hacer)', answer: 'hizo', explain: 'hacer: In der 3. Person Singular wird c zu z, damit der Laut gleich bleibt: hizo.' },
    { type: 'fill', q: 'Ayer en el restaurante Luis ___ una paella. (pedir)', answer: 'pidió', explain: 'pedir wechselt in der 3. Person von e zu i: pidió. Die Endung -ió ist regelmäßig und hat einen Akzent.' },
    { type: 'fill', q: '¿Quién ___ estas flores ayer? (traer)', answer: 'trajo', explain: 'traer hat den Stamm traj-. Für él/ella (hier: quién) heißt es trajo.' },
    { type: 'cloze', q: '—¿Adónde {1} (vosotros, ir) el verano pasado?\n—{2} (nosotros, ir) a Portugal. {3} (ser) un viaje fantástico.', answer: ['fuisteis', 'Fuimos', 'Fue'], explain: 'ir und ser haben im Indefinido dieselben Formen: fuisteis, fuimos (ir) und fue (ser: die Reise war …).' },
    { type: 'cloze', q: 'Ayer {1} (yo, querer) llamarte, pero no {2} (yo, poder): {3} (yo, tener) mucho trabajo.', answer: ['quise', 'pude', 'tuve'], explain: 'Drei starke Stämme: quis-, pud-, tuv-. Die yo-Endung ist immer -e ohne Akzent.' },
    { type: 'cloze', q: 'El sábado mis amigos {1} (venir) a casa. Ana {2} (traer) un pastel y yo {3} (poner) la mesa.', answer: ['vinieron', 'trajo', 'puse'], explain: 'venir: vinieron (Stamm vin-), traer: trajo (Stamm traj-), poner: puse (Stamm pus-).' },
    { type: 'sort', q: 'Wir konnten nicht zur Party gehen.', words: ['no', 'pudimos', 'ir', 'a', 'la fiesta'], answer: 'No pudimos ir a la fiesta', explain: 'no steht vor dem konjugierten Verb (pudimos), danach folgt der Infinitiv ir.' },
    { type: 'sort', q: 'Meine Großeltern haben mir ein Geschenk gegeben.', words: ['mis abuelos', 'me', 'dieron', 'un regalo'], answer: 'Mis abuelos me dieron un regalo|Me dieron un regalo mis abuelos', explain: 'Das Pronomen me steht direkt vor dem konjugierten Verb. dar: ellos dieron.' },
    { type: 'error', q: 'Ayer hice una tarta y mi hermana hico la cena.', bad: 'hico', answer: 'hizo', explain: 'hacer: yo hice, aber él/ella hizo, mit z vor o.' },
    { type: 'error', q: 'El lunes tení un examen muy difícil.', bad: 'tení', answer: 'tuve', explain: 'tener ist im Indefinido stark: Stamm tuv- und Endung -e, also tuve.' },
    { type: 'error', q: 'Mis vecinos me dijieron que no.', bad: 'dijieron', answer: 'dijeron', explain: 'Bei Stämmen auf j (dij-, traj-) fällt das i der Endung weg: dijeron, trajeron.' },
    { type: 'transform', instr: 'Ersetze Hoy durch Ayer und setze das Verb ins Indefinido.', q: 'Hoy tengo mucho trabajo.', answer: 'Ayer tuve mucho trabajo|Ayer yo tuve mucho trabajo|Tuve mucho trabajo ayer', explain: 'tengo wird zu tuve: starker Stamm tuv-, Endung -e.' },
    { type: 'transform', instr: 'Setze den Satz in die 3. Person Singular (ella).', q: 'Ayer no pude dormir.', answer: 'Ayer no pudo dormir|Ayer ella no pudo dormir|Ella no pudo dormir ayer|Ella ayer no pudo dormir', explain: 'yo pude, ella pudo: Bei starken Verben endet die 3. Person auf -o ohne Akzent.' },
    { type: 'transform', instr: 'Setze den Satz ins Indefinido. Beginne mit El sábado.', q: 'Vienen mis primos y traen vino.', answer: 'El sábado vinieron mis primos y trajeron vino', explain: 'venir: vinieron. traer: trajeron, ohne i nach dem j.' },
    { type: 'translate', q: 'Gestern war ich im Kino.', answer: 'Ayer fui al cine|Ayer estuve en el cine|Fui al cine ayer|Estuve en el cine ayer|Ayer yo fui al cine|Ayer yo estuve en el cine', explain: 'Deutsch „war" ist hier entweder „bin gegangen" (fui al cine) oder „befand mich" (estuve en el cine). Falsch wäre fui en el cine.' },
    { type: 'translate', q: 'Was hast du letztes Wochenende gemacht?', answer: '¿Qué hiciste el fin de semana pasado?|¿Qué hiciste tú el fin de semana pasado?|¿Qué hiciste el pasado fin de semana?', explain: 'Letztes Wochenende ist abgeschlossen, also Indefinido. hacer: tú hiciste.' },
    { type: 'translate', q: 'Sie hat mir gestern die Wahrheit gesagt.', answer: 'Ayer me dijo la verdad|Ayer ella me dijo la verdad|Ella me dijo la verdad ayer|Me dijo la verdad ayer|Ella ayer me dijo la verdad', explain: 'decir: ella dijo. Das Pronomen me steht vor dem Verb.' },
    { type: 'translate', q: 'Letztes Jahr konnten wir nicht kommen.', answer: 'El año pasado no pudimos venir|El año pasado nosotros no pudimos venir|El año pasado nosotras no pudimos venir|No pudimos venir el año pasado', explain: 'poder: nosotros pudimos (Stamm pud-). Danach steht der Infinitiv venir.' },
  ],
},
{
  id: 'a2_perfecto_vs_indefinido',
  name: 'Perfecto o indefinido',
  de: 'Perfecto oder Indefinido?',
  desc: 'he comido oder comí — der Zeitraum entscheidet',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du kennst jetzt zwei Vergangenheitszeiten: das <b>Perfecto</b> (<span class="es">he comido</span>) und das <b>Indefinido</b> (<span class="es">comí</span>). Beide erzählen, was passiert ist. Welche Zeit du nimmst, hängt im Spanischen von einer einzigen Frage ab: <b>Ist der Zeitraum schon vorbei oder läuft er noch?</b></p>
<h3>Die Grundregel</h3>
<table>
<thead><tr><th></th><th>Perfecto</th><th>Indefinido</th></tr></thead>
<tbody>
<tr><td>Zeitraum</td><td>läuft noch (heute, diese Woche, mein Leben bis jetzt)</td><td>ist vorbei (gestern, letztes Jahr, 2019)</td></tr>
<tr><td>Beispiel</td><td>Hoy <b>he comido</b> paella.</td><td>Ayer <b>comí</b> paella.</td></tr>
</tbody>
</table>
<h3>Signalwörter</h3>
<table>
<thead><tr><th>Perfecto</th><th>Indefinido</th></tr></thead>
<tbody>
<tr><td>hoy, esta mañana, esta semana, este mes, este año</td><td>ayer, anoche, anteayer</td></tr>
<tr><td>ya, todavía no</td><td>el lunes, la semana pasada, el año pasado</td></tr>
<tr><td>alguna vez, nunca, muchas veces</td><td>en 2019, en mayo, hace dos años</td></tr>
<tr><td>últimamente</td><td>aquel día, entonces</td></tr>
</tbody>
</table>
<div class="ex">Esta semana <b>he trabajado</b> mucho. — Diese Woche habe ich viel gearbeitet. (Die Woche läuft noch.)<br>La semana pasada <b>trabajé</b> mucho. — Letzte Woche habe ich viel gearbeitet. (Die Woche ist vorbei.)</div>
<h3>Erfahrungen: alguna vez, ya, nunca</h3>
<p>Wenn du fragst, ob jemand etwas <b>schon einmal</b> gemacht hat, ist der Zeitraum das ganze Leben bis heute. Das Leben läuft noch, also Perfecto. Sobald du sagst, <b>wann</b> es war, wechselst du ins Indefinido:</p>
<div class="ex">—¿<b>Has estado</b> alguna vez en México? — Warst du schon einmal in Mexiko?<br>—Sí, <b>estuve</b> allí en 2019. — Ja, ich war 2019 dort.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im gesprochenen Deutsch nimmst du fast immer das Perfekt: „Gestern habe ich gegessen", „2019 bin ich nach Peru geflogen". Im Spanischen ist das ein Fehler: Mit <span class="es">ayer</span> oder <span class="es">en 2019</span> steht das Indefinido. <span class="es">Ayer he comido</span> klingt für Spanier falsch. Übersetze also nie einfach die deutsche Form, sondern schau auf das Zeitwort.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">hace</span> + Zeit (vor …) schließt den Zeitraum ab: <span class="es">Hace dos años <b>compré</b> un coche.</span></li>
<li><span class="es">esta mañana</span> gehört zu heute, also Perfecto: <span class="es">Esta mañana <b>he desayunado</b> poco.</span></li>
<li>Kein Zeitwort im Satz? Dann zählt, was gemeint ist. Eine Nachricht von gerade eben steht im Perfecto: <span class="es">¡<b>He aprobado</b> el examen!</span></li>
<li>Die beiden Teile des Perfecto bleiben zusammen: <span class="es">No <b>he visto</b> nada</span>, nicht <span class="es">he no visto</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Diese Regel gilt für Spanien. In Lateinamerika (und in Teilen Nordspaniens) hörst du auch mit <span class="es">hoy</span> oft das Indefinido: <span class="es">Hoy comí paella.</span> Das ist dort richtig. In dieser App üben wir den Standard aus Spanien.</div>
`,
  items: [
    { type: 'mc', q: 'Ayer ___ a mi abuela.', choices: ['he visitado', 'visité', 'visito', 'he visitada'], correct: 1, explain: 'ayer ist ein abgeschlossener Zeitraum, deshalb Indefinido: visité.' },
    { type: 'mc', q: 'Esta semana Laura ___ mucho y está muy cansada.', choices: ['trabajó', 'ha trabajado', 'ha trabajada', 'ha trabajando'], correct: 1, explain: 'esta semana läuft noch, deshalb Perfecto: ha trabajado. Das Partizip bleibt nach haber unverändert.' },
    { type: 'mc', q: '¿___ alguna vez en Argentina?', choices: ['Has estado', 'Estuviste', 'Has estuviste', 'Estás'], correct: 0, explain: 'alguna vez fragt nach einer Erfahrung im ganzen Leben bis heute, deshalb Perfecto: has estado.' },
    { type: 'mc', q: 'En 2019 mis padres ___ una casa en el campo.', choices: ['han comprado', 'compraron', 'comprarón', 'compran'], correct: 1, explain: 'en 2019 ist abgeschlossen, deshalb Indefinido: compraron (ohne Akzent).' },
    { type: 'mc', q: 'Welches Zeitwort verlangt das Indefinido?', choices: ['hace dos años', 'todavía no', 'esta semana', 'hoy'], correct: 0, explain: 'hace dos años (vor zwei Jahren) nennt einen Zeitpunkt, der vorbei ist. Die anderen Zeitwörter reichen bis jetzt.' },
    { type: 'mc', q: 'Todavía no ___ los deberes. Los hago ahora.', choices: ['hice', 'he hecho', 'he hacido', 'hizo'], correct: 1, explain: 'todavía no reicht bis jetzt, deshalb Perfecto. Das Partizip von hacer ist unregelmäßig: hecho.' },
    { type: 'bucket', q: 'Welche Zeit passt zu diesem Zeitwort?', buckets: ['Perfecto (he hablado)', 'Indefinido (hablé)'], entries: [['hoy', 0], ['ayer', 1], ['esta semana', 0], ['el año pasado', 1], ['todavía no', 0], ['en 2019', 1]], explain: 'Läuft der Zeitraum noch (hoy, esta semana, todavía no), steht das Perfecto. Ist er vorbei (ayer, el año pasado, en 2019), steht das Indefinido.' },
    { type: 'bucket', q: 'Läuft der Zeitraum noch oder ist er vorbei?', buckets: ['läuft noch', 'ist vorbei'], entries: [['este mes', 0], ['anoche', 1], ['este año', 0], ['el lunes pasado', 1], ['hace tres días', 1], ['últimamente', 0]], explain: 'este/esta + Zeitraum und últimamente reichen bis jetzt. anoche, pasado und hace + Zeit sind abgeschlossen.' },
    { type: 'fill', q: 'Hoy (yo) ___ muy pronto. (levantarse)', answer: 'me he levantado', explain: 'hoy läuft noch, deshalb Perfecto. Das Pronomen me steht vor haber: me he levantado.' },
    { type: 'fill', q: 'Anoche Sara y Pablo ___ en un restaurante mexicano. (cenar)', answer: 'cenaron', explain: 'anoche ist vorbei, deshalb Indefinido: cenaron.' },
    { type: 'fill', q: '¿Ya ___ (tú) la nueva película de Almodóvar? (ver)', answer: 'has visto', explain: 'ya (schon) reicht bis jetzt, deshalb Perfecto. Das Partizip von ver ist visto.' },
    { type: 'fill', q: 'El verano pasado mis amigos ___ a Grecia. (ir)', answer: 'fueron', explain: 'el verano pasado ist abgeschlossen, deshalb Indefinido: fueron.' },
    { type: 'fill', q: 'Este año Carlos ___ dos veces de trabajo. (cambiar)', answer: 'ha cambiado', explain: 'este año läuft noch, deshalb Perfecto: ha cambiado.' },
    { type: 'fill', q: 'Hace dos semanas (yo) ___ un coche nuevo. (comprar)', answer: 'compré', explain: 'hace dos semanas (vor zwei Wochen) ist ein abgeschlossener Zeitpunkt, deshalb Indefinido: compré.' },
    { type: 'cloze', q: '—¿{1} (tú, estar) alguna vez en Cuba?\n—Sí, {2} (yo, estar) allí en 2018.', answer: ['Has estado', 'estuve'], explain: 'Die Frage nach der Erfahrung (alguna vez) steht im Perfecto. Die Antwort mit Jahreszahl steht im Indefinido.' },
    { type: 'cloze', q: 'Esta mañana {1} (yo, desayunar) en casa. Ayer, en cambio, {2} (yo, desayunar) en un bar.', answer: ['he desayunado', 'desayuné'], explain: 'esta mañana gehört zu heute: Perfecto. ayer ist vorbei: Indefinido.' },
    { type: 'cloze', q: '—¿Ya {1} (vosotros, hacer) la compra?\n—No, todavía no la {2} (nosotros, hacer). Pero ayer {3} (yo, comprar) pan.', answer: ['habéis hecho', 'hemos hecho', 'compré'], explain: 'ya und todavía no stehen mit Perfecto (habéis hecho, hemos hecho), ayer mit Indefinido (compré).' },
    { type: 'sort', q: 'Ich habe diesen Film noch nicht gesehen.', words: ['todavía', 'no', 'he visto', 'esa', 'película'], answer: 'Todavía no he visto esa película|No he visto esa película todavía|No he visto todavía esa película', explain: 'he und visto bleiben immer zusammen. todavía no steht davor (oder todavía am Satzende).' },
    { type: 'sort', q: 'Letztes Jahr waren wir in Peru.', words: ['el año pasado', 'estuvimos', 'en', 'Perú'], answer: 'El año pasado estuvimos en Perú|Estuvimos en Perú el año pasado', explain: 'el año pasado ist abgeschlossen, deshalb Indefinido: estuvimos.' },
    { type: 'error', q: 'Esta semana trabajé demasiado y ahora estoy muy cansado.', bad: 'trabajé', answer: 'he trabajado', explain: 'esta semana läuft noch und die Folge ist jetzt spürbar, deshalb Perfecto: he trabajado.' },
    { type: 'error', q: '¿Estuviste alguna vez en Japón?', bad: 'Estuviste', answer: 'Has estado', explain: 'alguna vez meint das ganze Leben bis heute, deshalb Perfecto: ¿Has estado alguna vez …?' },
    { type: 'error', q: 'Hoy he escribido tres correos a mi jefa.', bad: 'escribido', answer: 'escrito', explain: 'Die Zeit stimmt (hoy mit Perfecto), aber das Partizip von escribir ist unregelmäßig: escrito.' },
    { type: 'transform', instr: 'Ersetze Hoy durch Ayer und passe das Verb an.', q: 'Hoy he comido con mis compañeros.', answer: 'Ayer comí con mis compañeros|Ayer yo comí con mis compañeros', explain: 'Mit ayer ist der Zeitraum vorbei: aus he comido wird comí.' },
    { type: 'transform', instr: 'Ersetze El mes pasado durch Este mes und passe das Verb an.', q: 'El mes pasado leímos dos libros.', answer: 'Este mes hemos leído dos libros|Este mes nosotros hemos leído dos libros|Este mes nosotras hemos leído dos libros', explain: 'este mes läuft noch: aus leímos wird hemos leído (Partizip mit Akzent).' },
    { type: 'transform', instr: 'Ersetze Esta tarde durch El domingo pasado und passe das Verb an.', q: 'Esta tarde han venido mis tíos.', answer: 'El domingo pasado vinieron mis tíos', explain: 'el domingo pasado ist abgeschlossen: aus han venido wird vinieron (Stamm vin-).' },
    { type: 'translate', q: 'Gestern habe ich Paella gegessen.', answer: 'Ayer comí paella|Ayer yo comí paella|Comí paella ayer|Ayer comí una paella|Ayer comí la paella', explain: 'Deutsches Perfekt, aber mit ayer steht im Spanischen das Indefinido: comí, nicht he comido.' },
    { type: 'translate', q: 'Heute habe ich viel gearbeitet.', answer: 'Hoy he trabajado mucho|Hoy yo he trabajado mucho|He trabajado mucho hoy|Hoy trabajé mucho', explain: 'hoy läuft noch, deshalb in Spanien Perfecto: he trabajado. (In Lateinamerika hört man auch trabajé.)' },
    { type: 'translate', q: 'Warst du schon einmal in Spanien?', answer: '¿Has estado alguna vez en España?|¿Has estado en España alguna vez?|¿Alguna vez has estado en España?|¿Ya has estado en España?|¿Has estado ya en España?|¿Has estado ya alguna vez en España?|¿Tú has estado alguna vez en España?', explain: 'Erfahrung im Leben bis heute: Perfecto mit alguna vez. estar, weil es um einen Ort geht.' },
    { type: 'translate', q: 'Letztes Jahr sind wir nach Italien gefahren.', answer: 'El año pasado fuimos a Italia|El año pasado nosotros fuimos a Italia|El año pasado nosotras fuimos a Italia|Fuimos a Italia el año pasado|El año pasado viajamos a Italia|Viajamos a Italia el año pasado', explain: 'el año pasado ist abgeschlossen, deshalb Indefinido: fuimos. Nicht hemos ido.' },
  ],
},
{
  id: 'a2_imperfecto',
  name: 'Pretérito imperfecto',
  de: 'Imperfecto: wie es früher war',
  desc: 'hablaba, comía — Beschreibungen und Gewohnheiten in der Vergangenheit',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit dem Imperfecto erzählst du nicht, was passiert ist, sondern <b>wie es war</b>: wie du als Kind gelebt hast, was du früher immer gemacht hast, wie jemand aussah. Es ist die Zeit für Erinnerungen und Beschreibungen.</p>
<h3>Bildung</h3>
<p>Verben auf <b>-ar</b> bekommen <b>-aba</b>, Verben auf <b>-er</b> und <b>-ir</b> bekommen <b>-ía</b>.</p>
<table>
<thead><tr><th>Person</th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead>
<tbody>
<tr><td>yo</td><td>hablaba</td><td>comía</td><td>vivía</td></tr>
<tr><td>tú</td><td>hablabas</td><td>comías</td><td>vivías</td></tr>
<tr><td>él/ella/usted</td><td>hablaba</td><td>comía</td><td>vivía</td></tr>
<tr><td>nosotros</td><td>hablábamos</td><td>comíamos</td><td>vivíamos</td></tr>
<tr><td>vosotros</td><td>hablabais</td><td>comíais</td><td>vivíais</td></tr>
<tr><td>ellos/ustedes</td><td>hablaban</td><td>comían</td><td>vivían</td></tr>
</tbody>
</table>
<ul>
<li><span class="es">yo</span> und <span class="es">él/ella</span> haben dieselbe Form. Wenn unklar ist, wer gemeint ist, sag das Pronomen dazu: <span class="es">Yo vivía en Lima.</span></li>
<li>Akzente: bei -ía <b>immer</b> auf dem í, bei -aba nur in der nosotros-Form: <span class="es">hablábamos</span>.</li>
<li>Kein Stammwechsel: <span class="es">puedo</span>, aber <span class="es">podía</span>; <span class="es">juego</span>, aber <span class="es">jugaba</span>; <span class="es">tengo</span>, aber <span class="es">tenía</span>.</li>
<li><span class="es">hay</span> heißt im Imperfecto <span class="es">había</span> (es gab), auch vor einem Plural: <span class="es">Había muchos coches.</span></li>
</ul>
<h3>Nur drei unregelmäßige Verben</h3>
<table>
<thead><tr><th>Person</th><th>ser</th><th>ir</th><th>ver</th></tr></thead>
<tbody>
<tr><td>yo</td><td>era</td><td>iba</td><td>veía</td></tr>
<tr><td>tú</td><td>eras</td><td>ibas</td><td>veías</td></tr>
<tr><td>él/ella/usted</td><td>era</td><td>iba</td><td>veía</td></tr>
<tr><td>nosotros</td><td>éramos</td><td>íbamos</td><td>veíamos</td></tr>
<tr><td>vosotros</td><td>erais</td><td>ibais</td><td>veíais</td></tr>
<tr><td>ellos/ustedes</td><td>eran</td><td>iban</td><td>veían</td></tr>
</tbody>
</table>
<h3>Gebrauch</h3>
<ul>
<li><b>Beschreibung</b> von Personen, Orten, Situationen: <span class="es">Mi abuela <b>era</b> muy simpática y <b>tenía</b> el pelo blanco.</span></li>
<li><b>Gewohnheit</b>, was man regelmäßig tat: <span class="es">Todos los domingos <b>comíamos</b> en casa de mis abuelos.</span></li>
<li><b>Früher</b> im Gegensatz zu heute: <span class="es">Antes <b>fumaba</b>, ahora no.</span></li>
<li><b>Alter und Uhrzeit</b> in der Vergangenheit: <span class="es"><b>Tenía</b> ocho años. <b>Eran</b> las diez.</span></li>
</ul>
<p>Typische Signalwörter: <span class="es">antes, de niño / de niña, de pequeño, cuando era joven, siempre, normalmente, todos los días, a menudo</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagst du „Früher <b>habe</b> ich viel Fußball <b>gespielt</b>" und nimmst das Perfekt. Im Spanischen geht das nicht mit <span class="es">he jugado</span>: Für Gewohnheiten von früher brauchst du das Imperfecto: <span class="es">Antes <b>jugaba</b> mucho al fútbol.</span> Und Vorsicht beim Alter: „Ich <b>war</b> zehn" heißt <span class="es"><b>tenía</b> diez años</span>, nicht <span class="es">era diez años</span>.</div>
<div class="tip"><b>Tipp:</b> Wenn du im Deutschen „früher", „immer" oder „damals" dazusagen kannst, passt fast immer das Imperfecto.</div>
`,
  items: [
    { type: 'mc', q: 'De niño, yo ___ en un pueblo pequeño.', choices: ['vivía', 'vivaba', 'vivíaba', 'vivo'], correct: 0, explain: 'vivir ist ein Verb auf -ir, also Endung -ía: vivía. de niño ist ein typisches Signal für das Imperfecto.' },
    { type: 'mc', q: 'Antes nosotros ___ mucho al tenis.', choices: ['jugabamos', 'jugíamos', 'juegábamos', 'jugábamos'], correct: 3, explain: 'jugar ist ein Verb auf -ar: jugábamos. Kein Stammwechsel, und der Akzent steht nur in der nosotros-Form.' },
    { type: 'mc', q: 'Welche drei Verben sind im Imperfecto unregelmäßig?', choices: ['ser, ir, ver', 'ser, estar, tener', 'ir, hacer, decir', 'ser, ir, dar'], correct: 0, explain: 'Nur ser (era), ir (iba) und ver (veía) sind unregelmäßig. Alle anderen Verben sind regelmäßig, auch tener, hacer und estar.' },
    { type: 'mc', q: 'Cuando era pequeña, mi abuela siempre me ___ cuentos.', choices: ['contía', 'cuentaba', 'contaba', 'contabas'], correct: 2, explain: 'contar: Im Imperfecto gibt es keinen Stammwechsel (cuento, aber contaba). Für mi abuela steht die 3. Person.' },
    { type: 'mc', q: '___ las ocho de la tarde y no había nadie en la calle.', choices: ['Era', 'Eran', 'Estaban', 'Iban'], correct: 1, explain: 'Die Uhrzeit in der Vergangenheit steht mit ser im Imperfecto. Bei las ocho steht der Plural: eran.' },
    { type: 'mc', q: 'En esta foto mi abuelo ___ ochenta años.', choices: ['era', 'estaba', 'tenía', 'hacía'], correct: 2, explain: 'Das Alter steht mit tener, auch in der Vergangenheit: tenía ochenta años.', tag: 'verbo' },
    { type: 'pairs', q: 'Ordne dem Infinitiv die nosotros-Form im Imperfecto zu.', pairs: [['ser', 'éramos'], ['ir', 'íbamos'], ['ver', 'veíamos'], ['estar', 'estábamos'], ['tener', 'teníamos']], explain: 'ser, ir und ver sind unregelmäßig (éramos, íbamos, veíamos). estar und tener sind regelmäßig: -ábamos und -íamos.' },
    { type: 'bucket', q: 'Welche Endung bekommt das Verb im Imperfecto?', buckets: ['-aba', '-ía'], entries: [['hablar', 0], ['comer', 1], ['escribir', 1], ['trabajar', 0], ['tener', 1], ['estar', 0]], explain: 'Verben auf -ar bekommen -aba, Verben auf -er und -ir bekommen -ía.' },
    { type: 'fill', q: 'Antes (yo) ___ mucho, pero ya no fumo. (fumar)', answer: 'fumaba', explain: 'antes beschreibt eine Gewohnheit von früher: Imperfecto. fumar: yo fumaba.' },
    { type: 'fill', q: 'De pequeños, mis hermanos y yo ___ al colegio a pie. (ir)', answer: 'íbamos', explain: 'ir ist unregelmäßig: íbamos. mis hermanos y yo ist nosotros.' },
    { type: 'fill', q: 'Mi primera casa ___ muy pequeña, pero muy bonita. (ser)', answer: 'era', explain: 'Beschreibung in der Vergangenheit: Imperfecto. ser ist unregelmäßig: era.' },
    { type: 'fill', q: 'De niños, todos los veranos (nosotros) ___ a nuestros abuelos en Galicia. (visitar)', answer: 'visitábamos', explain: 'todos los veranos ist eine Gewohnheit: Imperfecto. Die nosotros-Form hat einen Akzent: visitábamos.' },
    { type: 'fill', q: 'Cuando mi madre era joven, no ___ móviles. (haber)', answer: 'había', explain: 'hay heißt im Imperfecto había. Die Form bleibt im Singular, auch vor móviles.' },
    { type: 'fill', q: 'Antes vosotros ___ la tele todas las noches, ¿no? (ver)', answer: 'veíais', explain: 'ver behält im Imperfecto das e: veía, veías … vosotros veíais.' },
    { type: 'cloze', q: 'Cuando yo {1} (tener) diez años, {2} (vivir) en Bilbao. Mi colegio {3} (estar) cerca de casa.', answer: ['tenía', 'vivía', 'estaba'], explain: 'Alter, Wohnort und Lage beschreiben, wie es damals war: Imperfecto (-ía bei tener und vivir, -aba bei estar).' },
    { type: 'cloze', q: '—¿Qué {1} (tú, hacer) antes los domingos?\n—Siempre {2} (yo, comer) con mis abuelos y después {3} (nosotros, jugar) a las cartas.', answer: ['hacías', 'comía', 'jugábamos'], explain: 'antes und siempre zeigen Gewohnheiten: Imperfecto. hacer ist hier regelmäßig: hacías.' },
    { type: 'cloze', q: 'Mi abuela {1} (ser) muy simpática. {2} (tener) el pelo blanco y siempre {3} (llevar) gafas.', answer: ['era', 'Tenía', 'llevaba'], explain: 'Personen in der Vergangenheit beschreibst du mit dem Imperfecto: era, tenía, llevaba.' },
    { type: 'sort', q: 'Als Kind spielte ich immer auf der Straße.', words: ['de niña', 'siempre', 'jugaba', 'en', 'la calle'], answer: 'De niña siempre jugaba en la calle|De niña jugaba siempre en la calle|Siempre jugaba en la calle de niña', explain: 'de niña und siempre zeigen eine Gewohnheit von früher: jugaba.' },
    { type: 'sort', q: 'Früher gab es kein Internet.', words: ['antes', 'no', 'había', 'internet'], answer: 'Antes no había internet|No había internet antes', explain: 'no steht direkt vor dem Verb. había ist das Imperfecto von hay.' },
    { type: 'error', q: 'Cuando mi padre era veinte años, trabajaba en un banco.', bad: 'era', answer: 'tenía', explain: 'Das Alter steht mit tener: tenía veinte años. Im Deutschen sagt man „war zwanzig", im Spanischen nicht.', tag: 'verbo' },
    { type: 'error', q: 'Antes mis abuelos vivían en el campo y teníaban muchos animales.', bad: 'teníaban', answer: 'tenían', explain: 'tener ist ein Verb auf -er: Endung -ían, also tenían. -aban gibt es nur bei Verben auf -ar.' },
    { type: 'error', q: 'De pequeña, Ana jugía al fútbol todos los sábados.', bad: 'jugía', answer: 'jugaba', explain: 'jugar ist ein Verb auf -ar: Endung -aba, also jugaba.' },
    { type: 'transform', instr: 'Setze den Satz ins Imperfecto und ersetze Ahora durch Antes.', q: 'Ahora mi hermana trabaja en un hospital.', answer: 'Antes mi hermana trabajaba en un hospital|Mi hermana antes trabajaba en un hospital|Mi hermana trabajaba antes en un hospital|Mi hermana trabajaba en un hospital antes', explain: 'antes verlangt das Imperfecto: trabaja wird zu trabajaba.' },
    { type: 'transform', instr: 'Setze den Satz ins Imperfecto. Beginne mit De niños.', q: 'Vamos al parque todos los días.', answer: 'De niños íbamos al parque todos los días|De niños nosotros íbamos al parque todos los días', explain: 'ir ist im Imperfecto unregelmäßig: vamos wird zu íbamos.' },
    { type: 'transform', instr: 'Setze den Satz ins Imperfecto. Beginne mit Antes.', q: 'Mis padres son muy estrictos y no ven la tele.', answer: 'Antes mis padres eran muy estrictos y no veían la tele', explain: 'ser und ver sind unregelmäßig: son wird zu eran, ven wird zu veían.' },
    { type: 'translate', q: 'Früher habe ich viel Fußball gespielt.', answer: 'Antes jugaba mucho al fútbol|Antes yo jugaba mucho al fútbol|Yo antes jugaba mucho al fútbol|Antes jugaba al fútbol mucho|Antes jugaba mucho fútbol', explain: 'Deutsches Perfekt, aber eine Gewohnheit von früher: im Spanischen Imperfecto (jugaba), nicht he jugado.' },
    { type: 'translate', q: 'Als Kind hatte ich einen Hund.', answer: 'De niño tenía un perro|De niña tenía un perro|De pequeño tenía un perro|De pequeña tenía un perro|Cuando era niño tenía un perro|Cuando era niña tenía un perro|Cuando era pequeño tenía un perro|Cuando era pequeña tenía un perro|De niño yo tenía un perro|De niña yo tenía un perro', explain: 'Beschreibung eines Zustands in der Kindheit: Imperfecto. tener: yo tenía.' },
    { type: 'translate', q: 'Es war zehn Uhr abends.', answer: 'Eran las diez de la noche', explain: 'Uhrzeit in der Vergangenheit: ser im Imperfecto, im Plural wegen las diez: eran.' },
    { type: 'translate', q: 'Meine Großmutter war sehr nett.', hint: 'nett = simpático / amable', answer: 'Mi abuela era muy simpática|Mi abuela era muy amable|Mi abuela era muy maja', explain: 'Beschreibung einer Person in der Vergangenheit: ser im Imperfecto, era.' },
  ],
},
{
  id: 'a2_indef_vs_imperf',
  name: 'Indefinido o imperfecto',
  de: 'Indefinido oder Imperfecto? Erster Kontrast',
  desc: 'Was passierte (llegó) und wie es dabei war (llovía)',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wenn du eine Geschichte erzählst, brauchst du beide Zeiten zusammen. Stell dir einen Film vor: Das <b>Imperfecto</b> ist das Bühnenbild (Wetter, Uhrzeit, Stimmung, was gerade lief). Das <b>Indefinido</b> ist die Handlung (was dann passierte).</p>
<h3>Die Grundregel</h3>
<table>
<thead><tr><th>Indefinido</th><th>Imperfecto</th></tr></thead>
<tbody>
<tr><td>Was ist passiert?</td><td>Wie war es?</td></tr>
<tr><td>einmaliges, abgeschlossenes Ereignis</td><td>Hintergrund, Beschreibung, Zustand</td></tr>
<tr><td>Handlungen nacheinander</td><td>Gewohnheit (immer wieder)</td></tr>
<tr><td>ayer, el lunes, una vez, de repente, en 2015</td><td>antes, siempre, todos los días, normalmente, de niño</td></tr>
</tbody>
</table>
<div class="ex">Ayer <b>salí</b> de casa a las ocho. <b>Hacía</b> frío y no <b>había</b> nadie en la calle. — Gestern ging ich um acht aus dem Haus. Es war kalt und niemand war auf der Straße.</div>
<h3>Eine Handlung läuft, eine andere unterbricht sie</h3>
<p>Das ist das wichtigste Muster: Etwas war gerade im Gang (Imperfecto, oft <span class="es">estaba</span> + Gerundio), da passierte plötzlich etwas (<span class="es">cuando</span> + Indefinido).</p>
<div class="ex"><b>Estaba cocinando</b> cuando <b>sonó</b> el teléfono. — Ich war gerade am Kochen, als das Telefon klingelte.<br><b>Dormíamos</b> cuando <b>llegaron</b> mis padres. — Wir schliefen, als meine Eltern ankamen.</div>
<h3>Einmal oder immer wieder?</h3>
<div class="ex">El sábado <b>fui</b> al mercado. — Am Samstag ging ich auf den Markt. (einmal)<br>Todos los sábados <b>iba</b> al mercado. — Jeden Samstag ging ich auf den Markt. (Gewohnheit)</div>
<h3>Grund und Folge</h3>
<p>Der Grund ist oft ein Zustand (Imperfecto), die Folge ein Ereignis (Indefinido): <span class="es">No <b>salí</b> porque <b>estaba</b> cansada.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche macht diesen Unterschied nicht. „Ich ging" kann beides heißen: einmal (<span class="es">fui</span>) oder regelmäßig (<span class="es">iba</span>). Auch „Es regnete" sagt nicht, ob das der Hintergrund war (<span class="es">llovía</span>) oder ein abgeschlossenes Ereignis (<span class="es">llovió</span>). Deutsche Lerner nehmen deshalb oft für alles das Indefinido. Frag dich bei jedem Verb: <b>Ereignis oder Hintergrund?</b></div>
<h3>Stolperfallen</h3>
<ul>
<li>Eine genaue Dauer oder Anzahl schließt die Handlung ab, deshalb Indefinido: <span class="es"><b>Viví</b> diez años en París. <b>Fui</b> tres veces a Londres.</span></li>
<li><span class="es">Cuando <b>era</b> niño</span> steht immer im Imperfecto: Die Kindheit ist der Hintergrund, kein einzelnes Ereignis.</li>
<li>Uhrzeit und Alter in der Erzählung sind Hintergrund: <span class="es"><b>Eran</b> las once cuando <b>llegamos</b>.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Kannst du auf Deutsch „war gerade dabei zu …" oder „pflegte zu …" sagen? Dann Imperfecto. Kannst du „und dann" oder „plötzlich" davorsetzen? Dann Indefinido.</div>
`,
  items: [
    { type: 'mc', q: 'Cuando ___ pequeño, mi familia vivía en Granada.', choices: ['era', 'fui', 'estuve', 'he sido'], correct: 0, explain: 'Die Kindheit ist der Hintergrund, kein einzelnes Ereignis: cuando era pequeño.' },
    { type: 'mc', q: 'Estaba cocinando cuando ___ el teléfono.', choices: ['sonaba', 'sonó', 'suena', 'ha sonado'], correct: 1, explain: 'Das Klingeln unterbricht die laufende Handlung. Das plötzliche Ereignis steht im Indefinido: sonó.' },
    { type: 'mc', q: 'Antes ___ al gimnasio todos los días, pero ahora no tengo tiempo.', choices: ['fui', 'he ido', 'iba', 'voy'], correct: 2, explain: 'antes und todos los días zeigen eine Gewohnheit von früher: Imperfecto, iba.' },
    { type: 'mc', q: 'El año pasado ___ tres veces a Londres.', choices: ['iba', 'fui', 'voy', 'era'], correct: 1, explain: 'Eine genaue Anzahl (tres veces) in einem abgeschlossenen Zeitraum: Indefinido, fui.' },
    { type: 'mc', q: 'Ayer no salimos porque ___ muy cansados.', choices: ['estuvimos', 'éramos', 'fuimos', 'estábamos'], correct: 3, explain: 'Der Grund ist ein Zustand im Hintergrund: Imperfecto. Müdigkeit ist ein Zustand, also estar: estábamos.' },
    { type: 'mc', q: 'Mi tío ___ diez años en París y después volvió a España.', choices: ['vivía', 'vivió', 'vive', 'ha vivido'], correct: 1, explain: 'Eine genaue Dauer (diez años) schließt die Handlung ab, danach folgt das nächste Ereignis: Indefinido, vivió.' },
    { type: 'bucket', q: 'Zu welcher Zeit passt das Signalwort?', buckets: ['Indefinido', 'Imperfecto'], entries: [['ayer', 0], ['de repente', 0], ['todos los días', 1], ['de niño', 1], ['una vez', 0], ['normalmente', 1]], explain: 'Einmalig oder plötzlich (ayer, de repente, una vez): Indefinido. Gewohnheit oder Lebensabschnitt (todos los días, de niño, normalmente): Imperfecto.' },
    { type: 'bucket', q: 'Ereignis oder Hintergrund?', buckets: ['Ereignis (was passierte)', 'Hintergrund (wie es war)'], entries: [['Llamó Pedro.', 0], ['Hacía sol.', 1], ['Compré pan.', 0], ['Tenía hambre.', 1], ['Llegaron tarde.', 0], ['Eran las tres.', 1]], explain: 'Indefinido-Formen (llamó, compré, llegaron) erzählen Ereignisse. Imperfecto-Formen (hacía, tenía, eran) beschreiben Wetter, Zustand und Uhrzeit.' },
    { type: 'fill', q: 'Ayer (yo) ___ a Marta en el supermercado. (ver)', answer: 'vi', explain: 'Ein einmaliges Ereignis gestern: Indefinido, vi (ohne Akzent).' },
    { type: 'fill', q: 'Cuando llegamos a casa, ___ las once de la noche. (ser)', answer: 'eran', explain: 'Die Uhrzeit ist der Hintergrund für das Ereignis llegamos: Imperfecto, eran.' },
    { type: 'fill', q: 'Cuando vivíamos en Roma, ___ pasta casi todos los días. (nosotros, comer)', answer: 'comíamos', explain: 'casi todos los días ist eine Gewohnheit in einem Lebensabschnitt: Imperfecto, comíamos.' },
    { type: 'fill', q: 'Estábamos cenando cuando ___ mis primos. (llegar)', answer: 'llegaron', explain: 'Die Ankunft unterbricht das Abendessen: cuando + Indefinido, llegaron.' },
    { type: 'fill', q: 'El domingo no fui a la fiesta porque me ___ la cabeza. (doler)', answer: 'dolía', explain: 'Der Grund ist ein Zustand im Hintergrund: Imperfecto, dolía.' },
    { type: 'cloze', q: 'Ayer {1} (yo, salir) de casa a las ocho. {2} (hacer) mucho frío y no {3} (haber) nadie en la calle.', answer: ['salí', 'Hacía', 'había'], explain: 'Das Ereignis steht im Indefinido (salí). Wetter und Situation sind Hintergrund: Imperfecto (hacía, había).' },
    { type: 'cloze', q: 'Anoche yo {1} (estar) durmiendo cuando {2} (sonar) el móvil. {3} (ser) mi jefe.', answer: ['estaba', 'sonó', 'Era'], explain: 'Laufende Handlung: estaba durmiendo. Unterbrechung: sonó. Wer es war, ist Beschreibung: era.' },
    { type: 'cloze', q: 'De niña, Carmen {1} (ir) siempre a la playa en verano. Pero un año su familia {2} (viajar) a los Pirineos y allí Carmen {3} (conocer) a su mejor amiga.', answer: ['iba', 'viajó', 'conoció'], explain: 'siempre ist die Gewohnheit: iba. un año leitet einmalige Ereignisse ein: viajó, conoció.' },
    { type: 'cloze', q: 'Cuando {1} (nosotros, llegar) al hotel, {2} (ser) muy tarde y el restaurante ya {3} (estar) cerrado.', answer: ['llegamos', 'era', 'estaba'], explain: 'Die Ankunft ist das Ereignis: llegamos. Uhrzeit und Zustand des Restaurants sind Hintergrund: era, estaba.' },
    { type: 'sort', q: 'Ich las gerade, als du angerufen hast.', words: ['estaba', 'leyendo', 'cuando', 'llamaste'], answer: 'Estaba leyendo cuando llamaste|Cuando llamaste estaba leyendo', explain: 'Laufende Handlung: estaba + Gerundio. Unterbrechung: cuando + Indefinido.' },
    { type: 'sort', q: 'Gestern bin ich nicht ausgegangen, weil ich müde war.', words: ['ayer', 'no', 'salí', 'porque', 'estaba', 'cansada'], answer: 'Ayer no salí porque estaba cansada|No salí ayer porque estaba cansada', explain: 'Ereignis im Indefinido (no salí), Grund als Zustand im Imperfecto (estaba cansada).' },
    { type: 'error', q: 'Anoche cenaba con Luis y después volví a casa.', bad: 'cenaba', answer: 'cené', explain: 'Zwei abgeschlossene Handlungen nacheinander (erst … dann …) stehen beide im Indefinido: cené y después volví.' },
    { type: 'error', q: 'Cuando fui niño, tenía muchos juguetes.', bad: 'fui', answer: 'era', explain: 'Die Kindheit ist Hintergrund: cuando era niño. Das Indefinido fui passt nur für ein abgeschlossenes Ereignis.' },
    { type: 'error', q: 'Estábamos viendo la tele cuando llegaba mi madre.', bad: 'llegaba', answer: 'llegó', explain: 'Die Ankunft unterbricht die laufende Handlung: cuando + Indefinido, llegó.' },
    { type: 'transform', instr: 'Bilde einen Satz mit cuando: Die erste Handlung lief gerade (estar + Gerundio), die zweite unterbrach sie.', q: 'Yo: cocinar. Tú: llegar.', answer: 'Estaba cocinando cuando llegaste|Yo estaba cocinando cuando llegaste|Estaba cocinando cuando tú llegaste|Yo estaba cocinando cuando tú llegaste|Cuando llegaste estaba cocinando|Cuando llegaste yo estaba cocinando|Cuando tú llegaste yo estaba cocinando|Cuando tú llegaste estaba cocinando', explain: 'Laufende Handlung im Imperfecto (estaba cocinando), Unterbrechung im Indefinido (llegaste).' },
    { type: 'transform', instr: 'Ersetze Todos los días durch Ayer und passe das Verb an.', q: 'Todos los días comíamos en casa.', answer: 'Ayer comimos en casa|Ayer nosotros comimos en casa|Ayer nosotras comimos en casa', explain: 'Aus der Gewohnheit wird ein einmaliges Ereignis: comíamos wird zu comimos.' },
    { type: 'transform', instr: 'Mache aus dem einmaligen Ereignis eine Gewohnheit: Ersetze El sábado durch Todos los sábados.', q: 'El sábado fui al mercado.', answer: 'Todos los sábados iba al mercado|Todos los sábados yo iba al mercado|Iba al mercado todos los sábados', explain: 'Eine Gewohnheit steht im Imperfecto: fui wird zu iba.' },
    { type: 'translate', q: 'Es regnete, als wir ankamen.', answer: 'Llovía cuando llegamos|Estaba lloviendo cuando llegamos|Cuando llegamos llovía|Cuando llegamos estaba lloviendo|Llovía cuando nosotros llegamos', explain: 'Der Regen ist der Hintergrund (llovía), die Ankunft das Ereignis (llegamos).' },
    { type: 'translate', q: 'Früher wohnte ich in Köln, aber 2020 bin ich nach Madrid gezogen.', hint: 'Köln = Colonia; umziehen = mudarse', answer: 'Antes vivía en Colonia, pero en 2020 me mudé a Madrid|Antes yo vivía en Colonia, pero en 2020 me mudé a Madrid|Yo antes vivía en Colonia, pero en 2020 me mudé a Madrid|Antes vivía en Colonia, pero en 2020 me fui a Madrid|Antes vivía en Colonia, pero me mudé a Madrid en 2020', explain: 'antes beschreibt den früheren Zustand (vivía), en 2020 nennt ein einmaliges Ereignis (me mudé).' },
    { type: 'translate', q: 'Ich bin nicht zur Arbeit gegangen, weil ich Fieber hatte.', hint: 'Fieber = la fiebre', answer: 'No fui al trabajo porque tenía fiebre|No fui a trabajar porque tenía fiebre|Yo no fui al trabajo porque tenía fiebre|Yo no fui a trabajar porque tenía fiebre', explain: 'Das Ereignis steht im Indefinido (no fui), der Grund ist ein Zustand im Imperfecto (tenía fiebre).' },
    { type: 'translate', q: 'Ich schlief, als du mich angerufen hast.', answer: 'Estaba durmiendo cuando me llamaste|Dormía cuando me llamaste|Yo estaba durmiendo cuando me llamaste|Yo dormía cuando me llamaste|Cuando me llamaste estaba durmiendo|Cuando me llamaste dormía|Cuando me llamaste yo estaba durmiendo|Cuando me llamaste yo dormía|Estaba durmiendo cuando tú me llamaste|Dormía cuando tú me llamaste', explain: 'Laufende Handlung im Imperfecto (estaba durmiendo oder dormía), Unterbrechung im Indefinido (llamaste).' },
  ],
},
{
  id: 'a2_imperativo',
  name: 'Imperativo afirmativo',
  de: 'Der bejahte Imperativ',
  desc: 'habla, ven, dímelo — Bitten, Anweisungen, Ratschläge',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit dem Imperativ bittest du jemanden um etwas, gibst Anweisungen (Rezepte, Wegbeschreibungen) oder Ratschläge. Im Spanischen klingt der Imperativ viel weniger streng als im Deutschen: <span class="es">Pasa, pasa</span> oder <span class="es">Dime</span> ist ganz normal und freundlich.</p>
<h3>tú und vosotros</h3>
<table>
<thead><tr><th></th><th>hablar</th><th>comer</th><th>escribir</th></tr></thead>
<tbody>
<tr><td>tú</td><td>habla</td><td>come</td><td>escribe</td></tr>
<tr><td>vosotros</td><td>hablad</td><td>comed</td><td>escribid</td></tr>
</tbody>
</table>
<ul>
<li><b>tú</b>: wie die 3. Person Singular im Presente, auch mit Stammwechsel: <span class="es">cierra, vuelve, pide</span>.</li>
<li><b>vosotros</b>: Aus dem -r des Infinitivs wird -d. Hier gibt es keine Ausnahmen: <span class="es">venid, haced, id</span>.</li>
</ul>
<h3>Acht unregelmäßige tú-Formen</h3>
<table>
<thead><tr><th>decir</th><th>hacer</th><th>poner</th><th>salir</th><th>tener</th><th>venir</th><th>ir</th><th>ser</th></tr></thead>
<tbody>
<tr><td>di</td><td>haz</td><td>pon</td><td>sal</td><td>ten</td><td>ven</td><td>ve</td><td>sé</td></tr>
</tbody>
</table>
<h3>usted und ustedes</h3>
<p>Für die Höflichkeitsform tauschst du den Vokal der Endung: Verben auf -ar bekommen <b>-e / -en</b>, Verben auf -er und -ir bekommen <b>-a / -an</b>. Ausgangspunkt ist die yo-Form im Presente.</p>
<table>
<thead><tr><th>yo (Presente)</th><th>usted</th><th>ustedes</th></tr></thead>
<tbody>
<tr><td>hablo</td><td>hable</td><td>hablen</td></tr>
<tr><td>como</td><td>coma</td><td>coman</td></tr>
<tr><td>tengo</td><td>tenga</td><td>tengan</td></tr>
<tr><td>sigo</td><td>siga</td><td>sigan</td></tr>
</tbody>
</table>
<div class="ex">Señora López, <b>pase</b> y <b>espere</b> un momento, por favor. — Frau López, kommen Sie herein und warten Sie bitte einen Moment.</div>
<h3>Pronomen werden angehängt</h3>
<p>Beim bejahten Imperativ hängen alle Pronomen <b>hinten am Verb</b>, als ein Wort. Die Reihenfolge ist wie immer: erst Person, dann Sache (<span class="es">me lo, se la</span>).</p>
<div class="ex">Compra el pan. → <b>Cómpralo.</b> · Di la verdad a Ana. → <b>Dísela.</b> · <b>Levántate.</b> · <b>Siéntese</b>, por favor.</div>
<p>Die Betonung bleibt dort, wo sie ohne Pronomen war. Deshalb brauchst du oft einen Akzent: <span class="es">compra → cómpralo</span>, <span class="es">di → dímelo</span>. Kurze Formen mit nur einem Pronomen bleiben ohne Akzent: <span class="es">dime, hazlo, ponte</span>. Bei <span class="es">vosotros</span> fällt vor <span class="es">os</span> das -d weg: <span class="es">sentaos, levantaos</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen stehen die Pronomen als eigene Wörter hinter dem Verb, und zwar erst die Sache, dann die Person: „Sag <b>es mir</b>!" Im Spanischen ist es ein einziges Wort und die Reihenfolge ist umgekehrt: <span class="es">¡Dí<b>melo</b>!</span> Außerdem benutzt das Deutsche für Gruppen oft den Infinitiv („Bitte zuhören!"). Im Spanischen nimmst du die vosotros-Form: <span class="es">¡Escuchad!</span>, nicht <span class="es">¡Escuchar!</span></div>
<div class="tip"><b>Tipp:</b> Das alles gilt nur für <b>bejahte</b> Befehle. Für „Tu das nicht!" gibt es eigene Formen, die du später lernst.</div>
`,
  items: [
    { type: 'mc', q: '___ más despacio, por favor. No te entiendo. (tú, hablar)', choices: ['Habla', 'Hablas', 'Hable', 'Hablad'], correct: 0, explain: 'Der tú-Imperativ ist wie die 3. Person Singular im Presente: habla. Hable wäre usted, hablad vosotros.' },
    { type: 'mc', q: 'Niños, ___ aquí un momento. (vosotros, venir)', choices: ['ven', 'venís', 'venid', 'vengan'], correct: 2, explain: 'vosotros: Aus dem -r des Infinitivs wird -d, also venir → venid.' },
    { type: 'mc', q: 'Señor García, ___ aquí, por favor. (usted, firmar)', choices: ['firma', 'firme', 'firmad', 'firmas'], correct: 1, explain: 'usted: Verben auf -ar bekommen -e, also firme. Firma wäre die tú-Form.' },
    { type: 'mc', q: 'Compra el pan. → Mit Pronomen:', choices: ['Lo compra.', 'Compralo.', 'Cómprala.', 'Cómpralo.'], correct: 3, explain: 'Das Pronomen wird angehängt. el pan ist maskulin (lo), und die Betonung bleibt auf com-, deshalb der Akzent: cómpralo.' },
    { type: 'mc', q: '¡Ve a tu habitación ahora mismo! — Von welchem Verb kommt ve in diesem Satz?', choices: ['ir', 'venir', 'ser', 'tener'], correct: 0, explain: 've ist der unregelmäßige tú-Imperativ von ir: Geh in dein Zimmer! Nach ir steht a + Ort.' },
    { type: 'mc', q: 'Señores, ___, por favor. La mesa está lista. (ustedes, pasar)', choices: ['pasan', 'pasad', 'pase', 'pasen'], correct: 3, explain: 'ustedes: Verben auf -ar bekommen -en, also pasen. Pase wäre nur eine Person (usted).' },
    { type: 'pairs', q: 'Ordne dem Infinitiv den tú-Imperativ zu.', pairs: [['decir', 'di'], ['hacer', 'haz'], ['poner', 'pon'], ['salir', 'sal'], ['ser', 'sé']], explain: 'Diese tú-Formen sind unregelmäßig und sehr kurz: di, haz, pon, sal, sé (mit Akzent, anders als das Pronomen se).' },
    { type: 'bucket', q: 'Wer wird angesprochen?', buckets: ['tú', 'vosotros', 'usted'], entries: [['Escucha.', 0], ['Escuchad.', 1], ['Escuche.', 2], ['Ven aquí.', 0], ['Venid aquí.', 1], ['Venga aquí.', 2]], explain: 'tú: escucha, ven. vosotros endet auf -d: escuchad, venid. usted tauscht den Vokal: escuche, venga.' },
    { type: 'fill', q: 'Carlos, ___ la ventana, por favor. Hace mucho calor. (abrir)', answer: 'abre', explain: 'Carlos wird geduzt: tú-Imperativ wie die 3. Person Presente, abre.' },
    { type: 'fill', q: 'Chicos, ___ el texto de la página 20. (leer)', answer: 'leed', explain: 'Mehrere Personen, die man duzt: vosotros. Aus leer wird leed.' },
    { type: 'fill', q: 'Marta, hija, ___ la verdad. (decir)', answer: 'di', explain: 'decir hat einen unregelmäßigen tú-Imperativ: di.' },
    { type: 'fill', q: '¡___ cuidado, Ana! El suelo está mojado. (tener)', answer: 'Ten', explain: 'tener hat einen unregelmäßigen tú-Imperativ: ten.' },
    { type: 'fill', q: 'Señora López, ___ un momento, por favor. (esperar)', answer: 'espere', explain: 'Señora López wird gesiezt: usted. Verben auf -ar bekommen -e: espere.' },
    { type: 'fill', q: 'Es muy tarde, hijo. ¡___ ya! (acostarse)', answer: 'Acuéstate', explain: 'tú-Imperativ mit Stammwechsel (acuesta) plus angehängtes te. Die Betonung bleibt auf -cues-, deshalb der Akzent: acuéstate.' },
    { type: 'cloze', q: '—Mamá, ¿puedo salir con mis amigos?\n—Sí, pero primero {1} (hacer) la cama y {2} (poner) la mesa.', answer: ['haz', 'pon'], explain: 'Die Mutter duzt ihr Kind. hacer und poner haben unregelmäßige tú-Formen: haz, pon.' },
    { type: 'cloze', q: 'Receta para ti: primero {1} (cortar) las patatas, después {2} (batir) los huevos y al final {3} (añadir) un poco de sal.', answer: ['corta', 'bate', 'añade'], explain: 'tú-Imperativ wie die 3. Person Presente: corta (-ar), bate und añade (-ir).' },
    { type: 'cloze', q: '—Perdone, ¿para ir a la estación?\n—{1} (usted, seguir) todo recto y {2} (usted, tomar) la segunda calle a la derecha.', answer: ['Siga', 'tome'], explain: 'usted: seguir geht von der yo-Form sigo aus und bekommt -a (siga). tomar bekommt -e (tome).' },
    { type: 'sort', q: 'Steh auf und komm frühstücken.', words: ['levántate', 'y', 'ven', 'a', 'desayunar'], answer: 'Levántate y ven a desayunar', explain: 'levántate: Imperativ mit angehängtem te und Akzent. ven ist der tú-Imperativ von venir.' },
    { type: 'sort', q: 'Legt die Bücher auf den Tisch.', words: ['poned', 'los libros', 'en', 'la mesa'], answer: 'Poned los libros en la mesa|Poned en la mesa los libros', explain: 'poned ist der vosotros-Imperativ von poner. Der Imperativ steht am Satzanfang.' },
    { type: 'error', q: '¡Pablo, por favor, hace los deberes ahora!', bad: 'hace', answer: 'haz', explain: 'hacer hat einen unregelmäßigen tú-Imperativ: haz. hace ist nur das Presente (er macht).' },
    { type: 'error', q: 'Chicos, escuchar con atención, por favor.', bad: 'escuchar', answer: 'escuchad', explain: 'Für eine Gruppe nimmt man im Spanischen nicht den Infinitiv, sondern den vosotros-Imperativ auf -d: escuchad.' },
    { type: 'error', q: 'Señor Ruiz, pasa y siéntese, por favor.', bad: 'pasa', answer: 'pase', explain: 'Señor Ruiz wird gesiezt (siéntese). Dann muss auch das erste Verb in der usted-Form stehen: pase.' },
    { type: 'transform', instr: 'Ersetze beide Objekte durch Pronomen.', q: 'Di la verdad a tu madre.', answer: 'Dísela', explain: 'a tu madre wird le, vor la aber se: se + la. Beide hängen am Verb, mit Akzent auf der betonten Silbe: dísela.' },
    { type: 'transform', instr: 'Mache aus der Frage eine direkte Aufforderung an dieselbe Person.', q: '¿Puedes cerrar la puerta?', answer: 'Cierra la puerta|Cierra la puerta, por favor|Por favor, cierra la puerta|Ciérrala|Ciérrala, por favor', explain: 'cerrar hat einen Stammwechsel (e → ie), auch im tú-Imperativ: cierra.' },
    { type: 'transform', instr: 'Sprich jetzt mehrere Freunde an (vosotros).', q: 'Ven a mi casa y trae algo de beber.', answer: 'Venid a mi casa y traed algo de beber', explain: 'vosotros: Aus dem -r des Infinitivs wird -d. venir → venid, traer → traed.' },
    { type: 'translate', q: 'Komm her, Laura!', answer: '¡Ven aquí, Laura!|Ven acá, Laura|Laura, ven aquí|Laura, ven acá|Ven, Laura', explain: 'venir hat einen unregelmäßigen tú-Imperativ: ven.' },
    { type: 'translate', q: 'Sag es mir! (zu einem Freund)', answer: '¡Dímelo!', explain: 'di + me + lo in einem Wort, erst Person, dann Sache. Die Betonung bleibt auf di, deshalb der Akzent: dímelo.' },
    { type: 'translate', q: 'Setzt euch, bitte. (zu Freunden)', answer: 'Sentaos, por favor|Por favor, sentaos|Sentaos', explain: 'sentad + os: Vor os fällt das -d weg, also sentaos.' },
    { type: 'translate', q: 'Gib mir das Buch, bitte. (zu einer Freundin)', answer: 'Dame el libro, por favor|Por favor, dame el libro|Dame el libro', explain: 'dar: tú-Imperativ da. Das Pronomen me wird angehängt: dame (ohne Akzent, weil die Betonung von selbst auf da liegt).' },
  ],
},
{
  id: 'a2_perifrasis',
  name: 'Perífrasis verbales',
  de: 'Verbgefüge: zwei Verben, eine Bedeutung',
  desc: 'acabar de, volver a, dejar de, seguir + Gerundio, hay que, soler',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wo das Deutsche kleine Wörter wie „gerade", „wieder", „immer noch" oder „normalerweise" benutzt, nimmt das Spanische oft <b>zwei Verben</b>: Das erste wird konjugiert, das zweite bleibt im Infinitiv oder Gerundio. Diese Verbgefüge heißen <span class="es">perífrasis</span>. Du kennst schon zwei: <span class="es">ir a</span> + Infinitiv und <span class="es">tener que</span> + Infinitiv.</p>
<h3>Die wichtigsten Verbgefüge</h3>
<table>
<thead><tr><th>Verbgefüge</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>acabar <b>de</b> + Infinitiv</td><td>gerade etwas getan haben</td><td>Acabo de comer.</td></tr>
<tr><td>empezar <b>a</b> + Infinitiv</td><td>anfangen zu</td><td>Empieza a llover.</td></tr>
<tr><td>volver <b>a</b> + Infinitiv</td><td>etwas wieder tun</td><td>Vuelvo a llamar.</td></tr>
<tr><td>dejar <b>de</b> + Infinitiv</td><td>aufhören zu</td><td>Dejó de fumar.</td></tr>
<tr><td>seguir + <b>Gerundio</b></td><td>etwas immer noch tun</td><td>Sigo trabajando aquí.</td></tr>
<tr><td>hay que + Infinitiv</td><td>man muss</td><td>Hay que esperar.</td></tr>
<tr><td>deber + Infinitiv</td><td>sollen, müssen</td><td>Debes descansar.</td></tr>
<tr><td>soler + Infinitiv</td><td>etwas normalerweise tun</td><td>Suelo cenar tarde.</td></tr>
</tbody>
</table>
<ul>
<li>Denk an die Stammwechsel: <span class="es">emp<b>ie</b>zo, v<b>ue</b>lvo, s<b>ue</b>lo, s<b>i</b>go</span>.</li>
<li><span class="es">hay que</span> ist unpersönlich und ändert sich nie. Wenn eine bestimmte Person etwas tun muss, nimm <span class="es">tener que</span>: <span class="es">Hay que estudiar</span> (man muss) – <span class="es">Tengo que estudiar</span> (ich muss).</li>
<li><span class="es">soler</span> gibt es nur im Presente und Imperfecto: <span class="es">suelo</span> (ich … normalerweise), <span class="es">solía</span> (ich … früher immer).</li>
</ul>
<h3>Wohin mit dem Pronomen?</h3>
<p>Es gibt zwei richtige Plätze: <b>vor</b> dem konjugierten Verb oder <b>hinten</b> am Infinitiv bzw. Gerundio. Nie dazwischen!</p>
<div class="ex"><b>Lo</b> tengo que hacer. = Tengo que hacer<b>lo</b>. — Ich muss es machen.<br><b>La</b> sigo buscando. = Sigo buscándo<b>la</b>. — Ich suche sie immer noch.</div>
<p>Nur bei <span class="es">hay que</span> gibt es einen einzigen Platz, nämlich hinten: <span class="es">Hay que hacer<b>lo</b>.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Drei typische Fehler. Erstens: „Ich <b>habe gerade</b> gegessen" ist auf Deutsch Perfekt, auf Spanisch steht <span class="es">acabar de</span> im <b>Presente</b>: <span class="es">Acabo de comer</span>, nicht <span class="es">He justo comido</span>. Zweitens: Nach „weiter" steht im Deutschen der Infinitiv („weiter arbeiten"), nach <span class="es">seguir</span> aber immer das <b>Gerundio</b>: <span class="es">Sigo trabajando</span>, nicht <span class="es">Sigo trabajar</span>. Drittens: Die Präposition lässt sich nicht aus dem Deutschen ableiten. „aufhören <b>zu</b>" ist <span class="es">dejar <b>de</b></span>, „anfangen <b>zu</b>" ist <span class="es">empezar <b>a</b></span>.</div>
<div class="tip"><b>Tipp:</b> Lerne jedes Verbgefüge als festen Block mit seiner Präposition: <span class="es">acabar-de, dejar-de, empezar-a, volver-a</span>. Nach <span class="es">deber</span> und <span class="es">soler</span> folgt der Infinitiv direkt, ohne Präposition.</div>
`,
  items: [
    { type: 'mc', q: 'Wie sagst du: Ich bin gerade angekommen?', choices: ['Acabo de llegar.', 'Acabo a llegar.', 'He justo llegado.', 'Acabo llegando.'], correct: 0, explain: 'gerade etwas getan haben = acabar de + Infinitiv, mit acabar im Presente: acabo de llegar.' },
    { type: 'mc', q: 'Mi hijo empezó ___ andar con un año.', choices: ['de', 'a', 'que', 'en'], correct: 1, explain: 'empezar verlangt die Präposition a vor dem Infinitiv: empezar a andar.', tag: 'preposiciones' },
    { type: 'mc', q: 'Mi padre dejó ___ fumar hace dos años.', choices: ['a', 'que', 'de', 'por'], correct: 2, explain: 'aufhören zu = dejar de + Infinitiv.', tag: 'preposiciones' },
    { type: 'mc', q: 'Son las once de la noche y Ana sigue ___.', choices: ['trabajar', 'a trabajar', 'trabajado', 'trabajando'], correct: 3, explain: 'Nach seguir steht immer das Gerundio: sigue trabajando (sie arbeitet immer noch).' },
    { type: 'mc', q: 'Para viajar a Estados Unidos ___ tener pasaporte.', choices: ['hay que', 'hay', 'tiene de', 'debe que'], correct: 0, explain: 'man muss = hay que + Infinitiv. Die Form ist unpersönlich und bleibt immer gleich.' },
    { type: 'mc', q: 'Los domingos (yo) ___ comer con mis padres.', choices: ['solo', 'suelo', 'suelo a', 'suelo de'], correct: 1, explain: 'soler hat den Stammwechsel o → ue (suelo) und steht ohne Präposition vor dem Infinitiv.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Tengo lo que hacer.', 'Tengo que lo hacer.', 'Lo tengo que hacer.', 'Tengo que hacer lo.'], correct: 2, explain: 'Das Pronomen steht vor dem konjugierten Verb (lo tengo que hacer) oder hängt am Infinitiv (tengo que hacerlo). Nie dazwischen.', tag: 'pronombres' },
    { type: 'pairs', q: 'Was bedeutet das Verbgefüge?', pairs: [['acabar de + Infinitiv', 'gerade etwas getan haben'], ['volver a + Infinitiv', 'etwas wieder tun'], ['dejar de + Infinitiv', 'mit etwas aufhören'], ['seguir + Gerundio', 'etwas immer noch tun'], ['soler + Infinitiv', 'etwas normalerweise tun']], explain: 'Das konjugierte Verb verliert seine eigene Bedeutung (volver = zurückkehren) und bekommt im Verbgefüge eine neue (volver a = wieder tun).' },
    { type: 'bucket', q: 'Was steht zwischen den beiden Verben?', buckets: ['a', 'de', 'nichts'], entries: [['empezar … estudiar', 0], ['dejar … fumar', 1], ['volver … llamar', 0], ['acabar … llegar', 1], ['deber … descansar', 2], ['soler … cenar', 2]], explain: 'empezar a, volver a – acabar de, dejar de – deber und soler stehen direkt vor dem Infinitiv.', tag: 'preposiciones' },
    { type: 'fill', q: 'No tengo hambre, gracias: ___ de comer. (yo, acabar)', answer: 'acabo', explain: 'acabar de steht im Presente, auch wenn das Deutsche Perfekt benutzt (ich habe gerade gegessen): acabo de comer.' },
    { type: 'fill', q: '—¿Todavía vives en Berlín? —Sí, sigo ___ allí. (vivir)', answer: 'viviendo', explain: 'Nach seguir steht das Gerundio: sigo viviendo (ich wohne immer noch dort).' },
    { type: 'fill', q: 'En la biblioteca ___ que hablar en voz baja. (man muss)', answer: 'hay', explain: 'Eine Regel für alle, ohne bestimmte Person: hay que + Infinitiv.' },
    { type: 'fill', q: 'Mi abuelo ___ pasear por el parque todas las mañanas. (soler)', answer: 'suele', explain: 'soler mit Stammwechsel o → ue: él suele. Danach folgt der Infinitiv ohne Präposition.' },
    { type: 'fill', q: 'El médico dice que (yo) ___ beber más agua. (deber)', answer: 'debo', explain: 'deber + Infinitiv drückt eine Pflicht oder einen Rat aus. deber ist regelmäßig: yo debo.' },
    { type: 'fill', q: 'Luis dejó ___ estudiar alemán porque no tenía tiempo.', answer: 'de', explain: 'aufhören zu = dejar de + Infinitiv.', tag: 'preposiciones' },
    { type: 'cloze', q: '—¿Quieres un café?\n—No, gracias, {1} (yo, acabar) de tomar uno.\n—¿Y un cigarrillo?\n—No, el año pasado {2} (yo, dejar) de fumar.', answer: ['acabo', 'dejé'], explain: 'acabar de steht im Presente (gerade eben). el año pasado verlangt das Indefinido: dejé de fumar.' },
    { type: 'cloze', q: 'Ayer {1} (empezar) a llover a las tres y hoy {2} (seguir) {3} (llover).', answer: ['empezó', 'sigue', 'lloviendo'], explain: 'ayer: Indefinido (empezó). hoy: Presente mit Stammwechsel (sigue). Nach seguir steht das Gerundio (lloviendo).' },
    { type: 'cloze', q: 'Normalmente {1} (yo, soler) cenar a las nueve, pero hoy {2} (yo, tener) que trabajar hasta tarde. Mañana {3} (yo, volver) a cenar pronto.', answer: ['suelo', 'tengo', 'vuelvo'], explain: 'soler und volver haben den Stammwechsel o → ue: suelo, vuelvo. tener que: tengo que.' },
    { type: 'sort', q: 'Ich muss es heute machen.', words: ['tengo', 'que', 'hacerlo', 'hoy'], answer: 'Tengo que hacerlo hoy|Hoy tengo que hacerlo', explain: 'Das Pronomen hängt hier am Infinitiv: hacerlo. tengo und que bleiben zusammen.' },
    { type: 'sort', q: 'Meine Schwester ist gerade aus dem Haus gegangen.', words: ['mi hermana', 'acaba de', 'salir', 'de casa'], answer: 'Mi hermana acaba de salir de casa|Acaba de salir de casa mi hermana', explain: 'acabar de + Infinitiv: acaba de salir (sie ist gerade gegangen).' },
    { type: 'error', q: 'Sigo trabajar en la misma empresa.', bad: 'trabajar', answer: 'trabajando', explain: 'Nach seguir steht das Gerundio, nicht der Infinitiv: sigo trabajando.' },
    { type: 'error', q: 'Acabo a llegar del trabajo y estoy muy cansado.', bad: 'a', answer: 'de', explain: 'gerade etwas getan haben = acabar de + Infinitiv, nicht acabar a.', tag: 'preposiciones' },
    { type: 'error', q: 'Los sábados solo cenar con amigos en un bar.', bad: 'solo', answer: 'suelo', explain: 'soler hat den Stammwechsel o → ue: yo suelo. solo bedeutet nur oder allein.' },
    { type: 'transform', instr: 'Sag dasselbe mit volver a + Infinitiv (ohne otra vez).', q: 'Leo el libro otra vez.', answer: 'Vuelvo a leer el libro|Yo vuelvo a leer el libro', explain: 'etwas wieder tun = volver a + Infinitiv. volver mit Stammwechsel: vuelvo.' },
    { type: 'transform', instr: 'Stelle das Pronomen an die andere mögliche Stelle.', q: 'Tengo que llamarla hoy.', answer: 'La tengo que llamar hoy|Hoy la tengo que llamar', explain: 'Das Pronomen kann am Infinitiv hängen oder vor dem konjugierten Verb stehen: la tengo que llamar.', tag: 'pronombres' },
    { type: 'transform', instr: 'Sag dasselbe mit soler + Infinitiv (ohne normalmente).', q: 'Normalmente desayuno en casa.', answer: 'Suelo desayunar en casa|Yo suelo desayunar en casa', explain: 'etwas normalerweise tun = soler + Infinitiv: suelo desayunar.' },
    { type: 'translate', q: 'Ich habe gerade gegessen.', answer: 'Acabo de comer|Yo acabo de comer', explain: 'gerade + deutsches Perfekt = acabar de im Presente + Infinitiv. Nicht: he justo comido.' },
    { type: 'translate', q: 'Es regnet immer noch.', answer: 'Sigue lloviendo|Todavía sigue lloviendo|Todavía llueve|Todavía está lloviendo|Aún llueve|Aún está lloviendo|Aún sigue lloviendo', explain: 'immer noch = seguir + Gerundio: sigue lloviendo. Möglich ist auch todavía + Verb.' },
    { type: 'translate', q: 'Man muss viel Wasser trinken.', answer: 'Hay que beber mucha agua|Hay que tomar mucha agua|Se debe beber mucha agua', explain: 'man muss = hay que + Infinitiv. agua ist feminin, deshalb mucha agua.' },
    { type: 'translate', q: 'Sie hat aufgehört zu rauchen.', answer: 'Ha dejado de fumar|Dejó de fumar|Ella ha dejado de fumar|Ella dejó de fumar', explain: 'aufhören zu = dejar de + Infinitiv. Ohne Zeitangabe sind Perfecto und Indefinido möglich.' },
  ],
},
{
  id: 'a2_comparativos',
  name: 'Comparativos y superlativos',
  de: 'Vergleichen: Komparativ und Superlativ',
  desc: 'más … que, tan … como, el mejor, carísimo',
  area: 'sustantivo-adjetivo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Größer, billiger, genauso gut, am besten: Sobald du Dinge, Personen oder Orte vergleichst, brauchst du diese Formen. Das Spanische macht es dir leicht: Das Adjektiv bekommt keine Steigerungsendung wie im Deutschen (groß – größ<b>er</b>), sondern du setzt einfach ein Wort davor.</p>
<h3>Mehr, weniger, gleich</h3>
<table>
<thead><tr><th>Vergleich</th><th>Form</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>mehr</td><td>más … <b>que</b></td><td>Madrid es más grande que Sevilla.</td></tr>
<tr><td>weniger</td><td>menos … <b>que</b></td><td>El tren es menos caro que el avión.</td></tr>
<tr><td>gleich (Adjektiv, Adverb)</td><td>tan … <b>como</b></td><td>Ana es tan alta como su madre.</td></tr>
<tr><td>gleich viel (Substantiv)</td><td>tanto/a/os/as … <b>como</b></td><td>Tengo tantos libros como tú.</td></tr>
</tbody>
</table>
<ul>
<li>Das Adjektiv passt sich weiter an: <span class="es">Ana es más alt<b>a</b> que Luis.</span></li>
<li><span class="es">tanto</span> richtet sich nach dem Substantiv: <span class="es">tanto dinero, tanta gente, tantos amigos, tantas horas</span>.</li>
<li>Nach einem Verb steht <span class="es">tanto como</span>: <span class="es">Trabajo tanto como tú.</span></li>
</ul>
<h3>Vier unregelmäßige Formen</h3>
<table>
<thead><tr><th>Grundform</th><th>Komparativ</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>bueno / bien</td><td><b>mejor</b></td><td>Este vino es mejor que el otro.</td></tr>
<tr><td>malo / mal</td><td><b>peor</b></td><td>Hoy me siento peor que ayer.</td></tr>
<tr><td>älter (Personen)</td><td><b>mayor</b></td><td>Mi hermana es mayor que yo.</td></tr>
<tr><td>jünger (Personen)</td><td><b>menor</b></td><td>Luis es menor que su primo.</td></tr>
</tbody>
</table>
<p>Diese Formen sind für maskulin und feminin gleich. Im Plural: <span class="es">mejores, peores, mayores, menores</span>. Nie <span class="es">más mejor</span>!</p>
<h3>Superlativ: der, die, das …ste</h3>
<p>Artikel + <span class="es">más / menos</span> + Adjektiv + <b>de</b>: <span class="es">Es <b>la</b> ciudad <b>más</b> bonita <b>de</b> España.</span> Mit den unregelmäßigen Formen: <span class="es">el mejor restaurante de la ciudad</span>.</p>
<h3>Sehr, sehr: -ísimo</h3>
<p>Mit <b>-ísimo/a</b> sagst du „extrem" oder „super": <span class="es">caro → carísimo</span>, <span class="es">fácil → facilísimo</span>, <span class="es">buena → buenísima</span>. Achte auf die Schreibung: <span class="es">rico → ri<b>qu</b>ísimo</span>, <span class="es">largo → lar<b>gu</b>ísimo</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Deutsch „als" ist <span class="es">que</span>, deutsch „wie" ist <span class="es">como</span>. Viele Deutsche vermischen das und sagen <span class="es">más grande como</span>. Richtig ist: <span class="es">más … <b>que</b></span> und <span class="es">tan … <b>como</b></span>. Zweite Falle: „der Größte <b>in</b> der Klasse" heißt <span class="es">el más alto <b>de</b> la clase</span>, nicht <span class="es">en la clase</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Vor einer <b>Zahl</b> steht <span class="es">de</span> statt <span class="es">que</span>: <span class="es">Cuesta más <b>de</b> cien euros.</span></li>
<li>Nach <span class="es">que</span> und <span class="es">como</span> stehen <span class="es">yo</span> und <span class="es">tú</span>, nicht mí und ti: <span class="es">Es mayor que <b>yo</b>.</span></li>
<li><span class="es">más grande</span> meint die Größe, <span class="es">mayor</span> das Alter: <span class="es">mi hermano mayor</span> ist mein älterer Bruder.</li>
</ul>
`,
  items: [
    { type: 'mc', q: 'Madrid es más grande ___ Sevilla.', choices: ['que', 'como', 'de', 'a'], correct: 0, explain: 'Deutsch „als" nach más oder menos ist que: más grande que.' },
    { type: 'mc', q: 'Mi hermano es tan alto ___ yo.', choices: ['que', 'de', 'como', 'cómo'], correct: 2, explain: 'Gleichheit: tan + Adjektiv + como (ohne Akzent). que steht nur nach más und menos.' },
    { type: 'mc', q: 'Este restaurante es bueno, pero el otro es ___.', choices: ['más mejor', 'mejor', 'más bien', 'buenísimo que'], correct: 1, explain: 'bueno hat einen unregelmäßigen Komparativ: mejor. Davor steht kein más.' },
    { type: 'mc', q: 'Tengo ___ libros como tú.', choices: ['tan', 'tanto', 'tantas', 'tantos'], correct: 3, explain: 'Vor einem Substantiv steht tanto und richtet sich nach ihm: libros ist maskulin Plural, also tantos.' },
    { type: 'mc', q: 'El Teide es la montaña más alta ___ España.', choices: ['en', 'de', 'que', 'como'], correct: 1, explain: 'Beim Superlativ nennt de die Gruppe oder den Ort: la más alta de España. Nicht en wie im Deutschen.', tag: 'preposiciones' },
    { type: 'mc', q: 'El billete cuesta más ___ cien euros.', choices: ['que', 'como', 'de', 'a'], correct: 2, explain: 'Vor einer Zahl steht más de, nicht más que: más de cien euros.', tag: 'preposiciones' },
    { type: 'pairs', q: 'Ordne die Form auf -ísimo zu.', pairs: [['muy rico', 'riquísimo'], ['muy fácil', 'facilísimo'], ['muy largo', 'larguísimo'], ['muy bueno', 'buenísimo'], ['muy grande', 'grandísimo']], explain: 'Der Endvokal fällt weg und -ísimo kommt dazu. Damit der Laut gleich bleibt, wird c zu qu (riquísimo) und g zu gu (larguísimo).' },
    { type: 'bucket', q: 'tan oder tanto/tanta/tantos/tantas? Was steht vor diesem Ausdruck?', buckets: ['tan', 'tanto / tanta / tantos / tantas'], entries: [['… rápido como tú', 0], ['… dinero como él', 1], ['… amigos como ella', 1], ['… cara como la otra', 0], ['… bien como antes', 0], ['… gente como ayer', 1]], explain: 'Vor Adjektiven und Adverbien (rápido, cara, bien) steht tan. Vor Substantiven (dinero, amigos, gente) steht tanto in der passenden Form.' },
    { type: 'fill', q: 'Mi hermana tiene 30 años y yo tengo 25: ella es ___ que yo. (älter, ein Wort)', answer: 'mayor', explain: 'Für das Alter von Personen nimmt man mayor (älter) und menor (jünger).' },
    { type: 'fill', q: 'Ayer hacía 35 grados y hoy hace 30: hoy hace ___ calor que ayer.', answer: 'menos', explain: 'Weniger Hitze als gestern: menos + Substantiv + que.' },
    { type: 'fill', q: 'Ana no tiene ___ paciencia como su madre.', answer: 'tanta', explain: 'paciencia ist ein feminines Substantiv im Singular, also tanta … como.' },
    { type: 'fill', q: 'Me siento muy mal. Hoy estoy todavía ___ que ayer. (mal)', answer: 'peor', explain: 'mal hat einen unregelmäßigen Komparativ: peor. Nicht más mal.' },
    { type: 'fill', q: 'Este reloj cuesta 5000 euros: ¡es ___! (caro, ein Wort)', answer: 'carísimo', explain: 'caro verliert das -o und bekommt -ísimo: carísimo (extrem teuer).' },
    { type: 'fill', q: 'El Amazonas es el río ___ largo de América.', answer: 'más', explain: 'Superlativ: Artikel + Substantiv + más + Adjektiv + de.' },
    { type: 'cloze', q: '—¿Qué coche prefieres?\n—El rojo. Es {1} rápido {2} el azul, pero también cuesta más {3} 20 000 euros.', answer: ['más', 'que', 'de'], explain: 'más + Adjektiv + que beim Vergleich. Vor einer Zahl steht más de.' },
    { type: 'cloze', q: 'Mi hermano Luis tiene 12 años y yo tengo 15. Yo soy {1} que él. Pero Luis es {2} alto como yo: los dos medimos 1,60.', answer: ['mayor', 'tan'], explain: 'älter bei Personen: mayor que. Gleich groß: tan alto como.' },
    { type: 'cloze', q: 'En mi clase hay {1} chicos como chicas: diez y diez. Marta es la {2} inteligente {3} la clase.', answer: ['tantos', 'más', 'de'], explain: 'Gleich viele: tantos chicos como. Superlativ: la más inteligente de la clase.' },
    { type: 'sort', q: 'Dieses Buch ist interessanter als der Film.', words: ['este libro', 'es', 'más', 'interesante', 'que', 'la película'], answer: 'Este libro es más interesante que la película', explain: 'más + Adjektiv + que. Das Adjektiv steht zwischen más und que.' },
    { type: 'sort', q: 'Es ist das beste Restaurant der Stadt.', words: ['es', 'el mejor', 'restaurante', 'de', 'la ciudad'], answer: 'Es el mejor restaurante de la ciudad', explain: 'mejor steht vor dem Substantiv. Die Gruppe folgt mit de: de la ciudad.' },
    { type: 'error', q: 'Mi piso es más grande como tu casa.', bad: 'como', answer: 'que', explain: 'Nach más und menos steht que. como steht nur nach tan und tanto.' },
    { type: 'error', q: 'Juan es el chico más alto en la clase.', bad: 'en', answer: 'de', explain: 'Beim Superlativ steht de vor der Gruppe: el más alto de la clase.', tag: 'preposiciones' },
    { type: 'error', q: 'No tengo tan dinero como mi hermano.', bad: 'tan', answer: 'tanto', explain: 'Vor einem Substantiv steht tanto, nicht tan: tanto dinero como.' },
    { type: 'transform', instr: 'Vergleiche die beiden mit más … que.', q: 'Pedro: 1,80 m. Luis: 1,70 m. (alto)', answer: 'Pedro es más alto que Luis', explain: 'Pedro ist größer: más alto que.' },
    { type: 'transform', instr: 'Vergleiche die beiden mit tan … como. Beginne mit Ana.', q: 'Ana: 20 años. Eva: 20 años. (joven)', answer: 'Ana es tan joven como Eva', explain: 'Beide sind gleich jung: tan + Adjektiv + como.' },
    { type: 'transform', instr: 'Ersetze muy + Adjektiv durch die Form auf -ísimo.', q: 'El examen fue muy difícil.', answer: 'El examen fue dificilísimo', explain: 'difícil + -ísimo: dificilísimo. Der Akzent steht jetzt nur noch auf -ísimo.' },
    { type: 'translate', q: 'Ich bin älter als mein Bruder.', answer: 'Soy mayor que mi hermano|Yo soy mayor que mi hermano', explain: 'älter bei Personen: mayor. als: que.' },
    { type: 'translate', q: 'Sie ist so groß wie ihre Mutter.', answer: 'Es tan alta como su madre|Ella es tan alta como su madre', explain: 'so … wie: tan … como. Körpergröße von Personen: alto/alta, hier feminin.' },
    { type: 'translate', q: 'Das ist die schönste Stadt in Spanien.', answer: 'Es la ciudad más bonita de España|Esta es la ciudad más bonita de España|Esa es la ciudad más bonita de España|Es la ciudad más hermosa de España|Es la ciudad más bella de España|Es la ciudad más guapa de España', explain: 'Superlativ: la ciudad más bonita. Deutsch „in" wird hier zu de: de España.' },
    { type: 'translate', q: 'Ich habe mehr als zwanzig Bücher.', answer: 'Tengo más de veinte libros|Yo tengo más de veinte libros|Tengo más de 20 libros', explain: 'Vor einer Zahl steht más de, nicht más que.' },
  ],
},
{
  id: 'a2_indefinidos',
  name: 'Indefinidos y doble negación',
  de: 'Etwas, jemand, kein — und die doppelte Verneinung',
  desc: 'algo/nada, alguien/nadie, algún/ningún, nunca, tampoco',
  area: 'pronombres',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit diesen kleinen Wörtern sprichst du über unbestimmte Dinge und Personen: <b>etwas, jemand, irgendein</b> – und über das Gegenteil: <b>nichts, niemand, kein, nie</b>. Du brauchst sie ständig: „Möchtest du etwas?", „Es ist niemand da", „Ich habe keine Ahnung".</p>
<h3>Die Paare</h3>
<table>
<thead><tr><th>positiv</th><th>negativ</th><th>für</th></tr></thead>
<tbody>
<tr><td>algo (etwas)</td><td>nada (nichts)</td><td>Sachen</td></tr>
<tr><td>alguien (jemand)</td><td>nadie (niemand)</td><td>Personen</td></tr>
<tr><td>algún, alguna, algunos, algunas (irgendein, einige)</td><td>ningún, ninguna (kein)</td><td>vor einem Substantiv</td></tr>
<tr><td>alguno, alguna (einer, eine)</td><td>ninguno, ninguna (keiner, keine)</td><td>allein, ohne Substantiv</td></tr>
<tr><td>siempre (immer)</td><td>nunca (nie)</td><td>Zeit</td></tr>
<tr><td>también (auch)</td><td>tampoco (auch nicht)</td><td>Zustimmung</td></tr>
</tbody>
</table>
<ul>
<li><span class="es">algo, nada, alguien, nadie</span> ändern sich nie.</li>
<li>Vor einem <b>maskulinen Substantiv im Singular</b> werden <span class="es">alguno</span> und <span class="es">ninguno</span> kurz: <span class="es"><b>algún</b> libro, <b>ningún</b> problema</span>. Steht kein Substantiv dahinter, bleibt die lange Form: <span class="es">—¿Tienes algún libro? —No, <b>ninguno</b>.</span></li>
<li><span class="es">ningún / ninguna</span> steht fast immer im Singular: <span class="es">No tengo ninguna pregunta.</span></li>
<li>Vor Personen steht wie immer <span class="es">a</span>: <span class="es">No conozco <b>a</b> nadie. ¿Has visto <b>a</b> alguien?</span></li>
</ul>
<h3>Die doppelte Verneinung</h3>
<p>Steht das negative Wort <b>hinter</b> dem Verb, brauchst du <span class="es">no</span> <b>vor</b> dem Verb. Steht es <b>vor</b> dem Verb, fällt <span class="es">no</span> weg.</p>
<table>
<thead><tr><th>negatives Wort hinter dem Verb</th><th>negatives Wort vor dem Verb</th></tr></thead>
<tbody>
<tr><td><b>No</b> viene <b>nadie</b>.</td><td><b>Nadie</b> viene.</td></tr>
<tr><td><b>No</b> voy <b>nunca</b> al teatro.</td><td><b>Nunca</b> voy al teatro.</td></tr>
<tr><td>Yo <b>no</b> lo sé <b>tampoco</b>.</td><td>Yo <b>tampoco</b> lo sé.</td></tr>
</tbody>
</table>
<p><span class="es">nada</span> als Objekt steht normalerweise hinter dem Verb: <span class="es">No veo nada. No quiero nada.</span> Auch mehrere negative Wörter in einem Satz sind richtig: <span class="es">No le digo nunca nada a nadie.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen reicht ein einziges Verneinungswort: „Ich sehe <b>nichts</b>." Zwei wären falsch oder würden sich aufheben. Im Spanischen ist die doppelte Verneinung <b>Pflicht</b>: <span class="es"><b>No</b> veo <b>nada</b>.</span> Wer wörtlich übersetzt, sagt <span class="es">Veo nada</span> – das ist falsch. Zweite Falle: „Ich <b>auch nicht</b>" heißt <span class="es">Yo <b>tampoco</b></span>, nicht <span class="es">Yo también no</span>.</div>
<div class="tip"><b>Tipp:</b> In Fragen und bejahten Sätzen nimmst du die positive Form (<span class="es">¿Quieres algo?</span>), in verneinten Sätzen die negative (<span class="es">No quiero nada</span>). <span class="es">No quiero algo</span> geht nicht.</div>
`,
  items: [
    { type: 'mc', q: 'Está muy oscuro. No veo ___.', choices: ['algo', 'nada', 'alguien', 'también'], correct: 1, explain: 'Im verneinten Satz steht die negative Form: no … nada. Die doppelte Verneinung ist im Spanischen Pflicht.' },
    { type: 'mc', q: '—¿Hay ___ en casa? —No, no hay nadie.', choices: ['algo', 'alguno', 'alguien', 'nadie'], correct: 2, explain: 'In der Frage steht die positive Form. Die Antwort mit nadie zeigt: Es geht um Personen, also alguien.' },
    { type: 'mc', q: 'No tengo ___ problema con mi jefe.', choices: ['ninguno', 'ningún', 'ninguna', 'algún'], correct: 1, explain: 'Vor einem maskulinen Substantiv im Singular wird ninguno zu ningún: ningún problema (el problema ist maskulin).' },
    { type: 'mc', q: '—No me gusta el pescado. —A mí ___.', choices: ['también', 'no', 'nunca', 'tampoco'], correct: 3, explain: 'auch nicht = tampoco. también passt nur als Reaktion auf einen bejahten Satz.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Nunca voy al teatro.', 'Nunca no voy al teatro.', 'Voy nunca al teatro.', 'No nunca voy al teatro.'], correct: 0, explain: 'Steht nunca vor dem Verb, fällt no weg. Steht es dahinter, braucht man no: No voy nunca al teatro.', tag: 'sintaxis' },
    { type: 'mc', q: '¿Tienes ___ pregunta?', choices: ['algún', 'alguno', 'algo', 'alguna'], correct: 3, explain: 'pregunta ist feminin, also alguna. algún steht nur vor maskulinen Substantiven.' },
    { type: 'pairs', q: 'Ordne das Gegenteil zu.', pairs: [['algo', 'nada'], ['alguien', 'nadie'], ['siempre', 'nunca'], ['también', 'tampoco'], ['algún libro', 'ningún libro']], explain: 'Jedes positive Wort hat einen negativen Partner: etwas – nichts, jemand – niemand, immer – nie, auch – auch nicht, irgendein – kein.' },
    { type: 'bucket', q: 'Ist der Satz richtig oder falsch?', buckets: ['richtig', 'falsch'], entries: [['No tengo nada.', 0], ['Tengo nada.', 1], ['Nadie llama.', 0], ['No llama nadie.', 0], ['Nadie no llama.', 1], ['Nunca no bebo café.', 1]], explain: 'Negatives Wort hinter dem Verb: no ist Pflicht (No tengo nada). Negatives Wort vor dem Verb: kein no (Nadie llama).', tag: 'sintaxis' },
    { type: 'fill', q: '¿Hay ___ restaurante bueno cerca de aquí?', answer: 'algún', explain: 'Frage mit positiver Form. Vor dem maskulinen Substantiv restaurante wird alguno zu algún.' },
    { type: 'fill', q: 'Soy nueva en esta ciudad y todavía no conozco a ___.', answer: 'nadie', explain: 'Verneinter Satz über Personen: no … nadie. Davor steht das a für Personen.' },
    { type: 'fill', q: '—¿Tienes algún hermano? —No, no tengo ___.', answer: 'ninguno', explain: 'Ohne Substantiv dahinter bleibt die lange Form: ninguno (statt ningún hermano).' },
    { type: 'fill', q: 'No he estado ___ en Japón, pero quiero ir el año que viene.', answer: 'nunca|jamás', explain: 'nie = nunca. Weil es hinter dem Verb steht, braucht der Satz no davor.' },
    { type: 'fill', q: 'Yo no hablo chino y mi hermano ___.', answer: 'tampoco', explain: 'auch nicht = tampoco. también no ist falsch.' },
    { type: 'fill', q: 'Tengo hambre. ¿Hay ___ en la nevera?', answer: 'algo', explain: 'Frage nach einer unbestimmten Sache: algo (etwas).' },
    { type: 'cloze', q: '—¿Ha llamado {1}?\n—No, no ha llamado {2}.\n—¿Y hay {3} en el buzón?\n—No, no hay {4}.', answer: ['alguien', 'nadie', 'algo', 'nada'], explain: 'In den Fragen stehen die positiven Formen (alguien, algo), in den verneinten Antworten die negativen (nadie, nada).' },
    { type: 'cloze', q: '—¿Tienes {1} amigo en Madrid?\n—No, no tengo {2}. Pero tengo {3} (einige) amigas en Barcelona.', answer: ['algún', 'ninguno', 'algunas|unas|varias'], explain: 'Vor amigo: algún. Allein, ohne Substantiv: ninguno. Vor amigas im Plural: algunas.' },
    { type: 'cloze', q: '—Yo no como carne.\n—Yo {1}. ¿Y pescado?\n—No, {2} como pescado. En mi familia no come carne {3}.', answer: ['tampoco', 'tampoco|nunca', 'nadie'], explain: 'auch nicht: tampoco. Vor dem Verb ersetzt tampoco das no. Niemand hinter dem Verb: no … nadie.' },
    { type: 'sort', q: 'Ich kenne hier niemanden.', words: ['no', 'conozco', 'a', 'nadie', 'aquí'], answer: 'No conozco a nadie aquí|Aquí no conozco a nadie', explain: 'no vor dem Verb, nadie dahinter, und vor der Person steht a.', tag: 'sintaxis' },
    { type: 'sort', q: 'Ich habe keine Frage.', words: ['no', 'tengo', 'ninguna', 'pregunta'], answer: 'No tengo ninguna pregunta', explain: 'Doppelte Verneinung: no vor dem Verb, ninguna vor dem femininen Substantiv.', tag: 'sintaxis' },
    { type: 'error', q: 'No hay ninguno museo interesante en mi pueblo.', bad: 'ninguno', answer: 'ningún', explain: 'Vor einem maskulinen Substantiv im Singular wird ninguno zu ningún: ningún museo.' },
    { type: 'error', q: 'Yo no tengo coche y mi hermana también.', bad: 'también', answer: 'tampoco', explain: 'Nach einem verneinten Satz heißt „auch nicht" tampoco, nicht también.' },
    { type: 'error', q: 'En esta calle no hay algo interesante.', bad: 'algo', answer: 'nada', explain: 'Im verneinten Satz steht die negative Form: no hay nada.' },
    { type: 'transform', instr: 'Verneine den Satz.', q: 'Hay alguien en la cocina.', answer: 'No hay nadie en la cocina', explain: 'alguien wird zu nadie, und vor das Verb kommt no.' },
    { type: 'transform', instr: 'Sag das Gegenteil: Verneine den ganzen Satz.', q: 'Siempre desayuno algo.', answer: 'Nunca desayuno nada|No desayuno nunca nada|No desayuno nada nunca|Yo nunca desayuno nada', explain: 'siempre wird zu nunca, algo wird zu nada. Mehrere negative Wörter in einem Satz sind im Spanischen richtig.' },
    { type: 'transform', instr: 'Stelle nadie an den Satzanfang.', q: 'No me entiende nadie.', answer: 'Nadie me entiende', explain: 'Steht nadie vor dem Verb, fällt no weg.', tag: 'sintaxis' },
    { type: 'translate', q: 'Ich sehe nichts.', answer: 'No veo nada|Yo no veo nada', explain: 'Doppelte Verneinung: no vor dem Verb und nada dahinter. Veo nada ist falsch.' },
    { type: 'translate', q: 'Niemand weiß es.', answer: 'Nadie lo sabe|No lo sabe nadie', explain: 'nadie vor dem Verb braucht kein no. Steht nadie hinter dem Verb, kommt no davor.' },
    { type: 'translate', q: 'Wir haben kein Problem.', answer: 'No tenemos ningún problema|Nosotros no tenemos ningún problema|Nosotras no tenemos ningún problema|No tenemos problema|No tenemos problemas', explain: 'kein + maskulines Substantiv: no … ningún problema.' },
    { type: 'translate', q: 'Ich war noch nie in Mexiko.', answer: 'Nunca he estado en México|No he estado nunca en México|Yo nunca he estado en México|Yo no he estado nunca en México|Jamás he estado en México|No he estado jamás en México|Todavía no he estado en México|Aún no he estado en México|Nunca estuve en México', explain: 'nie bis heute: nunca + Perfecto. nunca steht vor dem Verb (ohne no) oder dahinter (mit no).' },
  ],
},
]);
