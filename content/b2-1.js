/* B2 — Teil 1: Subjuntivo der Vergangenheit, zusammengesetzte Zeiten, irreale Bedingungssätze, Wünsche. */
AK.add('B2', [
{
  id: 'b2_subj_imperfecto',
  name: 'Imperfecto de subjuntivo: formas',
  de: 'Subjuntivo der Vergangenheit: Formen',
  desc: 'hablara, tuviera, fuera — aus dem Indefinido abgeleitet',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Den Presente de subjuntivo kennst du: <span class="es">Quiero que <b>vengas</b>.</span> Steht der Hauptsatz aber in der Vergangenheit, braucht auch der Subjuntivo eine Vergangenheitsform: <span class="es">Quería que <b>vinieras</b>.</span> Diese Form heißt Imperfecto de subjuntivo. Du brauchst sie später auch für irreale Bedingungen («wenn ich Zeit hätte») und Wünsche. In diesem Thema lernst du zuerst, wie man sie sicher bildet.</p>
<h3>1. Bildung: immer vom Indefinido aus</h3>
<p>Nimm die <b>3. Person Plural des Indefinido</b>, streiche <b>-ron</b> und hänge die Endungen <b>-ra, -ras, -ra, -ramos, -rais, -ran</b> an. Das gilt für alle Verben, ohne Ausnahme.</p>
<table>
<thead><tr><th>Person</th><th>hablar (habla-ron)</th><th>comer (comie-ron)</th><th>vivir (vivie-ron)</th></tr></thead>
<tbody>
<tr><td>yo</td><td>hablara</td><td>comiera</td><td>viviera</td></tr>
<tr><td>tú</td><td>hablaras</td><td>comieras</td><td>vivieras</td></tr>
<tr><td>él/ella/usted</td><td>hablara</td><td>comiera</td><td>viviera</td></tr>
<tr><td>nosotros</td><td><b>habláramos</b></td><td><b>comiéramos</b></td><td><b>viviéramos</b></td></tr>
<tr><td>vosotros</td><td>hablarais</td><td>comierais</td><td>vivierais</td></tr>
<tr><td>ellos/ustedes</td><td>hablaran</td><td>comieran</td><td>vivieran</td></tr>
</tbody>
</table>
<p>Die Formen für <span class="es">yo</span> und <span class="es">él/ella</span> sind gleich. Nur die nosotros-Form trägt einen Akzent: <span class="es">habláramos, tuviéramos, fuéramos</span>.</p>
<h3>2. Unregelmäßige Verben: Der Indefinido hat die Arbeit schon gemacht</h3>
<p>Jede Unregelmäßigkeit des Indefinido bleibt erhalten. Du musst nichts Neues lernen.</p>
<table>
<thead><tr><th>Infinitiv</th><th>ellos (Indefinido)</th><th>Imperfecto de subjuntivo</th></tr></thead>
<tbody>
<tr><td>tener</td><td>tuvieron</td><td>tuviera</td></tr>
<tr><td>ser / ir</td><td>fueron</td><td>fuera</td></tr>
<tr><td>decir</td><td>dijeron</td><td>dijera</td></tr>
<tr><td>hacer</td><td>hicieron</td><td>hiciera</td></tr>
<tr><td>poder</td><td>pudieron</td><td>pudiera</td></tr>
<tr><td>pedir</td><td>pidieron</td><td>pidiera</td></tr>
<tr><td>dormir</td><td>durmieron</td><td>durmiera</td></tr>
<tr><td>leer</td><td>leyeron</td><td>leyera</td></tr>
</tbody>
</table>
<p>Genauso: <span class="es">estuviera, supiera, pusiera, viniera, quisiera, trajera, diera, hubiera</span>.</p>
<h3>3. Die zweite Form auf -se</h3>
<p>Statt -ra kannst du immer auch <b>-se</b> sagen: <span class="es">hablase, hablases, hablase, hablásemos, hablaseis, hablasen</span>; <span class="es">tuviese, fuese, dijese</span>. Beide Formen bedeuten dasselbe. Im Alltag hörst du öfter -ra, in Texten liest du beide.</p>
<h3>4. Erste Sätze</h3>
<div class="ex">Quería que <b>vinieras</b> a mi fiesta. — Ich wollte, dass du zu meiner Party kommst.<br>Era importante que todos <b>estuvieran</b> allí. — Es war wichtig, dass alle da waren.<br>Me pidió que le <b>ayudara</b>. — Er bat mich, ihm zu helfen.</div>
<div class="de"><b>Anders als im Deutschen:</b> Du sagst «Ich wollte, dass du <b>kommst</b>» — im Nebensatz steht einfach das Präsens. Im Spanischen muss der Nebensatz mit in die Vergangenheit: <span class="es">Quería que <b>vinieras</b></span>, nicht <span class="es">vengas</span>. Deutsche Lerner bilden die Form außerdem gern vom Infinitiv (<span class="es">tenera, hacera</span>). Richtig ist immer der Weg über den Indefinido: <span class="es">tuviera, hiciera</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Stamm auf j: kein i. <span class="es">dijera, trajera</span> (nicht <span class="es">dijiera</span>).</li>
<li><span class="es">ser</span> und <span class="es">ir</span> teilen sich auch hier die Formen: <span class="es">fuera, fueras …</span></li>
<li>Achte auf den Akzent: <span class="es">hablara</span> ist Subjuntivo, <span class="es">hablará</span> ist Futuro («er wird sprechen»).</li>
</ul>
<div class="tip"><b>Tipp:</b> Sag dir bei jedem Verb kurz die ellos-Form des Indefinido vor: <span class="es">pusieron → pusiera</span>. So machst du keinen Stammfehler.</div>
`,
  items: [
    { type: 'mc', q: 'Mis padres querían que yo ___ medicina.', choices: ['estudiara', 'estudiará', 'estudie', 'estudiaba'], correct: 0, explain: 'Hauptsatz in der Vergangenheit (querían) + que: Imperfecto de subjuntivo. estudiaron → estudiara. estudiará mit Akzent wäre Futuro.' },
    { type: 'mc', q: 'Era importante que todos ___ puntuales.', choices: ['fueron', 'sean', 'fueran', 'eran'], correct: 2, explain: 'Nach «era importante que» steht der Subjuntivo der Vergangenheit. ser: fueron → fueran.' },
    { type: 'mc', q: 'El profesor nos pidió que ___ la verdad.', choices: ['dijiéramos', 'dijéramos', 'decíramos', 'dijimos'], correct: 1, explain: 'decir: dijeron → dijéramos. Nach j steht kein i, und die nosotros-Form trägt einen Akzent.' },
    { type: 'mc', q: 'No creía que vosotros ___ tanto dinero.', choices: ['tuvisteis', 'tenierais', 'tendréis', 'tuvierais'], correct: 3, explain: 'tener: tuvieron → tuvierais. Die Form wird vom Indefinido-Stamm tuv- gebildet, nicht vom Infinitiv.' },
    { type: 'mc', q: 'Welche zwei Formen bedeuten genau dasselbe?', choices: ['tuviera / tuviese', 'tuviera / tendría', 'tuviera / tuvo', 'tuviese / tuve'], correct: 0, explain: 'Das Imperfecto de subjuntivo hat zwei gleichwertige Formen: auf -ra und auf -se.' },
    { type: 'mc', q: 'Welche Form ist richtig geschrieben? Mi madre quería que (nosotros) ___ pronto.', choices: ['volvieramos', 'volvéramos', 'volviéramos', 'volviéremos'], correct: 2, explain: 'volver: volvieron → volviéramos. Die nosotros-Form ist die einzige mit Akzent.' },
    { type: 'pairs', q: 'Ordne dem Infinitiv die yo-Form im Imperfecto de subjuntivo zu.', pairs: [['hacer', 'hiciera'], ['poner', 'pusiera'], ['venir', 'viniera'], ['saber', 'supiera'], ['traer', 'trajera']], explain: 'Der Stamm kommt aus dem Indefinido: hicieron, pusieron, vinieron, supieron, trajeron.' },
    { type: 'bucket', q: 'Indefinido oder Imperfecto de subjuntivo?', buckets: ['Indefinido', 'Imperfecto de subjuntivo'], entries: [['hablaron', 0], ['hablaran', 1], ['tuvieron', 0], ['tuviesen', 1], ['dijeran', 1], ['pidieron', 0]], explain: 'Indefinido endet in der 3. Person Plural auf -ron. Der Subjuntivo ersetzt -ron durch -ran oder -sen.' },
    { type: 'bucket', q: 'Achte auf den Akzent: Subjuntivo oder Futuro?', buckets: ['Imperfecto de subjuntivo', 'Futuro'], entries: [['hablara', 0], ['hablará', 1], ['comieran', 0], ['comerán', 1], ['vivirás', 1], ['vivieras', 0]], explain: 'Das Futuro hängt die Endung an den Infinitiv und ist am Ende betont (hablará). Der Subjuntivo kommt vom Indefinido (hablara, comieran).' },
    { type: 'fill', q: 'Quería que me ___ (tú) con la mudanza. (ayudar)', answer: 'ayudaras|ayudases', explain: 'ayudaron → ayudaras (oder ayudases). Nach quería que steht das Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Era necesario que alguien ___ algo. (hacer)', answer: 'hiciera|hiciese', explain: 'hacer: hicieron → hiciera. Der starke Stamm hic- bleibt.' },
    { type: 'fill', q: 'Mis abuelos esperaban que ___ (nosotros) a verlos en verano. (ir)', answer: 'fuéramos|fuésemos', explain: 'ir: fueron → fuéramos, mit Akzent in der nosotros-Form.' },
    { type: 'fill', q: 'De niño no me gustaba que la gente ___ en el cine. (hablar)', answer: 'hablara|hablase', explain: 'hablaron → hablara. la gente ist Singular, also 3. Person Singular.' },
    { type: 'fill', q: 'El médico me recomendó que ___ (yo) ocho horas. (dormir)', answer: 'durmiera|durmiese', explain: 'dormir: durmieron → durmiera. Der Wechsel o → u aus dem Indefinido gilt in allen Personen.' },
    { type: 'fill', q: 'Fue una pena que no ___ (vosotros) venir a la boda. (poder)', answer: 'pudierais|pudieseis', explain: 'poder: pudieron → pudierais. Die vosotros-Form hat keinen Akzent.' },
    { type: 'cloze', q: '—¿Qué te dijo el jefe?\n—Me pidió que {1} (yo, venir) antes y que {2} (yo, traer) el ordenador.', answer: ['viniera|viniese', 'trajera|trajese'], explain: 'vinieron → viniera, trajeron → trajera (ohne i nach j).' },
    { type: 'cloze', q: 'De pequeño, mis padres no querían que {1} (yo, ver) la tele por la noche. Preferían que {2} (yo, leer) un libro y que {3} (yo, estar) en la cama a las nueve.', answer: ['viera|viese', 'leyera|leyese', 'estuviera|estuviese'], explain: 'vieron → viera, leyeron → leyera, estuvieron → estuviera.' },
    { type: 'cloze', q: 'Era importante que todos {1} (saber) la verdad y que nadie {2} (decir) mentiras.', answer: ['supieran|supiesen', 'dijera|dijese'], explain: 'supieron → supieran (todos = Plural), dijeron → dijera (nadie = Singular).' },
    { type: 'sort', q: 'Ich wollte, dass du die Wahrheit weißt.', words: ['quería', 'que', 'supieras', 'la verdad'], answer: 'Quería que supieras la verdad', explain: 'Hauptsatz mit quería, dann que + Imperfecto de subjuntivo (supieras).' },
    { type: 'sort', q: 'Sie baten uns, früher zu kommen.', words: ['nos', 'pidieron', 'que', 'llegáramos', 'antes'], answer: 'Nos pidieron que llegáramos antes', explain: 'pedir que + Subjuntivo. Weil pidieron Vergangenheit ist, folgt llegáramos.' },
    { type: 'error', q: 'Mi madre quería que yo pusiera la mesa y que mi hermano hacera la cena.', bad: 'hacera', answer: 'hiciera|hiciese', explain: 'Nicht vom Infinitiv bilden: hicieron → hiciera.' },
    { type: 'error', q: 'Nos pidieron que dijiéramos nuestro nombre.', bad: 'dijiéramos', answer: 'dijéramos|dijésemos', explain: 'Nach j fällt das i weg: dijeron → dijéramos.' },
    { type: 'error', q: 'Era importante que los niños dormieran bien.', bad: 'dormieran', answer: 'durmieran|durmiesen', explain: 'dormir: durmieron → durmieran. Der Stammwechsel o → u bleibt.' },
    { type: 'transform', instr: 'Setze den Hauptsatz ins Imperfecto (quería) und passe den Nebensatz an.', q: 'Quiero que vengas a mi fiesta.', answer: 'Quería que vinieras a mi fiesta|Quería que vinieses a mi fiesta|Yo quería que vinieras a mi fiesta|Yo quería que vinieses a mi fiesta', explain: 'quiero que vengas → quería que vinieras: Der Subjuntivo geht mit in die Vergangenheit.' },
    { type: 'transform', instr: 'Ersetze die Form auf -ra durch die Form auf -se.', q: 'Esperaba que tuvieras tiempo.', answer: 'Esperaba que tuvieses tiempo', explain: 'tuvieras und tuvieses sind gleichwertig. Nur die Endung wechselt: -ra- → -se-.' },
    { type: 'transform', instr: 'Setze den Hauptsatz ins Indefinido (pidió) und passe den Nebensatz an.', q: 'Me pide que cierre la ventana.', answer: 'Me pidió que cerrara la ventana|Me pidió que cerrase la ventana', explain: 'cerrar: cerraron → cerrara. Im Indefinido gibt es bei cerrar keinen Stammwechsel, also auch hier nicht.' },
    { type: 'translate', q: 'Ich wollte, dass du mitkommst.', hint: 'mitkommen = venir', answer: 'Quería que vinieras|Quería que vinieses|Yo quería que vinieras|Yo quería que vinieses|Quería que vinieras conmigo|Quería que vinieses conmigo|Yo quería que vinieras conmigo|Yo quería que vinieses conmigo', explain: 'Deutsch: Präsens im Nebensatz. Spanisch: quería que + Imperfecto de subjuntivo (vinieras).' },
    { type: 'translate', q: 'Es war wichtig, dass wir pünktlich waren.', answer: 'Era importante que fuéramos puntuales|Era importante que fuésemos puntuales|Fue importante que fuéramos puntuales|Fue importante que fuésemos puntuales', explain: 'era importante que + Imperfecto de subjuntivo: fueron → fuéramos.' },
    { type: 'translate', q: 'Meine Eltern wollten, dass ich mehr lerne.', answer: 'Mis padres querían que estudiara más|Mis padres querían que estudiase más|Mis padres querían que yo estudiara más|Mis padres querían que yo estudiase más', explain: 'querían que + Imperfecto de subjuntivo. estudiaron → estudiara.' },
    { type: 'translate', q: 'Er bat mich, die Tür zu schließen.', answer: 'Me pidió que cerrara la puerta|Me pidió que cerrase la puerta|Él me pidió que cerrara la puerta|Él me pidió que cerrase la puerta', explain: 'bitten, etwas zu tun = pedir que + Subjuntivo. Nach pidió steht cerrara.' },
  ],
},
{
  id: 'b2_subj_imperf_uso',
  name: 'Imperfecto de subjuntivo: uso',
  de: 'Subjuntivo der Vergangenheit: Gebrauch und Zeitenfolge',
  desc: 'Quería que vinieras · como si · quisiera',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die Formen kennst du jetzt. Die Frage ist: <b>Wann</b> steht <span class="es">vengas</span> und wann <span class="es">vinieras</span>? Die Auslöser für den Subjuntivo bleiben dieselben wie bisher (Wunsch, Gefühl, Zweifel, Bewertung …). Neu ist nur die <b>Zeitenfolge</b>: Die Zeit des Hauptsatzes bestimmt die Zeit des Subjuntivo.</p>
<h3>1. Die Grundregel</h3>
<table>
<thead><tr><th>Hauptsatz</th><th>Nebensatz</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Presente, Futuro, Imperativ</td><td>Presente de subjuntivo</td><td>Quiero que <b>vengas</b>.</td></tr>
<tr><td>Imperfecto, Indefinido, Pluscuamperfecto</td><td>Imperfecto de subjuntivo</td><td>Quería que <b>vinieras</b>.</td></tr>
<tr><td>Condicional</td><td>Imperfecto de subjuntivo</td><td>Me gustaría que <b>vinieras</b>.</td></tr>
</tbody>
</table>
<div class="ex">Me <b>pidió</b> que le <b>ayudara</b>. — Er bat mich, ihm zu helfen.<br><b>Era</b> necesario que alguien lo <b>dijera</b>. — Es war nötig, dass es jemand sagte.<br><b>Sería</b> mejor que <b>hablaras</b> con ella. — Es wäre besser, wenn du mit ihr sprichst.</div>
<p>Das gilt auch für Aufforderungen in der indirekten Rede: <span class="es">«Ven.» → Me dice que <b>venga</b>. / Me dijo que <b>viniera</b>.</span></p>
<h3>2. Hauptsatz heute, Geschehen damals</h3>
<p>Manchmal steht der Hauptsatz im Presente, aber du sprichst über etwas Vergangenes. Dann steht ebenfalls das Imperfecto de subjuntivo:</p>
<div class="ex">No creo que ayer <b>estuviera</b> en casa. — Ich glaube nicht, dass er gestern zu Hause war.<br>Es posible que en aquella época no <b>tuvieran</b> dinero. — Es ist möglich, dass sie damals kein Geld hatten.</div>
<h3>3. como si — «als ob»</h3>
<p>Nach <span class="es">como si</span> steht <b>immer</b> ein Subjuntivo der Vergangenheit, nie Presente und nie Indikativ. Die Zeit des Hauptsatzes spielt keine Rolle.</p>
<div class="ex">Habla como si lo <b>supiera</b> todo. — Er redet, als ob er alles wüsste.<br>Me miró como si <b>estuviera</b> loco. — Er sah mich an, als ob ich verrückt wäre.</div>
<h3>4. Höflich: quisiera</h3>
<p><span class="es">Quisiera</span> ist eine feste höfliche Form für «ich hätte gern / ich würde gern»: <span class="es"><b>Quisiera</b> una habitación doble. <b>Quisiera</b> hablar con el director.</span> Hier steht die Form im Hauptsatz, ohne Auslöser.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen denkst du die Zeitenfolge nicht mit: «Ich <b>möchte</b>, dass du kommst» und «Ich <b>wollte</b>, dass du kommst» haben denselben Nebensatz. Auch nach «würde» bleibt es beim Präsens: «Es würde mich freuen, wenn du kommst.» Im Spanischen musst du umschalten: <span class="es">Quiero que <b>vengas</b></span>, aber <span class="es">Quería que <b>vinieras</b></span> und <span class="es">Me gustaría que <b>vinieras</b></span>. Der häufigste Fehler ist <span class="es">Me gustaría que vengas</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Der Condicional zählt bei der Zeitenfolge zur Vergangenheit: <span class="es">me gustaría, sería, preferiría</span> + <span class="es">que</span> + Imperfecto de subjuntivo.</li>
<li>Gleiches Subjekt: weiter Infinitiv. <span class="es">Quería <b>ir</b></span> (ich selbst), aber <span class="es">Quería que <b>fueras</b></span> (du).</li>
<li>«als ob» ist nie <span class="es">como si</span> + Presente: <span class="es">como si <b>fuera</b></span>, nicht <span class="es">como si es</span> oder <span class="es">como si sea</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Schau zuerst auf das Verb im Hauptsatz. Vergangenheit oder Condicional? Dann -ra (oder -se).</div>
`,
  items: [
    { type: 'mc', q: 'Me gustaría que ___ más tiempo conmigo.', choices: ['pases', 'pasaras', 'pasarías', 'pasas'], correct: 1, explain: 'Condicional im Hauptsatz (me gustaría) verlangt das Imperfecto de subjuntivo: pasaras.' },
    { type: 'mc', q: 'Quiero que me ___ la verdad ahora mismo.', choices: ['digas', 'dijeras', 'dices', 'dirías'], correct: 0, explain: 'Hauptsatz im Presente (quiero) → Presente de subjuntivo: digas. dijeras würde zu quería passen.' },
    { type: 'mc', q: 'Gasta dinero como si ___ millonario.', choices: ['es', 'sea', 'fuera', 'sería'], correct: 2, explain: 'Nach como si steht immer ein Subjuntivo der Vergangenheit: como si fuera.' },
    { type: 'mc', q: 'No creo que ayer ___ en casa: no había luz en las ventanas.', choices: ['esté', 'estaba', 'estaría', 'estuviera'], correct: 3, explain: 'no creo que verlangt den Subjuntivo. Das Geschehen liegt in der Vergangenheit (ayer), deshalb estuviera.' },
    { type: 'mc', q: 'Welche Form macht die Bitte höflich? «___ hablar con el director, por favor.»', choices: ['Quisiera', 'Quiera', 'Quise', 'Quisiere'], correct: 0, explain: 'quisiera ist die feste höfliche Form für «ich würde gern». Sie steht ohne Auslöser im Hauptsatz.' },
    { type: 'mc', q: 'Aquel día el médico me dijo que ___ más agua.', choices: ['bebo', 'beber', 'bebiera', 'bebí'], correct: 2, explain: 'Aufforderung in der indirekten Rede: decir que + Subjuntivo. Nach dijo (Vergangenheit) steht bebiera.' },
    { type: 'bucket', q: 'Welcher Subjuntivo folgt auf diesen Satzanfang?', buckets: ['Presente de subjuntivo', 'Imperfecto de subjuntivo'], entries: [['Quiero que…', 0], ['Quería que…', 1], ['Me gustaría que…', 1], ['Te pido que…', 0], ['Le pedí que…', 1], ['Será mejor que…', 0]], explain: 'Presente und Futuro im Hauptsatz → Presente de subjuntivo. Vergangenheit und Condicional → Imperfecto de subjuntivo.' },
    { type: 'pairs', q: 'Ordne der Aufforderung die indirekte Rede zu.', pairs: [['«Ven.»', 'Me dijo que viniera.'], ['«Espera.»', 'Me dijo que esperara.'], ['«Ten cuidado.»', 'Me dijo que tuviera cuidado.'], ['«Hazlo.»', 'Me dijo que lo hiciera.']], explain: 'Ein Imperativ wird nach dijo que zum Imperfecto de subjuntivo: ven → viniera, haz → hiciera.' },
    { type: 'fill', q: 'Me gustaría que (tú) ___ a mi boda. (venir)', answer: 'vinieras|vinieses', explain: 'me gustaría que + Imperfecto de subjuntivo: vinieron → vinieras.' },
    { type: 'fill', q: 'Mi jefe me pidió ayer que ___ el informe antes del viernes. (terminar)', answer: 'terminara|terminase', explain: 'pidió steht in der Vergangenheit, also folgt das Imperfecto de subjuntivo: terminara.' },
    { type: 'fill', q: 'Mi hermano mayor me trata como si (yo) ___ un niño. (ser)', answer: 'fuera|fuese', explain: 'como si + Imperfecto de subjuntivo, auch wenn der Hauptsatz im Presente steht.' },
    { type: 'fill', q: 'No creo que anoche Pablo ___ toda la verdad. (decir)', answer: 'dijera|dijese|haya dicho', explain: 'Hauptsatz im Presente, Geschehen in der Vergangenheit (anoche): Subjuntivo der Vergangenheit, dijera.' },
    { type: 'fill', q: 'Sería estupendo que ___ (nosotros) ir juntos de vacaciones. (poder)', answer: 'pudiéramos|pudiésemos', explain: 'sería (Condicional) + que verlangt das Imperfecto de subjuntivo: pudiéramos.' },
    { type: 'fill', q: 'Les pedí a los niños que no ___ ruido. (hacer)', answer: 'hicieran|hiciesen', explain: 'pedí (Indefinido) + que → hicieran.' },
    { type: 'fill', q: 'Te llamo para que ___ (tú) lo que ha pasado. (saber)', answer: 'sepas', explain: 'Achtung: Der Hauptsatz steht im Presente (llamo), also Presente de subjuntivo: sepas.' },
    { type: 'cloze', q: '—¿Qué te dijo tu madre ayer antes de salir?\n—Que {1} (yo, llamar) a la abuela y que no {2} (yo, volver) tarde.', answer: ['llamara|llamase', 'volviera|volviese'], explain: 'Aufforderungen nach dijo que: Imperfecto de subjuntivo, llamara und volviera.' },
    { type: 'cloze', q: 'Mi vecino es increíble: habla como si lo {1} (saber) todo y me mira como si yo no {2} (entender) nada.', answer: ['supiera|supiese', 'entendiera|entendiese'], explain: 'Nach como si steht immer das Imperfecto de subjuntivo, hier trotz Presente im Hauptsatz.' },
    { type: 'cloze', q: '—Me gustaría que {1} (tú, conocer) a mis padres.\n—Claro. ¿Quieres que {2} (nosotros, ir) a verlos el domingo?\n—Sí, y sería genial que {3} (tú, traer) un postre.', answer: ['conocieras|conocieses', 'vayamos', 'trajeras|trajeses'], explain: 'me gustaría / sería + que → Imperfecto de subjuntivo. quieres (Presente) + que → Presente de subjuntivo: vayamos.' },
    { type: 'sort', q: 'Ich hätte gern, dass du mir die Wahrheit sagst.', words: ['me gustaría', 'que', 'me', 'dijeras', 'la verdad'], answer: 'Me gustaría que me dijeras la verdad', explain: 'me gustaría que + Imperfecto de subjuntivo. Das Pronomen me steht vor dem konjugierten Verb.' },
    { type: 'sort', q: 'Er redet, als ob er der Chef wäre.', words: ['habla', 'como si', 'fuera', 'el jefe'], answer: 'Habla como si fuera el jefe', explain: 'als ob = como si + Imperfecto de subjuntivo.' },
    { type: 'error', q: 'Me gustaría que vengas a cenar el sábado.', bad: 'vengas', answer: 'vinieras|vinieses', explain: 'Der Condicional (me gustaría) verlangt das Imperfecto de subjuntivo: vinieras.' },
    { type: 'error', q: 'Se comporta como si tiene veinte años.', bad: 'tiene', answer: 'tuviera|tuviese', explain: 'Nach como si steht nie der Indikativ: como si tuviera.' },
    { type: 'error', q: 'Ayer me pidieron que trabaje el domingo, pero dije que no.', bad: 'trabaje', answer: 'trabajara|trabajase', explain: 'pidieron ist Vergangenheit, deshalb muss auch der Subjuntivo in die Vergangenheit: trabajara.' },
    { type: 'transform', instr: 'Gib die Aufforderung in indirekter Rede wieder. Beginne mit «Me dijo que …».', q: '«Ten paciencia.»', answer: 'Me dijo que tuviera paciencia|Me dijo que tuviese paciencia', explain: 'Imperativ ten → nach dijo que das Imperfecto de subjuntivo: tuviera.' },
    { type: 'transform', instr: 'Setze den Hauptsatz ins Imperfecto (No creía …).', q: 'No creo que tenga razón.', answer: 'No creía que tuviera razón|No creía que tuviese razón|Yo no creía que tuviera razón|Yo no creía que tuviese razón', explain: 'no creo que tenga → no creía que tuviera: Die Zeitenfolge zieht den Subjuntivo mit.' },
    { type: 'transform', instr: 'Formuliere den Wunsch höflicher. Beginne mit «Me gustaría que …».', q: 'Quiero que me escuches.', answer: 'Me gustaría que me escucharas|Me gustaría que me escuchases', explain: 'quiero que + Presente de subjuntivo, aber me gustaría que + Imperfecto de subjuntivo.' },
    { type: 'translate', q: 'Es wäre besser, wenn du zu Hause bleibst.', hint: 'besser = mejor', answer: 'Sería mejor que te quedaras en casa|Sería mejor que te quedases en casa|Sería mejor si te quedaras en casa|Sería mejor si te quedases en casa', explain: 'sería mejor que + Imperfecto de subjuntivo. Im Deutschen steht hier einfach das Präsens.' },
    { type: 'translate', q: 'Er redet, als ob er alles wüsste.', answer: 'Habla como si lo supiera todo|Habla como si lo supiese todo|Habla como si supiera todo|Habla como si supiese todo|Él habla como si lo supiera todo|Él habla como si lo supiese todo', explain: 'als ob = como si + Imperfecto de subjuntivo: supiera.' },
    { type: 'translate', q: 'Sie sagte mir, ich soll warten.', answer: 'Me dijo que esperara|Me dijo que esperase|Ella me dijo que esperara|Ella me dijo que esperase', explain: 'sollen in der indirekten Rede = decir que + Subjuntivo. Nach dijo: esperara.' },
    { type: 'translate', q: 'Ich glaube nicht, dass er gestern zu Hause war.', answer: 'No creo que estuviera en casa ayer|No creo que estuviese en casa ayer|No creo que ayer estuviera en casa|No creo que ayer estuviese en casa|No creo que él estuviera en casa ayer|No creo que él estuviese en casa ayer|No creo que haya estado en casa ayer|No creo que ayer haya estado en casa', explain: 'no creo que + Subjuntivo. Weil es um gestern geht, steht das Imperfecto de subjuntivo.' },
  ],
},
{
  id: 'b2_subj_perfecto',
  name: 'Pretérito perfecto de subjuntivo',
  de: 'Perfekt im Subjuntivo',
  desc: 'Me alegro de que hayas venido',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du freust dich, zweifelst oder hoffst — aber die Sache ist <b>schon passiert</b>: «Ich freue mich, dass du gekommen bist.» Der Auslöser verlangt den Subjuntivo, die Handlung ist abgeschlossen. Dafür gibt es das Perfecto de subjuntivo. Es ist der Zwilling von <span class="es">he venido</span>, nur im Subjuntivo.</p>
<h3>1. Bildung</h3>
<p><b>Presente de subjuntivo von haber + Partizip.</b> Das Partizip bleibt immer unverändert.</p>
<table>
<thead><tr><th>Person</th><th>haber</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>yo</td><td>haya</td><td>hablado</td></tr>
<tr><td>tú</td><td>hayas</td><td>comido</td></tr>
<tr><td>él/ella/usted</td><td>haya</td><td>vivido</td></tr>
<tr><td>nosotros</td><td>hayamos</td><td>hecho</td></tr>
<tr><td>vosotros</td><td>hayáis</td><td>visto</td></tr>
<tr><td>ellos/ustedes</td><td>hayan</td><td>vuelto</td></tr>
</tbody>
</table>
<p>Die unregelmäßigen Partizipien kennst du schon: <span class="es">hecho, dicho, visto, puesto, vuelto, escrito, abierto, roto</span>.</p>
<h3>2. Gebrauch</h3>
<p><b>a) Etwas ist aus heutiger Sicht schon geschehen.</b> Der Hauptsatz steht im Presente.</p>
<div class="ex">Me alegro de que <b>hayas venido</b>. — Ich freue mich, dass du gekommen bist.<br>No creo que <b>haya llegado</b> todavía. — Ich glaube nicht, dass er schon angekommen ist.<br>Espero que <b>hayáis tenido</b> buen viaje. — Ich hoffe, ihr hattet eine gute Reise.</div>
<p><b>b) Etwas wird in der Zukunft abgeschlossen sein.</b> Nach <span class="es">cuando, en cuanto, hasta que</span> betonst du damit: erst fertig, dann das andere.</p>
<div class="ex">Cuando <b>hayas terminado</b>, llámame. — Wenn du fertig bist, ruf mich an.</div>
<h3>3. Welcher Subjuntivo?</h3>
<table>
<thead><tr><th>Satz</th><th>Bedeutung</th></tr></thead>
<tbody>
<tr><td>Espero que <b>llegue</b> bien.</td><td>jetzt oder später: Er ist noch unterwegs.</td></tr>
<tr><td>Espero que <b>haya llegado</b> bien.</td><td>schon geschehen: Er müsste jetzt da sein.</td></tr>
<tr><td>Esperaba que <b>llegara</b> bien.</td><td>Hauptsatz in der Vergangenheit.</td></tr>
</tbody>
</table>
<p>Steht der Hauptsatz im Presente und das Geschehen ist vorbei, passen oft beide Vergangenheitsformen. Wie im Indikativ gilt: Bezug zu heute (<span class="es">ya, todavía, hoy, esta semana</span>) → <span class="es">haya llegado</span>; abgeschlossene Zeit (<span class="es">ayer, en 2010</span>) → <span class="es">llegara</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steht nach «Ich freue mich, dass …» ein ganz normales Perfekt: «dass du gekommen <b>bist</b>». Deutsche Lerner übersetzen das direkt mit <span class="es">Me alegro de que <b>has</b> venido</span>. Aber der Auslöser gilt auch für das Hilfsverb: <span class="es">Me alegro de que <b>hayas</b> venido</span>. Und: Das Spanische kennt nur <span class="es">haber</span> als Hilfsverb. «gekommen <b>bist</b>» wird nie mit <span class="es">ser</span> oder <span class="es">estar</span> gebildet.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">haya</span> und Partizip bleiben zusammen. Pronomen und <span class="es">no</span> stehen davor: <span class="es">que no me lo <b>hayas dicho</b></span>.</li>
<li>Gleiches Subjekt: Infinitiv mit <span class="es">haber</span>. <span class="es">Me alegro de <b>haber venido</b>.</span> — Ich freue mich, dass ich gekommen bin.</li>
<li>Hauptsatz in der Vergangenheit: nicht <span class="es">haya</span>, sondern Imperfecto de subjuntivo. <span class="es">Me alegré de que <b>vinieras</b>.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Frag dich: Würde ich ohne Auslöser <span class="es">ha llegado</span> sagen? Dann wird daraus nach dem Auslöser <span class="es">haya llegado</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Gracias por estar aquí. Me alegro de que ___.', choices: ['has venido', 'hayas venido', 'habías venido', 'hayas vinido'], correct: 1, explain: 'alegrarse de que verlangt den Subjuntivo. Das Kommen ist schon geschehen: hayas venido.' },
    { type: 'mc', q: 'No creo que Marta ___ todavía: su coche no está en la calle.', choices: ['haya llegado', 'ha llegado', 'haya llegada', 'había llegado'], correct: 0, explain: 'no creo que + Subjuntivo; abgeschlossen mit Bezug zu jetzt: haya llegado. Das Partizip bleibt unverändert.' },
    { type: 'mc', q: 'Cuando ___ de comer, recoge la mesa, por favor.', choices: ['has terminado', 'terminarás', 'hayas terminado', 'habías terminado'], correct: 2, explain: 'cuando + Zukunft verlangt den Subjuntivo. Erst fertig essen, dann abräumen: hayas terminado.' },
    { type: 'mc', q: '¡Bienvenidos! Espero que ___ buen viaje. ¿Estáis muy cansados?', choices: ['habéis tenido', 'tuvisteis', 'hayáis tenidos', 'hayáis tenido'], correct: 3, explain: 'esperar que + Subjuntivo. Die Reise ist gerade vorbei: hayáis tenido.' },
    { type: 'mc', q: 'In welchem Satz ist die Prüfung schon vorbei?', choices: ['Espero que apruebes el examen.', 'Espero que hayas aprobado el examen.', 'Espero que estudies para el examen.'], correct: 1, explain: 'hayas aprobado ist Perfecto de subjuntivo: Die Handlung ist schon abgeschlossen. apruebes blickt nach vorn.' },
    { type: 'mc', q: 'Mis padres esperaban que yo ___ pronto a casa.', choices: ['haya vuelto', 'vuelva', 'volviera', 'he vuelto'], correct: 2, explain: 'Der Hauptsatz steht in der Vergangenheit (esperaban). Dann folgt das Imperfecto de subjuntivo, nicht haya.' },
    { type: 'bucket', q: 'Noch offen oder schon geschehen?', buckets: ['jetzt / später', 'schon geschehen'], entries: [['Me alegro de que estés aquí.', 0], ['Me alegro de que hayas venido.', 1], ['No creo que llueva mañana.', 0], ['No creo que haya llovido esta noche.', 1], ['Es posible que llegue tarde.', 0], ['Es posible que ya haya salido.', 1]], explain: 'Presente de subjuntivo: jetzt oder später. Perfecto de subjuntivo (haya + Partizip): schon abgeschlossen.' },
    { type: 'pairs', q: 'Ordne der Person die passende Form zu.', pairs: [['tú', 'hayas hecho'], ['nosotros', 'hayamos visto'], ['vosotros', 'hayáis puesto'], ['ellos', 'hayan vuelto'], ['usted', 'haya escrito']], explain: 'haber im Presente de subjuntivo: haya, hayas, haya, hayamos, hayáis, hayan + Partizip.' },
    { type: 'fill', q: 'Son las once y Ana no contesta. Es raro que todavía no ___ a casa. (volver)', answer: 'haya vuelto', explain: 'es raro que + Subjuntivo. Es geht um etwas, das bis jetzt nicht geschehen ist: haya vuelto (Partizip unregelmäßig).' },
    { type: 'fill', q: 'No creo que los niños ___ ya los deberes: llevan toda la tarde jugando. (hacer)', answer: 'hayan hecho', explain: 'no creo que + Subjuntivo; mit ya geht es um «schon erledigt»: hayan hecho.' },
    { type: 'fill', q: 'Me alegro de que por fin (vosotros) ___ piso. ¿Cuándo os mudáis? (encontrar)', answer: 'hayáis encontrado', explain: 'Die Wohnung ist schon gefunden, die Freude ist jetzt: hayáis encontrado.' },
    { type: 'fill', q: '¿Hay alguien aquí que ___ alguna vez en Japón? (estar)', answer: 'haya estado', explain: 'Relativsatz über eine unbekannte Person → Subjuntivo. alguna vez fragt nach einer Erfahrung bis heute: haya estado.' },
    { type: 'fill', q: 'Es posible que el tren ya ___: no hay nadie en el andén. (salir)', answer: 'haya salido', explain: 'es posible que + Subjuntivo. ya zeigt: schon geschehen, also haya salido.' },
    { type: 'fill', q: 'Siento mucho que ___ (tú) el trabajo. ¿Qué vas a hacer ahora? (perder)', answer: 'hayas perdido|perdieras|perdieses', explain: 'sentir que + Subjuntivo. Die Kündigung ist geschehen und wirkt bis jetzt: hayas perdido.' },
    { type: 'fill', q: 'Mi abuela se alegró mucho de que la ___ (nosotros) el domingo pasado. (visitar)', answer: 'visitáramos|visitásemos', explain: 'Achtung: Der Hauptsatz steht im Indefinido (se alegró). Dann folgt das Imperfecto de subjuntivo.' },
    { type: 'cloze', q: '—¡Hola! Espero que {1} (vosotros, tener) buen viaje.\n—Sí, gracias. Y nos alegramos mucho de que {2} (tú, venir) a buscarnos.', answer: ['hayáis tenido', 'hayas venido'], explain: 'Beides ist schon geschehen, die Hauptsätze stehen im Presente: Perfecto de subjuntivo.' },
    { type: 'cloze', q: '—¿Sabes algo de Luis?\n—No. Es raro que no {1} (él, escribir) todavía. Y dudo que {2} (él, ver) mi mensaje de esta mañana.', answer: ['haya escrito', 'haya visto'], explain: 'es raro que und dudar que verlangen den Subjuntivo. escribir und ver haben unregelmäßige Partizipien: escrito, visto.' },
    { type: 'cloze', q: 'No me gusta que {1} (tú, salir) esta mañana sin avisar. La próxima vez quiero que me {2} (tú, decir) adónde vas.', answer: ['hayas salido', 'digas'], explain: 'Heute Morgen ist vorbei: hayas salido. Das nächste Mal liegt in der Zukunft: digas.' },
    { type: 'sort', q: 'Ich freue mich, dass ihr gekommen seid.', words: ['me alegro', 'de que', 'hayáis', 'venido'], answer: 'Me alegro de que hayáis venido', explain: 'alegrarse de que + Subjuntivo. haber und Partizip stehen direkt zusammen.' },
    { type: 'sort', q: 'Ich glaube nicht, dass sie es gesehen haben.', words: ['no creo', 'que', 'lo', 'hayan', 'visto'], answer: 'No creo que lo hayan visto', explain: 'Das Pronomen lo steht vor haya. Zwischen hayan und visto steht nichts.' },
    { type: 'error', q: 'Me alegro mucho de que has aprobado el examen.', bad: 'has', answer: 'hayas', explain: 'Nach alegrarse de que steht auch das Hilfsverb im Subjuntivo: hayas aprobado.' },
    { type: 'error', q: 'No creo que Pedro haya escribido la carta.', bad: 'escribido', answer: 'escrito', explain: 'Das Partizip von escribir ist unregelmäßig: escrito.' },
    { type: 'error', q: 'Es una pena que tus amigas no hayan podidas venir.', bad: 'podidas', answer: 'podido', explain: 'Nach haber bleibt das Partizip immer unverändert: hayan podido.' },
    { type: 'transform', instr: 'Beginne mit «Me alegro de que …».', q: 'Has encontrado trabajo.', answer: 'Me alegro de que hayas encontrado trabajo', explain: 'has encontrado → hayas encontrado: Nach dem Gefühlsausdruck steht haber im Subjuntivo.' },
    { type: 'transform', instr: 'Beginne mit «No creo que …».', q: 'Se han olvidado de la cita.', answer: 'No creo que se hayan olvidado de la cita', explain: 'se han olvidado → se hayan olvidado. Das Pronomen se bleibt vor haber.' },
    { type: 'transform', instr: 'Beginne mit «Es posible que …».', q: 'El avión ya ha aterrizado.', answer: 'Es posible que el avión ya haya aterrizado|Es posible que el avión haya aterrizado ya|Es posible que ya haya aterrizado el avión', explain: 'ha aterrizado → haya aterrizado nach es posible que.' },
    { type: 'translate', q: 'Ich freue mich, dass du gekommen bist.', answer: 'Me alegro de que hayas venido|Me alegra que hayas venido|Me alegro de que vinieras|Me alegro de que vinieses', explain: 'Deutsch: normales Perfekt. Spanisch: alegrarse de que + Subjuntivo, also hayas venido (nicht has venido).' },
    { type: 'translate', q: 'Ich hoffe, dass ihr gut gegessen habt.', answer: 'Espero que hayáis comido bien|Espero que hayan comido bien', explain: 'esperar que + Subjuntivo; das Essen ist vorbei: hayáis comido.' },
    { type: 'translate', q: 'Ich glaube nicht, dass er schon angekommen ist.', answer: 'No creo que haya llegado ya|No creo que ya haya llegado|No creo que haya llegado todavía|No creo que todavía haya llegado|No creo que él haya llegado ya|No creo que él ya haya llegado|No creo que haya llegado aún', explain: 'no creo que + Subjuntivo. «ist angekommen» wird mit haber gebildet: haya llegado.' },
    { type: 'translate', q: 'Ruf mich an, wenn du fertig bist.', hint: 'fertig sein = terminar', answer: 'Llámame cuando hayas terminado|Cuando hayas terminado, llámame|Llámame cuando termines|Cuando termines, llámame|Llámame cuando hayas acabado|Cuando hayas acabado, llámame|Llámame cuando acabes|Cuando acabes, llámame', explain: 'cuando + Zukunft verlangt den Subjuntivo. hayas terminado betont: erst fertig, dann anrufen. Auch termines ist richtig.' },
  ],
},
{
  id: 'b2_subj_pluscuamperfecto',
  name: 'Pluscuamperfecto de subjuntivo',
  de: 'Plusquamperfekt im Subjuntivo',
  desc: 'hubiera hecho — Vorvergangenheit und «hätte ich doch»',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Zwei Situationen: Erstens steht ein Subjuntivo-Auslöser in der Vergangenheit, und das Geschehen lag <b>noch davor</b>: «Es überraschte mich, dass er nicht angerufen hatte.» Zweitens bedauerst du etwas, das nicht mehr zu ändern ist: «Hätte ich doch mehr gelernt!» Für beides brauchst du <span class="es">hubiera</span> + Partizip. Mit dieser Form baust du später auch die irrealen Bedingungssätze der Vergangenheit.</p>
<h3>1. Bildung</h3>
<p><b>Imperfecto de subjuntivo von haber + Partizip.</b> Wie immer gibt es die Formen auf -ra und auf -se.</p>
<table>
<thead><tr><th>Person</th><th>-ra</th><th>-se</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>yo</td><td>hubiera</td><td>hubiese</td><td>hablado</td></tr>
<tr><td>tú</td><td>hubieras</td><td>hubieses</td><td>comido</td></tr>
<tr><td>él/ella/usted</td><td>hubiera</td><td>hubiese</td><td>vivido</td></tr>
<tr><td>nosotros</td><td><b>hubiéramos</b></td><td><b>hubiésemos</b></td><td>hecho</td></tr>
<tr><td>vosotros</td><td>hubierais</td><td>hubieseis</td><td>dicho</td></tr>
<tr><td>ellos/ustedes</td><td>hubieran</td><td>hubiesen</td><td>visto</td></tr>
</tbody>
</table>
<h3>2. Vorvergangenheit nach einem Auslöser</h3>
<p>Der Hauptsatz steht in der Vergangenheit, und das Geschehen im Nebensatz war da schon vorbei. Es ist der Zwilling von <span class="es">había llamado</span>.</p>
<div class="ex">Me sorprendió que no <b>hubiera llamado</b>. — Es überraschte mich, dass er nicht angerufen hatte.<br>No creía que ya <b>hubieran terminado</b>. — Ich glaubte nicht, dass sie schon fertig waren.</div>
<table>
<thead><tr><th>Hauptsatz</th><th>gleichzeitig oder später</th><th>vorher</th></tr></thead>
<tbody>
<tr><td>Me alegro de que …</td><td>vengas</td><td>hayas venido</td></tr>
<tr><td>Me alegré de que …</td><td>vinieras</td><td>hubieras venido</td></tr>
</tbody>
</table>
<h3>3. Bedauern: Ojalá hubiera …</h3>
<p><span class="es">Ojalá</span> + Pluscuamperfecto de subjuntivo sagt: Es ist leider <b>nicht</b> passiert (oder leider doch).</p>
<div class="ex">Ojalá <b>hubiera estudiado</b> más. — Hätte ich doch mehr gelernt!<br>Ojalá no le <b>hubiera dicho</b> nada. — Hätte ich ihm doch nichts gesagt!</div>
<h3>4. como si + hubiera</h3>
<p>Nach <span class="es">como si</span> zeigt <span class="es">hubiera</span> + Partizip, dass etwas vorher passiert sein müsste:</p>
<div class="ex">Me miró como si <b>hubiera visto</b> un fantasma. — Er sah mich an, als hätte er ein Gespenst gesehen.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche hat zwei Hilfsverben: «<b>hätte</b> gemacht», aber «<b>wäre</b> gekommen». Im Spanischen gibt es nur <span class="es">haber</span>: <span class="es">hubiera hecho, <b>hubiera</b> venido</span> — nie <span class="es">fuera venido</span>. Außerdem steht im Deutschen nach «Es überraschte mich, dass …» der Indikativ («angerufen <b>hatte</b>»). Im Spanischen bleibt der Auslöser gültig: <span class="es">que no <b>hubiera</b> llamado</span>, nicht <span class="es">había llamado</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Der Stamm ist <b>hub-</b> (von <span class="es">hubieron</span>): <span class="es">hubiera</span>, nicht <span class="es">habiera</span>.</li>
<li>Das Partizip bleibt unverändert: <span class="es">Ojalá ellas hubieran <b>venido</b>.</span></li>
<li>Hauptsatz im Presente und etwas ist schon geschehen: <span class="es">haya</span>, nicht <span class="es">hubiera</span>. <span class="es">Me alegro de que <b>hayas</b> venido.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Übersetze «hätte doch» und «wäre doch» immer mit <span class="es">ojalá hubiera</span> + Partizip. Das ist die häufigste Verwendung im Alltag.</div>
`,
  items: [
    { type: 'mc', q: 'Me sorprendió que Laura no ___ en toda la semana.', choices: ['había llamado', 'hubiera llamado', 'haya llamado', 'hubiera llamada'], correct: 1, explain: 'sorprender que verlangt den Subjuntivo. Hauptsatz in der Vergangenheit + Geschehen davor: hubiera llamado.' },
    { type: 'mc', q: '¡He suspendido el examen! Ojalá ___ más.', choices: ['hubiera estudiado', 'haya estudiado', 'había estudiado', 'estudie'], correct: 0, explain: 'Bedauern über etwas, das nicht mehr zu ändern ist: ojalá + hubiera + Partizip.' },
    { type: 'mc', q: 'Welche Form ist richtig? Ojalá (nosotros) ___ al concierto.', choices: ['habiéramos ido', 'fuéramos ido', 'hubiéramos ido', 'hubiéramos idos'], correct: 2, explain: 'haber: hubieron → hubiéramos. Das Hilfsverb ist immer haber, das Partizip bleibt unverändert.' },
    { type: 'mc', q: 'Cuando entré, me miraron como si ___ un fantasma.', choices: ['han visto', 'hayan visto', 'vieron', 'hubieran visto'], correct: 3, explain: 'como si + Subjuntivo der Vergangenheit. Das Sehen liegt vor dem Anschauen: hubieran visto.' },
    { type: 'mc', q: 'No creía que ya ___ (vosotros) de trabajar: era muy pronto.', choices: ['hubierais terminado', 'habíais terminado', 'hayáis terminado', 'hubisteis terminado'], correct: 0, explain: 'no creía que + Subjuntivo. Vorvergangenheit: hubierais terminado.' },
    { type: 'mc', q: 'Me alegro mucho de que ___ ayudarme esta mañana.', choices: ['hubieras podido', 'habías podido', 'hayas podido', 'has podido'], correct: 2, explain: 'Der Hauptsatz steht im Presente (me alegro), das Geschehen ist von heute: Perfecto de subjuntivo, hayas podido.' },
    { type: 'bucket', q: 'Wie geht der Satz weiter: mit haya oder mit hubiera + Partizip?', buckets: ['haya + Partizip', 'hubiera + Partizip'], entries: [['Me alegro de que ya…', 0], ['Me alegré de que ya…', 1], ['No creo que todavía…', 0], ['No creía que todavía…', 1], ['Es raro que no…', 0], ['Era raro que no…', 1]], explain: 'Hauptsatz im Presente → haya + Partizip. Hauptsatz in der Vergangenheit → hubiera + Partizip.' },
    { type: 'pairs', q: 'Ordne der Indikativ-Form ihren Zwilling im Subjuntivo zu.', pairs: [['viene', 'venga'], ['vino', 'viniera'], ['ha venido', 'haya venido'], ['había venido', 'hubiera venido']], explain: 'Jede Zeit hat ihren Partner: Presente – Presente, Indefinido – Imperfecto, Perfecto – Perfecto, Pluscuamperfecto – Pluscuamperfecto de subjuntivo.' },
    { type: 'fill', q: 'Cuando llegamos al cine, me sorprendió que la película ya ___. (empezar)', answer: 'hubiera empezado|hubiese empezado', explain: 'Der Film hatte vor unserer Ankunft begonnen: Vorvergangenheit im Subjuntivo, hubiera empezado.' },
    { type: 'fill', q: '¡Qué pena! Ojalá ___ (nosotros) las entradas la semana pasada: ya no quedan. (comprar)', answer: 'hubiéramos comprado|hubiésemos comprado', explain: 'Es ist nicht geschehen und nicht mehr zu ändern: ojalá + hubiéramos comprado.' },
    { type: 'fill', q: 'En la reunión todos hablaban del informe como si ya lo ___. (leer)', answer: 'hubieran leído|hubiesen leído', explain: 'como si + hubiera + Partizip: als hätten sie ihn (vorher) schon gelesen.' },
    { type: 'fill', q: 'A Marta le extrañó que sus padres ya ___ sin esperarla. (cenar)', answer: 'hubieran cenado|hubiesen cenado', explain: 'extrañar que + Subjuntivo. Die Eltern hatten vorher gegessen: hubieran cenado.' },
    { type: 'fill', q: 'Ayer tenías muy mala cara. Parecía como si no ___ (tú) en toda la noche. (dormir)', answer: 'hubieras dormido|hubieses dormido', explain: 'como si + Pluscuamperfecto de subjuntivo: als hättest du (davor) nicht geschlafen.' },
    { type: 'fill', q: 'Ojalá no le ___ (yo) eso a mi hermana ayer. Ahora está enfadada conmigo. (decir)', answer: 'hubiera dicho|hubiese dicho', explain: 'Bedauern über etwas Gesagtes: ojalá no hubiera dicho. Partizip von decir: dicho.' },
    { type: 'fill', q: 'Era increíble que nadie ___ el error hasta aquel momento. (ver)', answer: 'hubiera visto|hubiese visto', explain: 'era increíble que + Subjuntivo. «bis zu jenem Moment» liegt davor: hubiera visto.' },
    { type: 'cloze', q: '—¿Qué tal el concierto de anoche?\n—Fantástico. Ojalá {1} (tú, venir).\n—Ya… Ojalá no {2} (yo, tener) que trabajar.', answer: ['hubieras venido|hubieses venido', 'hubiera tenido|hubiese tenido'], explain: 'Beides ist nicht mehr zu ändern: ojalá + Pluscuamperfecto de subjuntivo.' },
    { type: 'cloze', q: 'Cuando volví de vacaciones, me sorprendió que nadie {1} (regar) las plantas y que mi vecino no {2} (recoger) el correo.', answer: ['hubiera regado|hubiese regado', 'hubiera recogido|hubiese recogido'], explain: 'Beides hätte vor der Rückkehr geschehen sollen: Vorvergangenheit, hubiera + Partizip.' },
    { type: 'cloze', q: 'Al principio no creía que Pablo {1} (escribir) ese libro él solo. Hoy me alegro mucho de que lo {2} (publicar).', answer: ['hubiera escrito|hubiese escrito', 'haya publicado'], explain: 'no creía (Vergangenheit) → hubiera escrito. me alegro (Presente) → haya publicado.' },
    { type: 'sort', q: 'Hätte ich es doch früher gewusst!', words: ['ojalá', 'lo', 'hubiera', 'sabido', 'antes'], answer: 'Ojalá lo hubiera sabido antes', explain: 'Das Pronomen lo steht vor hubiera. hubiera und Partizip bleiben zusammen.' },
    { type: 'sort', q: 'Es überraschte mich, dass sie schon gegangen waren.', words: ['me sorprendió', 'que', 'ya', 'se hubieran', 'ido'], answer: 'Me sorprendió que ya se hubieran ido|Me sorprendió que se hubieran ido ya', explain: 'irse: Das Pronomen se steht vor hubieran. «gegangen waren» wird mit haber gebildet.' },
    { type: 'error', q: 'Me extrañó que no habías recibido mi mensaje.', bad: 'habías', answer: 'hubieras|hubieses', explain: 'extrañar que verlangt den Subjuntivo, auch beim Hilfsverb: hubieras recibido.' },
    { type: 'error', q: 'Ojalá hubiera hacido más fotos durante el viaje.', bad: 'hacido', answer: 'hecho', explain: 'Das Partizip von hacer ist unregelmäßig: hecho.' },
    { type: 'error', q: 'Ojalá fuera llegado antes a la estación.', bad: 'fuera', answer: 'hubiera|hubiese', explain: 'Deutsch: «wäre angekommen». Spanisch kennt nur haber als Hilfsverb: hubiera llegado.' },
    { type: 'error', q: 'No creíamos que ya habiera terminado la reunión.', bad: 'habiera', answer: 'hubiera|hubiese', explain: 'Der Stamm kommt vom Indefinido hubieron: hubiera, nicht habiera.' },
    { type: 'transform', instr: 'Setze den Hauptsatz ins Indefinido (Me sorprendió …) und passe den Nebensatz an.', q: 'Me sorprende que no haya llamado.', answer: 'Me sorprendió que no hubiera llamado|Me sorprendió que no hubiese llamado', explain: 'haya llamado → hubiera llamado: Mit dem Hauptsatz rückt auch der Nebensatz eine Stufe zurück.' },
    { type: 'transform', instr: 'Drücke dein Bedauern mit «Ojalá» aus.', q: 'Vendimos el piso.', answer: 'Ojalá no hubiéramos vendido el piso|Ojalá no hubiésemos vendido el piso', explain: 'Es ist geschehen, du wünschst das Gegenteil: ojalá no + hubiéramos vendido.' },
    { type: 'translate', q: 'Hätte ich doch mehr gelernt!', hint: 'hätte ich doch = ojalá …', answer: 'Ojalá hubiera estudiado más|Ojalá hubiese estudiado más|Ojalá yo hubiera estudiado más|Ojalá yo hubiese estudiado más', explain: 'Unerfüllter Wunsch über die Vergangenheit: ojalá + hubiera + Partizip.' },
    { type: 'translate', q: 'Wärst du doch gekommen!', hint: 'wärst du doch = ojalá …', answer: 'Ojalá hubieras venido|Ojalá hubieses venido', explain: '«wärst gekommen» wird mit haber gebildet: hubieras venido.' },
    { type: 'translate', q: 'Es überraschte mich, dass er nicht angerufen hatte.', answer: 'Me sorprendió que no hubiera llamado|Me sorprendió que no hubiese llamado|Me sorprendió que él no hubiera llamado|Me sorprendió que él no hubiese llamado|Me extrañó que no hubiera llamado|Me extrañó que no hubiese llamado', explain: 'sorprender que + Subjuntivo. «angerufen hatte» = Vorvergangenheit: hubiera llamado.' },
    { type: 'translate', q: 'Ich glaubte nicht, dass sie es gesehen hatten.', answer: 'No creía que lo hubieran visto|No creía que lo hubiesen visto|No creí que lo hubieran visto|No creí que lo hubiesen visto|Yo no creía que lo hubieran visto|Yo no creía que lo hubiesen visto', explain: 'no creía que + Subjuntivo; Vorvergangenheit: hubieran visto.' },
  ],
},
{
  id: 'b2_futuro_perfecto',
  name: 'Futuro perfecto',
  de: 'Futur II: «werde gemacht haben»',
  desc: 'Para el lunes habré terminado · Habrá perdido el tren',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Das Futuro perfecto hat zwei Aufgaben. Erstens: Etwas wird <b>bis zu einem Zeitpunkt in der Zukunft erledigt</b> sein. Zweitens — und das ist im Alltag sehr häufig: Du <b>vermutest</b>, was passiert ist. Statt «wahrscheinlich hat er …» reicht im Spanischen die Verbform.</p>
<h3>1. Bildung</h3>
<p><b>Futuro von haber + Partizip.</b></p>
<table>
<thead><tr><th>Person</th><th>haber</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>yo</td><td>habré</td><td>hablado</td></tr>
<tr><td>tú</td><td>habrás</td><td>comido</td></tr>
<tr><td>él/ella/usted</td><td>habrá</td><td>vivido</td></tr>
<tr><td>nosotros</td><td>habremos</td><td>hecho</td></tr>
<tr><td>vosotros</td><td>habréis</td><td>vuelto</td></tr>
<tr><td>ellos/ustedes</td><td>habrán</td><td>dicho</td></tr>
</tbody>
</table>
<h3>2. Bis dahin erledigt</h3>
<p>Du schaust von einem Punkt in der Zukunft zurück. Typische Signale: <span class="es">para el lunes, dentro de un año, antes de las ocho, ya, cuando</span> + Subjuntivo.</p>
<div class="ex">Para el lunes <b>habré terminado</b> el informe. — Bis Montag habe ich den Bericht fertig.<br>Cuando llegues, ya <b>habremos cenado</b>. — Wenn du ankommst, haben wir schon gegessen.<br>Dentro de un año <b>se habrán mudado</b>. — In einem Jahr sind sie umgezogen.</div>
<h3>3. Vermutung über etwas Geschehenes</h3>
<p>Du weißt es nicht sicher, hältst es aber für wahrscheinlich:</p>
<div class="ex">—Luis no ha venido. —<b>Habrá perdido</b> el tren. — Er hat wohl den Zug verpasst.<br>¿Dónde <b>habré puesto</b> las llaves? — Wo habe ich bloß die Schlüssel hingelegt?</div>
<p>Den Unterschied zum Futuro simple kennst du schon von der Vermutung über die Gegenwart:</p>
<table>
<thead><tr><th></th><th>jetzt</th><th>schon geschehen</th></tr></thead>
<tbody>
<tr><td>Tatsache</td><td>Está en casa.</td><td>Ha salido.</td></tr>
<tr><td>Vermutung</td><td><b>Estará</b> en casa.</td><td><b>Habrá salido</b>.</td></tr>
</tbody>
</table>
<div class="de"><b>Anders als im Deutschen:</b> Das deutsche Futur II («werde gemacht haben») klingt steif, deshalb sagst du meist einfach das Perfekt: «Bis Montag <b>habe</b> ich es fertig.» Im Spanischen geht das nicht: Mit einem Zeitpunkt in der Zukunft steht <span class="es"><b>habré</b> terminado</span>, nicht <span class="es">he terminado</span>. Bei Vermutungen brauchst du im Deutschen ein Zusatzwort («wohl, bestimmt, wahrscheinlich»). Im Spanischen steckt die Vermutung schon in der Form: <span class="es">Habrá llegado</span> = «Er ist wohl angekommen.» Und wieder gilt: nur <span class="es">haber</span>, auch wenn das Deutsche «sein» benutzt.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Der Futuro-Stamm von haber ist <b>habr-</b>: <span class="es">habré</span>, nicht <span class="es">haberé</span>.</li>
<li>Nach <span class="es">cuando</span> steht für die Zukunft der Subjuntivo, nie das Futuro: <span class="es">Cuando <b>llegues</b>, ya habré terminado.</span></li>
<li>Pronomen stehen vor <span class="es">haber</span>: <span class="es">Se lo <b>habrán dicho</b>.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Hörst du im Gespräch <span class="es">habrá</span> + Partizip ohne Zeitangabe für die Zukunft, ist es fast immer eine Vermutung.</div>
`,
  items: [
    { type: 'mc', q: 'Para el viernes ya ___ el informe, te lo prometo.', choices: ['he terminado', 'habré terminado', 'haya terminado', 'había terminado'], correct: 1, explain: 'Bis zu einem Zeitpunkt in der Zukunft (para el viernes) erledigt: Futuro perfecto, habré terminado.' },
    { type: 'mc', q: '—Juan no ha venido a clase.\n—No sé, ___ el autobús.', choices: ['habrá perdido', 'perderá', 'habrá perdida', 'haya perdido'], correct: 0, explain: 'Vermutung über etwas Geschehenes: Futuro perfecto. perderá wäre eine Aussage über die Zukunft.' },
    { type: 'mc', q: '—¿Dónde está Ana ahora mismo?\n—No lo sé, ___ en la biblioteca.', choices: ['habrá estado', 'esté', 'estará', 'estuvo'], correct: 2, explain: 'Vermutung über jetzt (ahora mismo): Futuro simple, estará. Das Futuro perfecto wäre eine Vermutung über Vergangenes.' },
    { type: 'mc', q: 'Welche Form ist richtig? Mañana a mediodía (vosotros) ya ___.', choices: ['haberéis vuelto', 'habréis volvido', 'habráis vuelto', 'habréis vuelto'], correct: 3, explain: 'haber im Futuro: habréis (Stamm habr-). Partizip von volver: vuelto.' },
    { type: 'mc', q: 'Was bedeutet «Se habrá olvidado de la cita»?', choices: ['Er hat den Termin wohl vergessen.', 'Er wird den Termin vergessen.', 'Er hatte den Termin vergessen.'], correct: 0, explain: 'Ohne Zeitangabe für die Zukunft drückt das Futuro perfecto eine Vermutung über Geschehenes aus.' },
    { type: 'mc', q: 'Cuando ___ a casa, los niños ya se habrán acostado.', choices: ['llegarás', 'llegues', 'habrás llegado', 'llegas'], correct: 1, explain: 'Nach cuando steht für die Zukunft der Subjuntivo: cuando llegues. Das Futuro perfecto steht im Hauptsatz.' },
    { type: 'bucket', q: 'Tatsache oder Vermutung?', buckets: ['Tatsache', 'Vermutung'], entries: [['Ha salido.', 0], ['Habrá salido.', 1], ['Está enfermo.', 0], ['Estará enfermo.', 1], ['Se han ido ya.', 0], ['Se habrán ido ya.', 1]], explain: 'Indikativ Presente oder Perfecto: Tatsache. Futuro simple oder Futuro perfecto ohne Zukunftsbezug: Vermutung.' },
    { type: 'pairs', q: 'Ordne jeder Tatsache die passende Vermutung zu.', pairs: [['Tiene hambre.', 'Tendrá hambre.'], ['Ha tenido un problema.', 'Habrá tenido un problema.'], ['Son las diez.', 'Serán las diez.'], ['Se ha dormido.', 'Se habrá dormido.']], explain: 'Presente → Futuro simple, Perfecto → Futuro perfecto. Die Vermutung übernimmt die Zeitstufe.' },
    { type: 'fill', q: 'Mañana a estas horas ya ___ (nosotros) a Lisboa. (llegar)', answer: 'habremos llegado', explain: 'Morgen um diese Zeit ist die Ankunft schon vorbei: Futuro perfecto, habremos llegado.' },
    { type: 'fill', q: 'Para cuando empiece la película, ya ___ (yo) de cenar. (terminar)', answer: 'habré terminado', explain: 'Bis der Film beginnt, ist das Essen abgeschlossen: habré terminado.' },
    { type: 'fill', q: 'Dentro de dos años mi hijo ya ___ la carrera. (acabar)', answer: 'habrá acabado', explain: 'dentro de dos años + ya: Zu diesem Zeitpunkt ist das Studium schon fertig, also habrá acabado.' },
    { type: 'fill', q: 'No te preocupes: antes del lunes ya te ___ (ellos) el dinero. (devolver)', answer: 'habrán devuelto', explain: 'Vor Montag erledigt: habrán devuelto. Partizip von devolver: devuelto.' },
    { type: 'fill', q: '¿Crees que para las ocho ya ___ (vosotros) las maletas? (hacer)', answer: 'habréis hecho', explain: 'para las ocho + ya: bis dahin abgeschlossen. habréis hecho, Partizip unregelmäßig.' },
    { type: 'fill', q: 'Si no nos damos prisa, cuando lleguemos a la estación, el tren ya ___. (salir)', answer: 'habrá salido', explain: 'Bei unserer Ankunft (Zukunft) ist der Zug schon weg: habrá salido.' },
    { type: 'fill', q: 'A finales de este año ya ___ (yo) más de veinte libros en español. (leer)', answer: 'habré leído', explain: 'Blick zurück von einem Punkt in der Zukunft (Jahresende): habré leído.' },
    { type: 'cloze', q: '—¿Te llamo a las diez?\n—Mejor a las once. A las diez todavía no {1} (yo, volver) del gimnasio, pero a las once ya {2} (yo, ducharse).', answer: ['habré vuelto', 'me habré duchado'], explain: 'Beides ist zu einem Zeitpunkt in der Zukunft (noch nicht / schon) abgeschlossen. Das Pronomen me steht vor habré.' },
    { type: 'cloze', q: '(Beide wissen es nicht und vermuten nur.)\n—Marta no ha llegado todavía. ¿Qué le {1} (pasar)?\n—Tranquilo. Se {2} (quedar) dormida, como siempre.', answer: ['habrá pasado', 'habrá quedado'], explain: 'Vermutungen über etwas Geschehenes stehen im Futuro perfecto: habrá pasado, se habrá quedado.' },
    { type: 'cloze', q: 'Dentro de treinta años todo será distinto: los coches de gasolina ya {1} (desaparecer) y nosotros ya {2} (jubilarse).', answer: ['habrán desaparecido', 'nos habremos jubilado'], explain: 'In dreißig Jahren ist beides schon geschehen: Futuro perfecto. Bei jubilarse steht nos vor habremos.' },
    { type: 'sort', q: 'Bis Montag werde ich es fertig haben.', words: ['para el lunes', 'lo', 'habré', 'terminado'], answer: 'Para el lunes lo habré terminado|Lo habré terminado para el lunes', explain: 'lo steht vor habré; habré und terminado bleiben zusammen.' },
    { type: 'sort', q: 'Wo habe ich bloß die Schlüssel hingelegt?', words: ['dónde', 'habré', 'puesto', 'las llaves'], answer: '¿Dónde habré puesto las llaves?', explain: 'Eine Frage an sich selbst mit Futuro perfecto drückt Ratlosigkeit aus: Wo habe ich wohl …?' },
    { type: 'error', q: 'Para el domingo ya habremos volvido de París.', bad: 'volvido', answer: 'vuelto', explain: 'Das Partizip von volver ist unregelmäßig: vuelto.' },
    { type: 'error', q: 'Cuando llegarás, ya habré preparado la cena.', bad: 'llegarás', answer: 'llegues', explain: 'Nach cuando steht für die Zukunft der Subjuntivo, nicht das Futuro: cuando llegues.' },
    { type: 'error', q: 'Estoy segura: para el año que viene ya he terminado la carrera.', bad: 'he', answer: 'habré', explain: 'Deutsch: «bis nächstes Jahr habe ich … beendet». Spanisch: Zeitpunkt in der Zukunft → Futuro perfecto, habré terminado.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit dem Futuro perfecto aus (ohne «probablemente»).', q: 'Probablemente ha perdido el tren.', answer: 'Habrá perdido el tren', explain: 'probablemente + Perfecto → Futuro perfecto: habrá perdido.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit dem Futuro perfecto aus (ohne «seguramente»).', q: 'Seguramente se han olvidado de nosotros.', answer: 'Se habrán olvidado de nosotros', explain: 'se han olvidado → se habrán olvidado. Das Pronomen se bleibt vor haber.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit dem Futuro perfecto aus (ohne «supongo que»).', q: 'Supongo que ya has comido.', answer: 'Ya habrás comido|Habrás comido ya', explain: 'has comido → habrás comido: Die Vermutung steckt in der Verbform.' },
    { type: 'translate', q: 'Bis Freitag werde ich das Buch gelesen haben.', answer: 'Para el viernes habré leído el libro|Para el viernes ya habré leído el libro|Habré leído el libro para el viernes|Antes del viernes habré leído el libro|El viernes ya habré leído el libro|Para el viernes me habré leído el libro', explain: 'bis Freitag = para el viernes; abgeschlossen in der Zukunft: habré leído.' },
    { type: 'translate', q: 'Er hat wohl den Bus verpasst.', hint: 'verpassen = perder', answer: 'Habrá perdido el autobús|Habrá perdido el bus|Seguramente ha perdido el autobús|Probablemente ha perdido el autobús|Seguramente habrá perdido el autobús|Probablemente habrá perdido el autobús', explain: 'Das deutsche «wohl» steckt im Futuro perfecto: habrá perdido.' },
    { type: 'translate', q: 'Wenn du ankommst, sind wir schon gegangen.', hint: 'gehen (weggehen) = irse', answer: 'Cuando llegues, ya nos habremos ido|Cuando llegues, nos habremos ido ya|Cuando tú llegues, ya nos habremos ido|Ya nos habremos ido cuando llegues|Cuando llegues, ya nos habremos marchado|Cuando vengas, ya nos habremos ido', explain: 'cuando + Subjuntivo (llegues), im Hauptsatz Futuro perfecto: nos habremos ido. Deutsch benutzt hier das Perfekt.' },
    { type: 'translate', q: 'Wo sind sie wohl hingegangen?', answer: '¿Adónde habrán ido?|¿A dónde habrán ido?|¿Dónde habrán ido?|¿Adónde se habrán ido?|¿A dónde se habrán ido?|¿Dónde se habrán ido?', explain: 'Vermutende Frage über Geschehenes: Futuro perfecto, habrán ido.' },
  ],
},
{
  id: 'b2_condicional_compuesto',
  name: 'Condicional compuesto',
  de: 'Konditional II: «hätte gemacht», «wäre gekommen»',
  desc: 'Yo no lo habría hecho · Habrían salido ya',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit dem Condicional compuesto sagst du, was <b>passiert wäre</b> — aber nicht passiert ist: «Ich hätte es anders gemacht», «Ich wäre gern gekommen». Du brauchst es für Bedauern, Vorwürfe und höfliche Kritik im Rückblick. Dazu kommen zwei weitere Aufgaben: Vermutungen über Vorvergangenes und die indirekte Rede.</p>
<h3>1. Bildung</h3>
<p><b>Condicional von haber + Partizip.</b></p>
<table>
<thead><tr><th>Person</th><th>haber</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>yo</td><td>habría</td><td>hablado</td></tr>
<tr><td>tú</td><td>habrías</td><td>comido</td></tr>
<tr><td>él/ella/usted</td><td>habría</td><td>vivido</td></tr>
<tr><td>nosotros</td><td>habríamos</td><td>hecho</td></tr>
<tr><td>vosotros</td><td>habríais</td><td>dicho</td></tr>
<tr><td>ellos/ustedes</td><td>habrían</td><td>vuelto</td></tr>
</tbody>
</table>
<h3>2. Was gewesen wäre: Bedauern und Vorwurf</h3>
<div class="ex">Yo no lo <b>habría hecho</b>. — Ich hätte es nicht gemacht.<br><b>Habría sido</b> mejor esperar. — Es wäre besser gewesen zu warten.<br>Me <b>habría gustado</b> ir, pero estaba enfermo. — Ich wäre gern hingegangen, aber ich war krank.</div>
<p>Für «hätte … sollen / können» nimmst du <span class="es">deber</span> oder <span class="es">poder</span> im Condicional + <span class="es">haber</span> + Partizip:</p>
<div class="ex"><b>Deberías haber</b> llamado. — Du hättest anrufen sollen.<br><b>Podrías haber</b>me avisado. — Du hättest mir Bescheid sagen können.</div>
<h3>3. Vermutung über Vorvergangenes</h3>
<p>Die Kette der Vermutungen kennst du schon. Jetzt kommt die letzte Stufe dazu:</p>
<table>
<thead><tr><th>Tatsache</th><th>Vermutung</th></tr></thead>
<tbody>
<tr><td>Ha salido.</td><td>Habrá salido.</td></tr>
<tr><td>Estaba en casa.</td><td>Estaría en casa.</td></tr>
<tr><td>Ya había salido.</td><td>Ya <b>habría salido</b>.</td></tr>
</tbody>
</table>
<div class="ex">Anoche no contestaron. Ya <b>se habrían acostado</b>. — Sie waren wohl schon ins Bett gegangen.</div>
<h3>4. Zukunft in der Vergangenheit</h3>
<p>In der indirekten Rede wird aus dem Futuro perfecto der Condicional compuesto:</p>
<div class="ex">«Para las ocho <b>habré terminado</b>.» → Dijo que para las ocho <b>habría terminado</b>.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das deutsche «hätte gemacht» ist im Spanischen <b>zwei</b> Formen. Im Hauptsatz (die Folge, das Urteil) steht <span class="es"><b>habría</b> hecho</span>. Nach <span class="es">ojalá</span>, nach Subjuntivo-Auslösern und nach <span class="es">si</span> steht <span class="es"><b>hubiera</b> hecho</span>. «Hätte ich doch angerufen!» = <span class="es">Ojalá <b>hubiera</b> llamado</span>; «Ich hätte angerufen, aber …» = <span class="es"><b>Habría</b> llamado, pero …</span> Und wie immer: «<b>wäre</b> gekommen» bildest du mit <span class="es">haber</span>: <span class="es">habría venido</span>, nie <span class="es">sería venido</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Der Stamm ist <b>habr-</b>, alle Formen tragen einen Akzent auf dem í: <span class="es">habría, habríamos</span>.</li>
<li>Im Hauptsatz hörst du statt <span class="es">habría</span> oft auch <span class="es">hubiera</span>: <span class="es">Hubiera sido mejor.</span> Das ist korrekt. Umgekehrt geht es nicht: nach <span class="es">ojalá</span> oder <span class="es">si</span> steht nie <span class="es">habría</span>.</li>
<li><span class="es">Iría</span> = ich würde gehen (jetzt, morgen). <span class="es">Habría ido</span> = ich wäre gegangen (gestern, vorbei).</li>
</ul>
<div class="tip"><b>Tipp:</b> Ein Satz mit <span class="es">pero</span> hilft beim Üben: <span class="es">Habría ido, pero …</span> / <span class="es">Te habría llamado, pero …</span></div>
`,
  items: [
    { type: 'mc', q: 'Fue un error hablar. Yo en tu lugar no ___ nada.', choices: ['habré dicho', 'había dicho', 'habría dicho', 'habría decido'], correct: 2, explain: 'Was ich an deiner Stelle (nicht) getan hätte: Condicional compuesto, habría dicho.' },
    { type: 'mc', q: '___ a tu fiesta del sábado, pero tuve que trabajar hasta muy tarde.', choices: ['Habría ido', 'Habré ido', 'He ido', 'Iría'], correct: 0, explain: 'Die Party ist vorbei, das Kommen fand nicht statt: «ich wäre gekommen» = habría ido. iría wäre für jetzt oder später.' },
    { type: 'mc', q: 'Welche Form ist richtig? Sin el atasco, (nosotros) ___ a tiempo.', choices: ['haberíamos vuelto', 'habríamos vuelto', 'habríamos volvido', 'seríamos vuelto'], correct: 1, explain: 'Stamm habr- + -íamos, Partizip vuelto. Das Hilfsverb ist immer haber, nie ser.' },
    { type: 'mc', q: '—Anoche llamé a mis abuelos a las once, pero no contestaron.\n—Claro, ya se ___.', choices: ['acostarán', 'hayan acostado', 'habrían acostados', 'habrían acostado'], correct: 3, explain: 'Vermutung über Vorvergangenes («waren wohl schon ins Bett gegangen»): Condicional compuesto.' },
    { type: 'mc', q: 'Dijo que para las ocho ya ___ el trabajo, pero a las diez seguía en la oficina.', choices: ['habría terminado', 'haya terminado', 'terminará', 'ha terminado'], correct: 0, explain: 'Indirekte Rede in der Vergangenheit: «habré terminado» wird zu habría terminado.' },
    { type: 'mc', q: 'Was bedeutet «Deberías haberme llamado»?', choices: ['Du solltest mich anrufen.', 'Du hättest mich anrufen sollen.', 'Du musstest mich anrufen.'], correct: 1, explain: 'deberías + haber + Partizip = «hättest … sollen»: ein Vorwurf über etwas, das nicht geschehen ist.' },
    { type: 'bucket', q: 'Geht es um jetzt/später oder um etwas, das vorbei ist?', buckets: ['jetzt / später (würde …)', 'vorbei (hätte / wäre …)'], entries: [['Yo iría contigo.', 0], ['Yo habría ido contigo.', 1], ['Me gustaría verlo.', 0], ['Me habría gustado verlo.', 1], ['En tu lugar, no lo compraría.', 0], ['En tu lugar, no lo habría comprado.', 1]], explain: 'Condicional simple: würde (noch möglich). Condicional compuesto: hätte / wäre (vorbei, nicht geschehen).' },
    { type: 'pairs', q: 'Ordne der direkten Rede die indirekte Rede zu.', pairs: [['«Termino hoy.»', 'Dijo que terminaba aquel día.'], ['«Terminaré pronto.»', 'Dijo que terminaría pronto.'], ['«Ya he terminado.»', 'Dijo que ya había terminado.'], ['«A las ocho habré terminado.»', 'Dijo que a las ocho habría terminado.']], explain: 'Nach dijo que rückt jede Zeit eine Stufe zurück: Futuro → Condicional, Futuro perfecto → Condicional compuesto.' },
    { type: 'fill', q: 'Gracias por todo. Sin tu ayuda no lo ___ (yo). (conseguir)', answer: 'habría conseguido|hubiera conseguido|hubiese conseguido', explain: 'Was ohne die Hilfe (nicht) geschehen wäre: habría conseguido.' },
    { type: 'fill', q: 'Ayer hizo muy mal tiempo. Con sol, (nosotros) ___ a la playa. (ir)', answer: 'habríamos ido|hubiéramos ido|hubiésemos ido', explain: 'Gestern ist vorbei, der Strandbesuch fand nicht statt: habríamos ido.' },
    { type: 'fill', q: 'Me ___ mucho conocer a tu abuelo, pero murió antes de mi llegada a España. (gustar)', answer: 'habría gustado|hubiera gustado|hubiese gustado', explain: '«Ich hätte ihn gern kennengelernt»: me habría gustado + Infinitiv.' },
    { type: 'fill', q: 'Ana prometió que para el viernes ya ___ el informe, pero no fue así. (enviar)', answer: 'habría enviado', explain: 'Zukunft aus Sicht der Vergangenheit, bis Freitag abgeschlossen: habría enviado.' },
    { type: 'fill', q: 'Yo no tuve otra opción. ¿Qué ___ (tú) en mi lugar? (hacer)', answer: 'habrías hecho|hubieras hecho|hubieses hecho', explain: 'Frage nach dem, was der andere in der vergangenen Situation getan hätte: habrías hecho.' },
    { type: 'fill', q: 'Yo en tu lugar no me ___ callado ayer en la reunión. (haber)', answer: 'habría|hubiera|hubiese', explain: '«Ich hätte nicht geschwiegen»: habría + Partizip. Im Hauptsatz ist auch hubiera möglich.' },
    { type: 'fill', q: 'Deberías ___ antes: ahora ya no quedan entradas. (venir)', answer: 'haber venido', explain: '«Du hättest früher kommen sollen»: deberías + haber + Partizip.' },
    { type: 'cloze', q: '—¿Por qué no me dijiste nada? Yo te {1} (ayudar).\n—Lo sé. Me {2} (encantar), pero no quería molestarte.', answer: ['habría ayudado|hubiera ayudado|hubiese ayudado', 'habría encantado|hubiera encantado|hubiese encantado'], explain: 'Beides ist nicht geschehen und vorbei: Condicional compuesto.' },
    { type: 'cloze', q: 'El lunes Carlos nos aseguró que para el jueves ya {1} (él, arreglar) el coche y que el viernes nos lo {2} (él, traer) a casa. Hoy es sábado y no sabemos nada.', answer: ['habría arreglado', 'traería'], explain: 'Bis Donnerstag abgeschlossen: habría arreglado (aus habré arreglado). Einfache Zukunft in der Vergangenheit: traería (aus traeré).' },
    { type: 'cloze', q: '—Qué pena, el concierto fue increíble.\n—Ya… Yo {1} (ir) con mucho gusto, pero nadie me avisó.\n—Pues {2} (tú, poder) haber preguntado.', answer: ['habría ido|hubiera ido|hubiese ido', 'podrías|podías|pudiste'], explain: '«Ich wäre gegangen» = habría ido. «Du hättest fragen können» = podrías haber preguntado.' },
    { type: 'sort', q: 'Ich hätte es nicht gemacht.', words: ['yo', 'no', 'lo', 'habría', 'hecho'], answer: 'Yo no lo habría hecho|No lo habría hecho yo', explain: 'no und lo stehen vor habría; habría und hecho bleiben zusammen.' },
    { type: 'sort', q: 'Es wäre besser gewesen zu warten.', words: ['habría', 'sido', 'mejor', 'esperar'], answer: 'Habría sido mejor esperar|Esperar habría sido mejor', explain: '«wäre gewesen» = habría sido, mit haber als Hilfsverb.' },
    { type: 'error', q: 'En tu lugar, yo habría decido que no.', bad: 'decido', answer: 'dicho', explain: 'Das Partizip von decir ist unregelmäßig: dicho.' },
    { type: 'error', q: 'Con más tiempo, ayer sería ido al museo contigo.', bad: 'sería', answer: 'habría|hubiera|hubiese', explain: 'Deutsch: «wäre gegangen». Spanisch bildet alle zusammengesetzten Zeiten mit haber: habría ido.' },
    { type: 'error', q: 'Anoche te habré ayudado con gusto, pero no me llamaste.', bad: 'habré', answer: 'habría|hubiera|hubiese', explain: 'Es geht um etwas Vergangenes, das nicht geschehen ist: habría ayudado. habré wäre Futuro perfecto.' },
    { type: 'transform', instr: 'Der Kauf ist schon passiert. Setze den Rat in die Vergangenheit («hätte …»).', q: 'Yo en tu lugar no lo compraría.', answer: 'Yo en tu lugar no lo habría comprado|Yo en tu lugar no lo hubiera comprado|Yo en tu lugar no lo hubiese comprado', explain: 'compraría (würde kaufen) → habría comprado (hätte gekauft).' },
    { type: 'transform', instr: 'Gib den Satz in indirekter Rede wieder. Beginne mit «Dijo que …».', q: '«Para las ocho habré terminado.»', answer: 'Dijo que para las ocho habría terminado|Dijo que habría terminado para las ocho', explain: 'Futuro perfecto → Condicional compuesto nach einem Hauptsatz in der Vergangenheit.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit dem Condicional compuesto aus (ohne «probablemente»).', q: 'Probablemente ya habían salido.', answer: 'Ya habrían salido|Habrían salido ya', explain: 'Vermutung über das Pluscuamperfecto: habían salido → habrían salido.' },
    { type: 'translate', q: 'An deiner Stelle hätte ich nichts gesagt.', hint: 'an deiner Stelle = en tu lugar', answer: 'En tu lugar, yo no habría dicho nada|En tu lugar no habría dicho nada|Yo en tu lugar no habría dicho nada|Yo no habría dicho nada en tu lugar|No habría dicho nada en tu lugar|Yo que tú no habría dicho nada|En tu lugar, yo no hubiera dicho nada|En tu lugar no hubiera dicho nada|Yo en tu lugar no hubiera dicho nada|En tu lugar no hubiese dicho nada|Yo en tu lugar no hubiese dicho nada', explain: '«hätte gesagt» im Hauptsatz: habría dicho. Doppelte Verneinung: no … nada.' },
    { type: 'translate', q: 'Ich wäre gern gekommen, aber ich war krank.', answer: 'Me habría gustado ir, pero estaba enfermo|Me habría gustado ir, pero estaba enferma|Me habría gustado venir, pero estaba enfermo|Me habría gustado venir, pero estaba enferma|Me hubiera gustado ir, pero estaba enfermo|Me hubiera gustado ir, pero estaba enferma|Me hubiera gustado venir, pero estaba enfermo|Me hubiera gustado venir, pero estaba enferma|Habría ido con gusto, pero estaba enfermo|Habría ido con gusto, pero estaba enferma|Habría venido con gusto, pero estaba enfermo|Habría venido con gusto, pero estaba enferma', explain: '«wäre gern gekommen» = me habría gustado ir/venir. Der Grund steht im Imperfecto: estaba enfermo.' },
    { type: 'translate', q: 'Du hättest mich anrufen sollen.', answer: 'Deberías haberme llamado|Me deberías haber llamado|Tendrías que haberme llamado|Me tendrías que haber llamado|Debiste llamarme|Debiste haberme llamado|Debías haberme llamado|Tenías que haberme llamado', explain: '«hättest … sollen» = deberías + haber + Partizip. Das Pronomen hängt an haber oder steht vor deberías.' },
    { type: 'translate', q: 'Das wäre ein Fehler gewesen.', answer: 'Habría sido un error|Eso habría sido un error|Hubiera sido un error|Eso hubiera sido un error|Hubiese sido un error|Eso hubiese sido un error', explain: '«wäre gewesen» = habría sido. ser wird mit haber konjugiert.' },
  ],
},
{
  id: 'b2_condicionales_irreales',
  name: 'Oraciones condicionales irreales (presente)',
  de: 'Irreale Bedingungssätze: Gegenwart und Zukunft',
  desc: 'Si tuviera tiempo, iría',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>«Wenn ich Zeit hätte, würde ich mitkommen.» Du sprichst über etwas, das <b>jetzt nicht so ist</b> oder sehr unwahrscheinlich ist: Träume, Ratschläge, Gedankenspiele. Dafür verbindest du zwei Formen, die du schon kennst: das Imperfecto de subjuntivo und den Condicional.</p>
<h3>1. Die Formel</h3>
<table>
<thead><tr><th>Bedingung (si-Satz)</th><th>Folge (Hauptsatz)</th></tr></thead>
<tbody>
<tr><td>si + <b>Imperfecto de subjuntivo</b></td><td><b>Condicional simple</b></td></tr>
<tr><td>Si <b>tuviera</b> tiempo,</td><td><b>iría</b> contigo.</td></tr>
</tbody>
</table>
<div class="ex">Si <b>fuera</b> rico, <b>viajaría</b> por todo el mundo. — Wenn ich reich wäre, würde ich um die ganze Welt reisen.<br>¿Qué <b>harías</b> si te <b>tocara</b> la lotería? — Was würdest du tun, wenn du im Lotto gewinnen würdest?<br>Si no <b>lloviera</b>, <b>saldríamos</b>. — Wenn es nicht regnen würde, würden wir rausgehen.</div>
<p>Die Reihenfolge ist frei. Steht der si-Satz vorn, kommt ein Komma. Statt -ra kannst du auch -se sagen: <span class="es">Si tuviese tiempo, iría.</span></p>
<h3>2. Real oder irreal?</h3>
<table>
<thead><tr><th>Typ</th><th>Beispiel</th><th>Bedeutung</th></tr></thead>
<tbody>
<tr><td>real</td><td>Si <b>tengo</b> tiempo, <b>iré</b>.</td><td>Gut möglich: Vielleicht habe ich Zeit.</td></tr>
<tr><td>irreal</td><td>Si <b>tuviera</b> tiempo, <b>iría</b>.</td><td>Ich habe keine Zeit (oder kaum eine Chance).</td></tr>
</tbody>
</table>
<p>Den realen Typ kennst du: <span class="es">si</span> + Presente, dann Presente, Futuro oder Imperativ. Du entscheidest also mit der Verbform, wie wahrscheinlich die Bedingung für dich ist.</p>
<h3>3. Ratschläge: Yo que tú …</h3>
<p><span class="es">Yo que tú</span> und <span class="es">Yo en tu lugar</span> ersetzen den ganzen si-Satz (<span class="es">si yo fuera tú</span>). Danach steht nur der Condicional:</p>
<div class="ex">Yo que tú, <b>hablaría</b> con ella. — An deiner Stelle würde ich mit ihr reden.<br>Yo en tu lugar no lo <b>compraría</b>. — Ich an deiner Stelle würde es nicht kaufen.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagst du oft zweimal «würde»: «Wenn ich Zeit haben <b>würde</b>, <b>würde</b> ich kommen.» Übertragen ergibt das den häufigsten Fehler überhaupt: <span class="es">Si tendría tiempo, iría.</span> Im Spanischen gilt: <b>Nach si steht nie der Condicional.</b> Dort steht das Imperfecto de subjuntivo (<span class="es">tuviera</span>), der Condicional (<span class="es">iría</span>) steht nur in der Folge. Ebenso falsch: <span class="es">si</span> + Presente de subjuntivo (<span class="es">si tenga</span>) und <span class="es">si</span> + Futuro (<span class="es">si tendré</span>).</div>
<h3>Stolperfallen</h3>
<ul>
<li>«wenn» ist nicht immer <span class="es">si</span>: zeitlich («sobald») heißt es <span class="es">cuando</span> + Subjuntivo. <span class="es">Cuando tenga tiempo, iré.</span></li>
<li>In der Folge steht der Condicional, nicht noch einmal -ra: <span class="es">Si pudiera, te <b>ayudaría</b>.</span></li>
<li>Unregelmäßige Stämme im Blick behalten: <span class="es">tuviera – tendría, hiciera – haría, pudiera – podría, dijera – diría</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Merksatz: <span class="es">si</span> und <span class="es">-ría</span> vertragen sich nicht im selben Satzteil.</div>
`,
  items: [
    { type: 'mc', q: 'Si ___ más tiempo, aprendería japonés.', choices: ['tuviera', 'tendría', 'tenga', 'tengo'], correct: 0, explain: 'Irreale Bedingung: si + Imperfecto de subjuntivo. Nach si steht nie der Condicional.' },
    { type: 'mc', q: 'Si me tocara la lotería, ___ una casa en la playa.', choices: ['compraré', 'compraría', 'comprara', 'compro'], correct: 1, explain: 'Die Folge einer irrealen Bedingung steht im Condicional simple: compraría.' },
    { type: 'mc', q: 'Si mañana ___ buen tiempo, iremos a la playa.', choices: ['hiciera', 'hará', 'hace', 'haga'], correct: 2, explain: 'Reale Bedingung (Folge im Futuro: iremos): si + Presente de indicativo. Nach si steht nie Futuro oder Presente de subjuntivo.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Si sería rico, viajaría más.', 'Si sea rico, viajaría más.', 'Si fuera rico, viajara más.', 'Si fuera rico, viajaría más.'], correct: 3, explain: 'si + Imperfecto de subjuntivo (fuera), Folge im Condicional (viajaría).' },
    { type: 'mc', q: 'Yo que tú, no ___ ese coche: es demasiado caro.', choices: ['compraría', 'comprara', 'compre', 'compraré'], correct: 0, explain: 'Yo que tú ersetzt den si-Satz. Der Rat selbst steht im Condicional: compraría.' },
    { type: 'mc', q: '¿Qué harías si ___ a tu actor favorito por la calle?', choices: ['verías', 'vieras', 'veas', 'viste'], correct: 1, explain: 'Die Folge steht schon im Condicional (harías). Im si-Satz steht das Imperfecto de subjuntivo: vieras.' },
    { type: 'bucket', q: 'Hält der Sprecher die Bedingung für möglich oder für irreal?', buckets: ['möglich (real)', 'irreal / unwahrscheinlich'], entries: [['Si tengo tiempo, te llamo.', 0], ['Si tuviera tiempo, te llamaría.', 1], ['Si llueve, nos quedamos en casa.', 0], ['Si fuera más joven, lo haría.', 1], ['Si puedes, ven.', 0], ['Si pudiera volar, iría a verte.', 1]], explain: 'si + Presente: reale Bedingung. si + Imperfecto de subjuntivo + Condicional: irreal.' },
    { type: 'pairs', q: 'Verbinde Bedingung und Folge.', pairs: [['Si tengo hambre,', 'como algo.'], ['Si tuviera hambre,', 'comería algo.'], ['Si hace frío,', 'me pongo el abrigo.'], ['Si hiciera frío,', 'me pondría el abrigo.']], explain: 'Presente gehört zu Presente (real), Imperfecto de subjuntivo zu Condicional (irreal).' },
    { type: 'fill', q: 'Si (yo) ___ tú, aceptaría ese trabajo. (ser)', answer: 'fuera|fuese', explain: 'Irreale Bedingung: si + Imperfecto de subjuntivo. ser: fuera.' },
    { type: 'fill', q: 'Si (tú) no ___ tan lejos, iríamos a verte más a menudo. (vivir)', answer: 'vivieras|vivieses', explain: 'Die Folge steht im Condicional (iríamos), also im si-Satz: vivieras.' },
    { type: 'fill', q: 'Si pudiera elegir, (yo) ___ en un pueblo junto al mar. (vivir)', answer: 'viviría', explain: 'Der si-Satz hat schon den Subjuntivo (pudiera). Die Folge steht im Condicional: viviría.' },
    { type: 'fill', q: '¿Qué ___ (vosotros) si no tuvierais que trabajar mañana? (hacer)', answer: 'haríais', explain: 'Folge im Condicional: hacer hat den Stamm har-, also haríais.' },
    { type: 'fill', q: 'Si no ___ tanto ruido en esta calle, dormiríamos mejor. (haber)', answer: 'hubiera|hubiese', explain: 'hay wird im Imperfecto de subjuntivo zu hubiera (von hubo / hubieron).' },
    { type: 'fill', q: 'Si mañana (tú) ___ a Ana, dile que la estoy buscando. (ver)', answer: 'ves', explain: 'Reale Bedingung mit Imperativ in der Folge (dile): si + Presente de indicativo.' },
    { type: 'fill', q: 'Yo en tu lugar ___ con el jefe cuanto antes. (hablar)', answer: 'hablaría', explain: 'Nach Yo en tu lugar steht der Rat im Condicional.' },
    { type: 'cloze', q: '—¿Qué {1} (tú, hacer) si {2} (tú, ganar) un millón de euros?\n—{3} (yo, dejar) de trabajar y daría la vuelta al mundo.', answer: ['harías', 'ganaras|ganases', 'Dejaría'], explain: 'Folge im Condicional (harías, dejaría), Bedingung nach si im Imperfecto de subjuntivo (ganaras).' },
    { type: 'cloze', q: 'No tengo coche. Si {1} (yo, tener) uno, {2} (yo, poder) ir a verte todos los fines de semana.', answer: ['tuviera|tuviese', 'podría'], explain: 'Die Bedingung ist nicht erfüllt (no tengo coche): si tuviera …, podría …' },
    { type: 'cloze', q: '—Estoy agotado.\n—Normal. Si {1} (tú, dormir) más y no {2} (tú, trabajar) tanto, te {3} (tú, sentir) mejor.', answer: ['durmieras|durmieses', 'trabajaras|trabajases', 'sentirías'], explain: 'Zwei Bedingungen im Imperfecto de subjuntivo (durmieras, trabajaras), die Folge im Condicional (te sentirías).' },
    { type: 'sort', q: 'Wenn ich Zeit hätte, würde ich dir helfen.', words: ['si', 'tuviera', 'tiempo', 'te', 'ayudaría'], answer: 'Si tuviera tiempo, te ayudaría|Te ayudaría si tuviera tiempo', explain: 'si + tuviera (Bedingung), ayudaría (Folge). Die Reihenfolge der beiden Teile ist frei.' },
    { type: 'sort', q: 'An deiner Stelle würde ich es ihm sagen.', words: ['yo', 'que', 'tú', 'se', 'lo', 'diría'], answer: 'Yo que tú se lo diría', explain: 'Yo que tú + Condicional. Die Pronomen se lo stehen vor dem Verb.' },
    { type: 'error', q: 'Si tendría dinero, me compraría una moto.', bad: 'tendría', answer: 'tuviera|tuviese', explain: 'Nach si steht nie der Condicional. Richtig: si tuviera.' },
    { type: 'error', q: 'Si fuera más alto, jugara al baloncesto.', bad: 'jugara', answer: 'jugaría', explain: 'Nur der si-Satz hat den Subjuntivo. Die Folge steht im Condicional: jugaría.' },
    { type: 'error', q: 'Si tenga tiempo mañana, te llamo.', bad: 'tenga', answer: 'tengo', explain: 'Nach si steht nie der Presente de subjuntivo. Reale Bedingung: si tengo.' },
    { type: 'transform', instr: 'Mach aus der Tatsache eine irreale Bedingung: «Si …, …».', q: 'No tengo dinero, por eso no viajo.', answer: 'Si tuviera dinero, viajaría|Si tuviese dinero, viajaría|Viajaría si tuviera dinero|Viajaría si tuviese dinero|Si yo tuviera dinero, viajaría|Si yo tuviese dinero, viajaría', explain: 'Die Wirklichkeit wird umgedreht: no tengo → si tuviera; no viajo → viajaría.' },
    { type: 'transform', instr: 'Mach aus der Tatsache eine irreale Bedingung: «Si …, …».', q: 'No hablas español, por eso no te entienden.', answer: 'Si hablaras español, te entenderían|Si hablases español, te entenderían|Te entenderían si hablaras español|Te entenderían si hablases español', explain: 'no hablas → si hablaras; no te entienden → te entenderían.' },
    { type: 'transform', instr: 'Der Sprecher hält es jetzt für unwahrscheinlich. Mach die Bedingung irreal.', q: 'Si puedo, iré a tu fiesta.', answer: 'Si pudiera, iría a tu fiesta|Si pudiese, iría a tu fiesta|Iría a tu fiesta si pudiera|Iría a tu fiesta si pudiese', explain: 'puedo → pudiera, iré → iría: aus real wird irreal.' },
    { type: 'translate', q: 'Wenn ich reich wäre, würde ich nicht arbeiten.', answer: 'Si fuera rico, no trabajaría|Si fuese rico, no trabajaría|Si fuera rica, no trabajaría|Si fuese rica, no trabajaría|Si yo fuera rico, no trabajaría|Si yo fuese rico, no trabajaría|Si yo fuera rica, no trabajaría|Si yo fuese rica, no trabajaría|No trabajaría si fuera rico|No trabajaría si fuese rico|No trabajaría si fuera rica|No trabajaría si fuese rica', explain: 'wäre = fuera (nach si), würde arbeiten = trabajaría (Folge).' },
    { type: 'translate', q: 'Was würdest du tun, wenn du mehr Zeit hättest?', answer: '¿Qué harías si tuvieras más tiempo?|¿Qué harías si tuvieses más tiempo?|¿Qué harías tú si tuvieras más tiempo?|¿Qué harías tú si tuvieses más tiempo?|Si tuvieras más tiempo, ¿qué harías?|Si tuvieses más tiempo, ¿qué harías?', explain: 'Frage im Condicional (harías), Bedingung mit si + Imperfecto de subjuntivo (tuvieras).' },
    { type: 'translate', q: 'An deiner Stelle würde ich zum Arzt gehen.', answer: 'Yo que tú iría al médico|Yo en tu lugar iría al médico|En tu lugar, yo iría al médico|En tu lugar iría al médico|Yo iría al médico en tu lugar|Si yo fuera tú, iría al médico|Si fuera tú, iría al médico|Si yo fuese tú, iría al médico|Si fuese tú, iría al médico', explain: 'an deiner Stelle = yo que tú / yo en tu lugar + Condicional.' },
    { type: 'translate', q: 'Wenn es morgen regnet, bleiben wir zu Hause.', answer: 'Si llueve mañana, nos quedamos en casa|Si mañana llueve, nos quedamos en casa|Si llueve mañana, nos quedaremos en casa|Si mañana llueve, nos quedaremos en casa|Nos quedamos en casa si llueve mañana|Nos quedaremos en casa si llueve mañana|Nos quedamos en casa si mañana llueve|Nos quedaremos en casa si mañana llueve|Si llueve mañana, nos vamos a quedar en casa|Si mañana llueve, nos vamos a quedar en casa', explain: 'Reale Bedingung: si + Presente de indicativo (llueve), auch wenn es um morgen geht.' },
  ],
},
{
  id: 'b2_condicionales_pasado',
  name: 'Condicionales irreales de pasado y mixtas',
  de: 'Irreale Bedingungssätze: Vergangenheit und gemischte Typen',
  desc: 'Si hubiera sabido…, habría venido',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>«Wenn ich das gewusst hätte, wäre ich gekommen.» Hier geht es um die Vergangenheit: Es ist anders gelaufen, und daran lässt sich nichts mehr ändern. Du brauchst diese Sätze, um zu bedauern, zu erklären oder Vorwürfe zu machen. Die beiden Bausteine kennst du schon: <span class="es">hubiera</span> + Partizip und <span class="es">habría</span> + Partizip.</p>
<h3>1. Die Formel für die Vergangenheit</h3>
<table>
<thead><tr><th>Bedingung (si-Satz)</th><th>Folge (Hauptsatz)</th></tr></thead>
<tbody>
<tr><td>si + <b>Pluscuamperfecto de subjuntivo</b></td><td><b>Condicional compuesto</b></td></tr>
<tr><td>Si <b>hubiera sabido</b> que estabas enfermo,</td><td><b>habría venido</b>.</td></tr>
</tbody>
</table>
<div class="ex">Si <b>hubiéramos salido</b> antes, no <b>habríamos perdido</b> el tren. — Wenn wir früher losgegangen wären, hätten wir den Zug nicht verpasst.</div>
<p>In der Folge kannst du statt <span class="es">habría</span> auch <span class="es">hubiera</span> sagen: <span class="es">Si lo hubiera sabido, <b>hubiera venido</b>.</span> Im si-Satz geht das nicht umgekehrt: dort nie <span class="es">habría</span>.</p>
<h3>2. Gemischte Typen</h3>
<p>Bedingung und Folge müssen nicht in derselben Zeit liegen. Frag dich für jeden Satzteil einzeln: <b>damals oder jetzt?</b></p>
<table>
<thead><tr><th>Bedingung</th><th>Folge</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>damals</td><td>damals</td><td>Si <b>hubiera estudiado</b>, <b>habría aprobado</b>.</td></tr>
<tr><td>damals</td><td>jetzt</td><td>Si <b>hubiera estudiado</b> medicina, ahora <b>sería</b> médico.</td></tr>
<tr><td>jetzt / immer</td><td>damals</td><td>Si <b>fuera</b> más alto, <b>habría jugado</b> al baloncesto.</td></tr>
</tbody>
</table>
<p>Im dritten Typ gilt die Bedingung allgemein (ich bin nun einmal nicht groß), die Folge betrifft die Vergangenheit.</p>
<h3>3. Kurzform: de + haber + Partizip</h3>
<p>Besonders in Texten ersetzt <span class="es">de</span> + <span class="es">haber</span> + Partizip den si-Satz:</p>
<div class="ex"><b>De haberlo sabido</b>, habría venido. = Si lo hubiera sabido, habría venido.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steht zweimal dieselbe Form: «Wenn ich es gewusst <b>hätte</b>, <b>hätte</b> ich es gesagt.» Im Spanischen sind es zwei verschiedene: nach <span class="es">si</span> <span class="es"><b>hubiera</b> sabido</span>, in der Folge <span class="es"><b>habría</b> dicho</span>. Der typische Fehler ist <span class="es">Si habría sabido …</span> Zweite Falle: «hätte» ist nicht immer ein Hilfsverb. «Dann <b>hätte</b> ich jetzt ein Haus» heißt <span class="es">ahora <b>tendría</b> una casa</span> (besitzen = tener). Und «wäre gekommen» ist <span class="es">habría venido</span>, nie mit <span class="es">ser</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nach <span class="es">si</span> auch kein Indikativ: <span class="es">Si <b>hubiera</b> llovido</span>, nicht <span class="es">si había llovido</span>.</li>
<li><span class="es">ahora, hoy, todavía</span> in der Folge sind ein Signal für den Condicional simple: <span class="es">ahora <b>estaría</b> …</span></li>
<li>Das Pronomen steht vor <span class="es">hubiera/habría</span>: <span class="es">Si <b>me</b> hubieras llamado, <b>te</b> habría esperado.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Geh von der Wirklichkeit aus und dreh sie um: <span class="es">No estudié → Si hubiera estudiado …</span>; <span class="es">Suspendí → … habría aprobado.</span></div>
`,
  items: [
    { type: 'mc', q: 'Si ___ que venías, habría preparado algo de cenar.', choices: ['hubiera sabido', 'habría sabido', 'había sabido', 'haya sabido'], correct: 0, explain: 'Irreale Bedingung der Vergangenheit: si + Pluscuamperfecto de subjuntivo. Nach si steht nie habría.' },
    { type: 'mc', q: 'Si hubiéramos salido antes, no ___ el tren.', choices: ['habremos perdido', 'habíamos perdido', 'habríamos perdido', 'hayamos perdido'], correct: 2, explain: 'Die Folge in der Vergangenheit steht im Condicional compuesto: habríamos perdido.' },
    { type: 'mc', q: 'Si hubiera estudiado medicina, ahora ___ médico.', choices: ['habría sido', 'sería', 'fuera', 'seré'], correct: 1, explain: 'Gemischter Typ: Bedingung damals, Folge jetzt (ahora) → Condicional simple, sería.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Si habría tenido tiempo, habría ido.', 'Si había tenido tiempo, habría ido.', 'Si hubiera tenido tiempo, habré ido.', 'Si hubiera tenido tiempo, habría ido.'], correct: 3, explain: 'si + hubiera + Partizip, Folge mit habría + Partizip.' },
    { type: 'mc', q: 'Si no ___ tan tímido, ayer habría hablado con ella.', choices: ['fuera', 'sería', 'haya sido', 'soy'], correct: 0, explain: 'Gemischter Typ: Die Schüchternheit gilt allgemein (Imperfecto de subjuntivo), die Folge betrifft gestern.' },
    { type: 'mc', q: '«De haberlo sabido, no habría venido.» bedeutet:', choices: ['Si lo supiera, no vendría.', 'Si lo hubiera sabido, no habría venido.', 'Como lo sabía, no vine.'], correct: 1, explain: 'de + haber + Partizip ersetzt einen irrealen si-Satz der Vergangenheit.' },
    { type: 'bucket', q: 'Die Bedingung liegt in der Vergangenheit. Und die Folge?', buckets: ['Folge jetzt', 'Folge damals'], entries: [['Si hubiera dormido más, no estaría tan cansado.', 0], ['Si hubiera dormido más, no habría llegado tarde.', 1], ['Si hubieras cogido el paraguas, no estarías mojado.', 0], ['Si hubieras cogido el paraguas, no te habrías mojado.', 1], ['Si no hubiera comido tanto, me sentiría mejor.', 0], ['Si no hubiera comido tanto, habría dormido bien.', 1]], explain: 'Condicional simple (estaría, sentiría): Folge jetzt. Condicional compuesto (habría + Partizip): Folge damals.' },
    { type: 'pairs', q: 'Ordne der Wirklichkeit den passenden irrealen Satz zu.', pairs: [['No estudio y suspendo.', 'Si estudiara, aprobaría.'], ['No estudié y suspendí.', 'Si hubiera estudiado, habría aprobado.'], ['No estudié y ahora no tengo trabajo.', 'Si hubiera estudiado, ahora tendría trabajo.'], ['Soy vago y ayer suspendí.', 'Si no fuera vago, ayer habría aprobado.']], explain: 'Für jeden Satzteil einzeln entscheiden: jetzt → -ra / -ría, damals → hubiera / habría + Partizip.' },
    { type: 'fill', q: 'Si me ___ (tú) la verdad desde el principio, no me habría enfadado. (decir)', answer: 'hubieras dicho|hubieses dicho', explain: 'Bedingung in der Vergangenheit: si + hubieras + Partizip (dicho).' },
    { type: 'fill', q: 'Si no hubiera llovido tanto ayer, (nosotros) ___ al campo. (ir)', answer: 'habríamos ido|hubiéramos ido|hubiésemos ido', explain: 'Folge in der Vergangenheit: habríamos ido. Auch hubiéramos ido ist hier möglich.' },
    { type: 'fill', q: 'Si hubieras apuntado la dirección, ahora no ___ (nosotros) perdidos. (estar)', answer: 'estaríamos', explain: 'Die Folge betrifft jetzt (ahora): Condicional simple, estaríamos.' },
    { type: 'fill', q: 'Si ___ (yo) el despertador anoche, no habría llegado tarde esta mañana. (poner)', answer: 'hubiera puesto|hubiese puesto', explain: 'si + Pluscuamperfecto de subjuntivo. Partizip von poner: puesto.' },
    { type: 'fill', q: 'Si mis abuelos no hubieran emigrado a Alemania, yo ___ en Sevilla. (nacer)', answer: 'habría nacido|hubiera nacido|hubiese nacido', explain: 'Die Geburt liegt in der Vergangenheit: habría nacido («wäre geboren»), mit haber.' },
    { type: 'fill', q: 'De ___ que estabas en Madrid, te habría llamado. (saber)', answer: 'haber sabido', explain: 'de + haber + Partizip ersetzt den si-Satz: De haber sabido = Si hubiera sabido.' },
    { type: 'fill', q: 'Si no ___ (vosotros) tanto anoche, hoy no os dolería la cabeza. (beber)', answer: 'hubierais bebido|hubieseis bebido', explain: 'Bedingung damals (anoche), Folge jetzt (hoy … dolería): im si-Satz hubierais bebido.' },
    { type: 'cloze', q: '—Llegaste tardísimo a la boda.\n—Ya lo sé. Si {1} (yo, salir) de casa una hora antes, no me {2} (yo, perder) la ceremonia.', answer: ['hubiera salido|hubiese salido', 'habría perdido|hubiera perdido|hubiese perdido'], explain: 'si + hubiera salido (Bedingung), habría perdido (Folge). Beides liegt in der Vergangenheit.' },
    { type: 'cloze', q: 'Ayer suspendí el examen de conducir. Si {1} (yo, practicar) más, lo {2} (yo, aprobar) y ahora {3} (yo, tener) el carné.', answer: ['hubiera practicado|hubiese practicado', 'habría aprobado|hubiera aprobado|hubiese aprobado', 'tendría'], explain: 'Bedingung damals: hubiera practicado. Folge damals: habría aprobado. Folge jetzt (ahora): tendría.' },
    { type: 'cloze', q: '—¿Por qué no viniste a la excursión?\n—Porque nadie me dijo nada. Si lo {1} (yo, saber), {2} (yo, ir) con vosotros.', answer: ['hubiera sabido|hubiese sabido', 'habría ido|hubiera ido|hubiese ido'], explain: 'Die Wirklichkeit: Ich wusste es nicht und ging nicht mit. Irreal: si lo hubiera sabido, habría ido.' },
    { type: 'sort', q: 'Wenn du früher gekommen wärst, hättest du sie gesehen.', words: ['si', 'hubieras', 'venido', 'antes', 'la', 'habrías', 'visto'], answer: 'Si hubieras venido antes, la habrías visto|La habrías visto si hubieras venido antes', explain: 'Nach si: hubieras venido. In der Folge: la habrías visto, mit dem Pronomen vor habrías.' },
    { type: 'sort', q: 'Wenn ich es gewusst hätte, wäre ich jetzt nicht hier.', words: ['si', 'lo', 'hubiera', 'sabido', 'ahora', 'no', 'estaría', 'aquí'], answer: 'Si lo hubiera sabido, ahora no estaría aquí|Si lo hubiera sabido, no estaría aquí ahora|Si lo hubiera sabido, no estaría ahora aquí|Ahora no estaría aquí si lo hubiera sabido|No estaría aquí ahora si lo hubiera sabido|No estaría ahora aquí si lo hubiera sabido', explain: 'Gemischter Typ: Bedingung damals (hubiera sabido), Folge jetzt (estaría).' },
    { type: 'error', q: 'Si habríamos reservado mesa, no habrías tenido que esperar.', bad: 'habríamos', answer: 'hubiéramos|hubiésemos', explain: 'Nach si steht nie der Condicional: si hubiéramos reservado.' },
    { type: 'error', q: 'Si no había llovido, habríamos ido a la playa.', bad: 'había', answer: 'hubiera|hubiese', explain: 'Die irreale Bedingung verlangt den Subjuntivo: si no hubiera llovido.' },
    { type: 'error', q: 'Si hubiera ahorrado más, ahora habría una casa propia.', bad: 'habría', answer: 'tendría', tag: 'lexico', explain: '«hätte ich ein Haus» = besitzen: tener, also tendría. habría ist nur Hilfsverb (oder «es gäbe»).' },
    { type: 'transform', instr: 'Mach aus der Tatsache eine irreale Bedingung der Vergangenheit: «Si …, …».', q: 'No me llamaste, por eso no fui.', answer: 'Si me hubieras llamado, habría ido|Si me hubieses llamado, habría ido|Si me hubieras llamado, hubiera ido|Si me hubieses llamado, hubiera ido|Si me hubieses llamado, hubiese ido|Habría ido si me hubieras llamado|Habría ido si me hubieses llamado|Si me hubieras llamado, yo habría ido|Si me hubieses llamado, yo habría ido', explain: 'no me llamaste → si me hubieras llamado; no fui → habría ido.' },
    { type: 'transform', instr: 'Mach aus der Tatsache eine irreale Bedingung: «Si …, ahora …».', q: 'No desayuné, por eso ahora tengo hambre.', answer: 'Si hubiera desayunado, ahora no tendría hambre|Si hubiese desayunado, ahora no tendría hambre|Si hubiera desayunado, no tendría hambre ahora|Si hubiese desayunado, no tendría hambre ahora|Si hubiera desayunado, no tendría hambre|Si hubiese desayunado, no tendría hambre|Ahora no tendría hambre si hubiera desayunado|Ahora no tendría hambre si hubiese desayunado', explain: 'Bedingung damals (hubiera desayunado), Folge jetzt (tendría): gemischter Typ.' },
    { type: 'transform', instr: 'Ersetze «de + Infinitiv» durch einen si-Satz.', q: 'De haberlo sabido, no habría dicho nada.', answer: 'Si lo hubiera sabido, no habría dicho nada|Si lo hubiese sabido, no habría dicho nada|Si yo lo hubiera sabido, no habría dicho nada|Si yo lo hubiese sabido, no habría dicho nada', explain: 'De haberlo sabido = Si lo hubiera sabido. Das Pronomen lo wandert vor hubiera.' },
    { type: 'translate', q: 'Wenn ich es gewusst hätte, hätte ich dir geholfen.', answer: 'Si lo hubiera sabido, te habría ayudado|Si lo hubiese sabido, te habría ayudado|Si lo hubiera sabido, te hubiera ayudado|Si lo hubiese sabido, te hubiera ayudado|Si lo hubiese sabido, te hubiese ayudado|Si yo lo hubiera sabido, te habría ayudado|Si yo lo hubiese sabido, te habría ayudado|Te habría ayudado si lo hubiera sabido|Te habría ayudado si lo hubiese sabido|De haberlo sabido, te habría ayudado', explain: 'Zweimal «hätte» im Deutschen, zwei Formen im Spanischen: si hubiera sabido, habría ayudado.' },
    { type: 'translate', q: 'Wenn wir ein Taxi genommen hätten, wären wir pünktlich angekommen.', hint: 'pünktlich = a tiempo', answer: 'Si hubiéramos cogido un taxi, habríamos llegado a tiempo|Si hubiésemos cogido un taxi, habríamos llegado a tiempo|Si hubiéramos tomado un taxi, habríamos llegado a tiempo|Si hubiésemos tomado un taxi, habríamos llegado a tiempo|Si hubiéramos cogido un taxi, hubiéramos llegado a tiempo|Si hubiéramos tomado un taxi, hubiéramos llegado a tiempo|Si hubiésemos cogido un taxi, hubiésemos llegado a tiempo|Si hubiésemos tomado un taxi, hubiésemos llegado a tiempo|Si hubiéramos cogido un taxi, habríamos llegado puntuales|Si hubiésemos cogido un taxi, habríamos llegado puntuales|Si hubiéramos tomado un taxi, habríamos llegado puntuales|Si hubiésemos tomado un taxi, habríamos llegado puntuales|Habríamos llegado a tiempo si hubiéramos cogido un taxi|Habríamos llegado a tiempo si hubiéramos tomado un taxi', explain: '«wären angekommen» wird mit haber gebildet: habríamos llegado. Nach si: hubiéramos cogido.' },
    { type: 'translate', q: 'Wenn du nicht so viel gegessen hättest, würdest du dich jetzt besser fühlen.', answer: 'Si no hubieras comido tanto, ahora te sentirías mejor|Si no hubieses comido tanto, ahora te sentirías mejor|Si no hubieras comido tanto, te sentirías mejor ahora|Si no hubieses comido tanto, te sentirías mejor ahora|Si no hubieras comido tanto, ahora te encontrarías mejor|Si no hubieses comido tanto, ahora te encontrarías mejor|Si no hubieras comido tanto, ahora estarías mejor|Si no hubieses comido tanto, ahora estarías mejor|Si no hubieras comido tanto, te sentirías mejor|Si no hubieses comido tanto, te sentirías mejor|Ahora te sentirías mejor si no hubieras comido tanto|Ahora te sentirías mejor si no hubieses comido tanto', explain: 'Gemischter Typ: Bedingung damals (hubieras comido), Folge jetzt (te sentirías).' },
    { type: 'translate', q: 'Was hättest du getan, wenn du mich gesehen hättest?', answer: '¿Qué habrías hecho si me hubieras visto?|¿Qué habrías hecho si me hubieses visto?|¿Qué hubieras hecho si me hubieras visto?|¿Qué hubieses hecho si me hubieses visto?|¿Qué hubieras hecho si me hubieses visto?|¿Qué habrías hecho tú si me hubieras visto?|¿Qué habrías hecho tú si me hubieses visto?|Si me hubieras visto, ¿qué habrías hecho?|Si me hubieses visto, ¿qué habrías hecho?', explain: 'Frage nach der Folge: habrías hecho. Bedingung: si me hubieras visto.' },
  ],
},
{
  id: 'b2_ojala',
  name: 'Deseos: ojalá, que, quién',
  de: 'Wünsche mit ojalá und Verwandtem',
  desc: 'Ojalá venga · Ojalá viniera · Ojalá hubiera venido',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wünschen kann man vieles: Dinge, die gut möglich sind, Dinge, die leider nicht so sind, und Dinge, die nicht mehr zu ändern sind. Im Spanischen brauchst du dafür nur ein Wort — <span class="es">ojalá</span> — und die richtige Zeit des Subjuntivo. Alle vier Zeiten kennst du jetzt. Hier lernst du, sie gezielt zu wählen.</p>
<h3>1. ojalá + vier Zeiten</h3>
<table>
<thead><tr><th>ojalá +</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Presente de subjuntivo</td><td>möglich, noch offen</td><td>Ojalá <b>apruebe</b> mañana. — Hoffentlich bestehe ich morgen.</td></tr>
<tr><td>Perfecto de subjuntivo</td><td>schon geschehen, aber du weißt es noch nicht</td><td>Ojalá <b>haya aprobado</b>. — Hoffentlich habe ich bestanden.</td></tr>
<tr><td>Imperfecto de subjuntivo</td><td>jetzt nicht so oder sehr unwahrscheinlich</td><td>Ojalá <b>tuviera</b> más tiempo. — Hätte ich doch mehr Zeit!</td></tr>
<tr><td>Pluscuamperfecto de subjuntivo</td><td>vorbei, leider anders gelaufen</td><td>Ojalá <b>hubiera aprobado</b>. — Hätte ich doch bestanden!</td></tr>
</tbody>
</table>
<p>Nach <span class="es">ojalá</span> steht <b>immer</b> der Subjuntivo. In der Umgangssprache hörst du auch <span class="es">ojalá que</span>: <span class="es">Ojalá que llueva.</span></p>
<h3>2. Gute Wünsche: Que + Subjuntivo</h3>
<p>Für Wünsche an andere reicht ein <span class="es">que</span> (ohne Akzent) + Presente de subjuntivo. Davor denkst du dir <span class="es">espero</span> oder <span class="es">deseo</span>.</p>
<div class="ex">¡Que <b>aproveche</b>! — Guten Appetit!<br>¡Que te <b>mejores</b>! — Gute Besserung!<br>¡Que <b>tengáis</b> buen viaje! — Gute Reise!<br>¡Que lo <b>pases</b> bien! — Viel Spaß!</div>
<h3>3. ¡Quién …!</h3>
<p><span class="es">¡Quién</span> + Imperfecto de subjuntivo (3. Person Singular) ist ein Seufzer über sich selbst: «Wer doch … könnte!»</p>
<div class="ex">¡Quién <b>pudiera</b> vivir aquí! — Wenn ich doch hier wohnen könnte!<br>¡Quién <b>tuviera</b> veinte años! — Noch einmal zwanzig sein!</div>
<h3>4. Me gustaría / Me habría gustado que …</h3>
<div class="ex">Ya me gustaría que mi jefe <b>fuera</b> así. — Schön wär's, wenn mein Chef so wäre.<br>Me habría gustado que <b>hubieras venido</b>. — Ich hätte mir gewünscht, dass du gekommen wärst.</div>
<p>Nach <span class="es">me habría gustado que</span> hörst du auch das einfache Imperfecto: <span class="es">que <b>vinieras</b></span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche wechselt das Wort: «<b>hoffentlich</b> kommt er» (möglich), aber «<b>käme</b> er doch!» oder «<b>wäre</b> er doch gekommen!» (irreal). Im Spanischen bleibt <span class="es">ojalá</span>, nur die Zeit wechselt: <span class="es">Ojalá <b>venga</b></span> – <span class="es">Ojalá <b>viniera</b></span> – <span class="es">Ojalá <b>hubiera venido</b></span>. Und: «hoffentlich» steht im Deutschen mit dem Indikativ. <span class="es">Ojalá viene</span> ist deshalb ein typischer Fehler — genauso wie <span class="es">Ojalá vendría</span> für «würde er doch kommen».</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nach <span class="es">ojalá</span> nie Indikativ, nie Condicional.</li>
<li><span class="es">¡<b>Que</b> descanses!</span> (Wunsch, ohne Akzent) ist nicht <span class="es">¡<b>Qué</b> bien!</span> (Ausruf, mit Akzent).</li>
<li><span class="es">Ojalá venga</span> und <span class="es">Ojalá viniera</span> können beide über die Zukunft sprechen. Mit <span class="es">viniera</span> zeigst du: Ich glaube kaum daran.</li>
</ul>
<div class="tip"><b>Tipp:</b> Stell dir zwei Fragen: Ist es schon passiert? Ist es (noch) möglich? Daraus ergibt sich die Zeit.</div>
`,
  items: [
    { type: 'mc', q: 'Ayer hice el examen y todavía no sé la nota. ¡Ojalá ___!', choices: ['he aprobado', 'haya aprobado', 'hubiera aprobado', 'aprobé'], correct: 1, explain: 'Die Prüfung ist vorbei, das Ergebnis noch offen: ojalá + Perfecto de subjuntivo. hubiera aprobado hieße: Ich bin durchgefallen.' },
    { type: 'mc', q: 'Vivo muy lejos de mi familia. ¡Ojalá ___ más cerca!', choices: ['viviera', 'viviría', 'vivo', 'haya vivido'], correct: 0, explain: 'Wunsch gegen die jetzige Wirklichkeit: ojalá + Imperfecto de subjuntivo.' },
    { type: 'mc', q: 'No fui al concierto y dicen que fue genial. ¡Ojalá ___!', choices: ['haya ido', 'iría', 'fuera', 'hubiera ido'], correct: 3, explain: 'Vorbei und nicht mehr zu ändern: ojalá + Pluscuamperfecto de subjuntivo.' },
    { type: 'mc', q: 'Dein Freund ist krank. Was sagst du zum Abschied?', choices: ['¡Qué te mejoras!', '¡Que te mejorarás!', '¡Que te mejores!', '¡Que te mejoraste!'], correct: 2, explain: 'Gute Wünsche: que (ohne Akzent) + Presente de subjuntivo.' },
    { type: 'mc', q: 'Was bedeutet «¡Quién tuviera veinte años!»?', choices: ['Wäre ich doch noch einmal zwanzig!', 'Wer ist hier zwanzig Jahre alt?', 'Hoffentlich wird er bald zwanzig.'], correct: 0, explain: '¡Quién + Imperfecto de subjuntivo! ist ein Wunsch des Sprechers über sich selbst.' },
    { type: 'mc', q: 'Welche Form ist nach «ojalá» unmöglich?', choices: ['Ojalá llueva.', 'Ojalá llovería.', 'Ojalá lloviera.', 'Ojalá haya llovido.'], correct: 1, explain: 'Nach ojalá steht immer ein Subjuntivo, nie der Condicional.' },
    { type: 'bucket', q: 'Wie stehen die Chancen für diesen Wunsch?', buckets: ['möglich / offen', 'jetzt nicht so', 'leider vorbei'], entries: [['Ojalá gane mi equipo.', 0], ['Ojalá supiera cantar.', 1], ['Ojalá no hubiera dicho nada.', 2], ['Ojalá haya llegado bien.', 0], ['Ojalá fuera verano.', 1], ['Ojalá hubiéramos reservado.', 2]], explain: 'Presente und Perfecto: noch offen. Imperfecto: gegen die jetzige Wirklichkeit. Pluscuamperfecto: nicht mehr zu ändern.' },
    { type: 'pairs', q: 'Welcher Wunsch passt zur Situation?', pairs: [['Alguien va a comer.', '¡Que aproveche!'], ['Alguien está enfermo.', '¡Que te mejores!'], ['Alguien se va de viaje.', '¡Que tengas buen viaje!'], ['Alguien sale de fiesta.', '¡Que lo pases bien!'], ['Alguien se va a dormir.', '¡Que descanses!']], explain: 'Feste Wünsche mit que + Presente de subjuntivo.' },
    { type: 'fill', q: 'Este fin de semana vamos a la montaña y dicen que hará sol. ¡Ojalá no ___! (llover)', answer: 'llueva', explain: 'Ein gut möglicher Wunsch für die Zukunft: ojalá + Presente de subjuntivo.' },
    { type: 'fill', q: 'No sé tocar ningún instrumento. ¡Ojalá ___ tocar el piano! (saber)', answer: 'supiera|supiese', explain: 'Die Wirklichkeit ist anders (no sé): ojalá + Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Mi hermana ha tenido hoy la entrevista y aún no me ha llamado. ¡Ojalá le ___ bien! (ir)', answer: 'haya ido', explain: 'Schon geschehen, Ergebnis unbekannt: ojalá + Perfecto de subjuntivo, haya ido.' },
    { type: 'fill', q: '¡Quién ___ estar ahora mismo en la playa! (poder)', answer: 'pudiera|pudiese', explain: '¡Quién + Imperfecto de subjuntivo in der 3. Person Singular: pudiera.' },
    { type: 'fill', q: 'Mañana te vas a Perú, ¿no? ¡Que ___ un viaje estupendo! (tener)', answer: 'tengas', explain: 'Guter Wunsch an eine andere Person: que + Presente de subjuntivo.' },
    { type: 'fill', q: 'Me habría gustado que ___ (vosotros) a mi boda, pero entiendo que era imposible. (venir)', answer: 'hubierais venido|hubieseis venido|vinierais|vinieseis', explain: 'me habría gustado que + Subjuntivo der Vergangenheit. Die Hochzeit ist vorbei: hubierais venido (auch vinierais ist üblich).' },
    { type: 'fill', q: 'Ya me gustaría a mí que mis hijos ___ tanto como los tuyos. (leer)', answer: 'leyeran|leyesen', explain: 'me gustaría que + Imperfecto de subjuntivo: leyeron → leyeran.' },
    { type: 'cloze', q: '—Mañana operan a mi padre.\n—¡Ojalá todo {1} (salir) bien!\n—Gracias. Ojalá {2} (yo, poder) estar con él, pero estoy a mil kilómetros.', answer: ['salga', 'pudiera|pudiese'], explain: 'Die Operation kann gut gehen: salga. Dabei sein ist unmöglich (mil kilómetros): pudiera.' },
    { type: 'cloze', q: 'Ayer fue el cumpleaños de Lucía y se me olvidó. ¡Ojalá me {1} (yo, acordar)! Le he mandado flores esta mañana: ojalá ya las {2} (ella, recibir) y ojalá me {3} (ella, perdonar) pronto.', answer: ['hubiera acordado|hubiese acordado', 'haya recibido', 'perdone'], explain: 'Vorbei und verpasst: hubiera acordado. Vielleicht schon geschehen: haya recibido. Noch offen: perdone.' },
    { type: 'cloze', q: '—Me voy a la cama, mañana tengo examen.\n—¡Que {1} (tú, descansar) y que {2} (tú, tener) mucha suerte!\n—Gracias. ¡Ojalá ya {3} (ser) viernes!', answer: ['descanses', 'tengas', 'fuera|fuese'], explain: 'Gute Wünsche: que + Presente de subjuntivo. Es ist aber noch nicht Freitag: ojalá fuera.' },
    { type: 'sort', q: 'Hätte ich doch mehr Zeit für dich!', words: ['ojalá', 'tuviera', 'más tiempo', 'para ti'], answer: 'Ojalá tuviera más tiempo para ti', explain: 'ojalá + Imperfecto de subjuntivo für einen Wunsch gegen die Wirklichkeit.' },
    { type: 'sort', q: 'Ich hätte mir gewünscht, dass du es mir gesagt hättest.', words: ['me habría gustado', 'que', 'me lo', 'hubieras', 'dicho'], answer: 'Me habría gustado que me lo hubieras dicho', explain: 'me habría gustado que + hubieras dicho. Die Pronomen me lo stehen vor hubieras.' },
    { type: 'error', q: 'Ojalá mañana hace buen tiempo para la excursión.', bad: 'hace', answer: 'haga', explain: 'Deutsch: «hoffentlich» + Indikativ. Spanisch: ojalá immer + Subjuntivo, haga.' },
    { type: 'error', q: 'Ojalá tendría más dinero para viajar.', bad: 'tendría', answer: 'tuviera|tuviese', explain: 'Nach ojalá steht nie der Condicional. Irrealer Wunsch: tuviera.' },
    { type: 'error', q: '¡Adiós, y que tienes un buen día!', bad: 'tienes', answer: 'tengas', explain: 'Wünsche mit que verlangen den Presente de subjuntivo: que tengas.' },
    { type: 'transform', instr: 'Formuliere einen Wunsch mit «Ojalá» gegen die jetzige Wirklichkeit.', q: 'No tengo vacaciones.', answer: 'Ojalá tuviera vacaciones|Ojalá tuviese vacaciones|Ojalá yo tuviera vacaciones|Ojalá yo tuviese vacaciones', explain: 'no tengo → ojalá tuviera: Imperfecto de subjuntivo für das, was jetzt nicht so ist.' },
    { type: 'transform', instr: 'Ersetze «Espero que» durch «Ojalá».', q: 'Espero que hayáis llegado bien.', answer: 'Ojalá hayáis llegado bien|Ojalá que hayáis llegado bien', explain: 'ojalá funktioniert wie espero que: Der Subjuntivo bleibt, hier das Perfecto.' },
    { type: 'transform', instr: 'Formuliere den Wunsch mit «¡Quién …!».', q: 'Ojalá yo supiera cocinar así.', answer: '¡Quién supiera cocinar así!|¡Quién supiese cocinar así!', explain: '¡Quién + Imperfecto de subjuntivo! Die Form bleibt in der 3. Person Singular.' },
    { type: 'translate', q: 'Hoffentlich kommt er morgen.', answer: 'Ojalá venga mañana|Ojalá que venga mañana|Ojalá mañana venga|Ojalá él venga mañana|Espero que venga mañana', explain: 'hoffentlich = ojalá + Presente de subjuntivo (nicht viene).' },
    { type: 'translate', q: 'Wärst du doch hier!', answer: 'Ojalá estuvieras aquí|Ojalá estuvieses aquí|Ojalá que estuvieras aquí|Ojalá tú estuvieras aquí|Ojalá tú estuvieses aquí', explain: 'Wunsch gegen die Wirklichkeit: ojalá + Imperfecto de subjuntivo. «hier sein» = estar aquí.' },
    { type: 'translate', q: 'Hoffentlich haben sie den Zug nicht verpasst.', answer: 'Ojalá no hayan perdido el tren|Ojalá que no hayan perdido el tren|Espero que no hayan perdido el tren', explain: 'Schon geschehen, aber noch unbekannt: ojalá + Perfecto de subjuntivo.' },
    { type: 'translate', q: 'Gute Besserung! (zu einem Freund)', hint: 'gesund werden = mejorarse', answer: '¡Que te mejores!|Que te mejores pronto|Que te recuperes|Que te recuperes pronto', explain: 'Gute Wünsche: que + Presente de subjuntivo.' },
  ],
},
]);
