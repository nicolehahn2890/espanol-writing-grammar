/* C2 — Teil 2: Regionale Varianten, Wortstellung und Fokus, Nominalstil, Textzusammenhalt, Register, feste Wendungen, Wortbildung, Zweifelsfälle der Norm. */
AK.add('C2', [
{
  id: 'c2_variacion_regional',
  name: 'El español en el mundo',
  de: 'Spanisch weltweit: grammatische Varianten erkennen',
  desc: 'vos tenés, ustedes statt vosotros, recién llegó, se los dije',
  area: 'lexico',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Spanisch wird in über zwanzig Ländern gesprochen. Die Grammatik ist überall fast gleich, aber nicht ganz. Auf C2 sollst du die wichtigsten Varianten <b>erkennen</b>, grob einer Region zuordnen und in den europäischen Standard umformen können. Selbst benutzen musst du sie nicht. Wichtig: Diese Varianten sind kein schlechtes Spanisch. In ihrer Region sind sie die normale, gepflegte Sprache.</p>
<h3>Anrede: vos und ustedes</h3>
<table>
<thead><tr><th>Spanien</th><th>der größte Teil Amerikas</th><th>Río de la Plata (Argentinien, Uruguay)</th></tr></thead>
<tbody>
<tr><td>tú tienes</td><td>tú tienes</td><td><b>vos tenés</b></td></tr>
<tr><td>vosotros tenéis</td><td><b>ustedes tienen</b></td><td><b>ustedes tienen</b></td></tr>
<tr><td>os veo, vuestra casa</td><td>los/las veo, su casa</td><td>los/las veo, su casa</td></tr>
</tbody>
</table>
<ul>
<li><b>Voseo:</b> Im Presente ist die Endung betont und der Stamm ändert sich nicht: <span class="es">tenés, querés, podés, pensás</span>; unregelmäßig: <span class="es">sos</span> (ser). Der Imperativ ist der Infinitiv ohne -r, mit Akzent: <span class="es">vení, decí, contá, sentate</span>. Die Pronomen bleiben <span class="es">te</span> und <span class="es">tu</span>: <span class="es">Vos te levantás temprano.</span> In den anderen Zeiten sind die Formen wie bei tú: <span class="es">vos tenías</span>.</li>
<li><b>Ustedes:</b> In ganz Amerika (und auf den Kanaren) ist <span class="es">ustedes</span> die einzige Anrede für mehrere Personen, auch für Kinder und Freunde. <span class="es">Vosotros, os, vuestro</span> fehlen dort.</li>
</ul>
<h3>Zeiten</h3>
<p>In weiten Teilen Amerikas, aber auch in Galicien, Asturien und auf den Kanaren steht das <b>Indefinido</b>, wo man in Zentralspanien das Perfecto nimmt:</p>
<div class="ex">Hoy <b>desayuné</b> temprano. (z. B. Mexiko) — Hoy <b>he desayunado</b> temprano. (Madrid)</div>
<h3>Weitere Kennzeichen</h3>
<ul>
<li><span class="es">Se <b>los</b> dije (a ellos)</span>: In vielen Ländern Amerikas zeigt das <span class="es">lo</span> die Mehrzahl der Personen, weil <span class="es">se</span> das nicht kann. In Spanien üblich: <span class="es">Se lo dije.</span></li>
<li><span class="es"><b>Recién</b> llegó</span> = „er ist gerade erst angekommen". In Spanien: <span class="es">Acaba de llegar.</span> Dort steht <span class="es">recién</span> nur vor einem Partizip: <span class="es">recién llegado</span>.</li>
<li><span class="es">Pase <b>no más</b></span> („kommen Sie nur herein"), <span class="es"><b>desde ya</b></span> („ab sofort, auf jeden Fall", Río de la Plata), <span class="es"><b>acá, allá</b></span> statt <span class="es">aquí, allí</span>.</li>
<li>Karibik (Kuba, Puerto Rico, Dominikanische Republik): Das Subjektpronomen steht in der Frage vor dem Verb: <span class="es">¿Qué <b>tú</b> quieres?</span></li>
<li>Verkleinerung auf <b>-ico</b> nach t: <span class="es">momentico, gatico</span> (Kolumbien, Costa Rica, Kuba, Venezuela).</li>
<li><span class="es">A Juan <b>le</b> vi</span> (leísmo: <span class="es">le</span> statt <span class="es">lo</span> für eine männliche Person) ist typisch für Zentralspanien und dort normgerecht. In Amerika sagt man fast immer <span class="es">lo vi</span>.</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen gibt es für die Schrift einen recht einheitlichen Standard, Dialekte bleiben meist mündlich. Das Spanische hat <b>mehrere gleichberechtigte Standards</b>. Eine argentinische Zeitung schreibt <span class="es">vos tenés</span>, ein mexikanischer Minister sagt <span class="es">ustedes saben</span> zu seinen Freunden. Typischer Fehler deutscher Lerner: Sie halten solche Formen für Fehler, oder sie mischen die Systeme (<span class="es">vosotros tienen</span>, <span class="es">ustedes tenéis</span>, <span class="es">a ustedes os digo</span>). Bleib in einem System.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">Hubieron fiestas</span> und <span class="es">habían muchas personas</span> hört man fast überall. Das ist aber in keinem Land normgerecht. Gepflegt heißt es überall <span class="es">hubo fiestas</span>, <span class="es">había muchas personas</span>.</li>
<li><span class="es">Ustedes</span> klingt in Amerika nicht distanziert. Ob jemand höflich oder vertraut spricht, zeigt dort nur die Einzahl (<span class="es">tú/vos</span> oder <span class="es">usted</span>).</li>
</ul>
<div class="tip"><b>Tipp:</b> Schreib und sprich selbst eine Variante konsequent. In dieser App ist das der Standard aus Spanien. Alles andere sollst du verstehen und einordnen können.</div>
`,
  items: [
    { type: 'mc', q: '«Che, ¿vos de dónde sos?» Wo ist diese Anrede die normale, gepflegte Form?', choices: ['am Río de la Plata (Argentinien, Uruguay)', 'in Zentralspanien', 'in der Karibik (Kuba, Puerto Rico)'], correct: 0, explain: 'Vos sos ist voseo. Am Río de la Plata ersetzt vos das tú ganz, auch in der Zeitung und im Fernsehen.' },
    { type: 'mc', q: '«¿Qué tú quieres?» Für welche Region ist diese Wortstellung typisch?', choices: ['Karibik', 'Argentinien', 'Nordspanien', 'Mexiko'], correct: 0, explain: 'In der Karibik steht das Subjektpronomen in Fragen oft vor dem Verb. In Spanien üblich wäre: ¿Qué quieres (tú)?' },
    { type: 'mc', q: 'Eine Lehrerin in Mexiko-Stadt spricht mit ihrer Grundschulklasse: «Niños, ___ el libro por la página diez.»', choices: ['abrid', 'abran', 'abrís', 'abren'], correct: 1, explain: 'In Amerika gibt es kein vosotros. Auch Kinder spricht man mit ustedes an, der Imperativ ist also abran.' },
    { type: 'mc', q: '«Ya avisé a mis primos de que la fiesta es el sábado: se los dije ayer.» Was zeigt das «los»?', choices: ['Es geht um mehrere Feste.', 'Die Personen (mis primos) stehen in der Mehrzahl.', 'Der Sprecher meint mehrere Dinge, die er gesagt hat.'], correct: 1, explain: 'In vielen Ländern Amerikas trägt lo die Mehrzahl der Personen, weil se sie nicht zeigen kann. In Spanien üblich wäre: se lo dije.' },
    { type: 'mc', q: 'Ein Chilene sagt: «Mi hermano recién llegó.» Wie sagt man das in Spanien üblicherweise?', choices: ['Mi hermano acaba de llegar.', 'Mi hermano llegó hace mucho.', 'Mi hermano todavía no ha llegado.'], correct: 0, explain: 'Recién vor einem konjugierten Verb heißt in Amerika «gerade erst». In Spanien nimmt man dafür acabar de + Infinitiv.' },
    { type: 'mc', q: 'Wie beurteilt die Norm den Satz «Hubieron muchas fiestas en el pueblo»?', choices: ['Er ist überall normgerecht.', 'Er ist in Amerika normgerecht, in Spanien nicht.', 'Er ist verbreitet, aber nirgends normgerecht: hubo muchas fiestas.'], correct: 2, explain: 'Haber im Sinn von «es gibt» ist unpersönlich und bleibt in der Einzahl. Das gilt in allen Ländern, auch wenn man den Plural oft hört.' },
    { type: 'mc', q: '«Espere un momentico, ya lo atiendo.» Wo ist die Verkleinerung auf -ico besonders typisch?', choices: ['in Argentinien und Uruguay', 'in Kolumbien, Costa Rica und Kuba', 'in Madrid'], correct: 1, explain: 'Nach einem t im Stamm wird -ito in diesen Ländern zu -ico: momentico, gatico. Die Costa-Ricaner heißen deshalb sogar «ticos».' },
    { type: 'mc', q: '«A tu hermano le vi ayer en el mercado.» Was stimmt?', choices: ['Das ist leísmo, typisch für Zentralspanien und für eine männliche Person normgerecht.', 'Das ist voseo und typisch für Argentinien.', 'Das ist überall nicht normgerecht.'], correct: 0, explain: 'Le statt lo für eine männliche Person heißt leísmo. Die Norm lässt ihn in dieser Form zu. In Amerika sagt man fast immer lo vi.' },
    { type: 'bucket', q: 'Voseo oder tuteo? Ordne die Sätze.', buckets: ['voseo (z. B. Argentinien)', 'tuteo (z. B. Spanien)'], entries: [['Sos muy amable', 0], ['Eres muy amable', 1], ['Vení acá', 0], ['Ven aquí', 1], ['¿Qué querés?', 0], ['¿Qué quieres?', 1]], explain: 'Voseo-Formen sind auf der Endung betont und haben keinen Stammwechsel: querés, vení, sos. Die tú-Formen: quieres, ven, eres.' },
    { type: 'bucket', q: 'Regionale Variante oder Verstoß gegen die Norm?', buckets: ['regional üblich und dort normgerecht', 'verbreitet, aber nirgends normgerecht'], entries: [['Ustedes son mis mejores amigos', 0], ['Vos tenés razón', 0], ['Hubieron muchos problemas', 1], ['Recién llegué a casa', 0], ['Habían muchas personas', 1], ['Hoy me levanté a las seis', 0]], explain: 'Ustedes, voseo, recién und das Indefinido für heute gehören zum gepflegten Spanisch ihrer Region. Unpersönliches haber im Plural (hubieron, habían) gilt überall als nicht normgerecht.' },
    { type: 'pairs', q: 'Ordne der amerikanischen Variante die Form zu, die in Spanien üblich ist.', pairs: [['acá', 'aquí'], ['allá', 'allí'], ['recién salió', 'acaba de salir'], ['ustedes hablan (unter Freunden)', 'vosotros habláis'], ['un momentico', 'un momentito']], explain: 'Alle Formen links sind in ihrer Region ganz normal. In Spanien üblich sind die Formen rechts.' },
    { type: 'fill', q: 'Voseo (Buenos Aires): «¿Y vos qué ___ (pensar) de todo esto?»', answer: 'pensás', explain: 'Beim voseo ist die Endung betont, deshalb gibt es keinen Stammwechsel: pensás (tú: piensas).' },
    { type: 'fill', q: 'Ein Vater in Bogotá fragt seine beiden Söhne: «Chicos, ¿a qué hora ___ (salir) de clase mañana?»', answer: 'salen', explain: 'In Kolumbien gibt es wie in ganz Amerika kein vosotros. Zu den eigenen Kindern sagt man ustedes: salen.' },
    { type: 'fill', q: 'Voseo (Montevideo), Imperativ: «___ (venir) acá un momento, que te quiero mostrar algo.»', answer: 'Vení', explain: 'Der Imperativ zu vos ist der Infinitiv ohne -r, mit Betonung auf der letzten Silbe: vení (tú: ven).' },
    { type: 'fill', q: 'Eine Lehrerin in Lima sagt zu ihrer Klasse: «Chicos, ¿trajeron ___ (eure) cuadernos?»', answer: 'sus', explain: 'Zu ustedes gehört das Possessiv su/sus. Vuestro gibt es in Amerika nicht.' },
    { type: 'fill', q: 'Ein Mexikaner zu zwei Freundinnen: «Chicas, a ustedes ___ vi ayer en el cine, ¿verdad?»', answer: 'las', explain: 'Zu ustedes gehören die Objektpronomen los/las, nicht os. Hier sind es Frauen: las vi.' },
    { type: 'cloze', q: 'Zwei Freunde in Buenos Aires (voseo):\n—Che, ¿vos {1} (poder) venir mañana a casa?\n—Sí, claro. ¿A qué hora {2} (querer, vos) que vaya?\n—A las ocho. Y {3} (traer, Imperativ) algo para tomar.', answer: ['podés', 'querés', 'traé'], explain: 'Voseo im Presente: betonte Endung ohne Stammwechsel (podés, querés). Imperativ: Infinitiv ohne -r (traé).' },
    { type: 'cloze', q: 'Ein Mexikaner sagt zu Freunden: «¿Ustedes ya comieron? Los invito a mi casa.»\nIn Madrid unter Freunden: «¿Vosotros ya {1} (comer)? {2} invito a mi casa.»', answer: ['habéis comido|comisteis', 'Os'], explain: 'Aus ustedes wird unter Freunden in Spanien vosotros, aus los wird os. Mit ya steht in Zentralspanien meist das Perfecto.' },
    { type: 'cloze', q: 'Derselbe Satz, zwei Städte. Es ist Mittag.\nMadrid: «Esta mañana {1} (yo, ir) al médico.»\nBuenos Aires: «Esta mañana {2} (yo, ir) al médico.»', answer: ['he ido', 'fui'], explain: 'Für einen Zeitraum, der noch läuft (heute), nimmt man in Zentralspanien das Perfecto. In Argentinien steht fast immer das Indefinido.' },
    { type: 'sort', q: 'Setz dich hierher und erzähl mir, was dir passiert ist. (voseo)', words: ['Sentate', 'acá', 'y', 'contame', 'qué', 'te pasó'], answer: 'Sentate acá y contame qué te pasó', explain: 'Voseo-Imperative: sentate (tú: siéntate), contame (tú: cuéntame). Dazu acá statt aquí.' },
    { type: 'sort', q: 'Karibische Wortstellung: Das Subjektpronomen steht vor dem Verb.', words: ['¿Qué', 'tú', 'quieres', 'que', 'te', 'diga?'], answer: '¿Qué tú quieres que te diga?', explain: 'In der Karibik bleibt tú in der Frage vor dem Verb. In Spanien üblich wäre: ¿Qué quieres que te diga?' },
    { type: 'error', q: 'En la boda de mi prima hubieron más de doscientos invitados.', bad: 'hubieron', answer: 'hubo', explain: 'Haber im Sinn von «es gab» hat kein Subjekt und bleibt in der Einzahl: hubo más de doscientos invitados.' },
    { type: 'error', q: 'Vosotros son mis mejores amigos y lo sabéis.', bad: 'son', answer: 'sois', explain: 'Hier sind zwei Systeme gemischt. Zu vosotros gehört sois (und sabéis). Son passt nur zu ustedes.' },
    { type: 'error', q: 'Les dije a ustedes que os esperaba a las ocho en la puerta.', bad: 'os', answer: 'los|las|les', explain: 'Zu ustedes gehören los/las (in Zentralspanien für Personen auch les), nicht os. Os passt nur zu vosotros.' },
    { type: 'transform', instr: 'Forme in den europäischen Standard um (Anrede unter Freunden: vosotros).', q: '¿Ustedes vienen a la fiesta?', answer: '¿Vosotros venís a la fiesta?|¿Venís a la fiesta?|¿Venís vosotros a la fiesta?', explain: 'Unter Freunden sagt man in Spanien vosotros. Das Verb steht dann in der 2. Person Plural: venís.' },
    { type: 'transform', instr: 'Forme das voseo in die tú-Form um, wie sie in Spanien üblich ist.', q: 'Vos sabés que tenés razón.', answer: 'Tú sabes que tienes razón|Sabes que tienes razón', explain: 'Die tú-Formen sind auf dem Stamm betont, deshalb mit Stammwechsel: tienes (vos: tenés).' },
    { type: 'transform', instr: 'Forme in die Variante um, die in Lateinamerika üblich ist (ustedes, Indefinido).', q: '¿Dónde habéis dejado vuestras maletas?', answer: '¿Dónde dejaron sus maletas?|¿Dónde dejaron ustedes sus maletas?|¿Ustedes dónde dejaron sus maletas?|¿Dónde dejaron las maletas?', explain: 'Aus vosotros wird ustedes (dejaron), aus vuestras wird sus. Statt des Perfecto steht in Amerika meist das Indefinido.' },
    { type: 'translate', q: 'Kinder, habt ihr eure Hausaufgaben gemacht? (so, wie man es in Spanien sagt)', answer: 'Niños, ¿habéis hecho vuestros deberes?|Niños, ¿habéis hecho los deberes?|Niños, ¿habéis hecho la tarea?|Niños, ¿habéis hecho vuestra tarea?|Niños, ¿habéis hecho vuestras tareas?|Niños, ¿habéis hecho las tareas?|Chicos, ¿habéis hecho los deberes?|Chicos, ¿habéis hecho vuestros deberes?', explain: 'In Spanien spricht man Kinder mit vosotros an: habéis hecho, vuestros deberes.' },
    { type: 'translate', q: 'Wo wohnt ihr? (so, wie man es in Lateinamerika zu Freunden sagt)', answer: '¿Dónde viven?|¿Dónde viven ustedes?|¿Ustedes dónde viven?', explain: 'In Amerika ist ustedes auch die vertraute Anrede für mehrere Personen. Das Verb steht in der 3. Person Plural: viven.' },
    { type: 'translate', q: 'Ich habe es ihnen gestern gesagt. (europäischer Standard)', answer: 'Se lo dije ayer|Ayer se lo dije|Yo se lo dije ayer|Se lo dije ayer a ellos|Se lo dije a ellos ayer|Se lo dije ayer a ellas|Se lo dije a ellas ayer', explain: 'Im europäischen Standard bleibt lo in der Einzahl, weil es für «es» steht. Se lo dije kann «ihm», «ihr» oder «ihnen» bedeuten.' },
  ],
},
{
  id: 'c2_orden_foco',
  name: 'Orden de palabras y foco',
  de: 'Wortstellung als Ausdrucksmittel',
  desc: 'Ese libro ya lo he leído · Llegaron los invitados · Así terminó la reunión',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die spanische Wortstellung ist freier als die deutsche, aber nicht beliebig. Sie zeigt, was schon <b>bekannt</b> ist (das Thema) und was <b>neu oder wichtig</b> ist (der Fokus). Im neutralen Satz steht das Neue am Ende. Wer das beherrscht, klingt natürlich und kann betonen, ohne lauter zu werden.</p>
<h3>Etwas nach vorn stellen: zwei Muster</h3>
<table>
<thead><tr><th>Muster</th><th>Kennzeichen</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Thema nach vorn (schon bekannt)</td><td><b>mit</b> Pronomen, das das Objekt wieder aufnimmt</td><td>Ese libro ya <b>lo</b> he leído.<br>A María <b>le</b> regalé flores.</td></tr>
<tr><td>Fokus nach vorn (Kontrast, starke Betonung)</td><td><b>ohne</b> Pronomen; das Verb folgt sofort, das Subjekt steht dahinter</td><td>ESO dije yo (y no otra cosa).<br>Mucho frío hace hoy.</td></tr>
<tr><td>Nachtrag am Satzende (gesprochen)</td><td>mit Pronomen und Komma</td><td><b>Lo</b> vi ayer, a tu hermano.</td></tr>
</tbody>
</table>
<h3>Subjekt nach dem Verb</h3>
<ul>
<li>Das Subjekt ist die <b>neue Information</b>: <span class="es">—¿Quién ha llamado? —Ha llamado Marta.</span></li>
<li>Bei Verben, die sagen, dass etwas erscheint, ankommt, geschieht oder fehlt (<span class="es">llegar, venir, entrar, ocurrir, faltar, quedar, existir</span>): <span class="es">Llegaron los invitados. Faltan dos sillas.</span> Das Verb richtet sich trotzdem nach dem Subjekt!</li>
<li>In Fragen mit Fragewort immer: <span class="es">¿Qué dijo tu hermano?</span></li>
<li>Oft in Relativ- und Nebensätzen: <span class="es">el libro que escribió mi abuelo</span>, <span class="es">cuando llegó el tren</span>.</li>
<li>Nach einem Adverb am Satzanfang: <span class="es">Así terminó la reunión. Aquí vive Juan.</span></li>
</ul>
<h3>Adverbien und kleine Wörter</h3>
<ul>
<li>Zwischen <span class="es">haber</span> und Partizip steht nichts: <span class="es">Ya he comido</span> oder <span class="es">He comido ya</span>.</li>
<li><span class="es">solo, también, incluso, hasta</span> stehen direkt vor dem Teil, den sie betreffen: <span class="es">Solo Ana vino el lunes</span> (niemand sonst). <span class="es">Ana vino solo el lunes</span> (an keinem anderen Tag).</li>
</ul>
<h3>Hyperbaton</h3>
<p>In Gedichten und alter Prosa wird die Reihenfolge oft bewusst aufgebrochen. Das nennt man Hyperbaton. Der Dichter Bécquer schreibt <span class="es">Del salón en el ángulo oscuro</span>. Normal wäre: <span class="es">en el ángulo oscuro del salón</span>. Du musst das nur erkennen und im Kopf zurückordnen.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steht das Verb im Hauptsatz immer an zweiter Stelle, und du kannst ein Objekt einfach nach vorn stellen: „Das Buch habe ich schon gelesen." Im Spanischen braucht ein bekanntes Objekt am Satzanfang ein Pronomen: <span class="es">El libro ya <b>lo</b> he leído.</span> Ohne <span class="es">lo</span> klingt der Satz falsch oder wie ein starker Kontrast. Zweiter typischer Fehler: „Ich habe schon gegessen" wird zu <span class="es">He ya comido</span>. Und nach einem Adverb muss das Subjekt nicht hinter das Verb: <span class="es">Ayer mi hermano llegó tarde</span> ist ganz normal.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Beim Fokus nach vorn steht <b>kein</b> Pronomen. <span class="es">Eso lo dije yo</span> heißt „das (bekannte Thema) habe ich gesagt". <span class="es">ESO dije yo</span> heißt „genau das habe ich gesagt".</li>
<li>Ein Subjekt hinter dem Verb bleibt Subjekt: <span class="es">Me faltan dos páginas</span>, nicht <span class="es">falta</span>.</li>
<li>Personen als Objekt behalten vorn ihr <span class="es">a</span>: <span class="es"><b>A</b> tu hermano lo vi ayer.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Frag dich bei jedem Satz: Auf welche Frage antwortet er? Die Antwort auf die Frage gehört ans Ende.</div>
`,
  items: [
    { type: 'mc', q: '—¿Quién ha llamado?\nWelche Antwort ist bei neutraler Betonung am natürlichsten?', choices: ['Ha llamado Marta.', 'Marta ha llamado.', 'Marta lo ha llamado.'], correct: 0, explain: 'Die neue Information (Marta) steht am Satzende. Deshalb rückt das Subjekt hinter das Verb.' },
    { type: 'mc', q: 'In welchem Satz ist das Element am Satzanfang der Fokus (betont, im Kontrast) und nicht das bekannte Thema?', choices: ['A María la vi ayer.', 'Una cerveza quiero, no un café.', 'Ese libro ya lo he leído.'], correct: 1, explain: 'Beim Fokus nach vorn gibt es kein Pronomen, das das Objekt wieder aufnimmt, und das Verb folgt sofort. Die Sätze mit la und lo stellen ein bekanntes Thema voran.' },
    { type: 'mc', q: 'Welche Frage ist richtig gebaut?', choices: ['¿Qué tu hermano dijo ayer?', '¿Qué dijo tu hermano ayer?', '¿Qué lo dijo tu hermano ayer?'], correct: 1, explain: 'Nach einem Fragewort folgt im europäischen Standard direkt das Verb. Das Subjekt steht dahinter.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Hemos ya terminado el informe.', 'Ya hemos terminado el informe.', 'Hemos el informe ya terminado.'], correct: 1, explain: 'Zwischen haber und Partizip steht kein anderes Wort. Ya steht davor oder nach dem Partizip.' },
    { type: 'mc', q: 'Welcher Satz bedeutet: Am Montag kam Ana und sonst niemand?', choices: ['Solo Ana vino el lunes.', 'Ana vino solo el lunes.', 'Ana solo vino, el lunes.'], correct: 0, explain: 'Solo steht direkt vor dem Teil, den es einschränkt. Solo Ana = niemand außer Ana. Solo el lunes = an keinem anderen Tag.' },
    { type: 'mc', q: '«Lo vi ayer, a tu hermano.» Wozu dient der Teil nach dem Komma?', choices: ['Er ist ein Nachtrag: Der Sprecher macht klar, wen er mit «lo» meint.', 'Er ist der Fokus und wird stark betont.', 'Er ist das Subjekt des Satzes.'], correct: 0, explain: 'Das ist eine Rechtsversetzung, typisch für gesprochene Sprache. Das Pronomen lo steht schon im Satz, das Objekt wird leise nachgeschoben.' },
    { type: 'mc', q: 'Der Dichter Bécquer schreibt: «Del salón en el ángulo oscuro…» Wie lautet die normale Reihenfolge?', choices: ['en el ángulo oscuro del salón', 'en el salón del ángulo oscuro', 'del ángulo en el salón oscuro'], correct: 0, explain: 'Das ist ein Hyperbaton: Die Ergänzung del salón ist vor ihr Bezugswort gezogen. Gemeint ist die dunkle Ecke des Salons.' },
    { type: 'bucket', q: 'Bekanntes Thema oder betonter Fokus am Satzanfang?', buckets: ['Thema (mit Pronomen)', 'Fokus (ohne Pronomen)'], entries: [['A Pedro lo conozco bien', 0], ['Eso mismo pienso yo', 1], ['Las llaves las tiene Luis', 0], ['Mucha suerte tuviste', 1], ['A mis padres les escribo poco', 0], ['Demasiado trabajas tú', 1]], explain: 'Ein vorangestelltes Thema wird durch lo, la, le … wieder aufgenommen. Beim Fokus fehlt dieses Pronomen, und das Subjekt steht hinter dem Verb.' },
    { type: 'pairs', q: 'Auf welche Frage antwortet der Satz? Das Neue steht am Ende.', pairs: [['¿Quién ha llegado?', 'Ha llegado el cartero.'], ['¿Qué ha hecho el cartero?', 'El cartero se ha ido.'], ['¿Cuándo salió el tren?', 'El tren salió a las diez.'], ['¿Qué salió a las diez?', 'A las diez salió el tren.']], explain: 'Was in der Frage schon vorkommt, steht vorn. Die Antwort auf das Fragewort steht am Satzende.' },
    { type: 'fill', q: 'A tus padres ___ vi ayer en el teatro, pero no me saludaron.', answer: 'los|les', explain: 'Ein Objekt am Satzanfang wird durch ein Pronomen wieder aufgenommen: los (in Zentralspanien auch les).' },
    { type: 'fill', q: 'Esa película ya ___ hemos visto dos veces; mejor elegimos otra.', answer: 'la', explain: 'Esa película ist das bekannte Thema und steht vorn. Dann muss la es wieder aufnehmen.' },
    { type: 'fill', q: 'A Lucía ___ regalé una novela por su cumpleaños.', answer: 'le', explain: 'Auch ein vorangestelltes indirektes Objekt wird wieder aufgenommen, hier mit le.' },
    { type: 'fill', q: '___ compré ayer por internet, las entradas. No te preocupes.', answer: 'Las', explain: 'Bei der Rechtsversetzung steht das Pronomen schon im Satz. Las entradas wird nur nachgeschoben.' },
    { type: 'fill', q: 'En esta casa ___ (vivir) mis abuelos desde 1980.', answer: 'viven|han vivido', explain: 'Das Subjekt mis abuelos steht hinter dem Verb, aber das Verb richtet sich trotzdem nach ihm: viven.' },
    { type: 'fill', q: 'Para terminar la novela solo me ___ (faltar) dos capítulos.', answer: 'faltan|faltaban', explain: 'Dos capítulos ist das Subjekt von faltar, auch wenn es hinten steht. Deshalb Plural: faltan.' },
    { type: 'cloze', q: '—¿Dónde están las llaves?\n—Las llaves {1} tiene Marta.\n—¿Y el coche?\n—El coche {2} he dejado en el garaje.\n—¿Y los niños?\n—A los niños {3} ha recogido mi madre.', answer: ['las', 'lo', 'los|les'], explain: 'Jedes Mal steht das bekannte Objekt als Thema vorn. Es braucht dann ein Pronomen in gleichem Geschlecht und gleicher Zahl.' },
    { type: 'cloze', q: 'Ayer por la mañana {1} (llegar) a la oficina dos cartas certificadas. Poco después {2} (ocurrir) algo extraño: del escritorio {3} (desaparecer) las dos.', answer: ['llegaron', 'ocurrió', 'desaparecieron'], explain: 'Bei Verben des Ankommens, Geschehens und Verschwindens steht das Subjekt meist hinter dem Verb. Das Verb richtet sich nach ihm: llegaron dos cartas, ocurrió algo, desaparecieron las dos.' },
    { type: 'cloze', q: 'A mí nadie {1} ha dicho nada. A ti, en cambio, {2} lo cuentan todo. Y a Carlos tampoco {3} han avisado.', answer: ['me', 'te', 'lo|le'], explain: 'Steht a mí, a ti, a Carlos vorn, muss das passende unbetonte Pronomen beim Verb stehen.' },
    { type: 'sort', q: 'Dieses Buch habe ich schon gelesen. (Beginne mit dem Thema.)', words: ['Ese libro', 'ya', 'lo', 'he leído'], answer: 'Ese libro ya lo he leído|Ese libro lo he leído ya', explain: 'Das bekannte Objekt steht vorn, lo nimmt es wieder auf. Ya steht vor dem Pronomen oder nach dem Partizip, nie zwischen he und leído.' },
    { type: 'sort', q: 'So endete die gestrige Sitzung. (Beginne mit dem Adverb.)', words: ['Así', 'terminó', 'la reunión', 'de ayer'], answer: 'Así terminó la reunión de ayer', explain: 'Nach einem Adverb am Satzanfang wie así oder aquí steht das Subjekt meist hinter dem Verb.' },
    { type: 'error', q: 'A mi hermana lo regalé un reloj por su graduación.', bad: 'lo', answer: 'le', explain: 'A mi hermana ist indirektes Objekt. Es wird mit le wieder aufgenommen, nicht mit lo.' },
    { type: 'error', q: 'Ayer llegó a la estación más de cien turistas alemanes.', bad: 'llegó', answer: 'llegaron', explain: 'Das Subjekt más de cien turistas steht hinter dem Verb und ist Plural. Das Verb muss sich danach richten.' },
    { type: 'error', q: 'Las entradas los compré por internet la semana pasada.', bad: 'los', answer: 'las', explain: 'Das Pronomen richtet sich nach dem vorangestellten Objekt: las entradas → las compré.' },
    { type: 'transform', instr: 'Stelle das Objekt als bekanntes Thema an den Satzanfang.', q: 'Ya he pagado la factura.', answer: 'La factura ya la he pagado|La factura la he pagado ya', explain: 'Ein Objekt am Satzanfang braucht ein Pronomen, das es wieder aufnimmt: la factura … la.' },
    { type: 'transform', instr: 'Stelle «a tu hermano» als bekanntes Thema an den Satzanfang.', q: 'Vi a tu hermano en el gimnasio.', answer: 'A tu hermano lo vi en el gimnasio|A tu hermano le vi en el gimnasio', explain: 'Die Person behält ihr a und wird durch lo (in Zentralspanien auch le) wieder aufgenommen.' },
    { type: 'transform', instr: 'Beginne den Satz mit «Aquí».', q: 'Mi abuelo nació aquí.', answer: 'Aquí nació mi abuelo', explain: 'Nach dem Ortsadverb am Satzanfang rückt das Subjekt hinter das Verb.' },
    { type: 'translate', q: 'Das Auto habe ich gestern verkauft. (Beginne mit «El coche».)', answer: 'El coche lo vendí ayer|El coche lo vendí yo ayer|El coche ayer lo vendí|El coche yo lo vendí ayer|El coche lo he vendido ayer', explain: 'Anders als im Deutschen reicht es nicht, das Objekt nach vorn zu stellen. Es braucht das Pronomen lo.' },
    { type: 'translate', q: 'Meinen Eltern habe ich nichts gesagt. (Beginne mit «A mis padres».)', answer: 'A mis padres no les he dicho nada|A mis padres no les dije nada|A mis padres yo no les he dicho nada|A mis padres yo no les dije nada', explain: 'Das indirekte Objekt behält a und wird mit les wieder aufgenommen.' },
    { type: 'translate', q: 'Wir haben schon gegessen.', answer: 'Ya hemos comido|Hemos comido ya|Nosotros ya hemos comido|Ya comimos|Nosotras ya hemos comido', explain: 'Ya darf nicht zwischen hemos und comido stehen. Die deutsche Stellung «haben schon gegessen» lässt sich nicht übernehmen.' },
    { type: 'translate', q: 'Was hat dein Chef gesagt?', answer: '¿Qué ha dicho tu jefe?|¿Qué dijo tu jefe?|¿Qué te ha dicho tu jefe?|¿Qué te dijo tu jefe?', explain: 'Nach dem Fragewort kommt das ganze Verb (ha dicho), erst dann das Subjekt. Auch hier trennt nichts haber vom Partizip.' },
  ],
},
{
  id: 'c2_nominalizacion',
  name: 'La nominalización',
  de: 'Nominalstil: verdichten und auflösen',
  desc: 'el hecho de que, lo ocurrido, la subida de los precios',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Presse, Wissenschaft und Verwaltung packen viel Information in <b>Substantive</b>. Aus „Die Preise sind gestiegen" wird „der Anstieg der Preise". Das heißt Nominalstil. Du musst ihn lesen und auflösen können, und in formellen Texten selbst bilden. Im Gespräch klingt er schnell steif.</p>
<h3>Fünf Wege zum Substantiv</h3>
<table>
<thead><tr><th>Mittel</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>el hecho de que</b> + Subjuntivo</td><td>El hecho de que no haya venido me preocupa.</td></tr>
<tr><td><b>el que</b> + Subjuntivo</td><td>El que no haya venido no significa nada.</td></tr>
<tr><td><b>el</b> + Infinitiv</td><td>el constante ir y venir de la gente</td></tr>
<tr><td><b>lo</b> + Adjektiv oder Partizip</td><td>lo importante, lo ocurrido, lo dicho</td></tr>
<tr><td>Substantiv aus dem Verb</td><td>la llegada, el aumento, la construcción</td></tr>
</tbody>
</table>
<h3>Substantive aus Verben</h3>
<ul>
<li><b>-ción, -sión</b> (weiblich): <span class="es">construir → la construcción, reducir → la reducción, decidir → la decisión</span></li>
<li><b>-miento</b> (männlich): <span class="es">crecer → el crecimiento, envejecer → el envejecimiento</span></li>
<li><b>-ura</b> (weiblich): <span class="es">abrir → la apertura, leer → la lectura</span></li>
<li><b>-aje</b> (männlich): <span class="es">aterrizar → el aterrizaje, aprender → el aprendizaje</span></li>
<li><b>-encia, -ancia</b> (weiblich): <span class="es">existir → la existencia, tender → la tendencia</span></li>
<li><b>-ada, -ida</b> (weiblich): <span class="es">llegar → la llegada, salir → la salida, subir → la subida</span></li>
<li>ohne Endung: <span class="es">aumentar → el aumento, cambiar → el cambio, descender → el descenso, comprar → la compra</span></li>
</ul>
<h3>Was wird aus Subjekt und Objekt?</h3>
<p>Beide werden zu einer Ergänzung mit <span class="es">de</span>: <span class="es">El tren llega → la llegada <b>del</b> tren. Construyen el puente → la construcción <b>del</b> puente.</span> Stehen beide im Satz, bekommt der Handelnde <span class="es">por</span> (oder <span class="es">por parte de</span>):</p>
<div class="ex">La empresa construyó el puente. → la construcción del puente <b>por</b> la empresa</div>
<p>Hat das Verb eine feste Präposition, bleibt sie: <span class="es">confiar en → la confianza <b>en</b></span>, <span class="es">luchar contra → la lucha <b>contra</b></span>. Bei manchen Verben ohne Präposition kommt <span class="es">a</span> dazu: <span class="es">visitar el museo → la visita <b>al</b> museo</span>, <span class="es">respetar → el respeto <b>a</b></span>. Aus dem Adverb wird ein Adjektiv: <span class="es">aumentó rápidamente → el rápido aumento</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche baut zusammengesetzte Wörter und Genitivketten: „Bevölkerungswachstum", „die Entscheidung des Leiters der Abteilung". Das Spanische setzt nicht zusammen, es braucht <span class="es">de</span>: <span class="es">el crecimiento de la población</span>. Lange Ketten mit <span class="es">de … de … de</span> wirken schwer. Löse sie lieber mit einem Verb auf. Zweiter typischer Fehler: Der deutsche substantivierte Infinitiv („das Rauchen", „beim Lesen") wird nicht automatisch zu <span class="es">el</span> + Infinitiv. Meist steht der Infinitiv ohne Artikel: <span class="es">Fumar perjudica la salud.</span> „Beim Lesen" heißt <span class="es">al leer</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nach <span class="es">el hecho de que</span> und <span class="es">el que</span> steht am Satzanfang fast immer der Subjuntivo, weil die Sache schon bekannt ist und nur bewertet wird.</li>
<li>Das <span class="es">de</span> gehört dazu: <span class="es">el hecho <b>de</b> que</span>.</li>
<li><span class="es">lo</span> + Partizip heißt „das, was … wurde": <span class="es">lo acordado</span> = das Vereinbarte. Vor einem Infinitiv steht nie <span class="es">lo</span>, sondern <span class="es">el</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Beim Lesen: Such in jedem schweren Substantiv das Verb und frag „Wer tut was?". Beim Schreiben: höchstens zwei Ergänzungen mit <span class="es">de</span> hintereinander.</div>
`,
  items: [
    { type: 'mc', q: 'El hecho de que los precios ___ tanto en un solo año preocupa al Gobierno.', choices: ['hayan subido', 'habrán subido', 'habrían subido', 'subir'], correct: 0, explain: 'Nach el hecho de que steht am Satzanfang der Subjuntivo: Die Tatsache ist bekannt und wird nur bewertet (preocupa).' },
    { type: 'mc', q: 'El que todavía no te ___ no significa que se haya olvidado de ti.', choices: ['llamará', 'haya llamado', 'llamaría', 'llamar'], correct: 1, explain: 'El que + Subjuntivo bedeutet «die Tatsache, dass». Der Satz ist Subjekt von no significa.' },
    { type: 'mc', q: 'La ___ del nuevo museo tendrá lugar el viernes a las siete.', choices: ['abrición', 'abrimiento', 'apertura', 'abierta'], correct: 2, explain: 'Das Substantiv zu abrir im Sinn von «Eröffnung» ist la apertura, gebildet mit -ura vom lateinischen Stamm.' },
    { type: 'mc', q: 'Welcher Satz gehört am deutlichsten zum formellen Nominalstil?', choices: ['Hay que aprender idiomas.', 'Aprender idiomas es importante.', 'El aprendizaje de idiomas resulta fundamental.'], correct: 2, explain: 'Hier steht statt des Verbs aprender das Substantiv el aprendizaje. Dazu passt das formelle resulta fundamental.' },
    { type: 'mc', q: 'La construcción del puente ___ una empresa vasca duró casi dos años.', choices: ['de', 'por', 'con', 'a'], correct: 1, explain: 'Das Objekt (el puente) steht mit de. Der Handelnde bekommt dann por, wie im Passiv.' },
    { type: 'mc', q: 'Los ciudadanos ya no confían en los partidos. → La pérdida de confianza ___ los partidos es evidente.', choices: ['a', 'en', 'con', 'sobre'], correct: 1, explain: 'Die feste Präposition des Verbs bleibt beim Substantiv: confiar en → la confianza en.' },
    { type: 'mc', q: 'Wie sagt man «Rauchen schadet der Gesundheit» am natürlichsten?', choices: ['Fumar perjudica la salud.', 'El fumado perjudica la salud.', 'Lo fumar perjudica la salud.'], correct: 0, explain: 'Der deutsche substantivierte Infinitiv ist im Spanischen meist ein Infinitiv ohne Artikel. Lo steht nie vor einem Infinitiv.' },
    { type: 'bucket', q: 'el oder la? Die Endung entscheidet.', buckets: ['el', 'la'], entries: [['crecimiento', 0], ['aprendizaje', 0], ['apertura', 1], ['tendencia', 1], ['descenso', 0], ['reducción', 1]], explain: 'Substantive auf -miento und -aje sind männlich, die auf -ura, -encia und -ción weiblich. Descenso ist ohne Endung gebildet und männlich.' },
    { type: 'pairs', q: 'Ordne jedem Verb sein Substantiv zu.', pairs: [['crecer', 'el crecimiento'], ['leer', 'la lectura'], ['aterrizar', 'el aterrizaje'], ['descender', 'el descenso'], ['existir', 'la existencia']], explain: 'Jedes Verb hat sein eigenes Muster: -miento, -ura, -aje, ohne Endung oder -encia. Das muss man mitlernen.' },
    { type: 'fill', q: 'Cuando llegó el tren, todos corrieron al andén. → A la ___ del tren, todos corrieron al andén.', answer: 'llegada', explain: 'Llegar bildet das Substantiv mit -ada: la llegada. Das Subjekt el tren wird zur Ergänzung mit de.' },
    { type: 'fill', q: 'El ___ (envejecer) de la población es un reto para el sistema de pensiones.', answer: 'envejecimiento', explain: 'Verben auf -ecer bilden das Substantiv meist mit -imiento: envejecer → el envejecimiento.' },
    { type: 'fill', q: 'Tras el ___ (aterrizar) del avión, varios pasajeros aplaudieron.', answer: 'aterrizaje', explain: 'Aterrizar → el aterrizaje. Die Endung -aje ist männlich.' },
    { type: 'fill', q: 'Según lo ___ (acordar) en la última reunión, el proyecto empezará en mayo.', answer: 'acordado', explain: 'Lo + Partizip macht aus einem Vorgang ein Substantiv: lo acordado = das, was vereinbart wurde.' },
    { type: 'fill', q: 'El ___ (descender) de las temperaturas será notable a partir del jueves.', answer: 'descenso', explain: 'Descender bildet das Substantiv ohne eigene Endung: el descenso.' },
    { type: 'fill', q: 'El hecho ___ que la ministra haya dimitido ha sorprendido a todo el país.', answer: 'de', explain: 'Die Wendung heißt el hecho de que. Das de darf nicht fehlen.' },
    { type: 'cloze', q: 'La {1} (reducir) de los impuestos anunciada por el Gobierno ha provocado el {2} (aumentar) del consumo y la {3} (crear) de nuevos puestos de trabajo.', answer: ['reducción', 'aumento', 'creación'], explain: 'Typischer Pressestil: drei Vorgänge als Substantive. Reducir → reducción, aumentar → aumento, crear → creación.' },
    { type: 'cloze', q: 'El hecho de que la empresa {1} (cerrar) dos fábricas el mes pasado no significa que {2} (estar) en crisis. Lo {3} (decir) ayer por el director apunta en otra dirección.', answer: ['haya cerrado|cerrara|cerrase', 'esté', 'dicho'], explain: 'El hecho de que und no significa que verlangen den Subjuntivo. Lo dicho = das, was gesagt wurde.' },
    { type: 'cloze', q: 'Luchan contra la corrupción. → la lucha {1} la corrupción\nVisitaron el museo. → la visita {2} museo\nCompraron la empresa. → la compra {3} la empresa', answer: ['contra', 'al', 'de'], explain: 'Eine feste Präposition bleibt (contra). Visita verlangt a. Sonst wird das Objekt mit de angeschlossen.' },
    { type: 'sort', q: 'Das ständige Kommen und Gehen von Touristen lässt mich nicht schlafen.', words: ['El constante', 'ir y venir', 'de turistas', 'no me deja', 'dormir'], answer: 'El constante ir y venir de turistas no me deja dormir', explain: 'El + Infinitiv verhält sich wie ein Substantiv: Es kann ein Adjektiv (constante) und eine Ergänzung mit de bekommen.' },
    { type: 'sort', q: 'Der Bau der Brücke durch die Firma dauerte zwei Jahre.', words: ['La construcción', 'del puente', 'por la empresa', 'duró', 'dos años'], answer: 'La construcción del puente por la empresa duró dos años', explain: 'Zuerst das Objekt mit de, dann der Handelnde mit por.' },
    { type: 'error', q: 'Lo llegar tarde a todas partes es su mayor defecto.', bad: 'Lo', answer: 'El', explain: 'Vor einem Infinitiv steht der Artikel el, nie lo. Lo steht vor Adjektiven und Partizipien.' },
    { type: 'error', q: 'El aprendizaje de los niños es más rápido que la de los adultos.', bad: 'la', answer: 'el', explain: 'Gemeint ist el aprendizaje de los adultos. Wörter auf -aje sind männlich, also el de los adultos.' },
    { type: 'error', q: 'La confianza a las instituciones ha caído mucho en los últimos años.', bad: 'a', answer: 'en', explain: 'Das Substantiv behält die Präposition des Verbs: confiar en → la confianza en.' },
    { type: 'transform', instr: 'Forme den Nebensatz in eine Nominalgruppe um. Beginne mit «Tras la llegada».', q: 'Después de que llegó el presidente, empezó la reunión.', answer: 'Tras la llegada del presidente, empezó la reunión|Tras la llegada del presidente, la reunión empezó', explain: 'Aus llegó el presidente wird la llegada del presidente. Das Subjekt wird zur Ergänzung mit de.' },
    { type: 'transform', instr: 'Löse den Nominalstil auf. Beginne mit «Cuando».', q: 'Con la subida de los precios, la gente compra menos.', answer: 'Cuando suben los precios, la gente compra menos|Cuando los precios suben, la gente compra menos', explain: 'Aus la subida de los precios wird wieder ein Satz mit Verb: los precios suben.' },
    { type: 'transform', instr: 'Verbinde beide Sätze. Beginne mit «El hecho de que».', q: 'No ha contestado. Eso me extraña.', answer: 'El hecho de que no haya contestado me extraña', explain: 'El hecho de que macht aus dem ersten Satz das Subjekt von me extraña. Dann steht der Subjuntivo: haya contestado.' },
    { type: 'translate', q: 'Das Bevölkerungswachstum ist ein Problem.', answer: 'El crecimiento de la población es un problema|El crecimiento demográfico es un problema|El aumento de la población es un problema', explain: 'Das Spanische setzt Substantive nicht zusammen. Aus dem deutschen Kompositum wird Substantiv + de + Substantiv oder Substantiv + Adjektiv.' },
    { type: 'translate', q: 'Die Tatsache, dass er nicht gekommen ist, beunruhigt mich.', answer: 'El hecho de que no haya venido me preocupa|Me preocupa el hecho de que no haya venido|El hecho de que no haya venido me inquieta|Me inquieta el hecho de que no haya venido|El hecho de que él no haya venido me preocupa|El hecho de que no viniera me preocupa|El hecho de que no viniese me preocupa', explain: 'El hecho de que + Subjuntivo. Im Deutschen steht der Indikativ, im Spanischen wird die bekannte Tatsache nur bewertet.' },
    { type: 'translate', q: 'Das Wichtige ist das Ergebnis.', answer: 'Lo importante es el resultado', explain: 'Ein deutsches Adjektiv als sächliches Substantiv (das Wichtige) wird im Spanischen mit lo gebildet, nicht mit el.' },
    { type: 'translate', q: 'Die Arbeitslosenquote ist gesunken.', hint: 'Quote = la tasa', answer: 'La tasa de paro ha bajado|La tasa de desempleo ha bajado|La tasa de paro ha descendido|La tasa de desempleo ha descendido|La tasa de paro ha caído|La tasa de desempleo ha caído|La tasa de paro ha disminuido|La tasa de desempleo ha disminuido|La tasa de paro bajó|La tasa de desempleo bajó|Ha bajado la tasa de paro|Ha bajado la tasa de desempleo', explain: 'Aus dem deutschen Kompositum wird eine Gruppe mit de: la tasa de paro (in Amerika: de desempleo).' },
  ],
},
{
  id: 'c2_cohesion_textual',
  name: 'La cohesión textual',
  de: 'Textzusammenhalt in anspruchsvollen Texten',
  desc: 'este último, dicho, lo cual, para ello, hacerlo',
  area: 'conectores',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Ein guter Text wiederholt nicht ständig dasselbe Substantiv. Er <b>verweist</b> auf das, was schon gesagt wurde, oder kündigt an, was kommt. In Zeitungen, Verträgen und wissenschaftlichen Arbeiten gibt es dafür eigene Mittel. Du musst sie sicher verstehen und in formellen Texten selbst benutzen.</p>
<h3>Zurückverweisen</h3>
<table>
<thead><tr><th>Mittel</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>este</b> (zuletzt genannt) … <b>aquel</b> (zuerst genannt)</td><td>Vinieron Ana y Luis; este traía vino, aquella, flores.</td></tr>
<tr><td><b>este último</b>; <b>el primero … el segundo</b></td><td>Hablé con Rosa y con Iván. Este último no sabía nada.</td></tr>
<tr><td><b>dicho/a/os/as</b> + Substantiv, ohne Artikel</td><td>Se aprobó una ley. Dicha ley entra en vigor en mayo.</td></tr>
<tr><td><b>el citado, el mencionado</b> + Substantiv</td><td>el citado informe, la mencionada autora</td></tr>
<tr><td><b>tal, semejante</b> + Substantiv (oft mit Wertung)</td><td>Nadie esperaba tal decisión. ¿Quién dijo semejante tontería?</td></tr>
<tr><td><b>ello</b> (sächlich, formell, meist nach Präposition)</td><td>por ello, para ello, con ello</td></tr>
<tr><td><b>lo cual</b> (bezieht sich auf den ganzen Satz davor)</td><td>Llegó tarde, lo cual molestó a todos.</td></tr>
<tr><td><b>lo, hacerlo, así, lo mismo</b></td><td>Prometió ayudar y lo hizo. —¿Estás lista? —Lo estoy.</td></tr>
</tbody>
</table>
<h3>Ankündigen</h3>
<p><span class="es">lo siguiente</span> und <span class="es">a saber</span> zeigen nach vorn, meist vor einem Doppelpunkt: <span class="es">Le dijo lo siguiente: … · Hay tres opciones, a saber: vender, alquilar o esperar.</span></p>
<h3>Weglassen und abwechseln</h3>
<ul>
<li>Das Subjekt bleibt weg, solange klar ist, wer gemeint ist: <span class="es">Mi hermano es médico. Trabaja en Sevilla.</span></li>
<li>Das Substantiv bleibt weg, der Artikel bleibt: <span class="es">mi coche y <b>el</b> de Ana</span>.</li>
<li>Das Verb bleibt weg, ein Komma zeigt die Lücke: <span class="es">Yo pedí vino y ella, agua.</span></li>
<li>Statt Wiederholung ein anderes Wort oder ein Oberbegriff: <span class="es">el lince … el felino … este animal</span>; <span class="es">la subida de precios … esta medida … el problema</span>.</li>
</ul>
<h3>Das bürokratische «el mismo»</h3>
<p>In Behördentexten liest du oft <span class="es">Recibimos el informe y analizamos las conclusiones <b>del mismo</b>.</span> Die Norm rät davon ab. Besser: <span class="es">analizamos <b>sus</b> conclusiones</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche hat für Rückverweise die praktischen Wörter mit „da-": dafür, damit, darüber, deshalb. Das Spanische hat so etwas nicht. Du brauchst Präposition + <span class="es">ello</span> (formell) oder <span class="es">eso</span>: <span class="es">para ello, con ello, sobre ello, por eso</span>. Zweiter typischer Fehler: Im Deutschen muss das Subjekt in jedem Satz stehen („Er … Er … Er …"). Wer das überträgt und jeden Satz mit <span class="es">él</span> beginnt, klingt unnatürlich oder so, als wolle er einen Gegensatz betonen. Dritter Fehler: „…, was alle ärgerte" heißt <span class="es">lo cual</span> oder <span class="es">lo que</span>, nie nur <span class="es">que</span> oder <span class="es">el cual</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">dicho</span> steht ohne Artikel und richtet sich nach dem Substantiv: <span class="es">dichas medidas</span>.</li>
<li><span class="es">lo cual</span> steht nur nach einem Komma im selben Satz. Nach einem Punkt beginnst du mit <span class="es">Esto</span> oder <span class="es">Ello</span>.</li>
<li><span class="es">este … aquel</span> ist sehr formell. Im Alltag sagst du einfach noch einmal den Namen.</li>
</ul>
<div class="tip"><b>Tipp:</b> Unterstreiche in einem Zeitungsartikel alle Wörter, die dieselbe Person oder Sache meinen. So siehst du, wie die Kette gebaut ist.</div>
`,
  items: [
    { type: 'mc', q: 'En el acto hablaron la ministra y el alcalde; ___ prometió más inversiones para la ciudad, aquella prefirió no concretar nada.', choices: ['este', 'esta', 'aquel', 'dicho'], correct: 0, explain: 'Este meint den zuletzt Genannten (el alcalde, männlich), aquella die zuerst Genannte (la ministra).' },
    { type: 'mc', q: 'El contrato se firmó en 2019. ___ contrato establece un plazo de cinco años.', choices: ['El dicho', 'Dicho', 'Dicha', 'Lo dicho'], correct: 1, explain: 'Dicho steht als Rückverweis ohne Artikel direkt vor dem Substantiv und richtet sich nach ihm: dicho contrato.' },
    { type: 'mc', q: 'La empresa perdió a su mejor cliente, ___ la obligó a despedir a diez empleados.', choices: ['el cual', 'lo cual', 'la cual', 'cual'], correct: 1, explain: 'Der Relativsatz bezieht sich auf die ganze Aussage davor, nicht auf ein einzelnes Substantiv. Dafür steht das sächliche lo cual.' },
    { type: 'mc', q: 'Welche Fassung empfiehlt die Norm für gepflegte Schriftsprache?', choices: ['Recibimos el informe y analizamos sus conclusiones.', 'Recibimos el informe y analizamos las conclusiones del mismo.', 'Recibimos el informe y analizamos las conclusiones de ello.'], correct: 0, explain: 'El mismo als bloßer Ersatz für ein Pronomen gilt als Behördenstil. Die Norm empfiehlt das Possessiv: sus conclusiones.' },
    { type: 'mc', q: 'Tenemos tres opciones, ___: vender el piso, alquilarlo o esperar un año más.', choices: ['a saber', 'por ello', 'en cambio', 'dicho'], correct: 0, explain: 'A saber kündigt eine Aufzählung an, die das Gesagte genau ausführt. Es entspricht dem deutschen «nämlich».' },
    { type: 'mc', q: 'El lince ibérico estuvo a punto de desaparecer. Hoy ___ vuelve a poblar el sur de la Península.', choices: ['el mismo', 'ello', 'el felino', 'dicho'], correct: 2, explain: 'Ein Oberbegriff (el felino = die Raubkatze) vermeidet die Wiederholung. Ello steht nicht für ein männliches Substantiv, dicho braucht ein Substantiv dahinter.' },
    { type: 'mc', q: 'El ayuntamiento quiere reducir el tráfico y, ___, va a cerrar el centro a los coches.', choices: ['para lo', 'para ello', 'para él', 'para cual'], correct: 1, explain: 'Ello fasst die ganze Absicht zusammen (das Verringern des Verkehrs). Para ello entspricht dem deutschen «dafür».' },
    { type: 'bucket', q: 'Verweist der Ausdruck zurück oder kündigt er etwas an?', buckets: ['verweist zurück', 'kündigt an'], entries: [['dicha medida', 0], ['lo siguiente:', 1], ['este último', 0], ['a saber:', 1], ['el citado autor', 0], ['como se verá a continuación', 1]], explain: 'Dicho, este último und el citado nehmen etwas schon Genanntes wieder auf. Lo siguiente, a saber und a continuación zeigen auf das, was noch kommt.' },
    { type: 'pairs', q: 'Ordne dem deutschen Verweiswort die spanische Entsprechung zu.', pairs: [['dafür', 'para ello'], ['deshalb', 'por ello'], ['damit (mit dieser Sache)', 'con ello'], ['darüber', 'sobre ello'], ['…, was (den ganzen Satz meint)', 'lo cual']], explain: 'Das Spanische hat keine Wörter wie «dafür» oder «damit». Es nimmt die Präposition und ello (formell) oder eso.' },
    { type: 'fill', q: 'Le pidieron que retirara la demanda, y así ___ hizo.', answer: 'lo', explain: 'Hacerlo steht für eine ganze Handlung, die schon genannt wurde. Lo nimmt retirar la demanda wieder auf.' },
    { type: 'fill', q: 'Invitamos a Carmen y a Julio. Este ___ no pudo venir porque estaba de viaje.', answer: 'último', explain: 'Este último meint den zuletzt Genannten, hier Julio.' },
    { type: 'fill', q: 'En 2020 se aprobó una nueva ley de educación. ___ (dicho) ley fue muy criticada por los sindicatos.', answer: 'Dicha', explain: 'Dicho richtet sich wie ein Adjektiv nach dem Substantiv und steht ohne Artikel: dicha ley.' },
    { type: 'fill', q: 'El director dimitió ayer, lo ___ nadie esperaba.', answer: 'que|cual', explain: 'Lo que oder lo cual bezieht sich auf die ganze Aussage davor. Nur que reicht hier nicht.' },
    { type: 'fill', q: 'Mi coche consume mucho más que ___ de mi hermana.', answer: 'el', explain: 'Das Substantiv coche wird nicht wiederholt. Der Artikel bleibt stehen: el de mi hermana.' },
    { type: 'fill', q: 'Han subido los precios y han bajado los salarios. Por ___, muchas familias llegan con dificultad a fin de mes.', answer: 'ello|eso|esto', explain: 'Nach einer Präposition fasst ello (formell) oder eso die ganze Aussage davor zusammen. Lo kann nach einer Präposition nicht allein stehen.' },
    { type: 'cloze', q: 'En 2015 se publicaron dos estudios sobre el tema. El {1} analizaba datos de España; el {2}, de toda Europa. {3} último llegó a conclusiones más pesimistas.', answer: ['primero', 'segundo', 'Este'], explain: 'El primero … el segundo ordnet zwei genannte Dinge. Este último nimmt das zuletzt Genannte wieder auf.' },
    { type: 'cloze', q: 'El Gobierno anunció una subida de impuestos. {1} (dicho) medida no gustó a los empresarios, {2} cual era de esperar. Los sindicatos, por su parte, no {3} quisieron comentar.', answer: ['Dicha', 'lo', 'la|lo'], explain: 'Dicha medida verweist ohne Artikel zurück. Lo cual meint die ganze Aussage. La nimmt la medida wieder auf.' },
    { type: 'cloze', q: '—¿Vas a presentar la queja?\n—Ya {1} he hecho.\n—¿Y tu jefe está enfadado?\n—{2} está, y mucho.\n—Pues yo en tu lugar habría hecho {3} mismo.', answer: ['lo', 'Lo', 'lo'], explain: 'Lo steht für eine ganze Handlung (hacerlo), für ein Adjektiv nach estar (lo está) und in lo mismo für «dasselbe».' },
    { type: 'sort', q: 'Er trat ohne Erklärung zurück, was alle wunderte.', words: ['Dimitió', 'sin dar explicaciones,', 'lo cual', 'extrañó', 'a todos'], answer: 'Dimitió sin dar explicaciones, lo cual extrañó a todos', explain: 'Lo cual steht nach dem Komma und meint die ganze Aussage davor.' },
    { type: 'sort', q: 'Ich bestellte Wein und sie Wasser.', words: ['Yo', 'pedí', 'vino', 'y ella,', 'agua'], answer: 'Yo pedí vino y ella, agua', explain: 'Das Verb wird im zweiten Teil nicht wiederholt. Das Komma zeigt die Stelle, an der pidió fehlt.' },
    { type: 'error', q: 'Dicho medidas entrarán en vigor el próximo mes de enero.', bad: 'Dicho', answer: 'Dichas', explain: 'Dicho richtet sich in Geschlecht und Zahl nach dem Substantiv: dichas medidas.' },
    { type: 'error', q: 'Se negó a firmar, el cual sorprendió a todos los presentes.', bad: 'el', answer: 'lo', explain: 'Es gibt kein männliches Substantiv, auf das sich el cual beziehen könnte. Gemeint ist die ganze Aussage, also lo cual.' },
    { type: 'error', q: 'Quiere adelgazar y para lo va al gimnasio cada mañana.', bad: 'lo', answer: 'ello|eso', explain: 'Nach einer Präposition kann lo nicht allein stehen. Für «dafür» sagt man para ello oder para eso.' },
    { type: 'transform', instr: 'Vermeide das bürokratische «del mismo». Benutze ein Possessiv.', q: 'Leí el informe y las conclusiones del mismo.', answer: 'Leí el informe y sus conclusiones', explain: 'Statt las conclusiones del mismo empfiehlt die Norm das einfache Possessiv: sus conclusiones.' },
    { type: 'transform', instr: 'Verbinde beide Sätze mit «lo cual».', q: 'No aprobó el examen. Eso sorprendió a sus profesores.', answer: 'No aprobó el examen, lo cual sorprendió a sus profesores', explain: 'Lo cual ersetzt eso und macht aus dem zweiten Satz einen Relativsatz, der sich auf die ganze erste Aussage bezieht.' },
    { type: 'transform', instr: 'Vermeide die Wiederholung im zweiten Teil. Benutze «hacerlo».', q: 'Prometió llamar a su madre, pero no llamó a su madre.', answer: 'Prometió llamar a su madre, pero no lo hizo', explain: 'Hacerlo steht für die ganze Handlung llamar a su madre.' },
    { type: 'translate', q: 'Er kam zu spät, was alle ärgerte.', answer: 'Llegó tarde, lo cual molestó a todos|Llegó tarde, lo que molestó a todos|Llegó tarde, lo cual enfadó a todos|Llegó tarde, lo que enfadó a todos|Llegó demasiado tarde, lo cual molestó a todos|Llegó demasiado tarde, lo que molestó a todos|Llegó demasiado tarde, lo cual enfadó a todos|Llegó demasiado tarde, lo que enfadó a todos|Llegó tarde, lo cual fastidió a todos|Llegó tarde, lo que fastidió a todos', explain: 'Das deutsche «was» meint den ganzen Satz. Dafür braucht das Spanische lo cual oder lo que, nicht nur que.' },
    { type: 'translate', q: 'Sie will die Prüfung bestehen und lernt dafür jeden Tag.', answer: 'Quiere aprobar el examen y para ello estudia todos los días|Quiere aprobar el examen y para eso estudia todos los días|Quiere aprobar el examen y para ello estudia cada día|Quiere aprobar el examen y para eso estudia cada día|Quiere aprobar el examen y estudia para ello todos los días|Quiere aprobar el examen y estudia para eso todos los días|Quiere aprobar el examen y estudia para ello cada día|Quiere aprobar el examen y estudia para eso cada día|Quiere aprobar el examen y por eso estudia todos los días|Quiere aprobar el examen y por eso estudia cada día', explain: 'Für das deutsche «dafür» gibt es kein einzelnes Wort. Man sagt para ello (formell) oder para eso.' },
    { type: 'translate', q: 'Mein Bruder ist Arzt. Er arbeitet in Sevilla. (ohne unnötiges Pronomen)', answer: 'Mi hermano es médico. Trabaja en Sevilla', explain: 'Wenn klar ist, von wem die Rede ist, bleibt das Subjekt weg. Él würde hier einen Gegensatz zu jemand anderem andeuten.' },
    { type: 'translate', q: 'Bist du müde? – Ja, das bin ich.', answer: '¿Estás cansado? Sí, lo estoy|¿Estás cansada? Sí, lo estoy', explain: 'Lo nimmt das Adjektiv wieder auf und bleibt unverändert, auch bei cansada. Das deutsche «das» wird hier nie zu eso.' },
  ],
},
{
  id: 'c2_registro',
  name: 'Los registros',
  de: 'Register sicher wechseln',
  desc: 'umgangssprachlich, neutral, formell, gehoben · Höflichkeit · Briefformeln',
  area: 'lexico',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Denselben Inhalt kannst du locker, neutral, formell oder gehoben sagen. Das nennt man <b>Register</b>. Auf C2 erkennst du das Register eines Textes sofort und wechselst es selbst, je nachdem, ob du mit Freunden redest, eine Mail an eine Behörde schreibst oder einen Vortrag hältst.</p>
<h3>Wortwahl</h3>
<table>
<thead><tr><th>umgangssprachlich</th><th>neutral</th><th>formell oder gehoben</th></tr></thead>
<tbody>
<tr><td>un montón de, (un) mogollón de</td><td>mucho, muchos</td><td>gran cantidad de, numerosos</td></tr>
<tr><td>súper caro</td><td>muy caro</td><td>sumamente caro</td></tr>
<tr><td>el curro, currar</td><td>el trabajo, trabajar</td><td>el empleo, desempeñar un cargo</td></tr>
<tr><td>vale</td><td>de acuerdo</td><td>conforme</td></tr>
<tr><td>¡qué va!, ¡anda ya!</td><td>no, no lo creo</td><td>en absoluto, en modo alguno</td></tr>
<tr><td>me mola</td><td>me gusta</td><td>me agrada, es de mi agrado</td></tr>
</tbody>
</table>
<h3>Höflich bitten und abschwächen</h3>
<ul>
<li><b>Condicional:</b> <span class="es">¿Podría decirme la hora? Me gustaría reservar una mesa.</span></li>
<li><b>Imperfecto:</b> <span class="es">Quería pedirle un favor.</span> (gemeint ist: jetzt)</li>
<li><b>Imperfecto de subjuntivo:</b> <span class="es">Quisiera hablar con la directora.</span> (sehr höflich)</li>
<li><b>Le agradecería que</b> + Imperfecto de subjuntivo: <span class="es">Le agradecería que me enviara (enviase) el contrato.</span></li>
<li><b>Unpersönlich:</b> <span class="es">Se ruega silencio. Habría que revisarlo.</span> So sprichst du niemanden direkt an.</li>
<li><b>Verkleinerung:</b> <span class="es">Espere un momentito. ¿Me das un poquito?</span> Die Bitte wirkt kleiner.</li>
</ul>
<h3>Anrede</h3>
<p><span class="es">tú, vosotros</span> sind vertraut, <span class="es">usted, ustedes</span> höflich. Zu <span class="es">usted</span> gehören die 3. Person und <span class="es">le, lo/la, su</span>: <span class="es">¿Ha recibido usted su billete? Le llamo mañana.</span> Wer mit <span class="es">usted</span> beginnt, bleibt dabei.</p>
<h3>Briefe und Mails</h3>
<ul>
<li>Formelle Anrede, danach ein <b>Doppelpunkt</b>: <span class="es">Estimado señor García: · Estimada señora López: · Estimados señores:</span></li>
<li>Vertraut: <span class="es">Hola, Marta: · Querido Luis:</span></li>
<li>Formeller Schluss: <span class="es">Atentamente, · Un cordial saludo, · Quedo a su disposición.</span></li>
<li>Vertrauter Schluss: <span class="es">Un abrazo, · Besos,</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Das deutsche „Sie" ist viel weiter verbreitet als <span class="es">usted</span>. In Spanien duzen sich Kollegen, oft auch Verkäufer und Kunden, Studierende und Dozenten. <span class="es">Usted</span> passt bei älteren Unbekannten, Kunden, Behörden und in formellen Schreiben. Typische Fehler deutscher Lerner: nach der Anrede ein Komma setzen (richtig ist der Doppelpunkt), <span class="es">Querido señor</span> schreiben (klingt zu persönlich; „Sehr geehrter" heißt <span class="es">Estimado</span>) und „Mit freundlichen Grüßen" wörtlich übersetzen. Es heißt <span class="es">Atentamente</span> oder <span class="es">Un cordial saludo</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Register nicht mischen: <span class="es">Estimado señor Gil: ¿Qué tal estás?</span> passt nicht zusammen.</li>
<li>Nach <span class="es">Le agradecería que</span> steht in gepflegter Sprache das Imperfecto de subjuntivo, nicht der Indikativ.</li>
<li>Wörter wie <span class="es">mogollón, molar, currar, tío</span> gehören nur ins lockere Gespräch unter Bekannten.</li>
</ul>
<div class="tip"><b>Tipp:</b> Leg dir für Mails zwei feste Rahmen zurecht, einen formellen und einen vertrauten. Dann musst du nur noch den Mittelteil schreiben.</div>
`,
  items: [
    { type: 'mc', q: 'Welcher Satz ist umgangssprachlich?', choices: ['Había mogollón de gente en el concierto.', 'Había mucha gente en el concierto.', 'Asistió numeroso público al concierto.'], correct: 0, explain: 'Mogollón de ist lockere Umgangssprache aus Spanien. Mucha gente ist neutral, numeroso público formell.' },
    { type: 'mc', q: 'Le agradecería que me ___ la factura lo antes posible.', choices: ['envía', 'enviara', 'enviará', 'enviaría'], correct: 1, explain: 'Nach le agradecería que steht das Imperfecto de subjuntivo. Der Hauptsatz steht im Condicional.' },
    { type: 'mc', q: 'Du schreibst einen formellen Brief an Frau Ruiz, die du nicht kennst. Welche Anrede passt?', choices: ['Estimada señora Ruiz:', 'Querida señora Ruiz:', 'Cara señora Ruiz:', 'Hola, Ruiz:'], correct: 0, explain: '«Sehr geehrte» heißt estimada. Querida klingt zu persönlich, cara gibt es als Anrede nicht. Nach der Anrede steht ein Doppelpunkt, kein Komma.' },
    { type: 'mc', q: 'Welche Schlussformel passt zu einer Mail an eine Behörde?', choices: ['Un abrazo,', 'Atentamente,', 'Besos,', 'Con saludos amistosos,'], correct: 1, explain: 'Atentamente ist die übliche formelle Schlussformel. Un abrazo und Besos sind vertraut, die wörtliche Übersetzung aus dem Deutschen gibt es nicht.' },
    { type: 'mc', q: 'Zwei Freunde reden: «—Tío, ¿es verdad que te ha tocado la lotería?\n—¡___! Ya me gustaría.» Was passt zum lockeren Ton?', choices: ['Qué va', 'En modo alguno', 'De ninguna manera, caballero'], correct: 0, explain: 'Qué va ist das umgangssprachliche «ach was, überhaupt nicht». En modo alguno ist gehoben und passt nicht zu tío.' },
    { type: 'mc', q: 'Du bist in einer Bank und kennst die Angestellte nicht. Welcher Satz ist am höflichsten?', choices: ['Quiero abrir una cuenta.', 'Ábrame una cuenta.', 'Quisiera abrir una cuenta.'], correct: 2, explain: 'Quisiera (Imperfecto de subjuntivo von querer) schwächt den Wunsch ab. Quiero wirkt direkt, der Imperativ wie ein Befehl.' },
    { type: 'mc', q: 'Welcher Text hält ein Register durch?', choices: ['Estimado señor Gil: Le escribo para solicitarle una cita.', 'Estimado señor Gil: Te escribo para pedirle una cita.', 'Estimado señor Gil: Le escribo para ver si quedamos, tío.'], correct: 0, explain: 'Zur formellen Anrede gehören usted (le) und formelle Wörter wie solicitar. Te und tío brechen das Register.' },
    { type: 'bucket', q: 'Umgangssprachlich oder formell?', buckets: ['umgangssprachlich', 'formell oder gehoben'], entries: [['un mogollón de problemas', 0], ['numerosas dificultades', 1], ['¡Anda ya!', 0], ['En modo alguno', 1], ['Me mola un montón', 0], ['Resulta sumamente grato', 1]], explain: 'Mogollón, anda ya und molar gehören ins lockere Gespräch. Numerosas, en modo alguno und sumamente grato sind formell bis gehoben.' },
    { type: 'pairs', q: 'Ordne dem lockeren oder neutralen Ausdruck den formelleren zu.', pairs: [['el curro', 'el empleo'], ['vale', 'conforme'], ['un montón de', 'gran cantidad de'], ['pero', 'no obstante'], ['súper caro', 'sumamente caro']], explain: 'Für fast jeden Alltagsausdruck gibt es eine formelle Entsprechung. In Behörden- und Geschäftstexten steht die rechte Spalte.' },
    { type: 'fill', q: 'Le agradecería que nos ___ (confirmar, usted) su asistencia antes del viernes.', answer: 'confirmara|confirmase', explain: 'Le agradecería que + Imperfecto de subjuntivo. Beide Formen, -ra und -se, sind richtig.' },
    { type: 'fill', q: 'Sehr höflich, mit dem Imperfecto de subjuntivo: «Buenos días, ___ (querer, yo) hablar con la directora, si es posible.»', answer: 'quisiera', explain: 'Quisiera ist die höflichste Form für einen Wunsch. Hier gibt es nur die -ra-Form.' },
    { type: 'fill', q: 'Höflich, mit dem Condicional: «Perdone, ¿___ (poder, usted) decirme dónde está la calle Mayor?»', answer: 'podría', explain: 'Das Condicional macht die Frage höflicher als puede. Es entspricht dem deutschen «Könnten Sie».' },
    { type: 'fill', q: 'Por favor, ___ (rellenar, usted) este formulario con letra clara.', answer: 'rellene', explain: 'Der Imperativ für usted ist die Form des Presente de subjuntivo: rellene.' },
    { type: 'fill', q: 'Se ___ (rogar) no fumar en todo el edificio.', answer: 'ruega', explain: 'Die unpersönliche Form se ruega spricht niemanden direkt an. So klingt ein Verbot höflich.' },
    { type: 'fill', q: 'Schluss einer formellen Mail: «Quedo a su ___ para cualquier aclaración.»', hint: 'Verfügung', answer: 'disposición', explain: 'Quedo a su disposición = Ich stehe Ihnen zur Verfügung. Eine feste Formel am Ende formeller Schreiben.' },
    { type: 'cloze', q: 'Estimada señora Vidal:\nLe {1} (escribir, yo) para solicitar información sobre el curso de verano. Le agradecería que me {2} (enviar) el programa. Quedo a {3} disposición.\nAtentamente,\nJulia Weber', answer: ['escribo', 'enviara|enviase', 'su'], explain: 'Formelle Mail: Anrede mit usted (le, su), Bitte mit le agradecería que + Imperfecto de subjuntivo, feste Schlussformel.' },
    { type: 'cloze', q: 'In einem Geschäft:\n—Buenos días, ¿qué {1} (desear, usted)?\n—{2} (querer, Imperfecto) ver ese abrigo del escaparate.\n—Cómo no. ¿Qué talla {3} (usar, usted)?', answer: ['desea', 'Quería', 'usa'], explain: 'Usted verlangt die 3. Person: desea, usa. Das Imperfecto quería ist eine höfliche Abschwächung von quiero.' },
    { type: 'cloze', q: 'Durchsage im Flugzeug: «Señores pasajeros: se {1} (rogar) que {2} (permanecer, ustedes) sentados hasta que el avión se {3} (detener) por completo.»', answer: ['ruega', 'permanezcan', 'haya detenido|detenga'], explain: 'Se ruega que + Subjuntivo ist eine formelle, unpersönliche Bitte. Nach hasta que mit Blick in die Zukunft steht ebenfalls der Subjuntivo.' },
    { type: 'sort', q: 'Ich wäre Ihnen dankbar, wenn Sie mir den Kostenvoranschlag per Post schicken würden.', words: ['Le agradecería', 'que', 'me enviara', 'el presupuesto', 'por correo'], answer: 'Le agradecería que me enviara el presupuesto por correo|Le agradecería que me enviara por correo el presupuesto', explain: 'Höfliche Bitte: le agradecería que + Imperfecto de subjuntivo.' },
    { type: 'sort', q: 'Ich würde gern wissen, ob noch ein Zimmer frei ist.', words: ['Quisiera', 'saber', 'si', 'queda', 'alguna habitación', 'libre'], answer: 'Quisiera saber si queda alguna habitación libre|Quisiera saber si queda libre alguna habitación', explain: 'Quisiera saber si … ist eine sehr höfliche Art zu fragen.' },
    { type: 'error', q: 'Estimado señor Ortega: Le escribo para informarte de que su pedido ya ha salido.', bad: 'informarte', answer: 'informarle', explain: 'Die Mail siezt (le escribo, su pedido). Dann muss auch das angehängte Pronomen le sein, nicht te.' },
    { type: 'error', q: 'Señora Campos, ¿puede decirme dónde ha dejado tus llaves?', bad: 'tus', answer: 'sus', explain: 'Zu usted (puede, ha dejado) gehört das Possessiv su/sus. Tus würde plötzlich duzen.' },
    { type: 'error', q: 'Le agradecería que me envía el contrato firmado antes del lunes.', bad: 'envía', answer: 'enviara|enviase|envíe', explain: 'Nach le agradecería que steht der Subjuntivo, in gepflegter Sprache das Imperfecto: enviara oder enviase.' },
    { type: 'transform', instr: 'Forme in die höfliche Anrede mit usted um.', q: '¿Puedes decirme tu nombre?', answer: '¿Puede decirme su nombre?|¿Puede usted decirme su nombre?|¿Me puede decir su nombre?|¿Podría decirme su nombre?|¿Podría usted decirme su nombre?|¿Me podría decir su nombre?', explain: 'Usted verlangt die 3. Person (puede) und das Possessiv su.' },
    { type: 'transform', instr: 'Mach die Bitte höflicher. Beginne mit «Le agradecería que».', q: 'Llámeme mañana.', answer: 'Le agradecería que me llamara mañana|Le agradecería que me llamase mañana', explain: 'Aus dem Imperativ wird ein Nebensatz im Imperfecto de subjuntivo. Das Pronomen me steht jetzt vor dem Verb.' },
    { type: 'transform', instr: 'Sag es unpersönlich. Beginne mit «Se ruega».', q: 'Por favor, no hagan ruido.', answer: 'Se ruega no hacer ruido|Se ruega que no hagan ruido', explain: 'Se ruega + Infinitiv (oder que + Subjuntivo) ist die übliche Form auf Schildern und in Durchsagen.' },
    { type: 'translate', q: 'Sehr geehrter Herr Sanz, ich schreibe Ihnen, um einen Termin zu bitten.', hint: 'Termin = la cita', answer: 'Estimado señor Sanz: Le escribo para pedirle una cita|Estimado señor Sanz: Le escribo para solicitarle una cita|Estimado señor Sanz: Le escribo para pedir una cita|Estimado señor Sanz: Le escribo para solicitar una cita|Estimado Sr. Sanz: Le escribo para pedirle una cita|Estimado Sr. Sanz: Le escribo para solicitarle una cita', explain: '«Sehr geehrter» ist estimado, nicht querido. Danach steht ein Doppelpunkt, und es geht mit usted weiter: le escribo.' },
    { type: 'translate', q: 'Könnten Sie mir bitte helfen? (eine Person)', answer: '¿Podría ayudarme, por favor?|¿Me podría ayudar, por favor?|¿Podría usted ayudarme, por favor?|Por favor, ¿podría ayudarme?|Por favor, ¿me podría ayudar?|¿Podría ayudarme?|¿Me podría ayudar?|¿Podría usted ayudarme?', explain: 'Dem deutschen «Könnten Sie» entspricht das Condicional mit usted: podría.' },
    { type: 'translate', q: 'Mit freundlichen Grüßen (am Ende eines formellen Briefs)', answer: 'Atentamente|Un cordial saludo|Reciba un cordial saludo|Cordialmente|Saludos cordiales|Le saluda atentamente|Un saludo cordial', explain: 'Die Formel wird nicht wörtlich übersetzt. Üblich sind Atentamente oder Un cordial saludo.' },
    { type: 'translate', q: 'Ich wollte Sie um einen Gefallen bitten. (eine Person)', answer: 'Quería pedirle un favor|Le quería pedir un favor|Quisiera pedirle un favor|Le quisiera pedir un favor|Querría pedirle un favor|Le querría pedir un favor', explain: 'Das Imperfecto quería schwächt die Bitte ab, genau wie das deutsche «ich wollte». Zu usted gehört le.' },
  ],
},
{
  id: 'c2_locuciones',
  name: 'Locuciones y refranes',
  de: 'Feste Wendungen und Sprichwörter',
  desc: 'meter la pata, tomar el pelo, echar una mano · Más vale tarde que nunca',
  area: 'lexico',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Feste Wendungen bedeuten etwas anderes als ihre einzelnen Wörter. Wer <span class="es">meter la pata</span> wörtlich nimmt, versteht „die Pfote hineinstecken". Gemeint ist: einen peinlichen Fehler machen. Spanier benutzen solche Wendungen ständig. Die meisten sind <b>umgangssprachlich</b>. Du musst sie verstehen, die häufigsten selbst benutzen und darfst deutsche Bilder nicht wörtlich übertragen.</p>
<h3>Wendungen nach Verben</h3>
<table>
<thead><tr><th>Verb</th><th>Wendung</th><th>Bedeutung</th></tr></thead>
<tbody>
<tr><td>ser</td><td>ser pan comido<br>ser un cero a la izquierda</td><td>kinderleicht sein<br>nichts zu sagen haben, eine Null sein</td></tr>
<tr><td>estar</td><td>estar en las nubes<br>estar hasta las narices (de)<br>estar de mala uva</td><td>mit den Gedanken woanders sein<br>die Nase voll haben (von)<br>schlecht gelaunt sein</td></tr>
<tr><td>tener</td><td>tener mala pata<br>no tener pelos en la lengua</td><td>Pech haben<br>kein Blatt vor den Mund nehmen</td></tr>
<tr><td>dar</td><td>dar en el clavo<br>dar la lata</td><td>den Nagel auf den Kopf treffen<br>auf die Nerven gehen</td></tr>
<tr><td>echar</td><td>echar una mano<br>echar en cara<br>echar de menos</td><td>helfen<br>vorwerfen<br>vermissen</td></tr>
<tr><td>poner</td><td>poner verde a alguien<br>poner pegas</td><td>über jemanden herziehen<br>Einwände haben, überall ein Problem sehen</td></tr>
<tr><td>hacer, meter, tomar</td><td>hacer la vista gorda<br>meter la pata<br>tomar el pelo a alguien</td><td>ein Auge zudrücken<br>ins Fettnäpfchen treten<br>auf den Arm nehmen</td></tr>
<tr><td>andere</td><td>costar un ojo de la cara<br>ir al grano<br>quedarse de piedra<br>salirse con la suya</td><td>ein Vermögen kosten<br>zur Sache kommen<br>sprachlos sein<br>seinen Willen durchsetzen</td></tr>
</tbody>
</table>
<h3>Grammatik der Wendungen</h3>
<ul>
<li>Nur das Verb wird gebeugt, der Rest bleibt fest: <span class="es">metí la pata, has dado en el clavo</span>.</li>
<li>Personen stehen als Pronomen: <span class="es"><b>Te</b> echo de menos. <b>Le</b> tomaron el pelo. <b>Me</b> echó en cara que no la llamara.</span></li>
<li>Bei <span class="es">salirse con la suya</span> ändert sich das Possessiv: <span class="es">me salí con la <b>mía</b>, te saliste con la <b>tuya</b></span>.</li>
<li><span class="es">estar hasta las narices de que</span> + Subjuntivo: <span class="es">Estoy hasta las narices de que llegues tarde.</span></li>
</ul>
<h3>Sprichwörter (refranes)</h3>
<ul>
<li><span class="es">Más vale tarde que nunca.</span> — Besser spät als nie.</li>
<li><span class="es">A quien madruga, Dios le ayuda.</span> — Morgenstund hat Gold im Mund.</li>
<li><span class="es">No hay mal que por bien no venga.</span> — Alles Schlechte hat auch sein Gutes.</li>
<li><span class="es">En casa del herrero, cuchillo de palo.</span> — Der Schuster hat die schlechtesten Schuhe.</li>
<li><span class="es">A caballo regalado no le mires el diente.</span> — Einem geschenkten Gaul schaut man nicht ins Maul.</li>
</ul>
<p>Oft sagt man nur die erste Hälfte: <span class="es">Ya sabes, a caballo regalado…</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Die Idee ist oft gleich, aber das Bild ist ein anderes. Deutsch „auf den Arm nehmen" ist spanisch „das Haar nehmen" (<span class="es">tomar el pelo</span>). „Ein Auge zudrücken" ist „den dicken Blick machen" (<span class="es">hacer la vista gorda</span>). „Ich drücke dir die Daumen" heißt <span class="es">cruzo los dedos</span>. Typischer Fehler: das deutsche Bild Wort für Wort übersetzen (<span class="es">te aprieto los pulgares</span>). Das versteht niemand.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">tener mala pata</span> (Pech haben) ist nicht <span class="es">meter la pata</span> (einen Fehler machen).</li>
<li><span class="es">estar en las nubes</span> heißt nicht „auf Wolke sieben schweben", sondern „nicht aufpassen".</li>
<li><span class="es">hasta las narices</span>, <span class="es">mala uva</span>, <span class="es">dar la lata</span> passen nicht in eine formelle Mail.</li>
</ul>
<div class="tip"><b>Tipp:</b> Lern jede Wendung mit einem ganzen Satz aus deinem Leben. So merkst du dir auch gleich die Pronomen.</div>
`,
  items: [
    { type: 'mc', q: 'No le hagas caso, no es verdad: te está tomando ___.', choices: ['el pelo', 'la pata', 'el brazo', 'la mano'], correct: 0, explain: 'Tomar el pelo a alguien = jemanden auf den Arm nehmen. Das deutsche Bild mit dem Arm gibt es im Spanischen nicht.' },
    { type: 'mc', q: 'Has dado en ___: eso era exactamente lo que yo quería decir.', choices: ['la cabeza', 'el clavo', 'el punto', 'la lata'], correct: 1, explain: 'Dar en el clavo = den Nagel (auf den Kopf) treffen. Im Spanischen fehlt der Kopf.' },
    { type: 'mc', q: 'Mi cuñado es fontanero, pero en su casa todos los grifos gotean. Ya se sabe: en casa del herrero, ___.', choices: ['cuchillo de palo', 'cuchara de plata', 'martillo de oro'], correct: 0, explain: 'Das Sprichwort heißt: Im Haus des Schmieds ist das Messer aus Holz. Auf Deutsch: Der Schuster hat die schlechtesten Schuhe.' },
    { type: 'mc', q: 'Estoy hasta las narices de que siempre ___ tarde a las reuniones.', choices: ['llegas', 'llegues', 'llegarás', 'llegarías'], correct: 1, explain: 'Estar hasta las narices de que drückt Ärger aus, wie estar harto de que. Danach steht der Subjuntivo.' },
    { type: 'mc', q: 'Was bedeutet «Clara no tiene pelos en la lengua»?', choices: ['Clara sagt offen, was sie denkt.', 'Clara spricht sehr wenig.', 'Clara lügt oft.'], correct: 0, explain: 'No tener pelos en la lengua = kein Blatt vor den Mund nehmen.' },
    { type: 'mc', q: 'Deine Freundin hat morgen eine Prüfung. Wie sagst du «Ich drücke dir die Daumen»?', choices: ['Te aprieto los pulgares.', 'Cruzo los dedos por ti.', 'Te doy los dedos.'], correct: 1, explain: 'Spanier kreuzen die Finger: cruzar los dedos. Die wörtliche Übersetzung des deutschen Bildes versteht niemand.' },
    { type: 'bucket', q: 'Mit ser oder mit estar?', buckets: ['ser', 'estar'], tag: 'ser-estar', entries: [['pan comido', 0], ['en las nubes', 1], ['hasta las narices', 1], ['un cero a la izquierda', 0], ['de mala uva', 1]], explain: 'Was etwas grundsätzlich ist, steht mit ser (pan comido, un cero a la izquierda). Zustände und Stimmungen stehen mit estar.' },
    { type: 'pairs', q: 'Setze die Sprichwörter zusammen.', pairs: [['Más vale tarde', 'que nunca'], ['A quien madruga,', 'Dios le ayuda'], ['No hay mal', 'que por bien no venga'], ['En casa del herrero,', 'cuchillo de palo'], ['A caballo regalado', 'no le mires el diente']], explain: 'Sprichwörter sind feste Sätze. Oft sagt man im Gespräch nur die erste Hälfte.' },
    { type: 'pairs', q: 'Ordne die deutsche Entsprechung zu.', pairs: [['meter la pata', 'ins Fettnäpfchen treten'], ['tomar el pelo', 'auf den Arm nehmen'], ['echar una mano', 'helfen'], ['ir al grano', 'zur Sache kommen'], ['poner verde a alguien', 'über jemanden herziehen']], explain: 'Die Idee ist dieselbe, das Bild ein anderes. Deshalb musst du die Wendungen als Ganzes lernen.' },
    { type: 'fill', q: 'Ayer ___ la pata: le pregunté a Marta por su novio y resulta que lo han dejado hace una semana.', answer: 'metí', explain: 'Meter la pata = einen peinlichen Fehler machen. Nur das Verb wird gebeugt: metí.' },
    { type: 'fill', q: 'Desde que vivo en Hamburgo, ___ mucho de menos el sol de Andalucía.', answer: 'echo', explain: 'Echar de menos = vermissen. Das Verb steht in der 1. Person: echo de menos.' },
    { type: 'fill', q: 'Este coche es precioso, pero me ha costado un ___ de la cara.', answer: 'ojo', explain: 'Costar un ojo de la cara = ein Vermögen kosten, wörtlich: ein Auge aus dem Gesicht.' },
    { type: 'fill', q: 'Cuando me dijo que dejaba el trabajo para irse a vivir a Japón, me ___ de piedra.', answer: 'quedé', explain: 'Quedarse de piedra = sprachlos sein, wörtlich: zu Stein werden. Das Verb ist reflexiv: me quedé.' },
    { type: 'fill', q: 'Al final Lucía se salió con la ___: iremos a la playa, como ella quería desde el principio.', answer: 'suya', explain: 'Salirse con la suya = seinen Willen durchsetzen. Das Possessiv richtet sich nach der Person: ella → la suya.' },
    { type: 'fill', q: 'Tengo poco tiempo, así que voy a ir al ___: necesito que me prestes quinientos euros.', answer: 'grano', explain: 'Ir al grano = ohne Umwege zur Sache kommen.' },
    { type: 'cloze', q: '—¿Qué te pasa? Estás de mala {1}.\n—Es que mi jefe me ha echado en {2} que llegué tarde, ¡una sola vez en todo el año!\n—No te lo tomes así. ¿Y al final entregaste el informe?\n—Sí, ayer, con una semana de retraso. Más vale tarde que {3}, ¿no?', answer: ['uva', 'cara', 'nunca'], explain: 'Estar de mala uva = schlecht gelaunt sein. Echar en cara = vorwerfen. Más vale tarde que nunca = besser spät als nie.' },
    { type: 'cloze', q: 'Mi hermano siempre está en las {1}: ayer volvió a {2} la pata y llamó a su novia por el nombre de su ex. Y encima luego perdió el móvil. ¡Qué mala {3} tiene el pobre!', answer: ['nubes', 'meter', 'pata'], explain: 'Estar en las nubes = nicht aufpassen. Meter la pata = einen peinlichen Fehler machen. Tener mala pata = Pech haben.' },
    { type: 'cloze', q: 'Mis vecinos me dan la {1} todas las noches con su música. Estoy hasta las {2}. Y el casero, que lo sabe perfectamente, hace la vista {3}.', answer: ['lata', 'narices', 'gorda'], explain: 'Dar la lata = auf die Nerven gehen. Estar hasta las narices = die Nase voll haben. Hacer la vista gorda = ein Auge zudrücken.' },
    { type: 'sort', q: 'Mein Chef hat immer an allem etwas auszusetzen.', words: ['Mi jefe', 'siempre', 'pone', 'pegas', 'a todo'], answer: 'Mi jefe siempre pone pegas a todo|Mi jefe pone siempre pegas a todo|Siempre pone pegas a todo mi jefe|Mi jefe pone pegas a todo siempre', explain: 'Poner pegas a algo = an etwas etwas auszusetzen haben.' },
    { type: 'sort', q: 'Sprichwort: Morgenstund hat Gold im Mund.', words: ['A quien', 'madruga,', 'Dios', 'le', 'ayuda'], answer: 'A quien madruga, Dios le ayuda', explain: 'Wörtlich: Wer früh aufsteht, dem hilft Gott. Das Sprichwort hat eine feste Reihenfolge.' },
    { type: 'error', q: 'Mi hermana no tiene pelos en la boca: siempre dice lo que piensa.', bad: 'boca', answer: 'lengua', explain: 'Die Wendung heißt no tener pelos en la lengua. Feste Wendungen lassen kein anderes Wort zu.' },
    { type: 'error', q: 'No te preocupes, aprobar ese examen será pan comer.', bad: 'comer', answer: 'comido', explain: 'Ser pan comido, wörtlich: schon gegessenes Brot sein. Gemeint ist: ganz leicht sein.' },
    { type: 'error', q: 'Últimamente Pablo es en las nubes y no se entera de nada.', bad: 'es', answer: 'está', tag: 'ser-estar', explain: 'Die Wendung beschreibt einen Zustand und steht mit estar: estar en las nubes.' },
    { type: 'transform', instr: 'Ersetze «ayudar» durch die Wendung mit «echar».', q: '¿Me ayudas con las maletas?', answer: '¿Me echas una mano con las maletas?', explain: 'Echar una mano a alguien = jemandem helfen, wörtlich: eine Hand werfen.' },
    { type: 'transform', instr: 'Sag es mit der Wendung «costar un ojo de la cara». Behalte die Zeit bei.', q: 'El piso fue carísimo.', answer: 'El piso costó un ojo de la cara|El piso me costó un ojo de la cara|El piso nos costó un ojo de la cara|El piso les costó un ojo de la cara|El piso le costó un ojo de la cara', explain: 'Costar un ojo de la cara = sehr teuer sein. Nur costar wird gebeugt.' },
    { type: 'transform', instr: 'Setze den Satz in die 1. Person Singular (yo).', q: 'Al final se salió con la suya.', answer: 'Al final me salí con la mía|Al final yo me salí con la mía', explain: 'Bei salirse con la suya ändern sich Verb, Reflexivpronomen und Possessiv: me salí con la mía.' },
    { type: 'translate', q: 'Ich vermisse dich.', answer: 'Te echo de menos|Te extraño|Yo te echo de menos', explain: 'Vermissen heißt in Spanien echar de menos (in Amerika meist extrañar). Die Person steht als Pronomen davor.' },
    { type: 'translate', q: 'Nimm mich nicht auf den Arm!', answer: '¡No me tomes el pelo!|No me toméis el pelo|No me tome el pelo|No me tomen el pelo', explain: 'Auf den Arm nehmen = tomar el pelo. Das deutsche Bild lässt sich nicht wörtlich übertragen.' },
    { type: 'translate', q: 'Besser spät als nie.', answer: 'Más vale tarde que nunca', explain: 'Das Sprichwort beginnt mit más vale (es ist mehr wert), nicht mit mejor.' },
    { type: 'translate', q: 'Ich habe die Nase voll von diesem Lärm.', answer: 'Estoy hasta las narices de este ruido|Estoy hasta las narices de ese ruido|Estoy harto de este ruido|Estoy harta de este ruido|Estoy hasta la coronilla de este ruido|Estoy hasta el gorro de este ruido', explain: 'Hier passt das Bild fast: estar hasta las narices de algo, wörtlich: bis zu den Nasenlöchern.' },
  ],
},
{
  id: 'c2_formacion_palabras',
  name: 'Formación de palabras',
  de: 'Wortbildung und Bewertungssuffixe',
  desc: 'des-, in-, re- · -ble, -dizo, -azo · casita, casona, casucha · sacacorchos',
  area: 'lexico',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wer die Bausteine kennt, versteht Wörter, die er nie gelernt hat, und kann selbst neue bilden. Dazu kommen im Spanischen die <b>Bewertungssuffixe</b>: Mit einer Endung zeigst du, ob du etwas klein, lieb, riesig oder schäbig findest.</p>
<h3>Vorsilben (Präfixe)</h3>
<table>
<thead><tr><th>Präfix</th><th>Bedeutung</th><th>Beispiele</th></tr></thead>
<tbody>
<tr><td>des-</td><td>Gegenteil, rückgängig machen</td><td>desordenado, deshacer</td></tr>
<tr><td>in-, im-, i-</td><td>nicht</td><td>incapaz, imposible, ilegal, irreal</td></tr>
<tr><td>re-</td><td>noch einmal</td><td>releer, rehacer</td></tr>
<tr><td>sobre-, sub-</td><td>über, zu viel / unter, zu wenig</td><td>sobrevalorar, subestimar, subrayar</td></tr>
<tr><td>ante-, pos(t)-</td><td>vor / nach</td><td>anteayer, posguerra, posponer</td></tr>
<tr><td>contra-, entre-</td><td>gegen / zwischen, halb</td><td>contradecir, entreabrir</td></tr>
<tr><td>super-, requete-</td><td>sehr (umgangssprachlich)</td><td>superfácil, requetebueno</td></tr>
</tbody>
</table>
<p><span class="es">in-</span> wird vor p und b zu <span class="es">im-</span>, vor l zu <span class="es">i-</span>, vor r zu <span class="es">ir-</span>: <span class="es">impaciente, ilógico, irresponsable</span>.</p>
<h3>Nachsilben (Suffixe)</h3>
<ul>
<li><b>-ble</b> „kann man": <span class="es">lavable, comprensible</span> · <b>-dizo</b> „neigt dazu": <span class="es">resbaladizo, olvidadizo</span> · <b>-oso</b> „voll von": <span class="es">ruidoso, lluvioso</span></li>
<li><b>-ista, -ismo</b>: <span class="es">periodista, periodismo, optimista</span> · <b>-ero, -ería</b>: <span class="es">panadero, panadería, cenicero</span></li>
<li>Eigenschaft: <b>-ez, -eza</b> <span class="es">rapidez, belleza</span> · <b>-dad</b> <span class="es">bondad</span> · <b>-ura</b> <span class="es">dulzura</span></li>
<li><b>-azo</b> und <b>-ada</b> für einen Schlag oder Stoß: <span class="es">portazo, codazo, martillazo, patada</span></li>
</ul>
<h3>Bewertungssuffixe</h3>
<table>
<thead><tr><th>Endung</th><th>Wirkung</th><th>Beispiele</th></tr></thead>
<tbody>
<tr><td>-ito, -illo, -ico, -ín</td><td>klein, lieb, abschwächend, auch ironisch</td><td>casita, un momentito, chiquillo, pequeñín</td></tr>
<tr><td>-ón, -azo, -ote</td><td>groß, beeindruckend</td><td>casona, cochazo, grandote</td></tr>
<tr><td>-ucho, -uzo, -aco, -ejo</td><td>abwertend</td><td>casucha, gentuza, libraco, tipejo</td></tr>
<tr><td>-ete</td><td>scherzhaft, vertraut</td><td>amiguete, regordete</td></tr>
</tbody>
</table>
<p>Manche Formen sind längst eigene Wörter: <span class="es">bolsillo</span> (Hosentasche), <span class="es">ventanilla</span> (Schalter, Autofenster), <span class="es">sillón</span> (Sessel), <span class="es">tazón</span> (Schale), <span class="es">pañuelo</span> (Taschentuch).</p>
<h3>Zwei Formen, ein Ursprung</h3>
<p>Viele Substantive haben ein Adjektiv, das direkt aus dem Lateinischen kommt und anders aussieht: <span class="es">leche → lácteo, ojo → ocular, hijo → filial, noche → nocturno, agua → acuático</span>. Ebenso <span class="es">hecho</span> und <span class="es">factor</span>: beide von lateinisch <i>facere</i>.</p>
<h3>Zusammensetzungen</h3>
<p>Verb + Substantiv im Plural: <span class="es">el sacacorchos, el abrelatas, el paraguas</span> (immer männlich, Plural gleich). Dazu <span class="es">pelirrojo</span> (rothaarig), <span class="es">agridulce</span> (süßsauer), <span class="es">hispanohablante</span> (spanischsprachig).</p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche setzt Substantive frei zusammen: Zahnbürste, Flaschenöffner. Das Spanische nimmt meistens <span class="es">de</span> (<span class="es">cepillo de dientes</span>) oder Verb + Substantiv (<span class="es">abrebotellas</span>). Zweitens: Das deutsche „un-" hat kein festes Gegenstück. „Unmöglich" ist <span class="es">imposible</span>, „unordentlich" aber <span class="es">desordenado</span>. Typische Fehler: <span class="es">inposible, inordenado</span>. Drittens: Das Deutsche hat nur „-chen" und „-lein". Die spanischen Endungen sagen viel mehr über das Gefühl des Sprechers als über die Größe.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Schreibung: <span class="es">poco → poquito, cerca → cerquita</span>. Wörter auf -e, -n, -r bekommen <span class="es">-cito</span>: <span class="es">cafecito, jovencito</span>.</li>
<li><span class="es">-ón</span> macht aus weiblichen Wörtern oft männliche: <span class="es">la silla → el sillón, la taza → el tazón</span>.</li>
<li>Nach einem Präfix wird r zwischen Vokalen zu rr: <span class="es">irreal, pelirrojo</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Ein Diminutiv kann auch spotten: <span class="es">¡Menuda semanita!</span> heißt „Was für eine furchtbare Woche!". Achte auf den Ton.</div>
`,
  items: [
    { type: 'mc', q: 'Was ist das Gegenteil von «legal»?', choices: ['inlegal', 'ilegal', 'deslegal', 'imlegal'], correct: 1, explain: 'Vor l wird das Präfix in- zu i-: ilegal, ilógico, ilimitado.' },
    { type: 'mc', q: 'Welches Wort ist abwertend? «Vive en una ___ sin luz ni agua corriente.»', choices: ['casita', 'casona', 'casucha'], correct: 2, explain: 'Die Endung -ucha wertet ab: una casucha ist eine schäbige Hütte. Casita ist klein und nett, casona groß und herrschaftlich.' },
    { type: 'mc', q: '¡Menudo ___ se ha comprado tu jefe! Debe de costar una fortuna.', choices: ['cochecito', 'cochazo', 'cochucho'], correct: 1, explain: 'Die Endung -azo kann Bewunderung ausdrücken: un cochazo ist ein tolles, großes Auto.' },
    { type: 'mc', q: 'Was ist ein «bolsillo»?', choices: ['eine Tasche an der Kleidung', 'eine kleine Handtasche', 'ein Geldbeutel'], correct: 0, explain: 'Bolsillo war einmal die Verkleinerung von bolso, ist aber längst ein eigenes Wort: die Hosen- oder Jackentasche.' },
    { type: 'mc', q: 'El médico me ha recetado unas gotas para una infección ___.', choices: ['ojosa', 'ocular', 'ojal'], correct: 1, explain: 'Das Adjektiv zu ojo kommt direkt aus dem Lateinischen: ocular. El ojal ist das Knopfloch.' },
    { type: 'mc', q: '«—¿Qué tal en el trabajo?\n—¡Menuda semanita llevo!» Was meint die Sprecherin?', choices: ['Die Woche war kurz.', 'Die Woche war angenehm.', 'Die Woche war furchtbar anstrengend.'], correct: 2, explain: 'Der Diminutiv ist hier ironisch. Zusammen mit menuda bedeutet semanita: eine schlimme Woche.' },
    { type: 'bucket', q: 'Welche Form des Präfixes braucht das Gegenteil?', buckets: ['in-', 'im-', 'i- / ir-'], entries: [['capaz', 0], ['posible', 1], ['lógico', 2], ['responsable', 2], ['útil', 0], ['paciente', 1]], explain: 'Vor p und b steht im-, vor l steht i-, vor r steht ir-. Sonst bleibt in-: incapaz, inútil.' },
    { type: 'bucket', q: 'Was drückt die Endung aus?', buckets: ['klein oder lieb', 'groß', 'abwertend'], entries: [['abuelita', 0], ['grandote', 1], ['tipejo', 2], ['hombretón', 1], ['gentuza', 2], ['pequeñín', 0]], explain: '-ita und -ín verkleinern oder klingen liebevoll. -ote und -ón vergrößern. -ejo und -uza werten ab.' },
    { type: 'pairs', q: 'Ordne dem Substantiv das gelehrte Adjektiv zu.', pairs: [['la leche', 'lácteo'], ['el ojo', 'ocular'], ['el hijo', 'filial'], ['la noche', 'nocturno'], ['el agua', 'acuático']], explain: 'Das Substantiv hat sich im Lauf der Jahrhunderte verändert. Das Adjektiv wurde später direkt aus dem Lateinischen übernommen.' },
    { type: 'fill', q: 'Acaban de fregar: el suelo está mojado y muy ___ (resbalar). Ten cuidado.', answer: 'resbaladizo', explain: 'Die Endung -dizo bedeutet «neigt dazu»: resbaladizo = rutschig.' },
    { type: 'fill', q: 'Marta es una persona muy ___ (olvidar): siempre se deja las llaves en casa.', answer: 'olvidadiza', explain: 'Olvidadizo = vergesslich. Das Adjektiv richtet sich nach persona, also olvidadiza.' },
    { type: 'fill', q: 'Tienes que ___ (hacer, mit Präfix: noch einmal) el ejercicio; está lleno de errores.', answer: 'rehacer', explain: 'Das Präfix re- bedeutet «noch einmal»: rehacer = neu machen.' },
    { type: 'fill', q: 'Esta chaqueta es ___ (lavar): puedes meterla en la lavadora sin problema.', answer: 'lavable', explain: 'Die Endung -ble bedeutet «kann man»: lavable = waschbar.' },
    { type: 'fill', q: 'Me dio un ___ (codo) para que me callara de una vez.', answer: 'codazo', explain: 'Die Endung -azo bezeichnet einen Schlag oder Stoß mit etwas: codazo = Stoß mit dem Ellbogen.' },
    { type: 'fill', q: 'Espérame un ___ (poco, mit Verkleinerung), que ya casi he terminado.', answer: 'poquito|poquitín', explain: 'Vor -ito wird c zu qu, damit der Laut bleibt: poco → poquito.' },
    { type: 'cloze', q: 'Mi abuela vive en una {1} (casa: groß und alt) en el campo. Junto a la chimenea tiene un {2} (silla: groß und bequem), y siempre me prepara un {3} (taza: groß) de chocolate.', answer: ['casona', 'sillón', 'tazón'], explain: 'Die Endung -ón/-ona vergrößert. Sillón und tazón sind eigene Wörter geworden und männlich.' },
    { type: 'cloze', q: 'Bilde jeweils das Gegenteil.\nMi hermano es muy {1} (ordenado): su cuarto es un caos. Además es {2} (paciente) y bastante {3} (responsable).', answer: ['desordenado', 'impaciente', 'irresponsable'], explain: 'Ordenado bildet das Gegenteil mit des-. Vor p steht im-, vor r steht ir- mit doppeltem r.' },
    { type: 'cloze', q: 'Bilde zusammengesetzte Wörter.\nPara abrir la botella de vino necesito un {1} (sacar + corchos). Para la lata, un {2} (abrir + latas). Y si llueve, llévate el {3} (parar + aguas).', answer: ['sacacorchos', 'abrelatas', 'paraguas'], explain: 'Verb in der 3. Person + Substantiv im Plural. Diese Wörter sind männlich und im Plural gleich.' },
    { type: 'sort', q: 'Was für eine (furchtbare) Nacht uns die Nachbarn beschert haben!', words: ['¡Vaya', 'nochecita', 'nos', 'han dado', 'los vecinos!'], answer: '¡Vaya nochecita nos han dado los vecinos!', explain: 'Der Diminutiv nochecita ist ironisch gemeint. Nach vaya + Substantiv folgt das Verb, das Subjekt steht am Ende.' },
    { type: 'error', q: 'Es inposible terminar todo el trabajo antes del viernes.', bad: 'inposible', answer: 'imposible', tag: 'ortografia', explain: 'Vor p wird in- zu im-: imposible.' },
    { type: 'error', q: 'Desde la mudanza mi habitación está muy inordenada.', bad: 'inordenada', answer: 'desordenada', explain: 'Das Gegenteil von ordenado wird mit des- gebildet. Das deutsche «un-» ist nicht immer in-.' },
    { type: 'error', q: '¿Me pasas la sacacorchos, por favor?', bad: 'la', answer: 'el', tag: 'articulo', explain: 'Zusammensetzungen aus Verb + Substantiv sind männlich: el sacacorchos.' },
    { type: 'error', q: 'Después de comer nos tomamos un cafito en la terraza.', bad: 'cafito', answer: 'cafecito|cafelito|cafetito', explain: 'Wörter, die auf betonten Vokal oder -e enden, bekommen -cito: café → cafecito (in Spanien auch cafelito).' },
    { type: 'transform', instr: 'Sag das Gegenteil. Benutze das passende Präfix.', q: 'Es legal aparcar aquí.', answer: 'Es ilegal aparcar aquí', explain: 'Vor l wird in- zu i-: ilegal.' },
    { type: 'transform', instr: 'Ersetze «un golpe con el martillo» durch ein Wort auf -azo.', q: 'Le dio un golpe con el martillo.', answer: 'Le dio un martillazo', explain: 'Martillo + -azo = martillazo, ein Schlag mit dem Hammer.' },
    { type: 'transform', instr: 'Ersetze «que se puede comprender» durch ein Adjektiv auf -ble.', q: 'Es un error que se puede comprender.', answer: 'Es un error comprensible', explain: 'Comprender → comprensible. Bei manchen Verben ändert sich der Stamm (comprens-).' },
    { type: 'translate', q: 'Das ist illegal und unverantwortlich.', answer: 'Eso es ilegal e irresponsable|Es ilegal e irresponsable|Esto es ilegal e irresponsable', explain: 'Vor l heißt das Präfix i-, vor r heißt es ir-. Und vor einem i-Laut wird y zu e.' },
    { type: 'translate', q: 'Ich brauche einen Flaschenöffner.', answer: 'Necesito un abrebotellas|Me hace falta un abrebotellas|Necesito un abridor|Yo necesito un abrebotellas', explain: 'Aus dem deutschen Kompositum wird Verb + Substantiv im Plural: abre + botellas.' },
    { type: 'translate', q: 'Wo ist meine Zahnbürste?', answer: '¿Dónde está mi cepillo de dientes?', explain: 'Die meisten deutschen Zusammensetzungen werden im Spanischen mit de aufgelöst: cepillo de dientes.' },
    { type: 'translate', q: 'Er knallte die Tür zu.', hint: 'mit einem Wort auf -azo', answer: 'Dio un portazo|Cerró la puerta de un portazo|Cerró de un portazo|Pegó un portazo|Él dio un portazo', explain: 'Puerta + -azo = portazo. Dar un portazo = die Tür zuknallen.' },
  ],
},
{
  id: 'c2_dudas_normativas',
  name: 'Dudas normativas',
  de: 'Zweifelsfälle der Norm',
  desc: 'había muchas personas, detrás de mí, cuanto más, anduve, callaos',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Auch Muttersprachler sind bei manchen Formen unsicher. Die Sprachakademien (RAE und ihre Partner in Amerika) empfehlen für gepflegte Sprache bestimmte Formen. Daneben gibt es Formen, die man täglich hört, die aber als <b>nicht normgerecht</b> gelten. Auf C2 kennst du beides: Was sagt die Norm, und was hörst du auf der Straße?</p>
<h3>Die häufigsten Fälle</h3>
<table>
<thead><tr><th>Das hört man</th><th>Das empfiehlt die Norm</th></tr></thead>
<tbody>
<tr><td>Habían muchas personas. Hubieron problemas.</td><td><b>Había</b> muchas personas. <b>Hubo</b> problemas.</td></tr>
<tr><td>detrás mío, delante suya, cerca tuyo</td><td>detrás <b>de mí</b>, delante <b>de ella</b>, cerca <b>de ti</b></td></tr>
<tr><td>en base a los datos</td><td><b>con base en</b> los datos, según los datos</td></tr>
<tr><td>en relación a</td><td><b>en relación con</b> / <b>con relación a</b></td></tr>
<tr><td>contra más lo pienso…</td><td><b>cuanto</b> más lo pienso…</td></tr>
<tr><td>Por último, decir que…</td><td>Por último, <b>quiero decir</b> que…</td></tr>
<tr><td>la primer vez, veintiún personas</td><td>la <b>primera</b> vez, <b>veintiuna</b> personas</td></tr>
<tr><td>andé, haiga, dijistes</td><td><b>anduve, haya, dijiste</b></td></tr>
<tr><td>¡Callaros! ¡Sentaros!</td><td>¡<b>Callaos</b>! ¡<b>Sentaos</b>!</td></tr>
</tbody>
</table>
<h3>Was dahintersteckt</h3>
<ul>
<li><b>haber</b> im Sinn von „es gibt" hat kein Subjekt. Es bleibt in allen Zeiten in der Einzahl: <span class="es">hay, había, hubo, habrá, ha habido</span>.</li>
<li>Nach Ortsadverbien steht <span class="es">de</span> + Pronomen, kein Possessiv. Das Possessiv gehört zu Substantiven (<span class="es">al lado mío</span> geht, weil <span class="es">lado</span> ein Substantiv ist).</li>
<li>Imperativ für vosotros mit <span class="es">os</span>: Das -d fällt weg (<span class="es">callad + os → callaos</span>). Bei <span class="es">ir</span> heißt es <span class="es">idos</span>; das übliche <span class="es">iros</span> lässt die Akademie inzwischen auch zu.</li>
<li><span class="es">el agua</span>: Der Artikel <span class="es">el</span> steht nur wegen des betonten a-. Das Wort bleibt weiblich: <span class="es">el agua fría, mucha hambre, esta agua</span>.</li>
<li><span class="es">deber</span> + Infinitiv ist Pflicht, <span class="es">deber de</span> + Infinitiv Vermutung: <span class="es">Debes llamarla.</span> / <span class="es">Debe de estar en casa.</span> Bei der Vermutung darf das <span class="es">de</span> fehlen. Bei der Pflicht gilt <span class="es">deber de</span> als nicht normgerecht.</li>
<li><span class="es">se los dije (a ellos)</span> ist in Amerika auch in gepflegter Sprache verbreitet. Im europäischen Standard: <span class="es">se lo dije</span>.</li>
</ul>
<h3>Einzahl oder Mehrzahl?</h3>
<p>Nach <span class="es">la mayoría de, un grupo de, el 20 % de</span> + Plural sind beide Formen normgerecht: <span class="es">La mayoría de los alumnos <b>vino / vinieron</b>.</span> Ohne Ergänzung steht die Einzahl: <span class="es">La mayoría vino.</span> Mit <span class="es">ser</span> + Substantiv oder Adjektiv im Plural steht die Mehrzahl: <span class="es">La mayoría de los alumnos <b>son</b> extranjeros.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Bei <span class="es">haber</span> hilft dir das Deutsche: „Es <b>gab</b> viele Leute" steht auch in der Einzahl, genau wie <span class="es">había mucha gente, había muchas personas</span>. Andere Fehler kommen direkt aus dem Deutschen: Weil es <span class="es">el agua</span> heißt, halten Lerner das Wort für männlich und sagen <span class="es">el agua frío</span>. „Einundzwanzig" hat keine weibliche Form, im Spanischen aber schon: <span class="es">veintiuna personas</span>. Und „müssen" steht im Deutschen für Pflicht und Vermutung. Im Spanischen trennst du am besten: <span class="es">deber</span> und <span class="es">deber de</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Die 2. Person im Indefinido hat nie ein -s: <span class="es">dijiste, viniste, hablaste</span>.</li>
<li><span class="es">primer</span> und <span class="es">tercer</span> stehen nur vor männlichen Substantiven: <span class="es">el primer día</span>, aber <span class="es">la primera vez</span>.</li>
<li><span class="es">a nivel de</span> passt nur, wenn es wirklich um eine Ebene geht (<span class="es">a nivel nacional</span>), nicht als Ersatz für „in Bezug auf".</li>
</ul>
<div class="tip"><b>Tipp:</b> Nicht normgerecht heißt nicht, dass niemand so spricht. Verstehen sollst du alles. In Prüfungen, Mails und Texten schreibst du die Form der Norm.</div>
`,
  items: [
    { type: 'mc', q: 'El niño se escondió detrás ___ para que su madre no lo viera.', choices: ['mío', 'de mí', 'de yo', 'mía'], correct: 1, explain: 'Nach einem Ortsadverb wie detrás steht de + Pronomen: detrás de mí. Detrás mío hört man oft, es gilt aber als nicht normgerecht.' },
    { type: 'mc', q: 'La mayoría de los estudiantes de este curso ___ extranjeros.', choices: ['es', 'son', 'está'], correct: 1, explain: 'Mit ser und einem Substantiv oder Adjektiv im Plural (extranjeros) steht das Verb in der Mehrzahl.' },
    { type: 'mc', q: 'Du vermutest nur: «Lucía no contesta al teléfono; ___ estar durmiendo.»', choices: ['debe de', 'debe que', 'ha de que'], correct: 0, explain: 'Deber de + Infinitiv drückt eine Vermutung aus. Deber ohne de ist in erster Linie die Pflicht.' },
    { type: 'mc', q: 'Eine Lehrerin in Madrid zu ihrer lauten Klasse: «Niños, ¡___ de una vez!» Welche Form ist normgerecht?', choices: ['callaros', 'callaos', 'callados', 'callarse'], correct: 1, explain: 'Imperativ für vosotros + os: Das -d fällt weg, callad + os = callaos. Callaros ist umgangssprachlich verbreitet, aber nicht normgerecht.' },
    { type: 'mc', q: 'Es la ___ vez que visito Sevilla, y me ha encantado.', choices: ['primer', 'primero', 'primera'], correct: 2, explain: 'Die kurze Form primer steht nur vor männlichen Substantiven. Vez ist weiblich: la primera vez.' },
    { type: 'mc', q: 'Welche Fassung empfiehlt die Norm für eine Rede?', choices: ['Por último, decir que estamos muy agradecidos.', 'Por último, quiero decir que estamos muy agradecidos.', 'Por último, diciendo que estamos muy agradecidos.'], correct: 1, explain: 'Ein Infinitiv allein kann kein Hauptverb sein. Die Norm verlangt ein gebeugtes Verb: quiero decir, hay que decir, me gustaría decir.' },
    { type: 'bucket', q: 'Normgerecht oder nicht?', buckets: ['normgerecht', 'verbreitet, aber nicht normgerecht'], entries: [['ayer anduve mucho', 0], ['ayer andé mucho', 1], ['ojalá haya suerte', 0], ['ojalá haiga suerte', 1], ['¿qué dijiste?', 0], ['¿qué dijistes?', 1]], explain: 'Andar ist im Indefinido unregelmäßig (anduve). Der Subjuntivo von haber ist haya. Die 2. Person im Indefinido endet nie auf -s.' },
    { type: 'bucket', q: 'Was empfiehlt die Norm für gepflegte Sprache?', buckets: ['normgerecht', 'verbreitet, aber nicht normgerecht'], entries: [['delante de ella', 0], ['delante suya', 1], ['con base en los datos', 0], ['en base a los datos', 1], ['cuanto más leo', 0], ['contra más leo', 1]], explain: 'Nach Ortsadverbien steht de + Pronomen. Statt en base a empfiehlt die Norm con base en, statt contra más immer cuanto más.' },
    { type: 'pairs', q: 'Ordne der verbreiteten Form die normgerechte zu.', pairs: [['hubieron fiestas', 'hubo fiestas'], ['veintiún personas', 'veintiuna personas'], ['¡sentaros!', '¡sentaos!'], ['la tercer planta', 'la tercera planta'], ['cerca mío', 'cerca de mí']], explain: 'Links steht, was man oft hört. Rechts steht, was die Akademien für gepflegte Sprache empfehlen.' },
    { type: 'fill', q: 'El año pasado ___ (haber) más de veinte accidentes graves en esta carretera.', answer: 'hubo', explain: 'Haber im Sinn von «es gab» bleibt in der Einzahl, auch wenn danach ein Plural steht: hubo accidentes.' },
    { type: 'fill', q: 'Ayer ___ (andar, nosotros) más de quince kilómetros por la sierra.', answer: 'anduvimos', explain: 'Andar hat im Indefinido den Stamm anduv-: anduve, anduviste, anduvo, anduvimos.' },
    { type: 'fill', q: 'No creo que ___ (haber) nadie en la oficina a estas horas.', answer: 'haya', explain: 'Der Presente de subjuntivo von haber ist haya. Die Form haiga ist nicht normgerecht.' },
    { type: 'fill', q: 'En la sala había exactamente ___ (21, als Wort) personas.', answer: 'veintiuna', explain: 'Veintiuno richtet sich nach dem Substantiv. Vor einem weiblichen Wort heißt es veintiuna.' },
    { type: 'fill', q: 'Tengo ___ (mucho) hambre; ¿comemos ya?', answer: 'mucha', explain: 'Hambre ist weiblich, auch wenn es el hambre heißt. Deshalb mucha hambre.' },
    { type: 'fill', q: 'Ponte delante de ___ (yo) para que salgas bien en la foto.', answer: 'mí', explain: 'Nach delante de steht das betonte Pronomen: delante de mí. Die Form delante mío gilt als nicht normgerecht.' },
    { type: 'cloze', q: 'En la manifestación del sábado {1} (haber, Indefinido) miles de personas. La mayoría {2} (llegar, Indefinido) en autobús, y {3} (haber, Imperfecto) pancartas por todas partes.', answer: ['hubo', 'llegó', 'había'], explain: 'Unpersönliches haber bleibt in der Einzahl: hubo, había. La mayoría ohne Ergänzung verlangt ebenfalls die Einzahl: llegó.' },
    { type: 'cloze', q: '—¿Dónde está Luis?\n—No lo sé; {1} (deber) de estar en el gimnasio.\n—Pues {2} (deber, nosotros) llamarlo ya: son las nueve y el tren sale a las diez.\n—Sí. {3} más tarde salgamos, peor.', answer: ['debe', 'debemos|deberíamos', 'Cuanto|Mientras'], explain: 'Deber de = Vermutung, deber ohne de = Pflicht. Je … desto heißt cuanto más … (peor), nicht contra más.' },
    { type: 'cloze', q: 'Ein Vater in Sevilla zu seinen Kindern im Auto (normgerechte Formen):\n«Niños, {1} (sentarse) bien, {2} (callarse) un momento y {3} (ponerse) el cinturón.»', answer: ['sentaos', 'callaos', 'poneos'], explain: 'Imperativ für vosotros + os: Das -d fällt weg. Sentad + os = sentaos, callad + os = callaos, poned + os = poneos.' },
    { type: 'sort', q: 'Der Hund setzte sich hinter mich.', words: ['El perro', 'se sentó', 'detrás', 'de', 'mí'], answer: 'El perro se sentó detrás de mí', explain: 'Nach detrás steht de + Pronomen: detrás de mí.' },
    { type: 'error', q: 'En la rueda de prensa habían muchos periodistas extranjeros.', bad: 'habían', answer: 'había', explain: 'Haber im Sinn von «es gab» hat kein Subjekt und bleibt in der Einzahl: había muchos periodistas.' },
    { type: 'error', q: 'Ayer andé dos horas por el centro buscando un regalo para mi madre.', bad: 'andé', answer: 'anduve', explain: 'Andar ist im Indefinido unregelmäßig: anduve. Die Form andé ist verbreitet, aber nicht normgerecht.' },
    { type: 'error', q: 'El agua de la piscina estaba demasiado frío para bañarse.', bad: 'frío', answer: 'fría', tag: 'sustantivo-adjetivo', explain: 'Agua ist weiblich. Der Artikel el steht nur wegen des betonten a-. Das Adjektiv bleibt weiblich: fría.' },
    { type: 'error', q: '¿Ya le dijistes a tu madre que hoy llegas tarde?', bad: 'dijistes', answer: 'dijiste', tag: 'verbo', explain: 'Die 2. Person Singular im Indefinido hat kein -s am Ende: dijiste.' },
    { type: 'transform', instr: 'Forme in die normgerechte Form um.', q: 'Mi casa está cerca tuyo.', answer: 'Mi casa está cerca de ti', explain: 'Nach dem Adverb cerca steht de + Pronomen, kein Possessiv: cerca de ti.' },
    { type: 'transform', instr: 'Forme normgerecht um. Benutze «con base en».', q: 'En base a los datos, la situación mejora.', answer: 'Con base en los datos, la situación mejora', explain: 'Statt en base a empfiehlt die Norm con base en (oder según, basándose en).' },
    { type: 'transform', instr: 'Setze den Satz ins Imperfecto.', q: 'Hay muchos problemas.', answer: 'Había muchos problemas', explain: 'Hay wird im Imperfecto zu había, immer in der Einzahl.' },
    { type: 'translate', q: 'In der Klasse waren einundzwanzig Schülerinnen.', answer: 'En la clase había veintiuna alumnas|Había veintiuna alumnas en la clase|En clase había veintiuna alumnas|Había veintiuna alumnas en clase|En la clase había veintiuna estudiantes|Había veintiuna estudiantes en la clase|En clase había veintiuna estudiantes|Había veintiuna estudiantes en clase', explain: 'Zwei Fallen: había bleibt in der Einzahl, und veintiuna richtet sich nach dem weiblichen Substantiv.' },
    { type: 'translate', q: 'Er saß im Kino hinter mir.', answer: 'En el cine estaba sentado detrás de mí|Estaba sentado detrás de mí en el cine|En el cine se sentó detrás de mí|Se sentó detrás de mí en el cine|En el cine se sentaba detrás de mí|Estaba sentado en el cine detrás de mí|Él estaba sentado detrás de mí en el cine', explain: 'Hinter mir = detrás de mí. Das Possessiv (detrás mío) gilt als nicht normgerecht.' },
    { type: 'translate', q: 'Er muss wohl krank sein. (Vermutung mit deber)', answer: 'Debe de estar enfermo|Debe estar enfermo|Él debe de estar enfermo|Él debe estar enfermo', explain: 'Für die Vermutung empfiehlt die Norm deber de + Infinitiv. Ohne de ist es auch zulässig, aber dann kann es wie eine Pflicht klingen.' },
    { type: 'translate', q: 'Je mehr ich arbeite, desto müder bin ich.', answer: 'Cuanto más trabajo, más cansado estoy|Cuanto más trabajo, más cansada estoy|Cuanto más trabajo, más me canso|Mientras más trabajo, más cansado estoy|Mientras más trabajo, más cansada estoy|Cuanto más trabajo, más cansado me siento|Cuanto más trabajo, más cansada me siento', explain: 'Je … desto heißt cuanto más … más. Contra más und entre más sind nicht normgerecht.' },
  ],
},
]);
