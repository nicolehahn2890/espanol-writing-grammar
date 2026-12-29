/* B1 — Teil 2: Imperativ komplett, Subjuntivo in Nebensätzen, Bedingungssätze, indirekte Rede, Relativsätze, Pronomen. */
AK.add('B1', [
{
  id: 'b1_imperativo_neg',
  name: 'Imperativo: negativo y todas las personas',
  de: 'Imperativ: verneint und alle Personen',
  desc: 'no hables, hable, hablemos — Verbote, Sie-Form und «Lass uns …»',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Aus A2 kennst du den bejahten Imperativ für <span class="es">tú</span> und <span class="es">vosotros</span>: <span class="es">habla, hablad</span>. Jetzt kommt der Rest: Verbote (<span class="es">no hables</span>), die höfliche Anrede (<span class="es">hable, hablen</span>) und Vorschläge für «wir» (<span class="es">hablemos</span>). Dafür brauchst du nichts Neues, nur das <b>Presente de subjuntivo</b>.</p>
<h3>1. Alle Formen im Überblick</h3>
<table>
<thead><tr><th>Person</th><th>bejaht</th><th>verneint</th></tr></thead>
<tbody>
<tr><td>tú</td><td>habla</td><td><b>no hables</b></td></tr>
<tr><td>usted</td><td><b>hable</b></td><td><b>no hable</b></td></tr>
<tr><td>nosotros</td><td><b>hablemos</b></td><td><b>no hablemos</b></td></tr>
<tr><td>vosotros</td><td>hablad</td><td><b>no habléis</b></td></tr>
<tr><td>ustedes</td><td><b>hablen</b></td><td><b>no hablen</b></td></tr>
</tbody>
</table>
<p>Die Regel ist einfach: Nur das bejahte <span class="es">tú</span> und <span class="es">vosotros</span> haben eigene Formen. <b>Alles andere ist Subjuntivo</b> (fett in der Tabelle). Bei Verben auf -er und -ir genauso: <span class="es">come → no comas, no comáis</span> · <span class="es">escribe → no escribas, no escribáis</span> · <span class="es">coma, coman, comamos</span>.</p>
<h3>2. Unregelmäßige Verben</h3>
<p>Die kurzen tú-Formen (<span class="es">di, haz, ve, pon, sal, sé, ten, ven</span>) gelten nur bejaht. Im Verbot steht der Subjuntivo, den du schon kennst:</p>
<div class="ex">Di la verdad. ↔ <b>No digas</b> mentiras.<br>Haz los deberes. ↔ <b>No hagas</b> ruido.<br>Ve a casa. ↔ <b>No vayas</b> solo.<br>Sé puntual. ↔ <b>No seas</b> tonto.<br>Venga usted mañana. · Tengan cuidado. · No se vayan todavía.</div>
<h3>3. Pronomen: angehängt oder davor</h3>
<ul>
<li><b>Bejaht:</b> Pronomen hinten angehängt, ein Wort, oft mit Akzent: <span class="es">dímelo, cómpralo, siéntese</span>.</li>
<li><b>Verneint:</b> Pronomen einzeln vor dem Verb: <span class="es">no me lo digas, no lo compres, no se siente</span>.</li>
</ul>
<p>Bei reflexiven Verben fällt bejaht ein Buchstabe weg: bei <span class="es">vosotros</span> das -d (<span class="es">sentad + os = <b>sentaos</b></span>), bei <span class="es">nosotros</span> das -s (<span class="es">sentemos + nos = <b>sentémonos</b></span>). Verneint bleibt alles normal: <span class="es">no os sentéis, no nos sentemos</span>.</p>
<div class="ex">Siéntate. ↔ No te sientes. — Setz dich. ↔ Setz dich nicht.<br>Levantaos. ↔ No os levantéis. — Steht auf. ↔ Steht nicht auf.</div>
<h3>4. Nosotros: «Lass uns …»</h3>
<p><span class="es">Hablemos, comamos, salgamos</span> bedeutet «Lass uns sprechen, essen, ausgehen». Eine Ausnahme ist <span class="es">ir</span>: bejaht sagt man <span class="es"><b>vamos</b></span> und <span class="es"><b>vámonos</b></span> (von irse), verneint <span class="es">no vayamos, no nos vayamos</span>. Im Alltag hörst du sehr oft <span class="es">vamos a</span> + Infinitiv: <span class="es">Vamos a comer.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen ist ein Verbot einfach der Befehl plus «nicht»: «Sprich!» – «Sprich nicht!». Im Spanischen brauchst du eine andere Verbform: <span class="es">habla</span> – <span class="es">no hables</span>. Typische Fehler sind <span class="es">no habla</span> und <span class="es">no hablad</span>. Zweite Falle ist die Sie-Form: «Kommen Sie!» sieht im Deutschen aus wie die normale Verbform, im Spanischen ist es der Subjuntivo: <span class="es">venga</span>, nicht <span class="es">viene</span>.</div>
<div class="tip"><b>Tipp:</b> Sobald ein <span class="es">no</span> davorsteht, tauschst du den Vokal: Verben auf -ar bekommen <b>e</b> (<span class="es">no hables</span>), Verben auf -er und -ir bekommen <b>a</b> (<span class="es">no comas, no escribas</span>).</div>
`,
  items: [
    { type: 'mc', q: 'No ___ tan rápido, por favor, que no te entiendo.', choices: ['habla', 'hables', 'hablas', 'hablar'], correct: 1, explain: 'Ein Verbot für tú steht im Subjuntivo: no hables. Die Form habla gilt nur für den bejahten Befehl.' },
    { type: 'mc', q: 'Niños, no ___ más caramelos antes de cenar.', choices: ['comed', 'coméis', 'comáis', 'comas'], correct: 2, explain: 'Verbot für vosotros: Subjuntivo, also no comáis. comed gibt es nur bejaht.' },
    { type: 'mc', q: 'Wie sagst du «Sag es mir nicht!»?', choices: ['No dímelo', 'No me lo digas', 'No me lo dices', 'No lo me digas'], correct: 1, explain: 'Im Verbot stehen die Pronomen einzeln vor dem Verb (erst me, dann lo), und das Verb steht im Subjuntivo: digas.' },
    { type: 'mc', q: 'Wie sagst du «Lass uns gehen!» mit irse?', choices: ['Vámosnos', 'Vámonos', 'Vamos nos'], correct: 1, explain: 'Vor dem angehängten nos fällt das -s der nosotros-Form weg: vamos + nos = vámonos.' },
    { type: 'mc', q: 'Chicos, ___ aquí, hay sitio para todos.', choices: ['sentados', 'sentaos', 'os sentad', 'siéntate'], correct: 1, explain: 'Bejahter Imperativ für vosotros mit os: Das -d fällt weg, sentad + os = sentaos.' },
    { type: 'mc', q: 'Por favor, no ___ tan pesado y déjame trabajar.', choices: ['eres', 'sé', 'seas', 'ser'], correct: 2, explain: 'ser im Verbot für tú: no seas. Die kurze Form sé gilt nur bejaht (Sé bueno).' },
    { type: 'bucket', q: 'An wen richtet sich die Aufforderung: tú oder usted?', buckets: ['tú', 'usted'], entries: [['No fumes aquí', 0], ['Pase, por favor', 1], ['Dime la verdad', 0], ['No se preocupe', 1], ['Siéntese', 1], ['No te vayas', 0]], explain: 'usted hat immer die Subjuntivo-Form der 3. Person (pase, no se preocupe, siéntese). Bei tú erkennst du das Verbot am -s (no fumes, no te vayas).' },
    { type: 'pairs', q: 'Ordne dem bejahten Befehl (tú) das passende Verbot zu.', pairs: [['Dilo', 'No lo digas'], ['Hazlo', 'No lo hagas'], ['Ve', 'No vayas'], ['Ponlo', 'No lo pongas'], ['Sal', 'No salgas']], explain: 'Die kurzen Formen di, haz, ve, pon, sal gibt es nur bejaht. Im Verbot steht der Subjuntivo, und das Pronomen wandert vor das Verb.' },
    { type: 'fill', q: 'No ___ (tú) la ventana, que hace mucho frío. (abrir)', answer: 'abras', explain: 'Verbot für tú bei einem Verb auf -ir: Subjuntivo mit a, also no abras.' },
    { type: 'fill', q: 'Por favor, no ___ (vosotros) tanto ruido, que el bebé está durmiendo. (hacer)', answer: 'hagáis', explain: 'hacer hat im Subjuntivo den Stamm hag-. Für vosotros: no hagáis.' },
    { type: 'fill', q: 'Señor López, ___ (usted) un momento aquí, por favor. (esperar)', answer: 'espere', explain: 'Der Imperativ für usted ist der Subjuntivo der 3. Person: esperar wird zu espere.' },
    { type: 'fill', q: 'No le ___ (tú) nada a mamá, es una sorpresa. (decir)', answer: 'digas', explain: 'decir hat im Subjuntivo den Stamm dig-. Verbot für tú: no digas.' },
    { type: 'fill', q: 'Señores, no ___ (ustedes) las maletas en el pasillo, por favor. (poner)', answer: 'pongan', explain: 'poner hat im Subjuntivo den Stamm pong-. Für ustedes: no pongan.' },
    { type: 'fill', q: 'Estamos todos muy cansados. ___ (nosotros) un rato antes de seguir. (descansar)', answer: 'Descansemos', explain: 'Der Vorschlag «Lass uns …» ist der Subjuntivo der nosotros-Form: descansemos.' },
    { type: 'cloze', q: '—¿Te cuento el final de la película?\n—No, no me lo {1} (tú, contar). Y no {2} (tú, ser) malo: tampoco le {3} (tú, decir) nada a Lucía.', answer: ['cuentes', 'seas', 'digas'], explain: 'Drei Verbote für tú, also dreimal Subjuntivo: cuentes (o wird zu ue), seas, digas. Auch nach tampoco ist der Satz verneint.' },
    { type: 'cloze', q: 'El médico: «{1} (usted, tomar) estas pastillas dos veces al día, no {2} (usted, beber) alcohol y {3} (usted, volver) la semana que viene».', answer: ['Tome', 'beba', 'vuelva'], explain: 'Bei usted ist der Imperativ bejaht und verneint gleich: immer Subjuntivo. tome, no beba, vuelva (o wird zu ue).' },
    { type: 'cloze', q: '—¿Abro la ventana?\n—No, no {1} abras, que tengo frío.\n—¿Te traigo la manta?\n—Sí, {2} (traer), por favor.', answer: ['la', 'tráemela'], explain: 'Im Verbot steht das Pronomen vor dem Verb: no la abras. Bejaht werden die Pronomen angehängt, erst me, dann la: tráemela.', tag: 'pronombres' },
    { type: 'sort', q: 'Sag es ihm nicht!', words: ['no', 'se', 'lo', 'digas'], answer: 'No se lo digas', explain: 'Im Verbot: no + Pronomen + Verb. Aus le + lo wird se lo.', tag: 'pronombres' },
    { type: 'sort', q: 'Setzen Sie sich bitte nicht hierhin.', words: ['no', 'se', 'siente', 'aquí', 'por favor'], answer: 'No se siente aquí por favor|Por favor no se siente aquí', explain: 'usted im Verbot: no + se + Subjuntivo (siente, von sentarse).' },
    { type: 'error', q: 'Chicos, sentados aquí, que ya empieza la película.', bad: 'sentados', answer: 'sentaos', explain: 'Beim Anhängen von os fällt das -d weg: sentaos. sentados ist das Partizip («sitzend»).' },
    { type: 'error', q: 'No vas tan rápido, por favor, que la carretera está mojada.', bad: 'vas', answer: 'vayas', explain: 'Ein Verbot braucht den Subjuntivo. ir: no vayas.' },
    { type: 'error', q: 'No te sienta en esa silla, que te vas a caer.', bad: 'sienta', answer: 'sientes', explain: 'Verbot für tú von sentarse: no te sientes. sienta wäre die Form für usted (no se siente).' },
    { type: 'transform', instr: 'Verneine die Aufforderung.', q: 'Cómpralo.', answer: 'No lo compres', explain: 'Im Verbot steht das Pronomen vor dem Verb, und aus compra wird der Subjuntivo compres.' },
    { type: 'transform', instr: 'Verneine die Aufforderung.', q: 'Levantaos.', answer: 'No os levantéis', explain: 'Verbot für vosotros: os vor dem Verb und Subjuntivo levantéis.' },
    { type: 'transform', instr: 'Mache aus dem Verbot eine bejahte Aufforderung.', q: 'No me lo digas.', answer: 'Dímelo', explain: 'Bejaht gilt die kurze Form di, und die Pronomen werden angehängt: dímelo (mit Akzent).' },
    { type: 'transform', instr: 'Sage dasselbe höflich zu einer Person (usted).', q: 'Pasa y siéntate.', answer: 'Pase y siéntese', explain: 'usted: Subjuntivo der 3. Person (pase, siente) und das Reflexivpronomen se statt te: siéntese.' },
    { type: 'translate', q: 'Mach dir keine Sorgen!', answer: 'No te preocupes|Tú no te preocupes', hint: 'sich Sorgen machen = preocuparse', explain: 'Verbot für tú: te steht vor dem Verb, preocupar steht im Subjuntivo: no te preocupes.' },
    { type: 'translate', q: 'Sagt es niemandem! (vosotros)', answer: 'No se lo digáis a nadie|No lo digáis a nadie|No se lo contéis a nadie|No lo contéis a nadie', explain: 'Verbot für vosotros: no digáis. Weil no schon vor dem Verb steht, folgt a nadie einfach danach.' },
    { type: 'translate', q: 'Geh nicht weg, ich brauche dich.', answer: 'No te vayas, te necesito|No te vayas, yo te necesito|No te marches, te necesito|No te vayas, que te necesito', explain: 'irse im Verbot: no te vayas. Das Pronomen te steht vor dem Verb.' },
    { type: 'translate', q: 'Lass uns heute Abend zu Hause essen.', answer: 'Cenemos en casa esta noche|Cenemos esta noche en casa|Esta noche cenemos en casa|Vamos a cenar en casa esta noche|Vamos a cenar esta noche en casa|Esta noche vamos a cenar en casa|Comamos en casa esta noche|Comamos esta noche en casa|Esta noche comamos en casa|Vamos a comer en casa esta noche|Esta noche vamos a comer en casa', explain: '«Lass uns …» ist der Subjuntivo der nosotros-Form: cenemos. Im Alltag sagt man auch vamos a cenar.' },
  ],
},
{
  id: 'b1_subj_temporal',
  name: 'Cuando + subjuntivo',
  de: 'Zeitangaben mit Zukunftsbezug',
  desc: 'cuando llegues, en cuanto, hasta que, antes de que',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>«Wenn ich ankomme, rufe ich dich an.» «Sobald ich fertig bin, gehen wir.» Solche Sätze über die Zukunft sagst du ständig. Im Spanischen steht nach <span class="es">cuando</span> dann nicht das Presente und auch nicht das Futuro, sondern der <b>Subjuntivo</b>.</p>
<h3>1. Die Regel: noch nicht passiert → Subjuntivo</h3>
<p>Wenn die Handlung im Zeit-Nebensatz <b>noch in der Zukunft liegt</b>, steht dort das Presente de subjuntivo. Im Hauptsatz steht Futuro, <span class="es">ir a</span>, Imperativ oder ein Presente mit Zukunftsbedeutung.</p>
<div class="ex">Cuando <b>llegue</b> a casa, te llamaré. — Wenn ich nach Hause komme, rufe ich dich an.<br>Llámame cuando <b>llegues</b>. — Ruf mich an, wenn du ankommst.<br>Cuando <b>sea</b> mayor, quiero ser médica. — Wenn ich groß bin, will ich Ärztin werden.</div>
<h3>2. Gewohnheit oder Vergangenheit → Indikativ</h3>
<table>
<thead><tr><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Zukunft (noch nicht passiert)</td><td>Cuando <b>llegue</b>, cenaremos.</td></tr>
<tr><td>Gewohnheit (immer wenn)</td><td>Cuando <b>llego</b>, ceno.</td></tr>
<tr><td>Vergangenheit (schon passiert)</td><td>Cuando <b>llegué</b>, cené.</td></tr>
</tbody>
</table>
<h3>3. Weitere Zeitwörter</h3>
<p>Genauso funktionieren <span class="es">en cuanto</span> und <span class="es">tan pronto como</span> (sobald), <span class="es">hasta que</span> (bis), <span class="es">después de que</span> (nachdem) und <span class="es">mientras</span> (solange).</p>
<div class="ex">En cuanto <b>termine</b>, nos vamos. — Sobald ich fertig bin, gehen wir.<br>Espera aquí hasta que <b>vuelva</b>. — Warte hier, bis ich zurückkomme.<br>Ayer esperé hasta que <b>volvió</b>. — Gestern habe ich gewartet, bis er zurückkam.</div>
<p>Eine Ausnahme: Nach <span class="es"><b>antes de que</b></span> (bevor) steht <b>immer</b> der Subjuntivo, auch bei Gewohnheiten. Die Handlung ist in dem Moment ja noch nicht passiert: <span class="es">Siempre desayuno antes de que se <b>despierten</b> los niños.</span></p>
<h3>4. Gleiches Subjekt: Infinitiv</h3>
<p>Tut in beiden Satzteilen dieselbe Person etwas, nimmst du bei <span class="es">antes de</span>, <span class="es">después de</span> und <span class="es">hasta</span> einfach den Infinitiv: <span class="es">Lávate las manos antes de <b>comer</b>.</span> <span class="es">Te llamo después de <b>cenar</b>.</span> Bei <span class="es">cuando</span> und <span class="es">en cuanto</span> geht das nicht, dort bleibt das konjugierte Verb.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen reicht das Präsens: «Wenn ich ankomme …». Im Spanischen ist <span class="es">cuando llego</span> eine Gewohnheit, und <span class="es">cuando llegaré</span> ist immer falsch. Für die Zukunft brauchst du <span class="es">cuando llegue</span>. Zweite Falle: Das deutsche «wenn» hat zwei Bedeutungen. Zeitlich («sobald») heißt es <span class="es">cuando</span> + Subjuntivo. Als Bedingung («falls») heißt es <span class="es">si</span> + Presente de indicativo: <span class="es">Si llego pronto, te llamo.</span> Nach <span class="es">si</span> steht nie das Presente de subjuntivo.</div>
<div class="tip"><b>Tipp:</b> Das Fragewort <span class="es">cuándo</span> (mit Akzent) hat mit dieser Regel nichts zu tun. In Fragen steht ganz normal das Futuro: <span class="es">¿Cuándo llegarás?</span> · <span class="es">No sé cuándo llegará.</span></div>
`,
  items: [
    { type: 'mc', q: 'Cuando ___ a casa esta noche, te llamaré.', choices: ['llego', 'llegaré', 'llegue', 'llegué'], correct: 2, explain: 'Die Ankunft liegt noch in der Zukunft: cuando + Subjuntivo, also llegue. Das Futuro steht nur im Hauptsatz.' },
    { type: 'mc', q: 'De niño, cuando ___ a casa del colegio, siempre merendaba pan con chocolate.', choices: ['llegue', 'llegaba', 'llegaré', 'llegaría'], correct: 1, explain: 'Hier geht es um eine Gewohnheit in der Vergangenheit, nicht um die Zukunft: Indikativ, Imperfecto llegaba.' },
    { type: 'mc', q: 'Voy a preparar la cena antes de que ___ los invitados.', choices: ['llegan', 'llegarán', 'lleguen', 'llegar'], correct: 2, explain: 'Nach antes de que steht immer der Subjuntivo: lleguen. Der Infinitiv ginge nur bei gleichem Subjekt und ohne que.' },
    { type: 'mc', q: 'Wie sagst du «Wenn (= falls) es morgen regnet, bleiben wir zu Hause»?', choices: ['Cuando lloverá mañana, nos quedamos en casa.', 'Si llueve mañana, nos quedamos en casa.', 'Si llueva mañana, nos quedamos en casa.', 'Si lloverá mañana, nos quedamos en casa.'], correct: 1, explain: '«Falls» ist eine Bedingung: si + Presente de indicativo. Nach si steht weder Futuro noch Presente de subjuntivo.', tag: 'sintaxis' },
    { type: 'mc', q: 'Ayer no me acosté hasta que ___ el partido.', choices: ['termine', 'terminó', 'terminará', 'termina'], correct: 1, explain: 'Das Spiel ist gestern wirklich zu Ende gegangen. Bei schon Passiertem steht der Indikativ: terminó.' },
    { type: 'mc', q: 'Siempre me lavo los dientes antes de ___.', choices: ['me acueste', 'acostarme', 'me acuesto', 'que me acuesto'], correct: 1, explain: 'Gleiches Subjekt (ich putze, ich gehe ins Bett): antes de + Infinitiv. Das Pronomen hängt am Infinitiv: acostarme.' },
    { type: 'bucket', q: 'Liegt die Handlung noch in der Zukunft, oder ist sie Gewohnheit bzw. schon passiert?', buckets: ['noch nicht passiert', 'Gewohnheit / schon passiert'], entries: [['cuando termines', 0], ['cuando terminé', 1], ['en cuanto llegan', 1], ['hasta que vuelva', 0], ['cuando éramos niños', 1], ['en cuanto puedas', 0]], explain: 'Subjuntivo (termines, vuelva, puedas) zeigt: Das ist noch nicht passiert. Indikativ (terminé, llegan, éramos) steht für Vergangenes und Gewohnheiten.' },
    { type: 'pairs', q: 'Ordne die Zeitwörter ihrer Bedeutung zu.', pairs: [['en cuanto', 'sobald'], ['hasta que', 'bis'], ['antes de que', 'bevor'], ['después de que', 'nachdem'], ['mientras', 'solange / während']], explain: 'Alle diese Wörter leiten Zeit-Nebensätze ein. Liegt die Handlung in der Zukunft, folgt der Subjuntivo.', tag: 'conectores' },
    { type: 'fill', q: 'Cuando ___ (tú) dieciocho años, podrás sacarte el carné de conducir. (tener)', answer: 'tengas', explain: 'Der 18. Geburtstag liegt noch in der Zukunft: cuando + Subjuntivo, tengas.' },
    { type: 'fill', q: 'En cuanto ___ (yo) hablar con el jefe, te cuento lo que me ha dicho. (poder)', answer: 'pueda', explain: 'en cuanto («sobald») mit Zukunftsbezug verlangt den Subjuntivo: pueda.' },
    { type: 'fill', q: 'No voy a salir de aquí hasta que me ___ (vosotros) la verdad. (decir)', answer: 'digáis', explain: 'hasta que mit einer Handlung, die noch aussteht: Subjuntivo, digáis.' },
    { type: 'fill', q: 'Todos los días, en cuanto ___ (yo) del trabajo, saco al perro. (salir)', answer: 'salgo', explain: 'todos los días zeigt eine Gewohnheit. Dann steht der Indikativ: salgo.' },
    { type: 'fill', q: 'Tenemos que comprar los billetes antes de que ___ más caros. (ser)', answer: 'sean', explain: 'Nach antes de que steht immer der Subjuntivo: sean.' },
    { type: 'fill', q: 'Anoche, cuando ___ (nosotros) al cine, la película ya había empezado. (llegar)', answer: 'llegamos', explain: 'anoche: Die Ankunft ist schon passiert, also Indikativ (Indefinido): llegamos.' },
    { type: 'cloze', q: '—¿Cuándo {1} (tú, venir) a vernos?\n—Cuando {2} (yo, tener) vacaciones. En cuanto {3} (yo, saber) las fechas, os escribo.', answer: ['vendrás|vienes|vas a venir', 'tenga', 'sepa'], explain: 'In der Frage mit cuándo steht ganz normal Futuro oder Presente. Nach cuando und en cuanto mit Zukunftsbezug steht der Subjuntivo: tenga, sepa.' },
    { type: 'cloze', q: 'Normalmente, cuando {1} (yo, terminar) de trabajar, voy al gimnasio. Pero mañana, cuando {2} (yo, terminar), iré directamente a casa, porque quiero estar allí antes de que {3} (llegar) mis padres.', answer: ['termino', 'termine', 'lleguen'], explain: 'normalmente = Gewohnheit, also Indikativ termino. mañana = Zukunft, also Subjuntivo termine. Nach antes de que immer Subjuntivo: lleguen.' },
    { type: 'cloze', q: 'Ayer, en cuanto {1} (sonar) el despertador, me levanté. Mañana es sábado: no me levantaré hasta que me {2} (despertar) el sol.', answer: ['sonó', 'despierte'], explain: 'Gestern ist passiert: Indikativ sonó. Morgen steht noch aus: Subjuntivo despierte (e wird zu ie).' },
    { type: 'sort', q: 'Ruf mich an, sobald du ankommst.', words: ['llámame', 'en cuanto', 'llegues'], answer: 'Llámame en cuanto llegues|En cuanto llegues llámame', explain: 'en cuanto + Subjuntivo (llegues), weil die Ankunft noch aussteht. Im Hauptsatz steht der Imperativ.' },
    { type: 'sort', q: 'Wir werden hier warten, bis es aufhört zu regnen.', words: ['esperaremos', 'aquí', 'hasta que', 'deje', 'de', 'llover'], answer: 'Esperaremos aquí hasta que deje de llover|Aquí esperaremos hasta que deje de llover', explain: 'hasta que + Subjuntivo (deje), weil der Regen noch nicht aufgehört hat. dejar de + Infinitiv = aufhören zu.' },
    { type: 'error', q: 'Cuando llegaré a Madrid, te enviaré un mensaje.', bad: 'llegaré', answer: 'llegue', explain: 'Nach cuando steht nie das Futuro. Für die Zukunft brauchst du den Subjuntivo: cuando llegue.' },
    { type: 'error', q: 'Te lo explicaré todo cuando tienes un momento libre.', bad: 'tienes', answer: 'tengas', explain: 'Der freie Moment liegt in der Zukunft (explicaré). Deshalb cuando + Subjuntivo: tengas.' },
    { type: 'error', q: 'Ayer, cuando salga del trabajo, me encontré con Marta.', bad: 'salga', answer: 'salí', explain: 'ayer: Das ist schon passiert. Bei Vergangenem steht nach cuando der Indikativ: salí.' },
    { type: 'error', q: 'Si mañana haga buen tiempo, iremos a la playa.', bad: 'haga', answer: 'hace', explain: 'Nach si («falls») steht das Presente de indicativo, nie das Presente de subjuntivo: si hace buen tiempo.', tag: 'sintaxis' },
    { type: 'transform', instr: 'Verschiebe den Satz in die Zukunft. Beginne mit «Mañana, cuando» und nimm im Hauptsatz das Futuro.', q: 'Ayer, cuando llegué a casa, cené.', answer: 'Mañana, cuando llegue a casa, cenaré|Mañana, cuando yo llegue a casa, cenaré', explain: 'Vergangenheit: cuando llegué (Indikativ). Zukunft: cuando llegue (Subjuntivo) und im Hauptsatz cenaré.' },
    { type: 'transform', instr: 'Verbinde die beiden Sätze mit «en cuanto».', q: 'Terminaré el informe. Después te lo enviaré.', answer: 'En cuanto termine el informe, te lo enviaré|Te lo enviaré en cuanto termine el informe|En cuanto termine el informe, te lo envío|Te enviaré el informe en cuanto lo termine|En cuanto lo termine, te enviaré el informe', explain: 'Im Nebensatz mit en cuanto wird aus dem Futuro der Subjuntivo: termine. Das Futuro bleibt nur im Hauptsatz.' },
    { type: 'transform', instr: 'Setze den Satz in die Vergangenheit. Beginne mit «Ayer».', q: 'Mañana me quedaré en la oficina hasta que termine el trabajo.', answer: 'Ayer me quedé en la oficina hasta que terminé el trabajo|Ayer yo me quedé en la oficina hasta que terminé el trabajo', explain: 'Ist die Handlung schon passiert, steht nach hasta que der Indikativ: terminé statt termine.' },
    { type: 'translate', q: 'Wenn ich groß bin, will ich Pilot werden.', answer: 'Cuando sea mayor, quiero ser piloto|Cuando sea grande, quiero ser piloto|Cuando yo sea mayor, quiero ser piloto|Quiero ser piloto cuando sea mayor|Cuando sea mayor, querré ser piloto|Cuando sea mayor, seré piloto|De mayor quiero ser piloto', explain: 'Deutsches Präsens, aber die Handlung liegt in der Zukunft: cuando + Subjuntivo, sea.' },
    { type: 'translate', q: 'Sag mir Bescheid, sobald du etwas weißt.', answer: 'Avísame en cuanto sepas algo|Avísame cuando sepas algo|Avísame tan pronto como sepas algo|En cuanto sepas algo, avísame|Dímelo en cuanto sepas algo|Avísame apenas sepas algo', hint: 'Bescheid sagen = avisar', explain: 'en cuanto mit Zukunftsbezug verlangt den Subjuntivo: sepas (von saber).' },
    { type: 'translate', q: 'Wenn ich Zeit habe, lese ich immer ein Buch.', answer: 'Cuando tengo tiempo, siempre leo un libro|Cuando tengo tiempo, leo siempre un libro|Siempre leo un libro cuando tengo tiempo|Cuando tengo tiempo, siempre me leo un libro|Siempre que tengo tiempo, leo un libro|Cuando yo tengo tiempo, siempre leo un libro', explain: '«immer» zeigt eine Gewohnheit. Dann steht nach cuando der Indikativ: cuando tengo.' },
    { type: 'translate', q: 'Wir bleiben hier, bis du zurückkommst.', answer: 'Nos quedamos aquí hasta que vuelvas|Nos quedaremos aquí hasta que vuelvas|Nos vamos a quedar aquí hasta que vuelvas|Nos quedamos aquí hasta que regreses|Nos quedaremos aquí hasta que regreses|Nos quedamos aquí hasta que tú vuelvas|Nosotros nos quedamos aquí hasta que vuelvas', explain: 'Die Rückkehr steht noch aus: hasta que + Subjuntivo, vuelvas.' },
  ],
},
{
  id: 'b1_para_que',
  name: 'Para + infinitivo / para que + subjuntivo',
  de: 'Zweck: «um zu» und «damit»',
  desc: 'para viajar ↔ para que viajes; sin, antes de',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du willst sagen, <b>wozu</b> jemand etwas tut: «Ich spare, um eine Wohnung zu kaufen.» «Ich erkläre es dir, damit du es verstehst.» Im Spanischen entscheidet eine einzige Frage über die Form: <b>Tun beide Satzteile dieselbe Person oder verschiedene?</b></p>
<h3>1. Die Regel</h3>
<table>
<thead><tr><th>Wer handelt?</th><th>Form</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>dieselbe Person</td><td>para + Infinitiv</td><td>Estudio español <b>para viajar</b>.</td></tr>
<tr><td>verschiedene Personen</td><td>para que + Subjuntivo</td><td>Te lo explico <b>para que</b> lo <b>entiendas</b>.</td></tr>
</tbody>
</table>
<p>Im ersten Satz lerne ich, und ich reise. Im zweiten erkläre ich, aber du verstehst. Nach <span class="es">para que</span> steht <b>immer</b> der Subjuntivo, ohne Ausnahme: Der Zweck ist ein Wunsch, noch keine Tatsache.</p>
<div class="ex">Ahorro <b>para comprar</b> un piso. — Ich spare, um eine Wohnung zu kaufen.<br>Mis padres ahorran <b>para que</b> yo <b>pueda</b> estudiar. — Meine Eltern sparen, damit ich studieren kann.<br>Habla bajo <b>para no despertar</b> al niño. · Habla bajo <b>para que</b> el niño <b>no se despierte</b>.</div>
<h3>2. Dieselbe Logik bei sin und antes de</h3>
<table>
<thead><tr><th>gleiches Subjekt</th><th>verschiedene Subjekte</th></tr></thead>
<tbody>
<tr><td>sin + Infinitiv (ohne zu)</td><td>sin que + Subjuntivo (ohne dass)</td></tr>
<tr><td>antes de + Infinitiv (bevor / vor dem)</td><td>antes de que + Subjuntivo (bevor)</td></tr>
</tbody>
</table>
<div class="ex">Se va <b>sin decir</b> nada. — Er geht, ohne etwas zu sagen.<br>Se va <b>sin que</b> nadie lo <b>vea</b>. — Er geht, ohne dass ihn jemand sieht.<br>Cierra la ventana <b>antes de salir</b>. · Cierra la ventana <b>antes de que llueva</b>.</div>
<h3>3. Nach Verben der Bewegung: a + Infinitiv</h3>
<p>Nach <span class="es">ir, venir, salir, bajar, subir, volver</span> steht der Zweck meistens mit <span class="es">a</span>: <span class="es">Vengo <b>a ayudarte</b>.</span> <span class="es">Bajo <b>a comprar</b> pan.</span> <span class="es">Ha salido <b>a pasear</b>.</span> Auch <span class="es">para</span> ist hier richtig. Mit einer anderen Person heißt es <span class="es">a que</span> oder <span class="es">para que</span> + Subjuntivo: <span class="es">Vengo a que me expliques esto.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> «um … zu» ist immer <span class="es">para</span> + Infinitiv, nie <span class="es">por</span> und nie <span class="es">para que</span> + Infinitiv. «Damit» ist <span class="es">para que</span>, aber Vorsicht: Im Deutschen steht danach die normale Verbform («damit du es verstehst»), im Spanischen der Subjuntivo. Falsch ist also <span class="es">para que lo entiendes</span>. Und: Im Deutschen kannst du «damit» auch bei gleichem Subjekt sagen («Ich beeile mich, damit ich den Bus nicht verpasse»). Im Spanischen nimmst du dann den Infinitiv: <span class="es">Me doy prisa para no perder el autobús.</span></div>
<div class="tip"><b>Tipp:</b> <span class="es">¿Para qué?</span> (zwei Wörter, mit Akzent) ist die Frage «Wozu?». <span class="es">Para que</span> ohne Akzent ist «damit». <span class="es">¿Para qué quieres el dinero? — Para que mis hijos coman.</span></div>
`,
  items: [
    { type: 'mc', q: 'Te dejo mi coche para que ___ ir al aeropuerto.', choices: ['puedes', 'puedas', 'poder', 'podrás'], correct: 1, explain: 'Nach para que steht immer der Subjuntivo: puedas. Ich leihe, du fährst: zwei verschiedene Personen.' },
    { type: 'mc', q: 'Ahorro dinero para ___ un piso en el centro.', choices: ['compre', 'que compro', 'comprar', 'que comprar'], correct: 2, explain: 'Gleiches Subjekt (ich spare, ich kaufe): para + Infinitiv, ohne que.' },
    { type: 'mc', q: 'Habla más bajo para ___ a los niños.', choices: ['no despiertes', 'no despertar', 'que no despertar', 'no despiertas'], correct: 1, explain: 'Du sprichst, und du würdest wecken: gleiches Subjekt, also para no + Infinitiv.' },
    { type: 'mc', q: 'Los niños entran en casa sin ___ ruido.', choices: ['hagan', 'que hacen', 'hacer', 'hacen'], correct: 2, explain: 'Gleiches Subjekt: sin + Infinitiv («ohne zu»).' },
    { type: 'mc', q: 'Siempre sale de casa sin que sus padres lo ___.', choices: ['ven', 'vean', 'ver', 'verán'], correct: 1, explain: 'Nach sin que steht der Subjuntivo: vean. Er geht, die Eltern sehen ihn nicht: zwei Subjekte.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Vengo a que ayudarte.', 'Vengo a ayudarte.', 'Vengo por ayudarte.', 'Vengo para que ayudarte.'], correct: 1, explain: 'Nach einem Bewegungsverb wie venir steht der Zweck mit a + Infinitiv. que + Infinitiv gibt es nicht.', tag: 'preposiciones' },
    { type: 'mc', q: '—¿___ quieres el ordenador?\n—Para trabajar desde casa.', choices: ['Para que', 'Para qué', 'Porque', 'Por que'], correct: 1, explain: 'Die Frage «Wozu?» heißt ¿Para qué?, zwei Wörter und mit Akzent auf qué.', tag: 'ortografia' },
    { type: 'bucket', q: 'Was brauchst du im Spanischen: Infinitiv oder que + Subjuntivo?', buckets: ['Infinitiv', 'que + Subjuntivo'], entries: [['Ich rufe an, um zu reservieren.', 0], ['Ich sage es dir, damit du es weißt.', 1], ['Ich beeile mich, damit ich nicht zu spät komme.', 0], ['Er geht, ohne dass wir es merken.', 1], ['Er geht, ohne zu grüßen.', 0], ['Sprich lauter, damit ich dich höre.', 1]], explain: 'Entscheidend ist nur, ob beide Satzteile dasselbe Subjekt haben. «Ich beeile mich, damit ich …» hat ein Subjekt, also Infinitiv: para no llegar tarde.' },
    { type: 'pairs', q: 'Ordne die spanischen Ausdrücke der deutschen Bedeutung zu.', pairs: [['para llegar a tiempo', 'um pünktlich anzukommen'], ['para que llegues a tiempo', 'damit du pünktlich ankommst'], ['sin llegar a tiempo', 'ohne pünktlich anzukommen'], ['antes de que llegues', 'bevor du ankommst'], ['sin que llegues a tiempo', 'ohne dass du pünktlich ankommst']], explain: 'Infinitiv = «zu» + Verb im Deutschen. que + Subjuntivo = Nebensatz mit eigenem Subjekt («damit du», «ohne dass du», «bevor du»).' },
    { type: 'fill', q: 'Te lo repito para que no lo ___ (tú). (olvidar)', answer: 'olvides', explain: 'para que + Subjuntivo: olvides. Ich wiederhole, du sollst nicht vergessen.' },
    { type: 'fill', q: 'Voy a poner la calefacción para que no ___ (vosotros) frío. (tener)', answer: 'tengáis', explain: 'para que + Subjuntivo, vosotros: tengáis.' },
    { type: 'fill', q: 'Mis padres trabajan mucho para que mi hermana y yo ___ estudiar en la universidad. (poder)', answer: 'podamos', explain: 'mi hermana y yo = nosotros. para que + Subjuntivo: podamos.' },
    { type: 'fill', q: 'Carlos siempre se va de las fiestas sin ___ de nadie. (despedirse)', answer: 'despedirse', explain: 'Carlos geht, und Carlos verabschiedet sich nicht: gleiches Subjekt, also sin + Infinitiv.' },
    { type: 'fill', q: 'Quiero terminar el trabajo antes de que ___ el jefe. (volver)', answer: 'vuelva', explain: 'Ich mache fertig, der Chef kommt zurück: zwei Subjekte, also antes de que + Subjuntivo: vuelva.' },
    { type: 'fill', q: 'Le escribo un mensaje a Ana para que ___ a qué hora llegamos. (saber)', answer: 'sepa', explain: 'para que + Subjuntivo. saber ist unregelmäßig: sepa.' },
    { type: 'cloze', q: 'Te escribo para {1} (contarte) una cosa y para que me {2} (tú, dar) tu opinión. Quiero decidirlo antes de que {3} (ser) demasiado tarde.', answer: ['contarte', 'des', 'sea'], explain: 'Ich schreibe und ich erzähle: Infinitiv contarte. Du gibst deine Meinung: para que + Subjuntivo des. Nach antes de que: sea.' },
    { type: 'cloze', q: '—¿Bajas a {1} (comprar) el pan?\n—Sí, y de paso llevo el coche al taller para que lo {2} (ellos, revisar). No quiero salir de viaje sin {3} (estar) seguro de que funciona bien.', answer: ['comprar', 'revisen', 'estar'], explain: 'bajar a + Infinitiv. Die Leute in der Werkstatt prüfen: para que + Subjuntivo revisen. Ich fahre und ich bin sicher: sin + Infinitiv.' },
    { type: 'cloze', q: 'Mi abuela me da dinero sin que mis padres lo {1} (saber). Dice que es para que me {2} (yo, comprar) algo bonito, pero yo lo guardo para {3} (viajar) en verano.', answer: ['sepan', 'compre', 'viajar'], explain: 'sin que + Subjuntivo: sepan. Die Oma gibt, ich kaufe: para que + Subjuntivo compre. Ich spare und ich reise: para + Infinitiv.' },
    { type: 'sort', q: 'Ich sage es dir, damit du es weißt.', words: ['te', 'lo', 'digo', 'para que', 'lo', 'sepas'], answer: 'Te lo digo para que lo sepas', explain: 'para que + Subjuntivo (sepas). Die Pronomen stehen jeweils vor dem konjugierten Verb.' },
    { type: 'sort', q: 'Er ist gegangen, ohne etwas zu sagen.', words: ['se ha ido', 'sin', 'decir', 'nada'], answer: 'Se ha ido sin decir nada', explain: 'Gleiches Subjekt: sin + Infinitiv. Nach sin steht nada, nicht algo.' },
    { type: 'error', q: 'Te doy mi número para que me llamas mañana.', bad: 'llamas', answer: 'llames', explain: 'Nach para que steht immer der Subjuntivo: llames.' },
    { type: 'error', q: 'Voy al supermercado por comprar leche y huevos.', bad: 'por', answer: 'para|a', explain: 'Der Zweck («um zu») steht mit para, nach Bewegungsverben auch mit a. por nennt den Grund, nicht das Ziel.', tag: 'preposiciones' },
    { type: 'error', q: 'Me levanto temprano para llegue puntual al trabajo.', bad: 'llegue', answer: 'llegar', explain: 'Ich stehe auf und ich komme an: gleiches Subjekt, also para + Infinitiv. Der Subjuntivo braucht que und ein anderes Subjekt.' },
    { type: 'transform', instr: 'Ändere den Satz: Nicht ich, sondern «mis hijos» sollen Englisch lernen.', q: 'Voy a Londres para aprender inglés.', answer: 'Voy a Londres para que mis hijos aprendan inglés|Voy a Londres para que aprendan inglés mis hijos', explain: 'Neues Subjekt im Zwecksatz: aus para + Infinitiv wird para que + Subjuntivo (aprendan).' },
    { type: 'transform', instr: 'Verbinde die beiden Sätze mit «para que».', q: 'Habla más alto. Así te oímos todos.', answer: 'Habla más alto para que te oigamos todos|Habla más alto para que todos te oigamos', explain: 'para que + Subjuntivo: aus oímos wird oigamos.' },
    { type: 'transform', instr: 'Verbinde die beiden Sätze mit «sin».', q: 'Entró en la habitación. No llamó a la puerta.', answer: 'Entró en la habitación sin llamar a la puerta|Entró en la habitación sin llamar', explain: 'Dieselbe Person tritt ein und klopft nicht: sin + Infinitiv. Das no fällt weg, denn sin verneint schon.' },
    { type: 'translate', q: 'Ich lerne Spanisch, um in Spanien zu arbeiten.', answer: 'Estudio español para trabajar en España|Aprendo español para trabajar en España|Yo estudio español para trabajar en España|Yo aprendo español para trabajar en España|Estoy aprendiendo español para trabajar en España|Estoy estudiando español para trabajar en España', explain: '«um … zu» = para + Infinitiv. Beide Verben haben dasselbe Subjekt (ich).' },
    { type: 'translate', q: 'Ich erkläre es dir, damit du es verstehst.', answer: 'Te lo explico para que lo entiendas|Te lo explico para que lo comprendas|Yo te lo explico para que lo entiendas|Te lo explico para que tú lo entiendas|Te lo explico para que lo entiendas tú', explain: '«damit» = para que + Subjuntivo: entiendas. Im Deutschen steht die normale Verbform, im Spanischen nicht.' },
    { type: 'translate', q: 'Ich beeile mich, damit ich den Bus nicht verpasse.', answer: 'Me doy prisa para no perder el autobús|Me doy prisa para no perder el bus|Me apresuro para no perder el autobús|Me apuro para no perder el autobús|Yo me doy prisa para no perder el autobús', hint: 'sich beeilen = darse prisa · verpassen = perder', explain: 'Im Deutschen «damit ich», aber das Subjekt ist dasselbe. Im Spanischen deshalb para no + Infinitiv.' },
    { type: 'translate', q: 'Sie gehen, ohne dass wir es merken.', answer: 'Se van sin que nos demos cuenta|Se van sin que lo notemos|Se marchan sin que nos demos cuenta|Se marchan sin que lo notemos|Ellos se van sin que nos demos cuenta|Ellas se van sin que nos demos cuenta|Se van sin que nosotros nos demos cuenta|Se van sin que nosotros lo notemos', hint: 'merken = darse cuenta', explain: '«ohne dass» mit zwei verschiedenen Subjekten: sin que + Subjuntivo (nos demos cuenta).' },
  ],
},
{
  id: 'b1_subj_relativo',
  name: 'Oraciones de relativo con subjuntivo',
  de: 'Relativsätze mit Subjuntivo',
  desc: 'un amigo que habla chino ↔ alguien que hable chino',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit einem Relativsatz beschreibst du eine Person oder Sache genauer: «ein Freund, der Chinesisch spricht». Im Spanischen zeigt die Verbform zusätzlich, ob du diese Person oder Sache <b>kennst</b> oder ob du sie nur <b>suchst</b> oder dir wünschst. Das brauchst du bei der Wohnungssuche, im Geschäft, bei Stellenanzeigen, also immer, wenn du etwas Bestimmtes haben willst.</p>
<h3>1. Bekannt oder gesucht?</h3>
<table>
<thead><tr><th>Situation</th><th>Modus</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Ich kenne es, es existiert für mich.</td><td>Indikativ</td><td>Tengo un amigo que <b>habla</b> chino.</td></tr>
<tr><td>Ich suche es, ich weiß nicht, ob es das gibt.</td><td>Subjuntivo</td><td>Busco a alguien que <b>hable</b> chino.</td></tr>
</tbody>
</table>
<div class="ex">Vivo en un piso que <b>tiene</b> terraza. — Ich wohne in einer Wohnung, die eine Terrasse hat.<br>Quiero un piso que <b>tenga</b> terraza. — Ich will eine Wohnung, die eine Terrasse hat. (irgendeine)</div>
<p>Typische Auslöser für den Subjuntivo sind <span class="es">buscar, necesitar, querer</span> und Fragen wie <span class="es">¿Conoces a alguien que …?</span> oder <span class="es">¿Hay alguien que …?</span> Aber das Verb allein entscheidet nicht: <span class="es">Busco a la chica que <b>trabaja</b> aquí</span> steht im Indikativ, denn ich suche eine bestimmte Person, die es gibt.</p>
<h3>2. Was es nicht gibt</h3>
<p>Nach <span class="es">no hay nadie que, no hay nada que, no conozco a nadie que, no hay ningún … que</span> steht der Subjuntivo. Was es nicht gibt, kann man nicht als Tatsache beschreiben.</p>
<div class="ex">No hay nadie que <b>sepa</b> la respuesta. — Es gibt niemanden, der die Antwort weiß.<br>En este pueblo no hay ningún bar que <b>abra</b> los domingos.<br>¿Hay alguien que <b>pueda</b> ayudarme? — Sí, hay una persona que <b>puede</b> ayudarte.</div>
<h3>3. Lo que quieras, donde quieras</h3>
<p>Mit dem Subjuntivo lässt du etwas offen: «was auch immer», «wo auch immer». Das ist sehr häufig und klingt freundlich.</p>
<div class="ex">Haz <b>lo que quieras</b>. — Mach, was du willst.<br>Siéntate <b>donde quieras</b>. — Setz dich, wohin du willst.<br>Hazlo <b>como quieras</b>. · Ven <b>cuando puedas</b>. · Invita a <b>quien quieras</b>.</div>
<p>Vergleiche: <span class="es">Haz lo que te <b>digo</b></span> (das, was ich dir gerade sage) und <span class="es">Haré lo que me <b>digas</b></span> (was auch immer du mir sagen wirst).</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen ist die Verbform in beiden Fällen gleich: «Ich habe einen Freund, der Chinesisch <b>spricht</b>» und «Ich suche jemanden, der Chinesisch <b>spricht</b>». Deshalb setzen deutsche Lerner fast immer den Indikativ. Im Spanischen musst du dich vor jedem Relativsatz kurz fragen: Kenne ich das, oder suche ich es nur? Achte auch auf das <span class="es">a</span> vor Personen: <span class="es">Busco <b>a</b> alguien</span>, <span class="es">no conozco <b>a</b> nadie</span>.</div>
<div class="tip"><b>Tipp:</b> Mach den Test mit «irgendein». Kannst du im Deutschen «irgendeine Wohnung, die …» oder «egal welche» sagen, dann steht im Spanischen der Subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: 'Busco a alguien que ___ cuidar a mis hijos por las tardes.', choices: ['puede', 'pueda', 'podrá', 'poder'], correct: 1, explain: 'Die Person ist noch nicht gefunden, sie wird nur gesucht: Subjuntivo pueda.' },
    { type: 'mc', q: 'Tengo una vecina que ___ cinco idiomas.', choices: ['hable', 'habla', 'hablar', 'hablando'], correct: 1, explain: 'Die Nachbarin gibt es, ich kenne sie: Indikativ habla.' },
    { type: 'mc', q: 'En esta empresa no hay nadie que ___ alemán.', choices: ['sabe', 'sepa', 'sabrá', 'saber'], correct: 1, explain: 'Nach no hay nadie que steht der Subjuntivo: sepa. Es gibt diese Person ja gerade nicht.' },
    { type: 'mc', q: 'Necesitamos un coche que ___ poco. El nuestro gasta muchísimo.', choices: ['gasta', 'gaste', 'gastará', 'gastar'], correct: 1, explain: 'Das neue Auto ist nur ein Wunsch, irgendein sparsames Auto: Subjuntivo gaste. Das eigene Auto ist bekannt: gasta.' },
    { type: 'mc', q: 'Ana dice: «Busco un piso que tiene dos balcones y está en la calle Mayor». Was bedeutet das?', choices: ['Sie sucht irgendeine Wohnung mit zwei Balkonen.', 'Sie sucht eine bestimmte Wohnung, von der sie weiß, dass es sie gibt.', 'Sie wohnt schon in einer Wohnung mit zwei Balkonen.'], correct: 1, explain: 'Der Indikativ (tiene, está) zeigt: Die Wohnung existiert, Ana weiß von ihr. Mit tenga wäre es irgendeine Wohnung.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['No conozco a nadie que vive en Bilbao.', 'No conozco nadie que viva en Bilbao.', 'No conozco a nadie que viva en Bilbao.'], correct: 2, explain: 'Nach no conozco a nadie que steht der Subjuntivo (viva). Vor nadie als Objekt steht das persönliche a.' },
    { type: 'bucket', q: 'Welcher Modus folgt nach diesem Satzanfang normalerweise?', buckets: ['+ Indikativ', '+ Subjuntivo'], entries: [['Conozco a alguien que …', 0], ['No conozco a nadie que …', 1], ['Tengo un libro que …', 0], ['Necesito un libro que …', 1], ['No hay nada que …', 1], ['Hay algo que …', 0]], explain: 'Was du kennst, hast oder was es gibt, steht im Indikativ. Was du brauchst oder was es nicht gibt, steht im Subjuntivo.' },
    { type: 'pairs', q: 'Ordne die Sätze ihrer Bedeutung zu.', pairs: [['Haz lo que quieras', 'Mach, was du willst'], ['Ven cuando quieras', 'Komm, wann du willst'], ['Siéntate donde quieras', 'Setz dich, wohin du willst'], ['Hazlo como quieras', 'Mach es, wie du willst'], ['Invita a quien quieras', 'Lade ein, wen du willst']], explain: 'lo que, cuando, donde, como, quien + Subjuntivo lassen die Wahl offen: «was / wann / wo / wie / wen auch immer».' },
    { type: 'fill', q: 'Queremos alquilar un apartamento que ___ cerca de la playa, pero todavía no hemos visto ninguno. (estar)', answer: 'esté', explain: 'Die Wohnung ist noch nicht gefunden, sie ist ein Wunsch: Subjuntivo esté.' },
    { type: 'fill', q: 'Desde enero vivimos en un apartamento que ___ muy cerca de la playa. (estar)', answer: 'está', explain: 'Diese Wohnung gibt es, wir wohnen darin: Indikativ está.' },
    { type: 'fill', q: 'No hay ningún alumno en la clase que ___ la respuesta. (saber)', answer: 'sepa', explain: 'Nach no hay ningún … que steht der Subjuntivo: sepa.' },
    { type: 'fill', q: 'Perdonad, ¿hay alguien aquí que ___ prestarme un cargador? (poder)', answer: 'pueda', explain: 'Du fragst, ob es so eine Person überhaupt gibt. Deshalb Subjuntivo: pueda.' },
    { type: 'fill', q: 'Para el viaje necesito unos zapatos que ___ cómodos. ¿Me puede enseñar algunos? (ser)', answer: 'sean', explain: 'Gesucht sind irgendwelche bequemen Schuhe: Subjuntivo sean.' },
    { type: 'fill', q: 'Mi hermano tiene una novia que ___ en un banco. (trabajar)', answer: 'trabaja', explain: 'Die Freundin existiert und ist bekannt: Indikativ trabaja.' },
    { type: 'fill', q: 'Puedes sentarte donde ___ (tú): todas las sillas están libres. (querer)', answer: 'quieras', explain: 'donde + Subjuntivo = «wo auch immer»: donde quieras.' },
    { type: 'cloze', q: '—Buenos días. Busco un libro que {1} (explicar) bien la gramática española.\n—Tenemos este, que {2} (ser) muy claro. Pero no tenemos ninguno que {3} (tener) las soluciones.', answer: ['explique', 'es', 'tenga'], explain: 'Gesucht: Subjuntivo explique. Dieses konkrete Buch: Indikativ es. no tenemos ninguno que: Subjuntivo tenga.' },
    { type: 'cloze', q: '—¿Conoces a alguien que {1} (saber) arreglar ordenadores?\n—Sí, tengo un primo que {2} (trabajar) en una tienda de informática. Llámalo cuando {3} (tú, querer).', answer: ['sepa', 'trabaja', 'quieras'], explain: 'Frage nach einer unbekannten Person: sepa. Den Cousin gibt es: trabaja. «Wann immer du willst»: cuando quieras.' },
    { type: 'cloze', q: 'En mi barrio hay muchas tiendas, pero no hay ninguna que {1} (vender) pan sin gluten. Por eso voy a una panadería del centro que lo {2} (hacer) todos los días.', answer: ['venda', 'hace'], explain: 'no hay ninguna que: Subjuntivo venda. Die Bäckerei im Zentrum gibt es wirklich: Indikativ hace.' },
    { type: 'sort', q: 'Ich suche jemanden, der mir helfen kann.', words: ['busco', 'a', 'alguien', 'que', 'pueda', 'ayudarme'], answer: 'Busco a alguien que pueda ayudarme', explain: 'Vor alguien steht das persönliche a. Die Person ist noch unbekannt: Subjuntivo pueda.' },
    { type: 'sort', q: 'Es gibt nichts, was mir gefällt.', words: ['no', 'hay', 'nada', 'que', 'me', 'guste'], answer: 'No hay nada que me guste', explain: 'Nach no hay nada que steht der Subjuntivo: guste.' },
    { type: 'error', q: 'Todavía no hemos encontrado a nadie que quiere trabajar los domingos.', bad: 'quiere', answer: 'quiera', explain: 'Es gibt die Person (noch) nicht: nach nadie que steht der Subjuntivo quiera.' },
    { type: 'error', q: 'En esta tienda no hay nada que me gusta.', bad: 'gusta', answer: 'guste', explain: 'Nach no hay nada que steht der Subjuntivo: guste.' },
    { type: 'error', q: 'Tengo un compañero de piso que cocine muy bien: ayer hizo una paella buenísima.', bad: 'cocine', answer: 'cocina', explain: 'Den Mitbewohner gibt es, und dass er gut kocht, ist eine Tatsache: Indikativ cocina.' },
    { type: 'transform', instr: 'Du hast die Wohnung noch nicht, du suchst sie erst. Beginne mit «Busco».', q: 'Tengo un piso que tiene mucha luz.', answer: 'Busco un piso que tenga mucha luz|Yo busco un piso que tenga mucha luz', explain: 'Aus der bekannten Wohnung (tiene) wird eine gesuchte: Subjuntivo tenga.' },
    { type: 'transform', instr: 'Verneine den Satz mit «nadie».', q: 'Aquí hay alguien que habla ruso.', answer: 'Aquí no hay nadie que hable ruso|No hay nadie aquí que hable ruso|No hay nadie que hable ruso aquí', explain: 'Aus alguien wird no … nadie, und der Relativsatz wechselt in den Subjuntivo: hable.' },
    { type: 'transform', instr: 'Jetzt kennst du so eine Person. Beginne mit «Conozco a alguien».', q: 'No conozco a nadie que toque el piano.', answer: 'Conozco a alguien que toca el piano|Yo conozco a alguien que toca el piano', explain: 'Die Person existiert jetzt für dich: aus dem Subjuntivo toque wird der Indikativ toca.' },
    { type: 'translate', q: 'Ich suche ein Hotel, das ein Schwimmbad hat.', answer: 'Busco un hotel que tenga piscina|Estoy buscando un hotel que tenga piscina|Busco un hotel que tenga una piscina|Estoy buscando un hotel que tenga una piscina|Yo busco un hotel que tenga piscina', explain: 'Irgendein Hotel mit Schwimmbad, noch nicht gefunden: Subjuntivo tenga.' },
    { type: 'translate', q: 'Ich habe einen Freund, der in Mexiko lebt.', answer: 'Tengo un amigo que vive en México|Yo tengo un amigo que vive en México|Tengo un amigo que vive en Méjico', explain: 'Den Freund gibt es: Indikativ vive. Im Deutschen ist die Verbform dieselbe wie beim Suchen, im Spanischen nicht.' },
    { type: 'translate', q: 'Hier gibt es niemanden, der Deutsch spricht.', answer: 'Aquí no hay nadie que hable alemán|No hay nadie aquí que hable alemán|No hay nadie que hable alemán aquí|Aquí no hay nadie que sepa alemán', explain: 'no hay nadie que + Subjuntivo: hable.' },
    { type: 'translate', q: 'Mach, was du willst.', answer: 'Haz lo que quieras|Haz lo que tú quieras', explain: '«was» ohne Bezugswort ist lo que. Die Wahl bleibt offen, deshalb Subjuntivo: quieras.' },
  ],
},
{
  id: 'b1_condicionales_reales',
  name: 'Oraciones condicionales reales',
  de: 'Reale Bedingungssätze mit si',
  desc: 'Si llueve, me quedo — und warum nach si nie Futuro steht',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <span class="es">si</span> («wenn, falls») sprichst du über Bedingungen, die gut möglich sind: «Wenn es regnet, bleibe ich zu Hause.» «Wenn du Zeit hast, ruf mich an.» Die Formen kennst du alle schon. Schwierig ist nur, was nach <span class="es">si</span> <b>nicht</b> stehen darf.</p>
<h3>1. Bildung</h3>
<table>
<thead><tr><th>Bedingung</th><th>Folge</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td rowspan="3">si + Presente de indicativo</td><td>Presente</td><td>Si llueve, me <b>quedo</b> en casa.</td></tr>
<tr><td>Futuro</td><td>Si llueve, me <b>quedaré</b> en casa.</td></tr>
<tr><td>Imperativo</td><td>Si llueve, <b>coge</b> el paraguas.</td></tr>
</tbody>
</table>
<p>Die Reihenfolge ist frei: <span class="es">Me quedo en casa si llueve.</span> Ein Komma steht nur, wenn der si-Satz vorn steht.</p>
<h3>2. Was nie direkt nach si steht</h3>
<ul>
<li>kein Futuro: <span class="es">si lloverá</span> ist falsch</li>
<li>kein Condicional: <span class="es">si llovería</span> ist falsch</li>
<li>kein Presente de subjuntivo: <span class="es">si llueva</span> ist falsch</li>
</ul>
<p>Das gilt auch, wenn die Bedingung klar in der Zukunft liegt: <span class="es">Si mañana <b>tengo</b> tiempo, te llamaré.</span></p>
<h3>3. si oder cuando?</h3>
<p><span class="es">si</span> = «falls»: Es ist nicht sicher, ob es passiert. <span class="es">cuando</span> = «sobald»: Es passiert sicher, nur der Zeitpunkt ist offen. Nach <span class="es">cuando</span> steht dann der Subjuntivo.</p>
<div class="ex"><b>Si viene</b> Ana, cenamos juntos. — Falls Ana kommt … (vielleicht)<br><b>Cuando venga</b> Ana, cenamos juntos. — Sobald Ana kommt … (sie kommt sicher)</div>
<h3>4. si no, sino und por si</h3>
<ul>
<li><span class="es"><b>si no</b></span> (zwei Wörter) = «wenn nicht» oder «sonst»: <span class="es">Si no estudias, no aprobarás.</span> · <span class="es">Date prisa; si no, llegaremos tarde.</span></li>
<li><span class="es"><b>sino</b></span> (ein Wort) = «sondern»: <span class="es">No es médico, sino enfermero.</span></li>
<li><span class="es"><b>por si</b></span> oder <span class="es">por si acaso</span> + Indikativ = «für den Fall, dass»: <span class="es">Coge el paraguas por si llueve.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Das deutsche «wenn» ist im Spanischen entweder <span class="es">si</span> (falls) oder <span class="es">cuando</span> (sobald). Weil du gerade <span class="es">cuando</span> + Subjuntivo gelernt hast, liegt der Fehler <span class="es">si tenga</span> nahe. Und weil die Bedingung oft in der Zukunft liegt, sagen viele <span class="es">si tendré</span>. Beides ist falsch: Nach <span class="es">si</span> steht hier das ganz normale Presente. Das deutsche «dann» im Hauptsatz («Wenn …, dann …») lässt du im Spanischen meistens weg.</div>
<p>Eine Stolperfalle: <span class="es">si</span> heißt auch «ob». Das ist kein Bedingungssatz, und dort ist das Futuro erlaubt: <span class="es">No sé si <b>vendrá</b> mañana.</span> — Ich weiß nicht, ob er morgen kommt.</p>
<div class="tip"><b>Tipp (Ausblick):</b> Für unwirkliche Bedingungen («Wenn ich Zeit hätte, würde ich kommen») braucht das Spanische eine eigene Form: <span class="es">Si tuviera tiempo, iría.</span> Das lernst du in B2. Für jetzt reicht: Nach <span class="es">si</span> steht nie das Presente de subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: 'Si mañana ___ buen tiempo, iremos a la playa.', choices: ['hará', 'haga', 'hace', 'haría'], correct: 2, explain: 'Nach si steht das Presente de indicativo, auch wenn es um morgen geht: si hace.' },
    { type: 'mc', q: 'Si ves a Marta, ___ que la estoy buscando.', choices: ['dile', 'le digas', 'le dirías', 'decirle'], correct: 0, explain: 'Im Hauptsatz kann ein Imperativ stehen: dile. Bejaht hängt das Pronomen am Verb.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Si tendré tiempo, te ayudaré.', 'Si tenga tiempo, te ayudaré.', 'Si tengo tiempo, te ayudaré.', 'Si tendría tiempo, te ayudaré.'], correct: 2, explain: 'Nach si steht weder Futuro noch Condicional noch Presente de subjuntivo. Richtig ist das Presente: si tengo.' },
    { type: 'mc', q: 'No quiero té, ___ café.', choices: ['si no', 'sino', 'pero', 'sí no'], correct: 1, explain: 'Nach einer Verneinung heißt «sondern» sino, in einem Wort.', tag: 'conectores' },
    { type: 'mc', q: 'Tienes que estudiar más; ___, no vas a aprobar.', choices: ['sino', 'si no', 'pero no', 'sin'], correct: 1, explain: '«Sonst» ist eine verkürzte Bedingung (wenn du das nicht tust): si no, in zwei Wörtern.', tag: 'conectores' },
    { type: 'mc', q: 'Llévate el paraguas por si ___ esta tarde.', choices: ['llueva', 'llueve', 'lloverá', 'llover'], correct: 1, explain: 'por si («für den Fall, dass») verhält sich wie si: Presente de indicativo, llueve.' },
    { type: 'mc', q: '___ seas mayor, lo entenderás.', choices: ['Si', 'Cuando', 'Por si', 'Sino'], correct: 1, explain: 'seas ist Presente de subjuntivo. Das kann nach si nicht stehen, nach cuando mit Zukunftsbezug aber schon.', tag: 'modo' },
    { type: 'bucket', q: 'Was fehlt: si no oder sino?', buckets: ['si no (wenn nicht / sonst)', 'sino (sondern)'], entries: [['No es lunes, ___ martes.', 1], ['___ te gusta, no lo comas.', 0], ['No vamos en coche, ___ en tren.', 1], ['Corre; ___, perderás el tren.', 0], ['___ llamas antes, no te abren.', 0], ['No lo hizo Ana, ___ su hermano.', 1]], explain: 'sino korrigiert nach einer Verneinung (nicht A, sondern B). si no ist eine Bedingung: «wenn nicht» oder «sonst».', tag: 'conectores' },
    { type: 'pairs', q: 'Welcher Rat passt zu welcher Bedingung?', pairs: [['Si tienes hambre,', 'come algo.'], ['Si tienes sueño,', 'acuéstate pronto.'], ['Si tienes frío,', 'ponte un jersey.'], ['Si tienes sed,', 'bebe agua.'], ['Si tienes prisa,', 'coge un taxi.']], explain: 'si + Presente, im Hauptsatz der Imperativ: ein typisches Muster für Ratschläge.' },
    { type: 'fill', q: 'Si ___ (tú) pronto del trabajo, podemos ir al cine. (salir)', answer: 'sales', explain: 'Nach si steht das Presente de indicativo: sales.' },
    { type: 'fill', q: 'Si no ___ (vosotros) más despacio, vais a tener un accidente. (conducir)', answer: 'conducís', explain: 'si + Presente de indicativo, vosotros: conducís. Kein Subjuntivo, auch nicht nach si no.' },
    { type: 'fill', q: 'Si ___ (nosotros) el tren de las ocho, llegaremos a tiempo. (coger)', answer: 'cogemos', explain: 'Im Hauptsatz steht Futuro (llegaremos), nach si aber Presente: cogemos.' },
    { type: 'fill', q: 'Si me dan el trabajo, me ___ (yo) a Valencia el mes que viene. (mudar)', answer: 'mudaré|mudo|voy a mudar', explain: 'Im Hauptsatz steht die Folge: Futuro (mudaré), Presente (mudo) oder ir a + Infinitiv.' },
    { type: 'fill', q: 'Si ___ (usted) alguna pregunta, llámeme a este número. (tener)', answer: 'tiene', explain: 'si + Presente de indicativo, usted: tiene. Der Imperativ (llámeme) steht im Hauptsatz.' },
    { type: 'fill', q: 'Coge una chaqueta por si ___ frío esta noche. (hacer)', answer: 'hace', explain: 'Nach por si steht wie nach si das Presente de indicativo: hace.' },
    { type: 'cloze', q: '—¿Qué hacemos mañana?\n—Si {1} (hacer) sol, {2} (nosotros, ir) a la montaña. Y si {3} (llover), nos quedamos en casa viendo una película.', answer: ['hace', 'vamos|iremos|vamos a ir', 'llueve'], explain: 'Nach si zweimal Presente de indicativo: hace, llueve. Im Hauptsatz Presente oder Futuro: vamos / iremos.' },
    { type: 'cloze', q: 'Si {1} (tú, querer) aprobar el examen, {2} (tú, estudiar) un poco cada día, por favor. Si no lo {3} (tú, hacer), luego será demasiado tarde.', answer: ['quieres', 'estudia|tienes que estudiar|debes estudiar', 'haces'], explain: 'Nach si und si no das Presente: quieres, haces. Im Hauptsatz steht hier der Imperativ: estudia.' },
    { type: 'cloze', q: 'Ergänze: cuando, si oder sino.\nMi madre siempre me dice: «{1} no comes verdura, no crecerás. Y {2} seas mayor, me darás las gracias». Pero yo no quiero verdura, {3} pizza.', answer: ['Si', 'cuando', 'sino'], explain: 'si + Presente (comes) ist die Bedingung. Vor dem Subjuntivo seas kann nur cuando stehen. «Sondern» nach no heißt sino.', tag: 'conectores' },
    { type: 'sort', q: 'Wenn du Zeit hast, ruf mich an.', words: ['si', 'tienes', 'tiempo', 'llámame'], answer: 'Si tienes tiempo llámame|Llámame si tienes tiempo', explain: 'si + Presente (tienes), im Hauptsatz der Imperativ (llámame). Die Reihenfolge der Satzteile ist frei.' },
    { type: 'sort', q: 'Wenn wir uns nicht beeilen, verpassen wir das Flugzeug.', words: ['si', 'no', 'nos', 'damos', 'prisa', 'perderemos', 'el avión'], answer: 'Si no nos damos prisa perderemos el avión|Perderemos el avión si no nos damos prisa', explain: 'si no + Presente (nos damos prisa), im Hauptsatz Futuro (perderemos).' },
    { type: 'error', q: 'Si tendré dinero el año que viene, viajaré a Argentina.', bad: 'tendré', answer: 'tengo', explain: 'Nach si steht nie das Futuro. Richtig: si tengo dinero. Das Futuro steht nur im Hauptsatz.' },
    { type: 'error', q: 'Si llueva el domingo, no iremos de excursión.', bad: 'llueva', answer: 'llueve', explain: 'Nach si steht nie das Presente de subjuntivo. Richtig ist das Presente de indicativo: llueve.' },
    { type: 'error', q: 'Si podrías venir mañana, llámame antes.', bad: 'podrías', answer: 'puedes', explain: 'Nach si steht kein Condicional. Die reale Bedingung steht im Presente: si puedes.' },
    { type: 'transform', instr: 'Mache aus den zwei Sätzen einen Bedingungssatz mit «si».', q: 'Tienes fiebre. Entonces no vayas a trabajar.', answer: 'Si tienes fiebre, no vayas a trabajar|No vayas a trabajar si tienes fiebre|Si tienes fiebre, entonces no vayas a trabajar', explain: 'si + Presente (tienes), im Hauptsatz bleibt der verneinte Imperativ: no vayas.' },
    { type: 'transform', instr: 'Sage dasselbe mit einem Bedingungssatz. Beginne mit «Si no».', q: 'Estudia o no aprobarás.', answer: 'Si no estudias, no aprobarás|Si no estudias, no vas a aprobar|Si no estudias, no apruebas', explain: 'si no + Presente de indicativo: estudias. Die Folge steht im Futuro.' },
    { type: 'transform', instr: 'Es ist jetzt unsicher, ob Luis kommt. Ersetze «Cuando» durch «Si» und passe das Verb an.', q: 'Cuando venga Luis, cenaremos juntos.', answer: 'Si viene Luis, cenaremos juntos|Si Luis viene, cenaremos juntos', explain: 'Nach cuando steht der Subjuntivo (venga), nach si das Presente de indicativo (viene).' },
    { type: 'translate', q: 'Wenn ich morgen Zeit habe, besuche ich dich.', answer: 'Si mañana tengo tiempo, te visito|Si tengo tiempo mañana, te visito|Si mañana tengo tiempo, te visitaré|Si tengo tiempo mañana, te visitaré|Si mañana tengo tiempo, te voy a visitar|Si tengo tiempo mañana, te voy a visitar|Si mañana tengo tiempo, voy a visitarte|Si tengo tiempo mañana, voy a visitarte|Si mañana tengo tiempo, voy a verte|Si tengo tiempo mañana, voy a verte|Si mañana tengo tiempo, iré a verte|Si tengo tiempo mañana, iré a verte|Te visitaré si mañana tengo tiempo|Te visitaré si tengo tiempo mañana|Te visito si mañana tengo tiempo|Te visito si tengo tiempo mañana', explain: 'Auch für morgen steht nach si das Presente: si tengo. Im Hauptsatz Presente oder Futuro.' },
    { type: 'translate', q: 'Wenn du müde bist, geh ins Bett.', answer: 'Si estás cansado, vete a la cama|Si estás cansada, vete a la cama|Si estás cansado, ve a la cama|Si estás cansada, ve a la cama|Si estás cansado, acuéstate|Si estás cansada, acuéstate|Si tienes sueño, vete a la cama|Si tienes sueño, acuéstate|Si tienes sueño, ve a la cama', explain: 'si + Presente (estás), im Hauptsatz der Imperativ. Müde sein ist ein Zustand: estar cansado.' },
    { type: 'translate', q: 'Wenn es nicht regnet, essen wir im Garten.', answer: 'Si no llueve, comemos en el jardín|Si no llueve, comeremos en el jardín|Si no llueve, vamos a comer en el jardín|Comemos en el jardín si no llueve|Comeremos en el jardín si no llueve|Si no llueve, cenamos en el jardín|Si no llueve, cenaremos en el jardín|Si no llueve, vamos a cenar en el jardín', explain: 'si no in zwei Wörtern, danach Presente de indicativo: llueve.' },
    { type: 'translate', q: 'Nimm Geld mit, für den Fall, dass wir ein Taxi brauchen.', answer: 'Lleva dinero por si necesitamos un taxi|Llévate dinero por si necesitamos un taxi|Coge dinero por si necesitamos un taxi|Lleva dinero por si acaso necesitamos un taxi|Llévate dinero por si acaso necesitamos un taxi|Coge dinero por si acaso necesitamos un taxi|Trae dinero por si necesitamos un taxi', hint: 'für den Fall, dass = por si', explain: 'por si + Presente de indicativo: necesitamos.' },
  ],
},
{
  id: 'b1_estilo_indirecto',
  name: 'Estilo indirecto (I)',
  de: 'Indirekte Rede I',
  desc: 'dice que está … / dijo que estaba …; preguntó si …',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Ständig gibst du wieder, was andere gesagt oder gefragt haben: «Sie sagt, sie kommt später.» «Er hat gefragt, wo du wohnst.» Im Spanischen brauchst du dafür <span class="es">que</span>, die passende Zeit und angepasste Personen.</p>
<h3>1. dice que: die Zeit bleibt</h3>
<p>Steht das einleitende Verb im Präsens (<span class="es">dice, pregunta, cuenta</span>), ändert sich die Zeit nicht. Du passt nur Person und Besitzwörter an.</p>
<div class="ex">Ana: «Estoy cansada y quiero ver a mi madre».<br>Ana <b>dice que está</b> cansada y que <b>quiere</b> ver a <b>su</b> madre.</div>
<h3>2. dijo que: die Zeit rückt zurück</h3>
<p>Steht das einleitende Verb in der Vergangenheit (<span class="es">dijo, contó, explicó, preguntó</span>), rückt die Zeit eine Stufe zurück. Alles bleibt im <b>Indikativ</b>.</p>
<table>
<thead><tr><th>Direkte Rede</th><th>Dijo que …</th></tr></thead>
<tbody>
<tr><td>Presente: «<b>Tengo</b> hambre».</td><td>Imperfecto: … <b>tenía</b> hambre.</td></tr>
<tr><td>Perfecto / Indefinido: «<b>He comido</b>». «<b>Comí</b>».</td><td>Pluscuamperfecto: … <b>había comido</b>.</td></tr>
<tr><td>Futuro: «<b>Llamaré</b>».</td><td>Condicional: … <b>llamaría</b>.</td></tr>
<tr><td>Imperfecto: «<b>Estaba</b> en casa».</td><td>bleibt: … <b>estaba</b> en casa.</td></tr>
</tbody>
</table>
<h3>3. Fragen wiedergeben</h3>
<ul>
<li>Ja/Nein-Frage: mit <span class="es"><b>si</b></span> («ob»): «¿Vienes?» → <span class="es">Me preguntó <b>si</b> venía.</span></li>
<li>Frage mit Fragewort: Das Fragewort bleibt, mit Akzent: «¿Dónde vives?» → <span class="es">Me preguntó <b>dónde</b> vivía.</span></li>
</ul>
<p>Die Fragezeichen fallen weg, die Zeiten ändern sich wie oben.</p>
<h3>4. Aufforderungen wiedergeben</h3>
<p>Aus einem Imperativ wird <span class="es">que</span> + <b>Subjuntivo</b>: «Ven a las ocho». → <span class="es">Dice que <b>vengas</b> a las ocho.</span> (Er sagt, du sollst um acht kommen.) Nach <span class="es">dijo</span> brauchst du dafür eine Form, die erst in B2 kommt.</p>
<h3>5. Was sich sonst noch ändert</h3>
<p>Wenn du später und an einem anderen Ort berichtest, passen die alten Angaben nicht mehr: <span class="es">aquí → allí</span> · <span class="es">hoy → ese día</span> · <span class="es">mañana → al día siguiente</span> · <span class="es">ayer → el día anterior</span> · <span class="es">este → ese</span>.</p>
<div class="ex">Luis: «Mañana vendré aquí con mi hermano».<br>Luis dijo que <b>al día siguiente iría allí</b> con <b>su</b> hermano.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen benutzt du für die indirekte Rede oft den Konjunktiv: «Er sagte, er <b>sei</b> müde.» Im Spanischen steht hier <b>kein Subjuntivo</b>, sondern der Indikativ: <span class="es">Dijo que <b>estaba</b> cansado.</span> Der Subjuntivo nach <span class="es">decir</span> bedeutet etwas anderes, nämlich eine Aufforderung: <span class="es">Dice que <b>vienes</b></span> = «Er sagt, dass du kommst». <span class="es">Dice que <b>vengas</b></span> = «Er sagt, du sollst kommen». Außerdem darfst du <span class="es">que</span> nie weglassen: «Er sagt, er kommt» → <span class="es">Dice <b>que</b> viene.</span></div>
<div class="tip"><b>Tipp:</b> Mehrere Aussagen verbindest du mit <span class="es">y que</span>: <span class="es">Dijo que estaba enfermo <b>y que</b> no podía venir.</span></div>
`,
  items: [
    { type: 'mc', q: 'María: «Estoy muy cansada». → María dice que ___ muy cansada.', choices: ['estoy', 'está', 'estaba', 'esté'], correct: 1, explain: 'Nach dice (Präsens) bleibt die Zeit gleich. Nur die Person ändert sich: estoy wird zu está.' },
    { type: 'mc', q: 'Pedro: «Tengo mucho trabajo». → Pedro dijo que ___ mucho trabajo.', choices: ['tengo', 'tenía', 'tuvo', 'tenga'], correct: 1, explain: 'Nach dijo rückt das Presente ins Imperfecto: tengo wird zu tenía.' },
    { type: 'mc', q: 'Ana: «Te llamaré mañana». → Ana me dijo que me ___ al día siguiente.', choices: ['llamaré', 'llamaría', 'llamaba', 'había llamado'], correct: 1, explain: 'Nach dijo wird das Futuro zum Condicional: llamaré wird zu llamaría.' },
    { type: 'mc', q: 'Luis: «He perdido las llaves». → Luis dijo que ___ las llaves.', choices: ['perdía', 'había perdido', 'perdería', 'haya perdido'], correct: 1, explain: 'Nach dijo wird das Perfecto zum Pluscuamperfecto: he perdido wird zu había perdido.' },
    { type: 'mc', q: '«¿Tienes hermanos?» → Me preguntó ___ tenía hermanos.', choices: ['que', 'si', 'qué', 'cuando'], correct: 1, explain: 'Eine Ja/Nein-Frage wird mit si («ob») wiedergegeben.' },
    { type: 'mc', q: 'Tu madre grita desde la cocina: «¡Pon la mesa!». Tu hermano te lo repite: «Mamá dice que ___ la mesa».', choices: ['pones', 'pongas', 'pon', 'pondrás'], correct: 1, explain: 'Eine Aufforderung wird in der indirekten Rede zu que + Subjuntivo: pon wird zu pongas.', tag: 'modo' },
    { type: 'mc', q: 'Was bedeutet «Carla dice que vengas a las ocho»?', choices: ['Carla sagt, dass du um acht kommst.', 'Carla sagt, du sollst um acht kommen.', 'Carla sagte, dass du um acht gekommen bist.'], correct: 1, explain: 'decir que + Subjuntivo gibt eine Aufforderung wieder. Mit Indikativ (vienes) wäre es eine einfache Aussage.', tag: 'modo' },
    { type: 'pairs', q: 'Später berichtet: Wie ändern sich die Angaben nach «dijo que»?', pairs: [['hoy', 'ese día'], ['mañana', 'al día siguiente'], ['ayer', 'el día anterior'], ['aquí', 'allí'], ['esta semana', 'esa semana']], explain: 'Wer später und woanders berichtet, muss Zeit und Ort anpassen: Aus «morgen» wird «am nächsten Tag», aus «hier» wird «dort».' },
    { type: 'bucket', q: 'Welche Zeit steht nach «dijo que»?', buckets: ['Imperfecto', 'Pluscuamperfecto', 'Condicional'], entries: [['«Vivo en Madrid».', 0], ['«He terminado».', 1], ['«Iré mañana».', 2], ['«Compré un coche».', 1], ['«No puedo ir».', 0], ['«Os ayudaré».', 2]], explain: 'Presente wird Imperfecto, Perfecto und Indefinido werden Pluscuamperfecto, Futuro wird Condicional.' },
    { type: 'fill', q: 'Carmen: «No puedo ir a la fiesta». → Carmen dijo que no ___ ir a la fiesta. (poder)', answer: 'podía', explain: 'Presente wird nach dijo zum Imperfecto: puedo wird zu podía.' },
    { type: 'fill', q: 'Los vecinos: «Hemos vendido el piso». → Los vecinos nos contaron que ___ el piso. (vender)', answer: 'habían vendido', explain: 'Perfecto wird nach contaron zum Pluscuamperfecto: hemos vendido wird zu habían vendido.' },
    { type: 'fill', q: 'El técnico: «Volveré el lunes». → El técnico aseguró que ___ el lunes. (volver)', answer: 'volvería', explain: 'Futuro wird nach einem Verb in der Vergangenheit zum Condicional: volvería.' },
    { type: 'fill', q: '«¿Dónde trabajas?» → La policía me preguntó dónde ___. (trabajar)', answer: 'trabajaba', explain: 'Das Fragewort bleibt, die Zeit rückt zurück: trabajas wird zu trabajaba (yo).' },
    { type: 'fill', q: 'El profesor: «Haced los ejercicios». → El profesor dice que ___ (nosotros) los ejercicios. (hacer)', answer: 'hagamos', explain: 'Die Aufforderung wird zu que + Subjuntivo: haced wird zu hagamos.', tag: 'modo' },
    { type: 'fill', q: 'Laura: «Mi hermano vive en Londres». → Laura dijo que ___ hermano vivía en Londres.', answer: 'su', explain: 'Auch das Besitzwort wechselt die Person: mi (von Laura) wird zu su.', tag: 'pronombres' },
    { type: 'cloze', q: 'Ayer hablé con Raúl. Me dijo que {1} (estar) muy contento porque {2} (encontrar) trabajo la semana anterior, y que pronto {3} (mudarse) a Bilbao.', answer: ['estaba', 'había encontrado', 'se mudaría|se iba a mudar'], explain: '«Estoy contento» wird estaba, «he encontrado / encontré» wird había encontrado, «me mudaré» wird se mudaría.' },
    { type: 'cloze', q: '—¿Qué dice el mensaje de Sofía?\n—Dice que {1} (ella, llegar) tarde y que no la {2} (nosotros, esperar) para cenar.', answer: ['llega|llegará|va a llegar', 'esperemos'], explain: 'Nach dice bleibt die Zeit: llega oder llegará. «No me esperéis» ist eine Aufforderung und wird zu que + Subjuntivo: esperemos.' },
    { type: 'cloze', q: 'El lunes pasado mi jefa me preguntó {1} había terminado el informe. Le contesté que todavía no, y entonces quiso saber {2} lo iba a terminar: ¿el martes, el miércoles …? Le prometí que lo {3} (tener) listo al día siguiente.', answer: ['si', 'cuándo|qué día', 'tendría'], explain: 'Ja/Nein-Frage: si. Frage nach dem Zeitpunkt: cuándo (mit Akzent). «Lo tendré listo» wird zu tendría.' },
    { type: 'sort', q: 'Er fragte mich, wo ich wohnte.', words: ['me', 'preguntó', 'dónde', 'vivía'], answer: 'Me preguntó dónde vivía', explain: 'Das Fragewort dónde leitet die indirekte Frage ein. Die Zeit rückt ins Imperfecto: vivía.' },
    { type: 'sort', q: 'Sie sagte, dass sie am nächsten Tag kommen würde.', words: ['dijo', 'que', 'vendría', 'al día siguiente'], answer: 'Dijo que vendría al día siguiente|Dijo que al día siguiente vendría', explain: '«Vendré mañana» wird zu vendría al día siguiente: Futuro wird Condicional, mañana wird al día siguiente.' },
    { type: 'error', q: 'Marta me dijo que estará en casa a las ocho, pero cuando llegué no había nadie.', bad: 'estará', answer: 'estaría', explain: 'Nach dijo wird das Futuro zum Condicional: estaría.' },
    { type: 'error', q: 'Pablo me dijo que esté enfermo y que no podía venir.', bad: 'esté', answer: 'estaba', explain: 'Eine Aussage steht in der indirekten Rede im Indikativ, nicht im Subjuntivo: estaba. Der deutsche Konjunktiv («er sei krank») führt hier in die Irre.', tag: 'modo' },
    { type: 'error', q: 'El camarero nos preguntó que queríamos café o té.', bad: 'que', answer: 'si', explain: 'Eine Frage ohne Fragewort wird mit si («ob») wiedergegeben.' },
    { type: 'transform', instr: 'Gib die Aussage wieder. Beginne mit «Elena dice que».', q: 'Elena: «No tengo tiempo».', answer: 'Elena dice que no tiene tiempo', explain: 'Nach dice bleibt das Presente. Nur die Person ändert sich: tengo wird zu tiene.' },
    { type: 'transform', instr: 'Gib die Aussage wieder. Beginne mit «Elena dijo que».', q: 'Elena: «Estoy en el aeropuerto».', answer: 'Elena dijo que estaba en el aeropuerto', explain: 'Nach dijo rückt das Presente ins Imperfecto: estoy wird zu estaba.' },
    { type: 'transform', instr: 'Gib die Frage wieder. Beginne mit «Me preguntó».', q: '«¿Hablas inglés?»', answer: 'Me preguntó si hablaba inglés|Me preguntó si yo hablaba inglés', explain: 'Ja/Nein-Frage: si. Die Zeit rückt zurück und die Person wechselt: hablas wird zu hablaba.' },
    { type: 'transform', instr: 'Gib die Aufforderung wieder. Beginne mit «Papá dice que».', q: 'Papá: «Apaga la tele».', answer: 'Papá dice que apagues la tele|Papá dice que apagues la televisión', explain: 'Der Imperativ wird zu que + Subjuntivo: apaga wird zu apagues (gu vor e).', tag: 'modo' },
    { type: 'translate', q: 'Sie sagte, sie sei müde.', answer: 'Dijo que estaba cansada|Ella dijo que estaba cansada|Me dijo que estaba cansada', explain: 'Deutscher Konjunktiv («sei»), im Spanischen aber Indikativ: dijo que estaba. que darf nicht fehlen.' },
    { type: 'translate', q: 'Ich habe ihn gefragt, ob er Geschwister hat.', answer: 'Le pregunté si tenía hermanos|Le he preguntado si tiene hermanos|Le pregunté si tiene hermanos|Le he preguntado si tenía hermanos|Yo le pregunté si tenía hermanos', explain: '«ob» = si. Die Person, die man fragt, ist ein indirektes Objekt: le pregunté.' },
    { type: 'translate', q: 'Meine Mutter sagt, du sollst sie anrufen.', answer: 'Mi madre dice que la llames|Mi mamá dice que la llames|Mi madre dice que la llames tú', explain: '«du sollst» nach sagen = decir que + Subjuntivo: que la llames.', tag: 'modo' },
  ],
},
{
  id: 'b1_relativos',
  name: 'Pronombres relativos con preposición',
  de: 'Relativpronomen mit Präposition',
  desc: 'la chica con la que hablé, el tema del que hablamos, lo que',
  area: 'pronombres',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Aus A2 kennst du Relativsätze mit <span class="es">que</span> und <span class="es">donde</span>: <span class="es">el libro que leo</span>. Jetzt kommen Sätze mit Präposition dazu: «das Mädchen, <b>mit dem</b> ich gesprochen habe», «das Thema, <b>über das</b> wir reden». Damit kannst du viel genauer beschreiben.</p>
<h3>1. Präposition + el que / la que / los que / las que</h3>
<p>Der Artikel richtet sich nach dem Wort, auf das sich der Relativsatz bezieht.</p>
<table>
<thead><tr><th>Bezugswort</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>männlich Singular</td><td>el chico <b>con el que</b> hablé</td></tr>
<tr><td>weiblich Singular</td><td>la chica <b>con la que</b> hablé</td></tr>
<tr><td>männlich Plural</td><td>los amigos <b>con los que</b> salgo</td></tr>
<tr><td>weiblich Plural</td><td>las cosas <b>de las que</b> hablamos</td></tr>
</tbody>
</table>
<p>Wie immer gilt: <span class="es">a + el = al</span>, <span class="es">de + el = del</span>.</p>
<div class="ex">Es el tema <b>del que</b> hablamos ayer. — Das ist das Thema, über das wir gestern gesprochen haben.<br>La empresa <b>para la que</b> trabajo es alemana. — Die Firma, für die ich arbeite …<br>Esa es la razón <b>por la que</b> no vino. — Das ist der Grund, warum er nicht kam.</div>
<h3>2. quien / quienes: nur für Personen</h3>
<p>Nach einer Präposition kannst du bei Personen auch <span class="es">quien</span> (Singular) oder <span class="es">quienes</span> (Plural) sagen: <span class="es">la chica <b>con quien</b> hablé</span> · <span class="es">los amigos <b>con quienes</b> salgo</span>. Ohne Präposition bleibt es bei <span class="es">que</span>: <span class="es">la chica <b>que</b> vive aquí</span>, nicht <span class="es">quien vive aquí</span>.</p>
<h3>3. donde und adonde</h3>
<p>Für Orte geht statt <span class="es">en el que / en la que</span> auch <span class="es">donde</span>: <span class="es">la ciudad <b>donde</b> nací = la ciudad <b>en la que</b> nací</span>. Bei einer Richtung sagst du <span class="es">adonde</span> oder <span class="es">al que / a la que</span>: <span class="es">el pueblo <b>adonde</b> vamos</span>.</p>
<h3>4. lo que: «das, was»</h3>
<p><span class="es">lo que</span> hat kein Bezugswort. Es steht für eine Sache, eine Idee oder einen ganzen Satz.</p>
<div class="ex">No entiendo <b>lo que</b> dices. — Ich verstehe nicht, was du sagst.<br><b>Lo que</b> necesito es dormir. — Was ich brauche, ist Schlaf.<br>Llegó tarde, <b>lo que</b> me molestó mucho. — Er kam zu spät, was mich sehr ärgerte.</div>
<h3>5. el que / la que ohne Bezugswort</h3>
<p>Allein bedeutet es «derjenige, der» oder «die, die»: <span class="es"><b>La que</b> lleva gafas es mi prima.</span> <span class="es"><b>Los que</b> quieran venir, pueden apuntarse aquí.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Die Präposition steht im Spanischen <b>immer direkt vor</b> dem Relativpronomen. Sie darf nicht ans Satzende wandern, wie im Englischen (<i>the girl I talked with</i>) oder im umgangssprachlichen Deutsch («das Thema, wo wir drüber geredet haben»). Falsch ist also <span class="es">la chica que hablé con</span>. Zweite Falle: «was» im Relativsatz ist <span class="es">lo que</span>, nicht einfach <span class="es">que</span>. Und «der Grund, warum» heißt <span class="es">la razón por la que</span>, nicht <span class="es">la razón porque</span>.</div>
<div class="tip"><b>Tipp:</b> Bilde zuerst den einfachen Satz: <span class="es">Hablé <b>con</b> la chica.</span> Die Präposition, die du dort brauchst, kommt vor das Relativpronomen: <span class="es">la chica <b>con</b> la que hablé</span>.</div>
`,
  items: [
    { type: 'mc', q: 'La chica con ___ hablé ayer es mi nueva profesora.', choices: ['el que', 'la que', 'lo que', 'las que'], correct: 1, explain: 'Der Artikel richtet sich nach dem Bezugswort la chica: weiblich Singular, also con la que.' },
    { type: 'mc', q: 'Ese es el tema ___ hablamos en la reunión.', choices: ['que', 'del que', 'el que de', 'al que'], correct: 1, explain: 'Man sagt hablar de un tema. Die Präposition de steht vor dem Relativpronomen: de + el que = del que.' },
    { type: 'mc', q: 'No entiendo ___ dices. ¿Puedes repetirlo?', choices: ['que', 'lo que', 'el que', 'la que'], correct: 1, explain: '«das, was» ohne Bezugswort heißt lo que.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['El hotel que nos quedamos en era muy caro.', 'El hotel en el que nos quedamos era muy caro.', 'El hotel el que nos quedamos en era muy caro.'], correct: 1, explain: 'Die Präposition steht immer direkt vor dem Relativpronomen: en el que. Am Satzende kann sie nicht stehen.', tag: 'sintaxis' },
    { type: 'mc', q: 'Los amigos con ___ fui de vacaciones viven en Sevilla.', choices: ['quien', 'quienes', 'el que', 'la que'], correct: 1, explain: 'Bezugswort im Plural (los amigos): quienes. Möglich wäre auch con los que.' },
    { type: 'mc', q: 'La mujer ___ vive en el quinto piso es médica.', choices: ['quien', 'que', 'la que', 'a quien'], correct: 1, explain: 'Ohne Präposition steht im normalen Relativsatz que, auch bei Personen.' },
    { type: 'mc', q: 'Esa es la razón ___ no te llamé.', choices: ['porque', 'por qué', 'por la que', 'para que'], correct: 2, explain: '«der Grund, warum» = la razón por la que. porque heißt «weil» und kann keinen Relativsatz einleiten.' },
    { type: 'mc', q: '___ lleva gafas es mi prima Lucía.', choices: ['Lo que', 'La que', 'Que', 'Quienes'], correct: 1, explain: 'la que ohne Bezugswort bedeutet «die(jenige), die». Es geht um eine Frau: la que.' },
    { type: 'bucket', q: 'Was fehlt: que oder lo que?', buckets: ['que', 'lo que'], entries: [['El libro ___ leo es bueno.', 0], ['___ más me gusta es viajar.', 1], ['La casa ___ compramos es vieja.', 0], ['Eso es ___ necesito.', 1], ['Hay cosas ___ no entiendo.', 0], ['Haz ___ te dice el médico.', 1]], explain: 'que bezieht sich auf ein Nomen davor (el libro, la casa, cosas). lo que steht ohne Nomen und bedeutet «das, was».' },
    { type: 'pairs', q: 'Welcher Relativsatz passt zu welchem Nomen?', pairs: [['el amigo', 'con el que vivo'], ['la amiga', 'con la que vivo'], ['los amigos', 'con los que vivo'], ['las amigas', 'con las que vivo']], explain: 'Der Artikel vor que hat dasselbe Geschlecht und dieselbe Zahl wie das Bezugswort.' },
    { type: 'fill', q: 'La empresa para ___ trabajo tiene oficinas en Berlín y en Madrid.', answer: 'la que|la cual', explain: 'Bezugswort la empresa: weiblich Singular, also para la que.' },
    { type: 'fill', q: 'Los compañeros con ___ comparto piso son muy simpáticos.', answer: 'los que|quienes|los cuales', explain: 'Bezugswort los compañeros: con los que. Bei Personen geht auch con quienes.' },
    { type: 'fill', q: 'El cine ___ vamos siempre ha cerrado este mes.', answer: 'al que|adonde|a donde|al cual|donde', explain: 'Man sagt ir a un cine. Die Präposition a kommt vor das Relativpronomen: a + el que = al que. Auch adonde ist richtig.' },
    { type: 'fill', q: '___ más me gusta de España es la comida.', answer: 'Lo que', explain: '«Was mir am besten gefällt» hat kein Bezugswort: lo que.' },
    { type: 'fill', q: 'Ese es el bolígrafo con ___ firmé el contrato.', answer: 'el que|el cual|que', explain: 'Bezugswort el bolígrafo: männlich Singular, also con el que.' },
    { type: 'fill', q: 'Las personas de ___ te hablé ayer llegan esta tarde.', answer: 'las que|quienes|las cuales', explain: 'Bezugswort las personas: weiblich Plural, also de las que. Bei Personen geht auch de quienes.' },
    { type: 'fill', q: 'Sevilla es la ciudad ___ nació mi abuela.', answer: 'donde|en la que|en que|en la cual|en donde', explain: 'Für einen Ort nimmst du donde oder en la que (nacer en una ciudad).' },
    { type: 'cloze', q: 'Te presento a Irene, la compañera con {1} trabajo desde hace años. Es la persona de {2} te hablé el otro día. Todo {3} sé de informática me lo ha enseñado ella.', answer: ['la que|quien|la cual', 'la que|quien|la cual', 'lo que'], explain: 'la compañera und la persona sind weiblich Singular: con la que, de la que (oder quien). Nach todo steht lo que: «alles, was».' },
    { type: 'cloze', q: '—¿Cuál es tu maleta?\n—{1} tiene la cinta roja.\n—¿Y estas bolsas?\n—Son de los chicos con {2} viajamos.', answer: ['La que', 'los que|quienes|los cuales'], explain: 'La que = «die(jenige), die» (la maleta). los chicos ist männlich Plural: con los que oder con quienes.' },
    { type: 'cloze', q: 'El pueblo {1} pasamos las vacaciones es muy pequeño. La casa en {2} nos alojamos no tiene internet, {3} a mis hijos no les gusta nada.', answer: ['donde|en el que|en que|en el cual|en donde', 'la que|que|la cual', 'lo que|lo cual|cosa que'], explain: 'Ort: donde oder en el que. la casa: en la que. lo que bezieht sich auf den ganzen Satz davor («was meinen Kindern gar nicht gefällt»).' },
    { type: 'sort', q: 'Das ist der Freund, von dem ich dir erzählt habe.', words: ['este', 'es', 'el amigo', 'del que', 'te', 'hablé'], answer: 'Este es el amigo del que te hablé', explain: 'hablar de alguien: de + el que = del que steht direkt nach dem Bezugswort.' },
    { type: 'sort', q: 'Die Stadt, in der ich wohne, ist sehr ruhig.', words: ['la ciudad', 'en', 'la que', 'vivo', 'es', 'muy tranquila'], answer: 'La ciudad en la que vivo es muy tranquila', explain: 'Die Präposition en steht vor la que. Der Relativsatz folgt direkt auf la ciudad.' },
    { type: 'error', q: 'El chico con la que salgo se llama Diego.', bad: 'la', answer: 'el', explain: 'Das Bezugswort el chico ist männlich: con el que.' },
    { type: 'error', q: 'La que más me gusta de esta ciudad es el ambiente.', bad: 'La', answer: 'Lo', explain: '«Was mir am besten gefällt» meint keine bestimmte weibliche Sache, sondern ist allgemein: lo que.' },
    { type: 'error', q: 'La señora quien vive enfrente tiene tres gatos.', bad: 'quien', answer: 'que', explain: 'Ohne Präposition steht que, auch bei Personen. quien braucht hier eine Präposition davor (con quien, a quien).' },
    { type: 'transform', instr: 'Verbinde die Sätze zu einem Satz mit Relativsatz. Beginne mit «La chica».', q: 'Hablé con una chica. La chica es de Cuba.', answer: 'La chica con la que hablé es de Cuba|La chica con quien hablé es de Cuba|La chica con la cual hablé es de Cuba', explain: 'hablar con: Die Präposition con rückt vor das Relativpronomen: con la que.' },
    { type: 'transform', instr: 'Verbinde die Sätze zu einem Satz mit Relativsatz. Beginne mit «El piso».', q: 'Vivimos en un piso. El piso tiene tres habitaciones.', answer: 'El piso en el que vivimos tiene tres habitaciones|El piso donde vivimos tiene tres habitaciones|El piso en que vivimos tiene tres habitaciones|El piso en el cual vivimos tiene tres habitaciones', explain: 'vivir en: en el que. Weil es ein Ort ist, geht auch donde.' },
    { type: 'transform', instr: 'Verbinde die Sätze zu einem Satz mit Relativsatz. Beginne mit «Los amigos».', q: 'Salgo con unos amigos. Los amigos son muy divertidos.', answer: 'Los amigos con los que salgo son muy divertidos|Los amigos con quienes salgo son muy divertidos|Los amigos con los cuales salgo son muy divertidos', explain: 'salir con: con los que (männlich Plural) oder con quienes.' },
    { type: 'translate', q: 'Das ist das Buch, von dem ich dir erzählt habe.', answer: 'Este es el libro del que te hablé|Ese es el libro del que te hablé|Este es el libro del que te he hablado|Ese es el libro del que te he hablado|Es el libro del que te hablé|Es el libro del que te he hablado|Este es el libro del cual te hablé|Este es el libro del que te conté', hint: 'erzählen von = hablar de', explain: 'hablar de un libro: de + el que = del que, direkt nach el libro.' },
    { type: 'translate', q: 'Ich verstehe nicht, was du sagst.', answer: 'No entiendo lo que dices|No comprendo lo que dices|No entiendo qué dices|Yo no entiendo lo que dices|No entiendo lo que estás diciendo', explain: '«was» ohne Bezugswort = lo que.' },
    { type: 'translate', q: 'Die Frau, für die ich arbeite, ist sehr nett.', answer: 'La mujer para la que trabajo es muy simpática|La mujer para quien trabajo es muy simpática|La mujer para la que trabajo es muy amable|La mujer para quien trabajo es muy amable|La señora para la que trabajo es muy simpática|La señora para la que trabajo es muy amable|La señora para quien trabajo es muy simpática|La señora para quien trabajo es muy amable|La mujer para la cual trabajo es muy simpática|La mujer para la que trabajo es muy maja', explain: 'trabajar para alguien: para la que (oder para quien). Die Präposition steht vor dem Relativpronomen.' },
    { type: 'translate', q: 'Was ich brauche, ist ein Kaffee.', answer: 'Lo que necesito es un café|Lo que yo necesito es un café', explain: 'Am Satzanfang ohne Bezugswort: Lo que («Das, was»).' },
  ],
},
{
  id: 'b1_pronombres_dobles',
  name: 'Pronombres: posición, duplicación y énfasis',
  de: 'Pronomen: Stellung, Dopplung, Betonung',
  desc: 'A mí me gusta · El libro lo compré ayer · se lo dije a ella',
  area: 'pronombres',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die Pronomen <span class="es">me, te, lo, la, le, se</span> kennst du aus A2. Jetzt ordnest du alles: Wo genau stehen sie? Warum nennen Spanier ein Objekt oft <b>zweimal</b>? Und wie betonst du eine Person? Ohne das klingen deine Sätze schnell «übersetzt».</p>
<h3>1. Stellung</h3>
<table>
<thead><tr><th>Verbform</th><th>Stellung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>konjugiertes Verb</td><td>davor</td><td><b>Lo</b> compro. · No <b>lo</b> compro.</td></tr>
<tr><td>Verb + Infinitiv / Gerundio</td><td>ganz davor oder angehängt</td><td><b>Lo</b> quiero comprar. = Quiero comprar<b>lo</b>.<br><b>Lo</b> estoy leyendo. = Estoy leyéndo<b>lo</b>.</td></tr>
<tr><td>Imperativ bejaht</td><td>angehängt</td><td>Cómpra<b>lo</b>. · Dí<b>melo</b>.</td></tr>
<tr><td>Imperativ verneint</td><td>davor</td><td>No <b>lo</b> compres. · No <b>me lo</b> digas.</td></tr>
</tbody>
</table>
<p>Nie in die Mitte: <span class="es">Quiero lo comprar</span> ist falsch. Bei zwei Pronomen kommt erst die Person, dann die Sache. Aus <span class="es">le / les</span> wird vor <span class="es">lo, la, los, las</span> ein <span class="es"><b>se</b></span>: <span class="es">Se lo doy.</span></p>
<h3>2. Betonung und Klarstellung: a mí me …</h3>
<p>Zum Betonen oder für einen Gegensatz setzt du <span class="es">a</span> + Pronomen dazu. Das kurze Pronomen <b>bleibt Pflicht</b>:</p>
<div class="ex"><b>A mí me</b> gusta el té, pero <b>a él le</b> gusta el café.<br><b>Se lo</b> dije <b>a ella</b>, no a su marido. — Ich habe es ihr gesagt, nicht ihrem Mann.</div>
<p><span class="es">se lo</span> kann «ihm, ihr, ihnen, Ihnen» heißen. Mit <span class="es">a él, a ella, a ellos, a usted</span> machst du klar, wen du meinst.</p>
<h3>3. Dopplung: das Objekt zweimal nennen</h3>
<ul>
<li><b>Indirektes Objekt:</b> Auch wenn die Person genannt wird, steht fast immer zusätzlich <span class="es">le / les</span>: <span class="es"><b>Le</b> di el regalo <b>a Juan</b>.</span> <span class="es"><b>Les</b> escribo <b>a mis padres</b>.</span></li>
<li><b>Objekt am Satzanfang:</b> Steht ein Objekt vor dem Verb, musst du es mit einem Pronomen wieder aufnehmen: <span class="es"><b>El libro lo</b> compré ayer.</span> <span class="es"><b>A María la</b> vi en el mercado.</span> <span class="es"><b>A Juan le</b> di el regalo.</span></li>
</ul>
<h3>4. Nach Präpositionen</h3>
<p>Nach <span class="es">para, de, sin, a, por …</span> stehen <span class="es"><b>mí</b></span> und <span class="es"><b>ti</b></span>, sonst die Subjektformen: <span class="es">para mí, sin ti, de él, con nosotros</span>. Mit <span class="es">con</span> gibt es eigene Wörter: <span class="es"><b>conmigo</b>, <b>contigo</b></span> und <span class="es"><b>consigo</b></span> (mit sich selbst). Ausnahme: <span class="es">entre tú y yo</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen nennst du jedes Objekt nur einmal: «Das Buch habe ich gestern gekauft.» «Ich habe Juan das Geschenk gegeben.» Im Spanischen klingt das ohne Pronomen unvollständig: <span class="es">El libro <b>lo</b> compré ayer.</span> <span class="es"><b>Le</b> di el regalo a Juan.</span> Diese Dopplung ist kein Fehler, sondern normal. Und für «<b>Mir</b> gefällt …» mit Betonung sagst du <span class="es">A mí me gusta</span>, nie <span class="es">Yo me gusta</span> und nie <span class="es">A mí gusta</span>.</div>
<div class="tip"><b>Tipp (leísmo):</b> In Spanien hörst du für einen Mann als direktes Objekt oft <span class="es">le</span> statt <span class="es">lo</span>: <span class="es">A Juan <b>le</b> vi ayer.</span> Das ist anerkannt. Für Sachen und für Frauen bleibt es bei <span class="es">lo / la</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Quiero lo comprar.', 'Lo quiero comprar.', 'Quiero comprar lo.', 'Lo quiero comprarlo.'], correct: 1, explain: 'Das Pronomen steht ganz vor dem Verbgefüge (lo quiero comprar) oder angehängt am Infinitiv (quiero comprarlo), nie dazwischen und nie doppelt.', tag: 'sintaxis' },
    { type: 'mc', q: '___ me encanta el chocolate, pero a mi hermana no le gusta nada.', choices: ['Yo', 'A mí', 'Mí', 'A yo'], correct: 1, explain: 'Zum Betonen bei gustar und encantar: a + mí, zusätzlich zum Pronomen me.' },
    { type: 'mc', q: 'El pan ___ compro siempre en la panadería de la esquina.', choices: ['le', 'lo', 'la', 'se'], correct: 1, explain: 'Das Objekt el pan steht vor dem Verb und muss wieder aufgenommen werden: männlich Singular, also lo.' },
    { type: 'mc', q: '¿Vienes ___ al concierto? Tengo dos entradas.', choices: ['con mí', 'conmigo', 'con yo', 'comigo'], correct: 1, explain: 'con + mí verschmilzt zu einem eigenen Wort: conmigo.' },
    { type: 'mc', q: '___ regalé unas flores a mi abuela por su cumpleaños.', choices: ['La', 'Le', 'Lo', 'Se'], correct: 1, explain: 'a mi abuela ist das indirekte Objekt (wem?). Es wird mit le gedoppelt, auch bei einer Frau.' },
    { type: 'mc', q: 'A tus hermanas ___ vi ayer en el mercado.', choices: ['las', 'les', 'se', 'los'], correct: 0, explain: 'ver a alguien: direktes Objekt. Es steht vor dem Verb und wird wieder aufgenommen: weiblich Plural, also las.' },
    { type: 'mc', q: '—¿Le has dado las llaves al portero?\n—Sí, ___ he dado esta mañana.', choices: ['le las', 'se las', 'se los', 'las le'], correct: 1, explain: 'le + las wird zu se las. Erst die Person (se), dann die Sache (las).' },
    { type: 'bucket', q: 'Ist der Satz richtig oder falsch?', buckets: ['richtig', 'falsch'], entries: [['A mí me gusta bailar.', 0], ['A mí gusta bailar.', 1], ['Le escribí a Marta.', 0], ['El coche lo vendí.', 0], ['Estoy lo leyendo.', 1], ['No dímelo.', 1]], explain: 'Das kurze Pronomen ist Pflicht (a mí me gusta). Es steht nie zwischen estar und Gerundio, und im verneinten Imperativ steht es vor dem Verb: no me lo digas.' },
    { type: 'pairs', q: 'Welche Form entsteht?', pairs: [['para + yo', 'para mí'], ['con + yo', 'conmigo'], ['con + tú', 'contigo'], ['sin + tú', 'sin ti'], ['entre + tú + yo', 'entre tú y yo']], explain: 'Nach Präpositionen stehen mí und ti. Mit con heißt es conmigo und contigo. Nur nach entre bleiben tú und yo.' },
    { type: 'fill', q: 'A mis padres ___ escribo un mensaje todos los días.', answer: 'les', explain: 'a mis padres ist das indirekte Objekt und steht vor dem Verb: Es wird mit les wieder aufgenommen.' },
    { type: 'fill', q: 'Esta película ya ___ he visto tres veces.', answer: 'la', explain: 'Das direkte Objekt esta película steht vor dem Verb: Es wird mit la wieder aufgenommen.' },
    { type: 'fill', q: 'Este regalo es para ___ (tú). ¡Feliz cumpleaños!', answer: 'ti', explain: 'Nach einer Präposition wird aus tú die Form ti (ohne Akzent).' },
    { type: 'fill', q: 'No quiero ir sola a la fiesta. ¿Puedo ir ___ (con + tú)?', answer: 'contigo', explain: 'con + ti verschmilzt zu contigo.' },
    { type: 'fill', q: 'Los deberes ___ hago siempre después de cenar.', answer: 'los', explain: 'Das Objekt los deberes steht vor dem Verb: Es wird mit los wieder aufgenommen.' },
    { type: 'fill', q: '—¿Le has contado la noticia a Pilar?\n—No, todavía no ___ la he contado.', answer: 'se', explain: 'le + la wird zu se la. Zwei Pronomen mit l hintereinander gibt es nicht.' },
    { type: 'cloze', q: '—¿Has visto a Carmen?\n—Sí, {1} vi ayer. Y a su marido también {2} vi. {3} conté lo de la fiesta a los dos.', answer: ['la', 'lo|le', 'Les'], explain: 'Carmen: direktes Objekt, weiblich: la. Ihr Mann: lo (in Spanien auch le). «Den beiden» erzählen: indirektes Objekt im Plural, les.' },
    { type: 'cloze', q: 'A mí {1} encanta el mar, pero a mi novio no {2} gusta nada. Siempre dice que la playa es para {3} (yo), no para él.', answer: ['me', 'le', 'mí'], explain: 'a mí verlangt zusätzlich me, a mi novio verlangt le. Nach para wird aus yo die Form mí.' },
    { type: 'cloze', q: '—¿Me prestas tu bicicleta?\n—Lo siento, no puedo {1} (prestar + te + la): se la he dejado a mi primo.\n—Entonces {2} (tú, decir + le) que me llame, por favor.', answer: ['prestártela', 'dile'], explain: 'Nach puedo hängen die Pronomen am Infinitiv, erst te, dann la: prestártela. Im bejahten Imperativ hängt le am Verb: dile.' },
    { type: 'sort', q: 'Das Auto habe ich letztes Jahr verkauft.', words: ['el coche', 'lo', 'vendí', 'el año pasado'], answer: 'El coche lo vendí el año pasado|El año pasado el coche lo vendí|El coche el año pasado lo vendí', explain: 'Steht das Objekt (el coche) am Anfang, folgt direkt vor dem Verb das Pronomen lo.' },
    { type: 'sort', q: 'Ich habe es ihr gestern gesagt.', words: ['se', 'lo', 'dije', 'a ella', 'ayer'], answer: 'Se lo dije a ella ayer|Se lo dije ayer a ella|Ayer se lo dije a ella|A ella se lo dije ayer|Ayer a ella se lo dije', explain: 'se lo steht vor dem Verb. a ella stellt klar, wer mit se gemeint ist.' },
    { type: 'error', q: 'Este café es para yo, el tuyo está en la cocina.', bad: 'yo', answer: 'mí', explain: 'Nach einer Präposition steht mí, nicht yo: para mí.' },
    { type: 'error', q: 'La paella le preparo yo y tú haces la ensalada.', bad: 'le', answer: 'la', explain: 'la paella ist direktes Objekt und weiblich. Es wird mit la wieder aufgenommen.' },
    { type: 'error', q: 'Le lo expliqué ayer a mi jefe.', bad: 'Le', answer: 'Se', explain: 'Vor lo wird le zu se: se lo expliqué.' },
    { type: 'transform', instr: 'Stelle das Objekt «las entradas» an den Satzanfang.', q: 'Compré las entradas ayer.', answer: 'Las entradas las compré ayer|Las entradas las compré yo ayer|Las entradas ayer las compré', explain: 'Ein Objekt vor dem Verb muss mit einem Pronomen wieder aufgenommen werden: las entradas las compré.' },
    { type: 'transform', instr: 'Hänge die Pronomen an den Infinitiv an.', q: 'Te lo voy a explicar.', answer: 'Voy a explicártelo', explain: 'Die Pronomen wandern zusammen ans Ende des Infinitivs: explicártelo, mit Akzent auf dem a.' },
    { type: 'transform', instr: 'Ersetze «el libro» durch ein Pronomen.', q: 'Estoy leyendo el libro.', answer: 'Lo estoy leyendo|Estoy leyéndolo|Yo lo estoy leyendo', explain: 'Das Pronomen steht vor estar oder angehängt am Gerundio, nie dazwischen.' },
    { type: 'translate', q: 'Mir gefällt der Sommer, aber ihm gefällt der Winter.', answer: 'A mí me gusta el verano, pero a él le gusta el invierno|A mí me gusta el verano, pero a él el invierno|A mí me gusta el verano y a él le gusta el invierno|Me gusta el verano, pero a él le gusta el invierno', explain: 'Bei einem Gegensatz betonst du die Personen mit a mí und a él. Die kurzen Pronomen me und le bleiben.' },
    { type: 'translate', q: 'Die Schlüssel habe ich auf den Tisch gelegt.', answer: 'Las llaves las he puesto en la mesa|Las llaves las puse en la mesa|Las llaves las he puesto encima de la mesa|Las llaves las puse encima de la mesa|Las llaves las he puesto sobre la mesa|Las llaves las puse sobre la mesa|Las llaves las he dejado en la mesa|Las llaves las dejé en la mesa|Las llaves las he dejado encima de la mesa|Las llaves las dejé encima de la mesa|He puesto las llaves en la mesa|Puse las llaves en la mesa|He puesto las llaves encima de la mesa|He puesto las llaves sobre la mesa|He dejado las llaves en la mesa|Dejé las llaves en la mesa', explain: 'Steht das Objekt wie im Deutschen am Satzanfang, braucht das Spanische zusätzlich das Pronomen: las llaves las he puesto.' },
    { type: 'translate', q: 'Ich habe meiner Schwester ein Buch geschenkt.', answer: 'Le he regalado un libro a mi hermana|Le regalé un libro a mi hermana|A mi hermana le he regalado un libro|A mi hermana le regalé un libro|Le he regalado a mi hermana un libro|Le regalé a mi hermana un libro|He regalado un libro a mi hermana|Regalé un libro a mi hermana|Yo le he regalado un libro a mi hermana', explain: 'Das indirekte Objekt (a mi hermana) wird im Spanischen normalerweise mit le gedoppelt.' },
    { type: 'translate', q: 'Kommst du mit mir oder mit ihnen?', answer: '¿Vienes conmigo o con ellos?|¿Vienes conmigo o con ellas?|¿Tú vienes conmigo o con ellos?|¿Tú vienes conmigo o con ellas?|¿Vas conmigo o con ellos?|¿Vas conmigo o con ellas?', explain: '«mit mir» = conmigo (ein Wort). Bei den anderen Personen: con + ellos / ellas.' },
  ],
},
]);
