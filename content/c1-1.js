/* C1 — Teil 1: besondere Werte der Zeiten, Zustandsverben in der Vergangenheit, Vermutung und Einwand, Subjuntivo im Hauptsatz, Moduswechsel, Zeitenfolge, Bedingungen ohne «si», Konzessivsätze für Fortgeschrittene. */
AK.add('C1', [
{
  id: 'c1_valores_presente_futuro',
  name: 'Valores del presente y del futuro',
  de: 'Presente und Futuro mit besonderen Werten',
  desc: 'Presente histórico, Befehle ohne Imperativ, «Será muy listo, pero…»',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Bis jetzt war die Sache einfach: Presente für jetzt, Futuro für später oder für eine Vermutung. Muttersprachler benutzen beide Zeiten aber auch ganz anders: zum Erzählen, zum Befehlen, zum Widersprechen und zum Schimpfen. Wer das erkennt, versteht Zeitungen, Romane und Streitgespräche viel besser.</p>
<h3>Das Presente außerhalb der Gegenwart</h3>
<table>
<thead><tr><th>Wert</th><th>Beispiel</th><th>Wirkung</th></tr></thead>
<tbody>
<tr><td>Presente histórico</td><td>En 1492 Colón <b>llega</b> a América.</td><td>Geschichte und Presse: Das Vergangene wirkt nah.</td></tr>
<tr><td>Erzählen im Gespräch</td><td>Ayer <b>voy</b> por la calle y <b>me encuentro</b> a Luis.</td><td>lebendig, umgangssprachlich</td></tr>
<tr><td>«fast» (casi, por poco)</td><td>Casi <b>me caigo</b>.</td><td>Es ist nicht passiert, aber beinahe.</td></tr>
<tr><td>Befehl</td><td>Tú <b>te callas</b> y <b>me escuchas</b>.</td><td>streng, lässt keine Diskussion zu</td></tr>
<tr><td>feste Zukunft</td><td>El tren <b>sale</b> mañana a las 8:15.</td><td>Fahrplan, Kalender, fester Plan</td></tr>
</tbody>
</table>
<p>Wichtig beim Presente histórico: Bleib dabei. Wer mit <span class="es">nace</span> anfängt, erzählt mit <span class="es">estudia, publica, muere</span> weiter und springt nicht mitten im Satz ins Indefinido.</p>
<h3>Das Futuro außerhalb der Zukunft</h3>
<ul>
<li><b>Gebot und Befehl:</b> <span class="es">No matarás.</span> <span class="es">Harás lo que yo diga.</span> So klingen Gebote, Gesetze und sehr bestimmte Eltern. Das Futuro lässt keinen Widerspruch zu.</li>
<li><b>Einwand (konzessiv):</b> <span class="es">Será muy listo, pero no lo demuestra.</span> Du lässt die Behauptung des anderen stehen, ohne sie zu bestätigen, und setzt dann dein <span class="es">pero</span> dagegen.</li>
<li><b>Überraschung und Vorwurf:</b> <span class="es">¡Será posible!</span> (Das darf doch nicht wahr sein!) <span class="es">¡Serás bruto!</span> (Bist du grob!) <span class="es">¡Si será tonto!</span> Hier geht es nicht um später, sondern um ein Gefühl jetzt.</li>
</ul>
<div class="ex">—Tu jefe es un genio. — Dein Chef ist ein Genie.<br>—<b>Será</b> un genio, pero no sabe tratar a la gente. — Mag sein, dass er ein Genie ist, aber er kann nicht mit Menschen umgehen.</div>
<div class="de"><b>Anders als im Deutschen:</b> Für den Einwand sagt das Deutsche «mag sein, dass …» oder «er ist ja vielleicht …». Deutsche Lerner bauen das mit <span class="es">puede ser que</span> nach oder setzen gleich den Subjuntivo allein: <span class="es">Sea muy listo, pero…</span> Das ist falsch. Ein einfaches Futuro reicht: <span class="es">Será muy listo, pero…</span> Zweite Falle: «Ich wäre fast gefallen» ist im Spanischen kein Condicional. Nach <span class="es">casi</span> und <span class="es">por poco</span> steht in Spanien meist das Presente: <span class="es">Casi me caigo</span>, nicht <span class="es">casi me habría caído</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Der Befehl im Presente hat oft das Subjektpronomen vorn: <span class="es"><b>Tú</b> te vas a la cama.</span> Ohne den strengen Ton ist derselbe Satz nur eine Feststellung.</li>
<li>Das Futuro als Befehl ist kein höflicher Ton. Für eine Bitte nimmst du weiter Imperativ, Frage oder Condicional.</li>
<li><span class="es">¡Será posible!</span> ist eine feste Wendung. Mit <span class="es">estar</span> oder im Presente funktioniert sie nicht.</li>
</ul>
<div class="tip"><b>Tipp:</b> Steht ein Futuro vor <span class="es">pero</span> und geht es klar um jetzt, dann ist es fast immer ein Einwand. Übersetze im Kopf mit «mag sein».</div>
`,
  items: [
    { type: 'mc', q: 'Libro de historia: «En 1492 Colón ___ a América y cambia para siempre la historia del mundo.»', choices: ['llega', 'llegará', 'llegue', 'llegaría'], correct: 0, explain: 'Presente histórico: Der Text erzählt Vergangenes im Presente (cambia). Dabei bleibt man im ganzen Satz.' },
    { type: 'mc', q: 'Was drückt das Futuro hier aus? «Será muy simpático, pero a mí no me ha saludado nunca.»', choices: ['Eine Vorhersage: Er wird später nett sein.', 'Einen Einwand: Mag sein, dass er nett ist.', 'Einen Befehl: Er soll nett sein.'], correct: 1, explain: 'Futuro + pero mit Bezug auf jetzt ist konzessiv: Der Sprecher lässt die Behauptung stehen, bestätigt sie aber nicht.' },
    { type: 'mc', q: 'Una madre, muy seria: «Tú ahora mismo ___ a tu cuarto y recoges todo.»', choices: ['te irías', 'te fueras', 'te vas', 'te has ido'], correct: 2, explain: 'Das Presente kann ein strenger Befehl sein, oft mit tú am Anfang. Das zweite Verb (recoges) steht auch im Presente.' },
    { type: 'mc', q: 'Welche feste Wendung drückt Empörung aus? «¡___ posible! Han cancelado el vuelo otra vez.»', choices: ['Estará', 'Sea', 'Sería', 'Será'], correct: 3, explain: '¡Será posible! ist eine feste Wendung: Das darf doch nicht wahr sein! Das Futuro zeigt hier Überraschung, keine Zukunft.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Esta mañana casi me caigo por las escaleras.»', choices: ['Ich falle jeden Morgen fast die Treppe hinunter.', 'Ich wäre heute Morgen fast die Treppe hinuntergefallen.', 'Ich werde gleich die Treppe hinunterfallen.'], correct: 1, explain: 'Casi + Presente erzählt etwas, das beinahe passiert wäre. Im Deutschen steht dafür «wäre fast».' },
    { type: 'mc', q: 'Was drückt das Futuro hier aus? «¡Serás despistado! Has vuelto a dejarte las llaves dentro.»', choices: ['Eine Vermutung über die Zukunft', 'Einen Vorwurf mit Überraschung', 'Ein Versprechen'], correct: 1, explain: 'Im Ausruf zeigt das Futuro Überraschung oder Vorwurf über etwas, das gerade sichtbar ist: Bist du zerstreut!' },
    { type: 'bucket', q: 'Welchen Wert hat das Presente?', buckets: ['Vergangenheit', 'Befehl', 'Zukunft'], entries: [['Cervantes nace en 1547 en Alcalá', 0], ['Tú te callas y me escuchas', 1], ['El tren sale mañana a las 8:15', 2], ['Ayer voy por la calle y me encuentro a Luis', 0], ['Ahora mismo le pides perdón', 1], ['El lunes que viene empiezan las rebajas', 2]], explain: 'Jahreszahl oder ayer: Presente histórico. Strenger Ton an ein Du: Befehl. Fahrplan oder Kalender: feste Zukunft.' },
    { type: 'bucket', q: 'Welchen Wert hat das Futuro?', buckets: ['echte Zukunft', 'Befehl oder Gebot', 'Einwand (mag sein, aber)'], entries: [['El domingo lloverá en el norte', 0], ['Honrarás a tu padre y a tu madre', 1], ['Tendrá mucho dinero, pero no es feliz', 2], ['Harás los deberes antes de cenar, y punto', 1], ['Los resultados se publicarán en mayo', 0], ['Sabrá mucho inglés, pero no abre la boca', 2]], explain: 'Mit pero und Bezug auf jetzt ist das Futuro ein Einwand. In Geboten und strengen Anweisungen ist es ein Befehl.' },
    { type: 'fill', q: 'Manual de historia: «En julio de 1936 ___ (estallar) la Guerra Civil y miles de personas abandonan el país.»', answer: 'estalla', explain: 'Der Text steht im Presente histórico (abandonan). Du bleibst in derselben Zeit: estalla.' },
    { type: 'fill', q: '—Tu hermano es listísimo, ¿verdad?\n—No sé, tú lo conoces mejor. ___ (ser) muy listo, como dices, pero ha suspendido cinco asignaturas.', answer: 'Será', explain: 'Der Sprecher bestätigt die Behauptung nicht, lässt sie aber stehen: konzessives Futuro vor pero.' },
    { type: 'fill', q: '«No ___ (tú, robar)», dice el séptimo mandamiento.', answer: 'robarás', explain: 'Gebote stehen im Futuro: No robarás. Diese Form lässt keinen Widerspruch zu.' },
    { type: 'fill', q: 'Un padre muy enfadado: «Tú no ___ (salir) de casa hasta que termines los deberes. ¿Está claro?»', answer: 'sales|saldrás', explain: 'Strenger Befehl ohne Imperativ: Presente (tú no sales) oder Futuro (tú no saldrás). Beide lassen keine Diskussion zu.' },
    { type: 'fill', q: 'Esta mañana, al cruzar la calle, por poco me ___ (atropellar) un coche. ¡Qué susto!', answer: 'atropella|atropelló', explain: 'Nach por poco steht in Spanien meist das Presente, obwohl es um die Vergangenheit geht. In Amerika hört man auch das Indefinido.' },
    { type: 'fill', q: 'Según el horario, el avión ___ (despegar) mañana a las 6:40, así que hay que madrugar.', answer: 'despega|despegará', explain: 'Für feste Termine nach Fahrplan nimmt man gern das Presente: despega. Das Futuro ist auch richtig, klingt aber weniger nach festem Plan.' },
    { type: 'cloze', q: 'Enciclopedia, en presente histórico: «El 20 de julio de 1969 el ser humano {1} (pisar) la Luna por primera vez. Millones de personas {2} (seguir) la escena por televisión y Armstrong {3} (pronunciar) su famosa frase.»', answer: ['pisa', 'siguen', 'pronuncia'], explain: 'Im Presente histórico stehen alle Verben der Erzählung im Presente. Achte auf seguir: siguen.' },
    { type: 'cloze', q: '—¿Qué te pasó ayer?\n—Pues nada, que estoy tan tranquila en el sofá y de repente {1} (sonar) el teléfono. Lo cojo y una voz me {2} (decir): «Ha ganado usted un viaje». ¡Casi me {3} (dar) un infarto!', answer: ['suena', 'dice', 'da'], explain: 'Im Gespräch erzählt man Erlebtes oft im Presente, das macht es lebendig. Auch nach casi steht das Presente.' },
    { type: 'cloze', q: '—Papá, no quiero ir al dentista.\n—Tú {1} (ir) al dentista y no hay más que hablar.\n—Pero es que Hugo dice que duele mucho…\n—Hugo {2} (decir) lo que quiera, pero el que decide soy yo.', answer: ['vas|irás', 'dirá'], explain: 'Erste Lücke: Befehl im Presente oder Futuro. Zweite Lücke: Einwand im Futuro (Hugo mag sagen, was er will).' },
    { type: 'sort', q: 'Ich wäre vor Schreck fast gestorben.', words: ['casi', 'me', 'muero', 'del', 'susto'], answer: 'Casi me muero del susto', explain: 'Casi + Presente für etwas, das beinahe passiert wäre. Kein Condicional wie im Deutschen.' },
    { type: 'sort', q: 'Mag sein, dass es sehr teuer ist, aber es funktioniert nicht.', words: ['será', 'muy caro', 'pero', 'no funciona'], answer: 'Será muy caro, pero no funciona', explain: 'Konzessives Futuro: erst das Zugeständnis im Futuro, dann pero und der Einwand.' },
    { type: 'error', q: 'Sea muy guapo, pero es un maleducado.', bad: 'Sea', answer: 'Será', explain: 'Für «mag sein, dass» steht kein Subjuntivo allein, sondern das Futuro: Será muy guapo, pero…' },
    { type: 'error', q: 'Esta mañana por poco perdería el tren.', bad: 'perdería', answer: 'pierdo|perdí', explain: 'Deutsche Falle: «hätte fast verpasst» ist kein Condicional. Nach por poco steht das Presente (in Amerika auch das Indefinido).' },
    { type: 'error', q: '¡Estará posible! Han vuelto a subir el alquiler.', bad: 'Estará', answer: 'Será', tag: 'ser-estar', explain: 'Die feste Wendung heißt ¡Será posible! Posible steht immer mit ser.' },
    { type: 'transform', instr: 'Gib den Befehl streng im Presente statt im Imperativ. Beginne mit «Tú».', q: 'Cállate y siéntate.', answer: 'Tú te callas y te sientas', explain: 'Im Presente stehen die Pronomen wieder vor dem Verb: te callas, te sientas.' },
    { type: 'transform', instr: 'Drücke den Einwand mit dem Futuro aus, ohne «puede que».', q: 'Puede que tenga razón, pero no me convence.', answer: 'Tendrá razón, pero no me convence|Tendrá razón, pero a mí no me convence', explain: 'Das konzessive Futuro ersetzt puede que + Subjuntivo: Tendrá razón, pero…' },
    { type: 'transform', instr: 'Setze den Satz ins Presente histórico.', q: 'En 1989 cayó el Muro de Berlín y empezó una nueva época.', answer: 'En 1989 cae el Muro de Berlín y empieza una nueva época', explain: 'Beide Verben wechseln ins Presente: cae, empieza. Die Jahreszahl zeigt weiter, dass es Vergangenheit ist.' },
    { type: 'transform', instr: 'Formuliere das Verbot als Gebot im Futuro (tú).', q: 'No mientas nunca a tus amigos.', answer: 'No mentirás nunca a tus amigos|Nunca mentirás a tus amigos|No mentirás a tus amigos nunca', explain: 'Gebote stehen im Futuro: No mentirás. Das klingt feierlich und endgültig.' },
    { type: 'translate', q: 'Mag sein, dass er viel verdient, aber er zahlt nie. (mit Futuro)', answer: 'Ganará mucho, pero nunca paga|Ganará mucho, pero no paga nunca|Ganará mucho dinero, pero nunca paga|Ganará mucho dinero, pero no paga nunca|Él ganará mucho, pero nunca paga|Él ganará mucho, pero no paga nunca', explain: '«Mag sein, dass» ist hier ein einfaches Futuro: Ganará mucho, pero…' },
    { type: 'translate', q: 'Ich hätte fast meinen Geldbeutel vergessen. (mit «casi»)', answer: 'Casi me olvido de la cartera|Casi me olvido la cartera|Casi olvido la cartera|Casi se me olvida la cartera|Casi me dejo la cartera|Casi me olvido del monedero|Casi olvido el monedero|Casi se me olvida el monedero|Casi me olvido de mi cartera|Casi olvido mi cartera|Casi olvidé la cartera|Casi se me olvidó la cartera|Casi me olvidé de la cartera', hint: 'Geldbeutel = la cartera', explain: 'Kein Condicional: Nach casi steht in Spanien das Presente (casi me olvido), in Amerika auch das Indefinido.' },
    { type: 'translate', q: 'Du gehst jetzt sofort ins Bett! (Befehl im Presente, mit «ahora mismo»)', answer: 'Tú te vas ahora mismo a la cama|Te vas ahora mismo a la cama|Tú ahora mismo te vas a la cama|Ahora mismo te vas a la cama|Te vas a la cama ahora mismo|Tú te vas a la cama ahora mismo', explain: 'Der Befehl im Presente ist streng. Das Pronomen te steht vor dem Verb.' },
    { type: 'translate', q: 'Du wirst tun, was ich sage. (strenger Befehl im Futuro)', answer: 'Harás lo que yo diga|Harás lo que diga|Harás lo que yo te diga|Harás lo que te diga|Tú harás lo que yo diga|Tú harás lo que yo te diga', explain: 'Futuro als Befehl: harás. Nach lo que steht der Subjuntivo, weil noch offen ist, was ich sagen werde.' },
  ],
},
{
  id: 'c1_imperfecto_modal',
  name: 'El imperfecto más allá del pasado',
  de: 'Das Imperfecto jenseits der Vergangenheit',
  desc: '«Quería pedirle…», «Iba a llamarte», «Yo era el médico», «Si pudiera, me iba»',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Das Imperfecto kennst du als Zeit für Beschreibungen und Gewohnheiten in der Vergangenheit. Es kann aber noch mehr: Es schiebt eine Aussage ein Stück von der Wirklichkeit weg. Deshalb benutzen Spanier es auch, wenn es gar nicht um früher geht: um höflich zu sein, um einen geplatzten Plan zu erklären, im Spiel, bei Überraschung und im lockeren Gespräch statt des Condicional.</p>
<h3>Die sechs Sonderwerte</h3>
<table>
<thead><tr><th>Wert</th><th>Beispiel</th><th>Gemeint ist</th></tr></thead>
<tbody>
<tr><td>Höflichkeit</td><td><b>Quería</b> pedirle un favor. <b>Venía</b> a hablar con usted.</td><td>Ich möchte jetzt etwas, sage es aber vorsichtig.</td></tr>
<tr><td>geplatzter Plan</td><td><b>Iba</b> a llamarte, pero… Ya <b>me iba</b>.</td><td>Ich hatte es vor, es kam nicht dazu.</td></tr>
<tr><td>Spiel und Traum</td><td>Yo <b>era</b> el médico y tú <b>estabas</b> enfermo.</td><td>erfundene Welt</td></tr>
<tr><td>Überraschung</td><td>¡Anda, si <b>eras</b> tú! ¿Tú no <b>trabajabas</b> hoy?</td><td>Ich hatte etwas anderes gedacht.</td></tr>
<tr><td>Hörensagen</td><td>Mañana <b>había</b> huelga, ¿no?</td><td>So wurde es mir gesagt, ich will es bestätigt haben.</td></tr>
<tr><td>statt Condicional</td><td>Si pudiera, <b>me iba</b>. Yo que tú, <b>me lo compraba</b>.</td><td>umgangssprachlich für me iría, me lo compraría</td></tr>
</tbody>
</table>
<h3>So benutzt du die Werte</h3>
<ul>
<li><b>Höflichkeit:</b> typisch mit <span class="es">querer</span>, <span class="es">venir a</span>, <span class="es">llamar para</span>, <span class="es">desear</span>. Im Geschäft: <span class="es">—¿Qué deseaba? —Quería un kilo de tomates.</span></li>
<li><b>Geplatzter Plan:</b> fast immer <span class="es">iba a</span> + Infinitiv, oft mit <span class="es">pero</span>. <span class="es">Iba a decírtelo</span> heißt: Ich wollte es dir sagen und habe es nicht getan.</li>
<li><b>Spiel:</b> Kinder verteilen so die Rollen. Nach <span class="es">soñar que</span> steht das Imperfecto für die Traumwelt: <span class="es">Soñé que volaba.</span></li>
<li><b>Überraschung und Hörensagen:</b> Du gibst eine Information weiter, die du früher bekommen hast: <span class="es">¿Cómo te llamabas?</span> (Du hast es mir schon gesagt.) <span class="es">Esta tarde había partido, ¿no?</span> (So habe ich es gehört.)</li>
<li><b>Statt Condicional:</b> nur im Hauptsatz und nur in lockerer Sprache. Im <span class="es">si</span>-Teil bleibt der Subjuntivo: <span class="es">Si tuviera dinero, me compraba un barco.</span> In einem Brief oder in der Prüfung schreibst du <span class="es">me compraría</span>.</li>
</ul>
<div class="ex">—¿Tú no <b>estabas</b> a dieta? — Warst du nicht auf Diät?<br>—Sí, pero hoy es mi cumpleaños. — Doch, aber heute habe ich Geburtstag.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche kennt einige dieser Werte auch («Ich wollte fragen, ob …», «Wie war noch Ihr Name?»). Die Falle liegt in der Zeitwahl: Deutsche Lerner nehmen das Indefinido, weil «wollte» nach Vergangenheit klingt. <span class="es">Quise un café</span> ist als Bestellung falsch, es muss <span class="es">Quería un café</span> heißen. Genauso bei «Ich wollte dich gerade anrufen»: nicht <span class="es">quise llamarte</span> oder <span class="es">fui a llamarte</span>, sondern <span class="es">iba a llamarte</span>. Das Indefinido würde sagen, dass die Handlung abgeschlossen ist.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">Iba a llamarte</span> sagt allein schon, dass der Anruf nicht stattfand. <span class="es">Fui a llamarte</span> heißt: Ich bin hingegangen, um dich anzurufen.</li>
<li>Das Imperfecto statt Condicional ist kein Fehler, aber Umgangssprache. Die Verbindung <span class="es">si tendría</span> bleibt immer falsch.</li>
<li>Noch höflicher als <span class="es">quería</span> ist <span class="es">quisiera</span>. Beides ist richtig.</li>
</ul>
<div class="tip"><b>Tipp:</b> Wenn ein Imperfecto neben <span class="es">mañana</span>, <span class="es">hoy</span> oder <span class="es">ahora</span> steht, geht es nicht um früher. Frag dich dann: höflich, überrascht, gehört oder locker für das Condicional?</div>
`,
  items: [
    { type: 'mc', q: 'En una zapatería: «Buenos días, ___ unos zapatos negros del 42.»', choices: ['quise', 'quería', 'querré', 'he querido'], correct: 1, explain: 'Imperfecto der Höflichkeit: quería klingt vorsichtiger als quiero. Das Indefinido quise würde einen abgeschlossenen Versuch erzählen.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «¡Qué casualidad! Iba a llamarte ahora mismo.»', choices: ['Ich habe dich gerade angerufen.', 'Ich wollte dich gerade anrufen (habe es aber noch nicht getan).', 'Ich rief dich früher oft an.'], correct: 1, explain: 'Iba a + Infinitiv nennt einen Plan, der (noch) nicht ausgeführt wurde.' },
    { type: 'mc', q: '«¿Tú no ___ hoy hasta las ocho? ¿Qué haces ya en casa?»', choices: ['trabajaste', 'trabajaras', 'trabajabas', 'habrás trabajado'], correct: 2, explain: 'Imperfecto der Überraschung: Der Sprecher hatte eine andere Information und vergleicht sie mit dem, was er sieht.' },
    { type: 'mc', q: 'Was will der Sprecher sagen? «Mañana había reunión, ¿verdad?»', choices: ['Gestern war eine Besprechung.', 'Mir wurde gesagt, dass morgen eine Besprechung ist. Stimmt das noch?', 'Morgen wäre eine Besprechung möglich.'], correct: 1, explain: 'Das Imperfecto zeigt: Die Information stammt von früher oder von anderen. Der Sprecher bittet um Bestätigung.' },
    { type: 'mc', q: 'Entre amigos, en registro coloquial: «Si me tocara la lotería, mañana mismo me ___ a vivir al Caribe.»', choices: ['iba', 'fui', 'vaya', 'he ido'], correct: 0, explain: 'In lockerer Sprache ersetzt das Imperfecto das Condicional im Hauptsatz: me iba = me iría.' },
    { type: 'mc', q: '«Perdona, ¿cómo te ___? Me lo dijiste antes, pero se me ha olvidado.»', choices: ['llamaste', 'llamaras', 'llamarías', 'llamabas'], correct: 3, explain: 'Der Name wurde schon genannt. Mit dem Imperfecto fragst du nach einer Information, die du früher bekommen hast.' },
    { type: 'bucket', q: 'Welchen Wert hat das Imperfecto?', buckets: ['Höflichkeit', 'geplatzter Plan', 'Spiel oder Traum'], entries: [['Venía a hablar con el director', 0], ['Iba a decírtelo, pero se me pasó', 1], ['Tú eras la princesa y yo el dragón', 2], ['Quería pedirle un favor', 0], ['Ya nos íbamos cuando llegó Ana', 1], ['Soñé que volaba sobre el mar', 2]], explain: 'Quería und venía a leiten höflich eine Bitte ein. Iba a und ya nos íbamos nennen Pläne, die nicht ausgeführt wurden. Im Spiel und im Traum beschreibt das Imperfecto eine erfundene Welt.' },
    { type: 'pairs', q: 'Was steckt hinter dem Imperfecto?', pairs: [['Llamaba para pedir una cita', 'höfliche Einleitung'], ['Iba a escribirte, pero no pude', 'Plan, der nicht geklappt hat'], ['¿Tú no eras vegetariano?', 'Überraschung: Ich dachte etwas anderes'], ['Yo que tú, me lo compraba', 'umgangssprachlich statt Condicional'], ['Esta tarde había partido, ¿no?', 'Information vom Hörensagen']], explain: 'Keiner dieser Sätze beschreibt einfach die Vergangenheit. Das Imperfecto schafft Abstand: Höflichkeit, geplatzter Plan, Überraschung, lockerer Ton, Hörensagen.' },
    { type: 'fill', q: '___ (yo, ir) a llamarte anoche, te lo prometo, pero me quedé dormido en el sofá.', answer: 'Iba', explain: 'Geplatzter Plan: iba a + Infinitiv. Der Anruf fand nicht statt.' },
    { type: 'fill', q: 'Ya nos ___ (ir) de la fiesta cuando apareció Marta con una tarta, así que nos quedamos una hora más.', answer: 'íbamos', explain: 'Wir waren schon im Gehen, sind aber nicht gegangen. Das Imperfecto zeigt die begonnene, nicht vollendete Handlung.' },
    { type: 'fill', q: 'Anoche soñé que ___ (yo, poder) respirar debajo del agua como un pez.', answer: 'podía', explain: 'Die Traumwelt nach soñar que steht im Imperfecto.' },
    { type: 'fill', q: 'Dos niños jugando: «Vale, tú eras el paciente y yo te ___ (poner) una inyección.»', answer: 'ponía', explain: 'Im Spiel verteilen Kinder die Rollen und Handlungen im Imperfecto: eras, ponía.' },
    { type: 'fill', q: 'Entre amigos, coloquial y sin condicional: «Yo que tú, ___ (dejar) ese trabajo hoy mismo.»', answer: 'dejaba', explain: 'Umgangssprachlich ersetzt das Imperfecto das Condicional: dejaba = dejaría.' },
    { type: 'fill', q: 'Perdone, ___ (yo, querer) pedirle un favor, si no es mucha molestia.', answer: 'quería|quisiera', explain: 'Höfliche Bitte: quería (Imperfecto der Höflichkeit) oder, noch förmlicher, quisiera.' },
    { type: 'cloze', q: 'Diálogo muy cortés, con imperfecto de cortesía:\n—Buenos días, ¿qué {1} (desear) usted?\n—Hola, {2} (yo, querer) un kilo de tomates. Y {3} (yo, venir) también a preguntar si les queda aceite de oliva.', answer: ['deseaba', 'quería', 'venía'], explain: 'Verkäufer und Kunde benutzen das Imperfecto der Höflichkeit. Gemeint ist die Gegenwart.' },
    { type: 'cloze', q: '—¿Por qué no me avisaste?\n—{1} (yo, ir) a escribirte, te lo juro, pero justo entonces se me {2} (acabar) la batería.\n—Ya. Y luego, claro, se te olvidó.\n—No, es que luego ya {3} (ser) muy tarde y no quise molestarte.', answer: ['Iba', 'acabó', 'era'], explain: 'Iba a escribirte: der geplatzte Plan. Se me acabó: das Ereignis, das dazwischenkam (Indefinido). Era muy tarde: Hintergrund.' },
    { type: 'cloze', q: 'Conversación coloquial, con imperfecto en lugar de condicional:\n—Si yo tuviera tu edad, {1} (yo, irse) un año a viajar por el mundo.\n—Pues yo, si pudiera, {2} (dejar) el trabajo ahora mismo.', answer: ['me iba', 'dejaba'], explain: 'Im Hauptsatz kann locker das Imperfecto statt des Condicional stehen. Im si-Teil bleibt der Subjuntivo.' },
    { type: 'sort', q: 'Ich wollte Ihnen eine Frage stellen.', words: ['quería', 'hacerle', 'una', 'pregunta'], answer: 'Quería hacerle una pregunta', explain: 'Quería ist hier höflich und meint die Gegenwart. Das Pronomen le hängt am Infinitiv.' },
    { type: 'sort', q: 'Ich wollte es dir sagen, aber ich habe es vergessen.', words: ['iba a', 'decírtelo', 'pero', 'se me', 'olvidó'], answer: 'Iba a decírtelo, pero se me olvidó', explain: 'Iba a + Infinitiv für den Plan, Indefinido (se me olvidó) für das, was dann wirklich passierte.' },
    { type: 'error', q: 'Fui a llamarte esta tarde, pero al final no tuve tiempo.', bad: 'Fui', answer: 'Iba', explain: 'Ein Plan, der nicht ausgeführt wurde, steht mit iba a. Fui a würde heißen, dass die Handlung wirklich stattfand.' },
    { type: 'error', q: '¿Jugamos a los médicos? Yo fui la doctora y tú estabas muy enfermo.', bad: 'fui', answer: 'era', explain: 'Rollen im Spiel verteilt man im Imperfecto: yo era, tú estabas.' },
    { type: 'error', q: 'Buenos días, quise una barra de pan y dos cruasanes, por favor.', bad: 'quise', answer: 'quería|quisiera|quiero', explain: 'Deutsche Falle: «ich wollte» als Bestellung ist quería. Das Indefinido quise bedeutet «ich versuchte».' },
    { type: 'error', q: 'Anoche soñé que estuve en una isla desierta y no podía salir de allí.', bad: 'estuve', answer: 'estaba', explain: 'Die Traumwelt wird im Imperfecto beschrieben: estaba, podía.' },
    { type: 'transform', instr: 'Mach die Bitte höflicher: Setze das Verb ins Imperfecto.', q: 'Quiero hablar con la directora.', answer: 'Quería hablar con la directora', explain: 'Das Imperfecto schafft Abstand und macht die Bitte weicher.' },
    { type: 'transform', instr: 'Sag es umgangssprachlich: Ersetze das Condicional durch das Imperfecto.', q: 'Si tuviera dinero, me compraría ese coche.', answer: 'Si tuviera dinero, me compraba ese coche|Si tuviese dinero, me compraba ese coche', explain: 'Nur der Hauptsatz ändert sich: me compraba. Nach si bleibt der Subjuntivo.' },
    { type: 'transform', instr: 'Drücke den geplatzten Plan mit «ir a» im Imperfecto aus.', q: 'Pensaba avisarte, pero no pude.', answer: 'Iba a avisarte, pero no pude|Te iba a avisar, pero no pude', explain: 'Iba a + Infinitiv ist die übliche Form für einen Plan, der nicht geklappt hat.' },
    { type: 'translate', q: 'Ich wollte dich gerade anrufen. (mit «ir a» und «ahora mismo»)', answer: 'Iba a llamarte ahora mismo|Te iba a llamar ahora mismo|Ahora mismo iba a llamarte|Ahora mismo te iba a llamar|Justo ahora iba a llamarte|Justo ahora te iba a llamar', explain: 'Nicht quise oder fui: Der Plan wurde nicht ausgeführt, also iba a llamarte.' },
    { type: 'translate', q: 'Warst du nicht Vegetarier? (überrascht, zu einem Freund, der gerade ein Steak isst)', answer: '¿Tú no eras vegetariano?|¿No eras vegetariano?|¿No eras tú vegetariano?|¿Pero tú no eras vegetariano?|¿Pero no eras vegetariano?', explain: 'Imperfecto der Überraschung: Ich hatte eine andere Information. Mit ser, weil es eine Eigenschaft ist.' },
    { type: 'translate', q: 'Guten Tag, ich hätte gern zwei Karten für heute Abend. (höflich, mit Imperfecto)', answer: 'Buenos días, quería dos entradas para esta noche|Buenas tardes, quería dos entradas para esta noche|Hola, quería dos entradas para esta noche|Buenas, quería dos entradas para esta noche', hint: 'Karten = las entradas', explain: 'Für eine Bestellung nimmst du quería. Das klingt höflich und natürlich.' },
    { type: 'translate', q: 'An deiner Stelle würde ich es ihm sagen. (umgangssprachlich: Imperfecto statt Condicional)', answer: 'Yo que tú, se lo decía|Yo en tu lugar se lo decía|Yo, en tu lugar, se lo decía|En tu lugar, yo se lo decía|En tu lugar se lo decía|Yo de ti se lo decía', explain: 'Nach yo que tú steht in lockerer Sprache oft das Imperfecto: se lo decía statt se lo diría.' },
  ],
},
{
  id: 'c1_estados_pasado',
  name: 'Supe o sabía, pude o podía',
  de: 'Indefinido vs. Imperfecto bei Zustands- und Modalverben',
  desc: 'supe = erfuhr, conocí = lernte kennen, no quiso = weigerte sich, pude = schaffte es',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Verben wie <span class="es">saber, conocer, querer, poder, tener que</span> beschreiben normalerweise einen Zustand. In der Vergangenheit stehen sie deshalb meistens im Imperfecto. Setzt du sie ins Indefinido, wird aus dem Zustand ein <b>Ereignis</b>: der Moment, in dem etwas anfängt, gelingt oder wirklich passiert. Oft brauchst du im Deutschen dann ein ganz anderes Verb.</p>
<h3>Die wichtigsten Paare</h3>
<table>
<thead><tr><th>Verb</th><th>Imperfecto (Zustand)</th><th>Indefinido (Ereignis)</th></tr></thead>
<tbody>
<tr><td>saber</td><td><b>sabía</b> — ich wusste</td><td><b>supe</b> — ich erfuhr</td></tr>
<tr><td>conocer</td><td><b>conocía</b> — ich kannte</td><td><b>conocí</b> — ich lernte kennen</td></tr>
<tr><td>querer</td><td><b>quería</b> — ich wollte (Wunsch)</td><td><b>quise</b> — ich versuchte, ich war entschlossen</td></tr>
<tr><td>no querer</td><td><b>no quería</b> — ich hatte keine Lust</td><td><b>no quise</b> — ich weigerte mich</td></tr>
<tr><td>poder</td><td><b>podía</b> — ich konnte (hatte die Möglichkeit)</td><td><b>pude</b> — ich schaffte es</td></tr>
<tr><td>tener que</td><td><b>tenía que</b> — ich sollte, musste (offen, ob getan)</td><td><b>tuve que</b> — ich musste und tat es</td></tr>
<tr><td>haber</td><td><b>había</b> — es gab (Beschreibung)</td><td><b>hubo</b> — es ereignete sich</td></tr>
<tr><td>costar</td><td><b>costaba</b> — es kostete (Preisschild)</td><td><b>costó</b> — es kostete (bezahlt)</td></tr>
</tbody>
</table>
<h3>Was sich an der Bedeutung ändert</h3>
<ul>
<li><span class="es">Pude abrir la puerta</span> = Ich habe sie aufbekommen. <span class="es">Podía abrir la puerta</span> = Ich hätte sie öffnen können, ob ich es tat, bleibt offen.</li>
<li><span class="es">Tenía que ir al médico</span> lässt offen, ob du hingegangen bist. Oft folgt <span class="es">pero</span>. <span class="es">Tuve que ir al médico</span> heißt: Du warst dort.</li>
<li><span class="es">Estaba en Chile</span> ist Hintergrund für etwas anderes. <span class="es">Estuve tres meses en Chile</span> nennt einen abgeschlossenen Zeitraum.</li>
<li><span class="es">La fiesta era en casa de Ana</span> beschreibt den Plan oder Rahmen. <span class="es">La fiesta fue un desastre</span> bewertet das Ganze im Rückblick.</li>
<li><span class="es">Creía que eras francés</span> = Das dachte ich die ganze Zeit. <span class="es">Creí que me moría</span> oder <span class="es">pensé que…</span> = Der Gedanke kam mir in diesem Moment.</li>
</ul>
<div class="ex">—¿<b>Sabías</b> que Marta se casa? — Wusstest du, dass Marta heiratet?<br>—Sí, lo <b>supe</b> ayer por su hermana. — Ja, ich habe es gestern von ihrer Schwester erfahren.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche wechselt das Verb, das Spanische nur die Zeit. «Erfahren», «kennenlernen», «sich weigern», «schaffen» musst du nicht mit <span class="es">enterarse, negarse, conseguir</span> übersetzen. <span class="es">Supe, conocí, no quise, pude</span> reichen. Der umgekehrte Fehler ist häufiger: Deutsche Lerner sagen <span class="es">Ayer sabía que…</span> für «Gestern erfuhr ich» oder <span class="es">La conocía en 2015</span> für «Ich lernte sie 2015 kennen». Mit einem genauen Zeitpunkt und einem neuen Ereignis brauchst du das Indefinido.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">hubo</span> hat keinen Plural. Auch bei mehreren Dingen heißt es <span class="es">hubo muchos problemas</span>. Die Form <span class="es">hubieron problemas</span> hört man, sie gilt aber nicht als normgerecht.</li>
<li>Eine genannte Dauer verlangt das Indefinido: <span class="es">Estuve dos horas esperando</span>, nicht <span class="es">estaba dos horas</span>.</li>
<li><span class="es">Quise llamarte</span> heißt meistens: Ich habe es versucht, und es hat nicht geklappt. Für den bloßen Wunsch sagst du <span class="es">quería llamarte</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Stell die Kontrollfrage: Ist danach etwas anders als vorher? Dann Indefinido (<span class="es">supe</span>: Jetzt weiß ich es). Beschreibst du nur, wie es war? Dann Imperfecto.</div>
`,
  items: [
    { type: 'mc', q: 'Ayer ___ que Marta se casa en junio. Me lo contó su hermana en el mercado.', choices: ['sabía', 'supe', 'supiera', 'sabría'], correct: 1, explain: 'Der Moment, in dem man etwas erfährt, ist ein Ereignis: supe. Sabía würde heißen, dass ich es schon wusste.' },
    { type: 'mc', q: 'A mi marido lo ___ en una boda en Sevilla, hace diez años.', choices: ['conocía', 'conociera', 'conocí', 'conocería'], correct: 2, explain: 'Kennenlernen ist ein einmaliges Ereignis: conocí. Conocía heißt «ich kannte».' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Le pedí ayuda a mi vecino, pero no quiso.»', choices: ['Er hatte keine große Lust, hat aber vielleicht doch geholfen.', 'Er hat sich geweigert.', 'Er konnte nicht.'], correct: 1, explain: 'No quiso (Indefinido) ist eine Entscheidung mit Ergebnis: Er weigerte sich. No quería beschreibt nur die fehlende Lust.' },
    { type: 'mc', q: 'Bei welchem Satz ist klar, dass das Auto wirklich gekauft wurde?', choices: ['El coche costaba 20 000 euros.', 'El coche costó 20 000 euros.', 'El coche costaría 20 000 euros.'], correct: 1, explain: 'Costó nennt den Preis, der bezahlt wurde. Costaba beschreibt nur den Preis auf dem Schild.' },
    { type: 'mc', q: 'Was sagt der Satz? «Lucas tenía que entregar el informe el lunes.»', choices: ['Lucas hat den Bericht sicher abgegeben.', 'Es bleibt offen, ob Lucas den Bericht abgegeben hat.', 'Lucas hat den Bericht sicher nicht abgegeben.'], correct: 1, explain: 'Tenía que beschreibt nur die Pflicht. Ob sie erfüllt wurde, bleibt offen. Tuvo que würde heißen: Er hat es getan.' },
    { type: 'mc', q: 'La cerradura estaba rota, pero después de media hora por fin ___ abrir la puerta con una tarjeta.', choices: ['podía', 'pudiera', 'podría', 'pude'], correct: 3, explain: 'Por fin und das Ergebnis zeigen: Es ist gelungen. Dafür steht pude.' },
    { type: 'mc', q: 'Welche Form ist normgerecht? «Ayer ___ varios accidentes en la autopista por culpa de la niebla.»', choices: ['hubo', 'hubieron', 'habían', 'había'], correct: 0, explain: 'Unfälle sind Ereignisse: Indefinido. Haber für «es gibt» bleibt immer im Singular: hubo varios accidentes.' },
    { type: 'bucket', q: 'Zustand oder Ereignis?', buckets: ['Zustand, Hintergrund', 'Ereignis, Ergebnis'], entries: [['Ya sabía la noticia', 0], ['Supe la noticia por la radio', 1], ['Conocía muy bien el barrio', 0], ['Conocí a Eva en un tren', 1], ['No podía dormir con ese ruido', 0], ['Por fin pude hablar con ella', 1]], explain: 'Imperfecto beschreibt, wie es war. Indefinido nennt den Moment, in dem etwas geschah oder gelang.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['supe', 'ich erfuhr'], ['sabía', 'ich wusste'], ['conocí', 'ich lernte kennen'], ['no quise', 'ich weigerte mich'], ['pude', 'ich schaffte es']], explain: 'Im Indefinido werden diese Verben zu Ereignissen. Das Deutsche nimmt dafür oft ein anderes Verb.' },
    { type: 'fill', q: 'Cuando llegué a Madrid no ___ (yo, conocer) a nadie; a mis mejores amigos los conocí meses después.', answer: 'conocía', explain: 'Zustand bei der Ankunft: Ich kannte niemanden. Das Kennenlernen später steht im Indefinido (conocí).' },
    { type: 'fill', q: 'Mi abuela ___ (tener) que dejar la escuela a los doce años para trabajar en el campo y nunca volvió a estudiar.', answer: 'tuvo', explain: 'Sie musste es und hat es getan: tuvo que. Das zeigt auch die Folge (nunca volvió).' },
    { type: 'fill', q: 'La llamé tres veces y le rogué que viniera a la cena, pero no ___ (querer): se quedó en casa.', answer: 'quiso', explain: 'Sie hat sich geweigert, und es blieb dabei: no quiso.' },
    { type: 'fill', q: 'Al ver la cara de mi madre, ___ (yo, saber) enseguida que algo iba mal.', answer: 'supe', explain: 'In diesem Moment wurde es mir klar: supe. Enseguida zeigt den plötzlichen Wechsel.' },
    { type: 'fill', q: 'El piso que vimos ayer ___ (costar) 900 euros al mes, así que ni preguntamos.', answer: 'costaba', explain: 'Wir haben die Wohnung nicht genommen. Der Preis ist nur eine Beschreibung: costaba.' },
    { type: 'cloze', q: 'Ayer {1} (yo, tener) que ir al dentista, pero se me olvidó por completo. Mi hermana, en cambio, {2} (tener) que ir a urgencias de madrugada y pasó allí cuatro horas.', answer: ['tenía', 'tuvo'], explain: 'Tenía que: Die Pflicht bestand, wurde aber nicht erfüllt. Tuvo que: Sie musste und war wirklich dort.' },
    { type: 'cloze', q: '—¿Ya {1} (tú, saber) que Lucía y Dani se han separado?\n—No, lo {2} (yo, saber) anoche, por casualidad. Me quedé de piedra.\n—Pues yo tampoco tenía ni idea.', answer: ['sabías', 'supe'], explain: 'Sabías fragt nach dem Wissen (Zustand). Supe nennt den Moment, in dem ich es erfuhr.' },
    { type: 'cloze', q: 'Cuando sonó el despertador, {1} (ser) las siete y {2} (haber) una niebla espesísima. A las ocho {3} (haber) un apagón en todo el barrio y me quedé sin café.', answer: ['eran', 'había', 'hubo'], explain: 'Uhrzeit und Wetter sind Hintergrund: eran, había. Der Stromausfall ist ein Ereignis: hubo.' },
    { type: 'sort', q: 'Er weigerte sich, mir die Wahrheit zu sagen.', words: ['no', 'quiso', 'decirme', 'la', 'verdad'], answer: 'No quiso decirme la verdad', explain: 'Sich weigern = no querer im Indefinido: no quiso.' },
    { type: 'sort', q: 'Am Ende haben wir den letzten Zug noch erwischt.', words: ['al final', 'pudimos', 'coger', 'el último', 'tren'], answer: 'Al final pudimos coger el último tren|Pudimos coger el último tren al final|Pudimos al final coger el último tren', explain: 'Es ist gelungen: poder im Indefinido (pudimos).' },
    { type: 'error', q: 'Ayer sabía por un compañero que van a cerrar la fábrica.', bad: 'sabía', answer: 'supe', explain: 'Erfahren ist ein Ereignis mit Zeitpunkt (ayer): supe. Sabía heißt «ich wusste schon».' },
    { type: 'error', q: 'A mi mejor amiga la conocía en 2015, en un curso de alemán.', bad: 'conocía', answer: 'conocí', explain: 'Kennenlernen zu einem genauen Zeitpunkt: conocí.' },
    { type: 'error', q: 'El año pasado estaba tres meses en Chile por trabajo.', bad: 'estaba', answer: 'estuve', explain: 'Eine genannte, abgeschlossene Dauer (tres meses) verlangt das Indefinido: estuve.' },
    { type: 'error', q: 'Durante la reunión hubieron muchas preguntas sobre el presupuesto.', bad: 'hubieron', answer: 'hubo', explain: 'Haber im Sinn von «es gibt» ist unpersönlich und bleibt im Singular: hubo muchas preguntas.' },
    { type: 'transform', instr: 'Ersetze «enterarse de» durch «saber» in der passenden Vergangenheitszeit.', q: 'Ayer me enteré de que Luis se muda a Lisboa.', answer: 'Ayer supe que Luis se muda a Lisboa', explain: 'Erfahren = saber im Indefinido: supe que…' },
    { type: 'transform', instr: 'Ersetze «negarse a» durch «querer» (verneint, passende Zeit).', q: 'El testigo se negó a firmar la declaración.', answer: 'El testigo no quiso firmar la declaración', explain: 'Sich weigern = no querer im Indefinido.' },
    { type: 'transform', instr: 'Ersetze «conseguir» durch «poder» in der passenden Zeit.', q: 'Después de dos horas de cola conseguimos entrar.', answer: 'Después de dos horas de cola pudimos entrar', explain: 'Etwas schaffen = poder im Indefinido: pudimos entrar.' },
    { type: 'translate', q: 'Gestern habe ich erfahren, dass du umziehst. (mit «saber»)', answer: 'Ayer supe que te mudas|Ayer supe que te vas a mudar|Ayer supe que te ibas a mudar|Ayer supe que te mudabas|Ayer supe que te cambias de casa|Ayer supe que vas a mudarte|Ayer supe que ibas a mudarte', hint: 'umziehen = mudarse', explain: 'Erfahren = supe. Sabía würde bedeuten, dass du es schon wusstest.' },
    { type: 'translate', q: 'Ich habe meine Frau im Urlaub kennengelernt.', answer: 'Conocí a mi mujer en las vacaciones|Conocí a mi mujer de vacaciones|Conocí a mi mujer en vacaciones|Conocí a mi mujer durante las vacaciones|Conocí a mi esposa en las vacaciones|Conocí a mi esposa de vacaciones|Conocí a mi esposa en vacaciones|Conocí a mi esposa durante las vacaciones|A mi mujer la conocí de vacaciones|A mi mujer la conocí en vacaciones|A mi mujer la conocí en las vacaciones|A mi mujer la conocí durante las vacaciones', explain: 'Kennenlernen ist conocer im Indefinido. Vor der Person steht a.' },
    { type: 'translate', q: 'Wir mussten zwei Stunden warten (und haben es getan).', answer: 'Tuvimos que esperar dos horas|Nosotros tuvimos que esperar dos horas|Hemos tenido que esperar dos horas|Tuvimos que estar esperando dos horas', explain: 'Die Pflicht wurde erfüllt und die Dauer ist abgeschlossen: tuvimos que.' },
    { type: 'translate', q: 'Ich habe ihn eingeladen, aber er wollte nicht kommen (und kam nicht).', answer: 'Lo invité, pero no quiso venir|Le invité, pero no quiso venir|Lo he invitado, pero no ha querido venir|Le he invitado, pero no ha querido venir|Yo lo invité, pero no quiso venir|Yo le invité, pero no quiso venir', explain: 'Er hat sich geweigert: no quiso. No quería würde offen lassen, ob er am Ende doch kam.' },
  ],
},
{
  id: 'c1_futuro_condicional_valores',
  name: 'Conjetura, objeción y distancia',
  de: 'Vermutung, Einwand und Distanz mit Futuro und Condicional',
  desc: 'estará, habrá estado, estaría, habría estado — und «Yo diría que…»',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du weißt schon: <span class="es">Estará en casa</span> ist eine Vermutung über jetzt. Auf C1 brauchst du das ganze System, also auch Vermutungen über die Vergangenheit. Dazu kommen drei verwandte Werte: der Einwand (<span class="es">Habrá estudiado, pero…</span>), die bescheidene Meinung (<span class="es">Yo diría que…</span>) und die Distanz zu einer Nachricht, die du nicht selbst geprüft hast.</p>
<h3>Das System der Vermutung</h3>
<table>
<thead><tr><th>Ich weiß es</th><th>Ich vermute es</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Presente: está</td><td>Futuro: <b>estará</b></td><td>No contesta. <b>Estará</b> en la ducha.</td></tr>
<tr><td>Perfecto: ha estado</td><td>Futuro compuesto: <b>habrá estado</b></td><td>Tiene los ojos rojos. <b>Habrá estado</b> llorando.</td></tr>
<tr><td>Imperfecto oder Indefinido: estaba, estuvo</td><td>Condicional: <b>estaría</b></td><td>Ayer no vino. <b>Estaría</b> enfermo.</td></tr>
<tr><td>Pluscuamperfecto: había estado</td><td>Condicional compuesto: <b>habría estado</b></td><td>Olía a tabaco. <b>Habría estado</b> fumando.</td></tr>
</tbody>
</table>
<p>Die Regel: Nimm die Zeit, die du bei sicherem Wissen benutzen würdest, und geh eine Spalte nach rechts. Wörter wie <span class="es">probablemente</span> brauchst du dann nicht mehr.</p>
<h3>Drei verwandte Werte</h3>
<ul>
<li><b>Einwand:</b> Dieselben Formen vor <span class="es">pero</span>. <span class="es">Habrá estudiado mucho, pero no se nota.</span> <span class="es">Sería muy rico, pero vivía fatal.</span> Du lässt die Behauptung stehen und widersprichst ihrer Bedeutung.</li>
<li><b>Fragen an dich selbst:</b> <span class="es">¿Quién se lo habrá dicho?</span> <span class="es">¿Dónde habré puesto las llaves?</span> <span class="es">¿Qué querría ese hombre?</span> Niemand soll antworten, du wunderst dich nur.</li>
<li><b>Bescheidenheit:</b> <span class="es">Yo diría que te equivocas.</span> <span class="es">Me atrevería a decir que…</span> Das Condicional macht deine Meinung weicher.</li>
</ul>
<p>In der Presse gibt es außerdem das Condicional für ungeprüfte Nachrichten: <span class="es">El detenido <b>habría cometido</b> veinte robos.</span> Das heißt: So wird es berichtet. Manche Stilbücher spanischer Zeitungen lehnen diesen Gebrauch ab und empfehlen <span class="es">según la policía</span> oder <span class="es">al parecer</span>. Verstehen musst du ihn trotzdem, er ist sehr häufig.</p>
<div class="ex">—¿Por qué no vino Ana anoche? — Warum ist Ana gestern Abend nicht gekommen?<br>—No sé. <b>Tendría</b> trabajo. — Keine Ahnung. Sie hatte wohl zu tun.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche braucht für diese Werte kleine Wörter und Modalverben: «wohl», «dürfte», «muss», «soll», «mag sein». Wer sie wörtlich übersetzt, landet falsch. «Er dürfte krank sein» ist nicht <span class="es">debería estar enfermo</span> (das heißt: Er sollte eigentlich krank sein), sondern <span class="es">Estará enfermo</span>. «Er war wohl krank» ist <span class="es">Estaría enfermo</span>, also Condicional, obwohl im Deutschen nichts nach «würde» klingt. Und «Er soll reich sein» ist kein <span class="es">debe ser rico</span>, sondern <span class="es">Dicen que es rico</span> oder <span class="es">Al parecer es rico</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nach <span class="es">a lo mejor</span>, <span class="es">seguramente</span> oder <span class="es">supongo que</span> steht meist die normale Zeit: <span class="es">Supongo que está en casa.</span> Das Futuro der Vermutung steht für sich allein.</li>
<li><span class="es">deber de</span> + Infinitiv ist auch eine Vermutung: <span class="es">Debe de estar enfermo.</span> Ohne <span class="es">de</span> drückt <span class="es">deber</span> in erster Linie eine Pflicht aus.</li>
<li>Achte auf die Zeit: Für gestern passt <span class="es">estaría</span>, nicht <span class="es">estará</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Sag den Satz zuerst so, als wüsstest du es sicher. Dann tausche nur die Zeit: Presente wird Futuro, Vergangenheit wird Condicional, <span class="es">ha/había</span> wird <span class="es">habrá/habría</span>.</div>
`,
  items: [
    { type: 'mc', q: '—¿Por qué no vino Ana ayer a clase?\n—No sé, ___ enferma.', choices: ['estará', 'estaría', 'esté', 'estuviera'], correct: 1, explain: 'Sicher wäre: estaba enferma. Die Vermutung über die Vergangenheit steht im Condicional: estaría.' },
    { type: 'mc', q: 'Tienes los ojos rojos. ¿No ___ llorando?', choices: ['habrás estado', 'estarías', 'hayas estado', 'habrías estado'], correct: 0, explain: 'Sicher wäre: has estado llorando (Ergebnis jetzt sichtbar). Vermutung dazu: Futuro compuesto.' },
    { type: 'mc', q: 'Cuando llegamos al camping, el suelo estaba mojado: ___ durante la noche.', choices: ['habrá llovido', 'habría llovido', 'lloverá', 'haya llovido'], correct: 1, explain: 'Sicher wäre: había llovido (vor dem Ankommen). Die Vermutung dazu ist das Condicional compuesto.' },
    { type: 'mc', q: 'Wie sagst du am besten: «Er dürfte jetzt etwa fünfzig sein.»?', choices: ['Debería tener unos cincuenta años.', 'Tendrá unos cincuenta años.', 'Tenga unos cincuenta años.', 'Tendría que tener unos cincuenta años.'], correct: 1, explain: '«Dürfte» ist eine Vermutung über jetzt: Futuro. Debería und tendría que drücken eine Pflicht oder Erwartung aus.' },
    { type: 'mc', q: 'En una reunión, con modestia: «Yo ___ que el problema no es el dinero, sino la organización.»', choices: ['dijera', 'habré dicho', 'diría', 'dije'], correct: 2, explain: 'Condicional der Bescheidenheit: Yo diría que… macht die eigene Meinung weicher.' },
    { type: 'mc', q: 'Was drückt der Satz aus? «Sería muy rico, pero vivía en una casa que se caía a pedazos.»', choices: ['Er wäre gern reich gewesen.', 'Mag sein, dass er reich war, aber …', 'Er würde später reich werden.'], correct: 1, explain: 'Condicional + pero über die Vergangenheit ist ein Einwand: Die Behauptung (era rico) wird nicht bestätigt, nur stehen gelassen.' },
    { type: 'mc', q: 'Titular de prensa: «Según fuentes policiales, el detenido ___ más de veinte robos.»', choices: ['habría cometido', 'cometiera', 'haya cometido', 'habrá cometido'], correct: 0, explain: 'Condicional der Presse für ungeprüfte Nachrichten: «soll begangen haben». Die Zeitung übernimmt die Aussage nicht als eigene.' },
    { type: 'bucket', q: 'Worüber wird vermutet?', buckets: ['über jetzt', 'über Vergangenes'], entries: [['Serán las diez', 0], ['Tendría entonces unos veinte años', 1], ['Estará en un atasco', 0], ['Se habrá quedado dormido', 1], ['No sabrá la dirección', 0], ['Habría bebido demasiado', 1]], explain: 'Das einfache Futuro vermutet über jetzt. Futuro compuesto, Condicional und Condicional compuesto vermuten über Vergangenes.' },
    { type: 'pairs', q: 'Sicheres Wissen und passende Vermutung: Was gehört zusammen?', pairs: [['Está en casa', 'Estará en casa'], ['Ha salido', 'Habrá salido'], ['Estaba cansado', 'Estaría cansado'], ['Había salido', 'Habría salido'], ['Tuvo un problema', 'Tendría un problema']], explain: 'Presente wird Futuro, Perfecto wird Futuro compuesto, Imperfecto und Indefinido werden Condicional, Pluscuamperfecto wird Condicional compuesto.' },
    { type: 'fill', q: '—¿Qué hora es?\n—No llevo reloj, pero ___ (ser) las seis, más o menos.', answer: 'serán', explain: 'Vermutung über jetzt: Futuro. Bei Uhrzeiten im Plural: serán las seis.' },
    { type: 'fill', q: '—Juan todavía no ha llegado a la oficina.\n—Se ___ (quedar) dormido, como siempre.', answer: 'habrá quedado', explain: 'Sicher wäre: se ha quedado dormido. Vermutung dazu: Futuro compuesto.' },
    { type: 'fill', q: 'No sé cuántos años tenía mi bisabuela cuando emigró a Argentina; ___ (tener) unos dieciocho.', answer: 'tendría', explain: 'Sicher wäre: tenía. Vermutung über die Vergangenheit: Condicional.' },
    { type: 'fill', q: '¿Dónde ___ (yo, poner) las gafas? ¡Si las tenía en la mano hace un minuto!', answer: 'habré puesto', explain: 'Frage an sich selbst über etwas gerade Geschehenes (he puesto): Futuro compuesto.' },
    { type: 'fill', q: '—Tu primo ha aprobado todas las asignaturas.\n—___ (él, aprobar) todas, no te digo que no, pero no sabe ni escribir una carta.', answer: 'Habrá aprobado', explain: 'Einwand: Der Sprecher lässt «ha aprobado» stehen und setzt pero dagegen. Aus Perfecto wird Futuro compuesto.' },
    { type: 'fill', q: 'Mi abuelo no fue nunca a la escuela. ___ (ser) analfabeto, como decís vosotros, pero de negocios sabía más que nadie.', answer: 'Sería', explain: 'Einwand über die Vergangenheit: Aus era wird das Condicional sería, dann folgt pero.' },
    { type: 'cloze', q: '—Los vecinos no abren y tienen las persianas bajadas.\n—{1} (ellos, estar) de vacaciones.\n—Pero anoche oí ruidos en su piso.\n—{2} (ser) el gato.\n—¿Y quién {3} (dejar) esta mañana la luz de la escalera encendida?', answer: ['Estarán', 'Sería', 'habrá dejado'], explain: 'Jetzt: estarán. Gestern Abend (era el gato): sería. Heute Morgen (ha dejado): habrá dejado.' },
    { type: 'cloze', q: 'Solo son suposiciones, sin «probablemente»: Anoche encontré a mi padre dormido en el sofá con la tele puesta. {1} (estar) agotado, el pobre: {2} (trabajar) doce horas seguidas antes de volver a casa.', answer: ['Estaría', 'habría trabajado'], explain: 'Vermutung über estaba: estaría. Vermutung über había trabajado (noch davor): habría trabajado.' },
    { type: 'cloze', q: '—Este restaurante tiene tres estrellas.\n—{1} (tener) tres estrellas, pero la sopa está fría.\n—Bueno, el cocinero ha ganado muchos premios.\n—{2} (ganar) muchos premios, pero hoy no se ha esforzado. Yo {3} (decir) que ni ha probado la sopa.', answer: ['Tendrá', 'Habrá ganado', 'diría'], explain: 'Zwei Einwände: Presente wird Futuro (tendrá), Perfecto wird Futuro compuesto (habrá ganado). Yo diría que ist die bescheidene Meinung.' },
    { type: 'sort', q: 'Wer mag es ihm wohl gesagt haben?', words: ['quién', 'se', 'lo', 'habrá', 'dicho'], answer: '¿Quién se lo habrá dicho?', explain: 'Frage an sich selbst mit Futuro compuesto. Die Pronomen se lo stehen vor habrá.' },
    { type: 'sort', q: 'Er war wohl etwa zwanzig, als er heiratete.', words: ['tendría', 'unos', 'veinte años', 'cuando', 'se casó'], answer: 'Tendría unos veinte años cuando se casó|Cuando se casó tendría unos veinte años', explain: 'Vermutung über das Alter in der Vergangenheit: Condicional (tendría).' },
    { type: 'error', q: 'Marta no coge el teléfono; esté en la ducha.', bad: 'esté', answer: 'estará', explain: 'Eine Vermutung ohne Einleitung steht im Futuro, nicht im Subjuntivo: estará en la ducha.' },
    { type: 'error', q: 'Cuando se fue a vivir a Francia, mi tío tendrá unos treinta años.', bad: 'tendrá', answer: 'tendría', explain: 'Die Vermutung betrifft die Vergangenheit (tenía): Condicional tendría.' },
    { type: 'error', q: 'Habría estudiado mucho, como tú dices, pero no aprueba ni un examen.', bad: 'Habría', answer: 'Habrá', explain: 'Der Einwand bezieht sich auf «ha estudiado» mit Folgen für jetzt (no aprueba): Futuro compuesto, habrá estudiado.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit der Verbform aus (ohne «probablemente»).', q: 'Probablemente está en casa de sus padres.', answer: 'Estará en casa de sus padres', explain: 'Presente wird Futuro: estará.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit der Verbform aus (ohne «probablemente»).', q: 'Probablemente perdieron el tren.', answer: 'Perderían el tren', explain: 'Indefinido wird Condicional: perderían.' },
    { type: 'transform', instr: 'Mach die Meinung bescheidener: Benutze das Condicional von «decir».', q: 'Digo que os equivocáis.', answer: 'Diría que os equivocáis|Yo diría que os equivocáis', explain: 'Yo diría que… ist die übliche Form, um eine Meinung vorsichtig zu sagen.' },
    { type: 'translate', q: 'Er wird wohl im Stau stehen. (nur mit der Verbform, ohne «probablemente»)', answer: 'Estará en un atasco|Estará en el atasco|Estará atrapado en un atasco|Estará metido en un atasco|Él estará en un atasco|Estará parado en un atasco', hint: 'Stau = el atasco', explain: '«Wohl» ist im Spanischen das Futuro der Vermutung: estará.' },
    { type: 'translate', q: 'Wo mag ich wohl mein Handy hingelegt haben?', answer: '¿Dónde habré puesto el móvil?|¿Dónde habré puesto mi móvil?|¿Dónde habré dejado el móvil?|¿Dónde habré dejado mi móvil?|¿Dónde habré metido el móvil?|¿Dónde habré metido mi móvil?', explain: 'Frage an sich selbst über etwas Geschehenes: Futuro compuesto (habré puesto).' },
    { type: 'translate', q: 'Mag sein, dass sie viel gereist ist, aber sie spricht nur Deutsch. (mit Futuro compuesto)', answer: 'Habrá viajado mucho, pero solo habla alemán|Habrá viajado mucho, pero sólo habla alemán|Habrá viajado mucho, pero no habla más que alemán|Ella habrá viajado mucho, pero solo habla alemán|Habrá viajado mucho, pero únicamente habla alemán', explain: 'Einwand: «Mag sein, dass sie gereist ist» = Habrá viajado, dann pero.' },
    { type: 'translate', q: 'Es war wohl etwa drei Uhr, als sie nach Hause kamen. (nur mit der Verbform)', answer: 'Serían las tres cuando llegaron a casa|Serían las tres cuando volvieron a casa|Serían más o menos las tres cuando llegaron a casa|Serían sobre las tres cuando llegaron a casa|Serían las tres más o menos cuando llegaron a casa|Serían alrededor de las tres cuando llegaron a casa|Serían aproximadamente las tres cuando llegaron a casa|Cuando llegaron a casa serían las tres|Cuando volvieron a casa serían las tres|Serían como las tres cuando llegaron a casa|Serían las tres cuando regresaron a casa', explain: 'Vermutung über eine Uhrzeit in der Vergangenheit: Condicional im Plural, serían las tres.' },
  ],
},
{
  id: 'c1_subj_independiente',
  name: 'El subjuntivo en oraciones independientes',
  de: 'Subjuntivo im Hauptsatz',
  desc: '«Que aproveche», «Ojalá», «¡Quién pudiera!», «Ni que fueras tonto», «Que yo sepa»',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Den Subjuntivo kennst du vor allem aus Nebensätzen. Er steht aber auch in Sätzen, die ganz allein stehen: in Wünschen, Flüchen, Ausrufen und vorsichtigen Aussagen. Diese Sätze sind kurz, sehr häufig und klingen sofort nach echtem Spanisch.</p>
<h3>Die wichtigsten Muster</h3>
<table>
<thead><tr><th>Muster</th><th>Beispiel</th><th>Bedeutung</th></tr></thead>
<tbody>
<tr><td>Que + Presente de subjuntivo</td><td><b>Que aproveche.</b> Que te vaya bien.</td><td>Wunsch für andere</td></tr>
<tr><td>Que + Presente de subjuntivo</td><td><b>Que pase.</b> Que lo haga Luis.</td><td>Aufforderung an eine dritte Person</td></tr>
<tr><td>Ojalá + Subjuntivo</td><td>Ojalá <b>llueva</b> / <b>lloviera</b> / <b>hubiera llovido</b>.</td><td>möglich / unwahrscheinlich / zu spät</td></tr>
<tr><td>¡Quién + Imperfecto de subjuntivo!</td><td>¡Quién <b>pudiera</b>!</td><td>Ich wünschte, ich könnte.</td></tr>
<tr><td>Ni que + Imperfecto de subjuntivo</td><td>¡Ni que <b>fueras</b> tonto!</td><td>Als ob du dumm wärst!</td></tr>
<tr><td>Así + Subjuntivo</td><td>¡Así te <b>parta</b> un rayo!</td><td>Fluch: Soll dich doch der Blitz treffen!</td></tr>
<tr><td>Que yo sepa / recuerde</td><td><b>Que yo sepa</b>, no ha llamado nadie.</td><td>soweit ich weiß</td></tr>
</tbody>
</table>
<h3>Vielleicht: Der Modus hängt von der Stellung ab</h3>
<ul>
<li><span class="es">quizá(s)</span>, <span class="es">tal vez</span>, <span class="es">acaso</span>, <span class="es">posiblemente</span>, <span class="es">probablemente</span> <b>vor</b> dem Verb: beide Modi sind möglich. Der Subjuntivo zeigt mehr Zweifel: <span class="es">Quizá viene</span> / <span class="es">Quizá venga</span>.</li>
<li>Dieselben Wörter <b>nach</b> dem Verb: nur Indikativ. <span class="es">Está enfermo, tal vez.</span></li>
<li><span class="es">a lo mejor</span> steht immer mit Indikativ, <span class="es">puede que</span> immer mit Subjuntivo.</li>
</ul>
<h3>Höfliche Formen auf -ra</h3>
<p>Bei <span class="es">querer</span>, <span class="es">deber</span> und <span class="es">poder</span> kann das Imperfecto de subjuntivo auf <b>-ra</b> allein stehen und ersetzt dann das Condicional: <span class="es">Quisiera pedirle un favor.</span> <span class="es">Debieras descansar.</span> <span class="es">Pudiera ser.</span> Das klingt förmlich. Die Form auf -se geht hier nicht.</p>
<div class="ex">—Me han ofrecido un año en Buenos Aires. — Man hat mir ein Jahr in Buenos Aires angeboten.<br>—¡Quién <b>tuviera</b> tu suerte! — Hätte ich nur dein Glück!</div>
<div class="de"><b>Anders als im Deutschen:</b> Viele dieser Sätze sind im Deutschen feste Formeln ohne Verb: «Guten Appetit», «Gute Besserung», «Viel Spaß». Im Spanischen sind es ganze Sätze mit <span class="es">que</span> und Subjuntivo: <span class="es">Que aproveche, que te mejores, que te diviertas.</span> «Hoffentlich» ist kein Adverb wie im Deutschen, nach <span class="es">ojalá</span> muss der Subjuntivo stehen: nicht <span class="es">Ojalá viene</span>, sondern <span class="es">Ojalá venga</span>. Und bei «Als ob!» nehmen deutsche Lerner gern das Presente. Nach <span class="es">ni que</span> und <span class="es">como si</span> steht aber immer das Imperfecto de subjuntivo: <span class="es">¡Ni que fuera gratis!</span></div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">¡Quién pudiera!</span> ist keine Frage. Der Sprecher meint immer sich selbst.</li>
<li>Mit <span class="es">que</span> wiederholst du auch einen Befehl, den jemand überhört hat: <span class="es">¡Que te calles!</span></li>
<li>«Soweit ich weiß» ist <span class="es">que yo sepa</span>. Wörtliche Nachbauten mit <span class="es">tan lejos</span> gibt es nicht.</li>
</ul>
<div class="tip"><b>Tipp:</b> Bei <span class="es">ojalá</span> wählst du die Zeit wie in Bedingungssätzen: möglich = Presente, unwahrscheinlich oder unwirklich = Imperfecto, zu spät = Pluscuamperfecto.</div>
`,
  items: [
    { type: 'mc', q: 'Una maldición tradicional: «¡Así te ___ un rayo!»', choices: ['parte', 'parta', 'partirá', 'partiría'], correct: 1, explain: 'Así + Subjuntivo leitet einen Fluch ein: ¡Así te parta un rayo!' },
    { type: 'mc', q: '¡Ojalá ___ más tiempo libre! Pero con este trabajo es imposible.', choices: ['tenga', 'tendría', 'tuviera', 'tengo'], correct: 2, explain: 'Der Wunsch ist im Moment unwirklich (es imposible): ojalá + Imperfecto de subjuntivo.' },
    { type: 'mc', q: '¡Ni que ___ millonario! ¿Cómo voy a pagarte un hotel de cinco estrellas?', choices: ['sea', 'fuera', 'soy', 'sería'], correct: 1, explain: 'Nach ni que steht immer das Imperfecto de subjuntivo: Als ob ich Millionär wäre!' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Esté enfermo, tal vez.', 'A lo mejor esté enfermo.', 'Está enfermo, tal vez.', 'Puede que está enfermo.'], correct: 2, explain: 'Steht tal vez nach dem Verb, ist nur der Indikativ möglich. A lo mejor verlangt immer Indikativ, puede que immer Subjuntivo.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «¡Quién pudiera irse ahora de vacaciones!»', choices: ['Wer könnte jetzt in Urlaub fahren?', 'Ich wünschte, ich könnte jetzt in Urlaub fahren.', 'Jeder kann jetzt in Urlaub fahren.'], correct: 1, explain: '¡Quién + Imperfecto de subjuntivo! ist ein Wunsch des Sprechers für sich selbst, keine Frage.' },
    { type: 'mc', q: 'Welche Form ist in einem förmlichen Brief möglich? «___ solicitarle una entrevista personal.»', choices: ['Quisiese', 'Quisiera', 'Quiera', 'Quise'], correct: 1, explain: 'Quisiera (nur die Form auf -ra) kann allein stehen und ersetzt höflich das Condicional querría.' },
    { type: 'bucket', q: 'Welcher Modus ist bei «venir» möglich?', buckets: ['nur Indikativ', 'nur Subjuntivo', 'beide möglich'], entries: [['A lo mejor ___ mañana', 0], ['Ojalá ___ mañana', 1], ['Quizá ___ mañana', 2], ['Puede que ___ mañana', 1], ['Tal vez ___ mañana', 2], ['___ mañana, quizá', 0]], explain: 'A lo mejor: immer Indikativ. Ojalá und puede que: immer Subjuntivo. Quizá und tal vez vor dem Verb: beide. Nach dem Verb: nur Indikativ.' },
    { type: 'pairs', q: 'Ordne die deutsche Formel zu.', pairs: [['Que aproveche', 'Guten Appetit'], ['Que te mejores', 'Gute Besserung'], ['Que descanses', 'Schlaf gut'], ['Que yo sepa', 'Soweit ich weiß'], ['Que te diviertas', 'Viel Spaß']], explain: 'Wo das Deutsche eine Formel ohne Verb hat, bildet das Spanische einen Satz mit que + Subjuntivo.' },
    { type: 'fill', q: '—Me voy a la cama, estoy muerta.\n—Buenas noches, que ___ (tú, descansar).', answer: 'descanses', explain: 'Wunsch für andere: que + Presente de subjuntivo.' },
    { type: 'fill', q: 'Ojalá no ___ (yo, decir) aquello en la reunión de ayer; ahora todos están enfadados conmigo.', answer: 'hubiera dicho|hubiese dicho', explain: 'Der Wunsch betrifft etwas, das schon geschehen ist: ojalá + Pluscuamperfecto de subjuntivo.' },
    { type: 'fill', q: '¡Ni que yo ___ (tener) la culpa de que llueva! No me mires así.', answer: 'tuviera|tuviese', explain: 'Nach ni que steht das Imperfecto de subjuntivo: Als ob ich schuld wäre!' },
    { type: 'fill', q: '—¿Cuánta gente viene a la boda?\n—Que yo ___ (recordar), han invitado a unas cien personas.', answer: 'recuerde', explain: 'Que yo recuerde = soweit ich mich erinnere. Die Einschränkung steht im Subjuntivo.' },
    { type: 'fill', q: 'Yo no pienso fregar los platos otra vez. Que los ___ (fregar) tu hermano, que nunca hace nada.', answer: 'friegue', explain: 'Aufforderung an eine dritte Person: que + Subjuntivo. Fregar ist unregelmäßig: friegue.' },
    { type: 'fill', q: '¡Quién ___ (saber) tocar el piano como tú! Yo no tengo oído para la música.', answer: 'supiera|supiese', explain: '¡Quién + Imperfecto de subjuntivo!: Ich wünschte, ich könnte es.' },
    { type: 'cloze', q: '—Me voy, que tengo el examen de conducir.\n—¡Que {1} (tú, tener) suerte y que te {2} (salir) todo bien!\n—Gracias. ¡Ojalá {3} (yo, aprobar) a la primera!', answer: ['tengas', 'salga', 'apruebe|aprobara|aprobase'], explain: 'Wünsche mit que + Presente de subjuntivo. Nach ojalá steht bei einem möglichen Wunsch das Presente de subjuntivo; das Imperfecto würde mehr Zweifel zeigen.' },
    { type: 'cloze', q: '—¿Por qué me hablas tan despacio? ¡Ni que {1} (yo, ser) sordo!\n—Perdona, hombre, no te enfades.\n—No me enfado. Es que con mi jefe me pasa lo mismo. ¡Quién {2} (tener) tu paciencia para aguantarlo!', answer: ['fuera|fuese', 'tuviera|tuviese'], explain: 'Ni que und ¡Quién…! verlangen beide das Imperfecto de subjuntivo.' },
    { type: 'cloze', q: '—Camarero, {1} (yo, querer) pedirle un favor: ¿podría bajar un poco la música?\n—Por supuesto. Aquí tienen la paella. Que {2} (ustedes, aprovechar).\n—Gracias. Y que el cocinero no se {3} (olvidar) de que soy alérgico al marisco, por favor.', answer: ['quisiera|quería|querría', 'aprovechen', 'olvide'], explain: 'Höfliche Bitte: quisiera (auch quería oder querría). Wunsch: que aprovechen. Aufforderung an einen Dritten: que no se olvide.' },
    { type: 'sort', q: 'Gute Besserung!', words: ['que', 'te', 'mejores', 'pronto'], answer: 'Que te mejores pronto', explain: 'Que + Presente de subjuntivo von mejorarse. Das Pronomen te steht vor dem Verb.' },
    { type: 'sort', q: 'Hätte ich es doch früher gewusst!', words: ['ojalá', 'lo', 'hubiera', 'sabido', 'antes'], answer: 'Ojalá lo hubiera sabido antes', explain: 'Wunsch über die Vergangenheit: ojalá + Pluscuamperfecto de subjuntivo.' },
    { type: 'error', q: 'Ojalá tengo suerte mañana en la entrevista.', bad: 'tengo', answer: 'tenga', explain: 'Nach ojalá steht immer der Subjuntivo. «Hoffentlich» ist hier kein einfaches Adverb.' },
    { type: 'error', q: 'A lo mejor vengan mis padres este fin de semana.', bad: 'vengan', answer: 'vienen|vendrán', explain: 'A lo mejor steht immer mit Indikativ, anders als quizá oder puede que.' },
    { type: 'error', q: '¡Ni que seas el dueño de la empresa!', bad: 'seas', answer: 'fueras|fueses', explain: 'Nach ni que steht nie das Presente, sondern das Imperfecto de subjuntivo.' },
    { type: 'error', q: 'Que yo sé, la tienda cierra a las ocho.', bad: 'sé', answer: 'sepa', explain: 'Die feste Wendung für «soweit ich weiß» steht im Subjuntivo: que yo sepa.' },
    { type: 'transform', instr: 'Drücke das Bedauern als Wunsch mit «Ojalá» aus.', q: 'Es una pena que no hayas venido.', answer: 'Ojalá hubieras venido|Ojalá hubieses venido', explain: 'Für etwas, das nicht mehr zu ändern ist: ojalá + Pluscuamperfecto de subjuntivo.' },
    { type: 'transform', instr: 'Mach daraus einen Ausruf mit «¡Quién …!».', q: 'Me encantaría poder vivir junto al mar.', answer: '¡Quién pudiera vivir junto al mar!|¡Quién pudiese vivir junto al mar!', explain: 'Wunsch für sich selbst: ¡Quién + Imperfecto de subjuntivo!' },
    { type: 'transform', instr: 'Sag es direkt als Aufforderung an die dritte Person. Beginne mit «Que».', q: 'Dile a Pedro que entre.', answer: 'Que entre Pedro|Que Pedro entre|Que entre', explain: 'Aufforderung an Dritte: que + Presente de subjuntivo, ohne Hauptsatz.' },
    { type: 'translate', q: 'Hoffentlich regnet es morgen nicht!', answer: 'Ojalá no llueva mañana|Ojalá mañana no llueva|Ojalá que no llueva mañana|Ojalá que mañana no llueva|Espero que no llueva mañana|Espero que mañana no llueva', explain: '«Hoffentlich» = ojalá + Subjuntivo: ojalá no llueva.' },
    { type: 'translate', q: 'Soweit ich weiß, lebt sie in Valencia. (mit «que yo …»)', answer: 'Que yo sepa, vive en Valencia|Que yo sepa, ella vive en Valencia|Vive en Valencia, que yo sepa|Ella vive en Valencia, que yo sepa', explain: 'Que yo sepa steht im Subjuntivo. Der Rest des Satzes bleibt im Indikativ.' },
    { type: 'translate', q: 'Als ob ich dein Diener wäre! (mit «ni que»)', answer: '¡Ni que fuera tu criado!|Ni que yo fuera tu criado|Ni que fuese tu criado|Ni que yo fuese tu criado|Ni que fuera tu sirviente|Ni que fuese tu sirviente|Ni que yo fuera tu sirviente|Ni que fuera tu criada|Ni que fuese tu criada|Ni que yo fuera tu criada|Ni que fuera tu sirvienta|Ni que fuera yo tu criado', hint: 'Diener = el criado', explain: 'Ni que + Imperfecto de subjuntivo: empörtes «Als ob!».' },
    { type: 'translate', q: 'Viel Spaß auf der Party! (zu einem Freund, mit «que»)', answer: 'Que te diviertas en la fiesta|Que lo pases bien en la fiesta|Que te lo pases bien en la fiesta|Que disfrutes de la fiesta|Que disfrutes en la fiesta|Que disfrutes la fiesta|Que lo pases muy bien en la fiesta|Que te diviertas mucho en la fiesta|Que te lo pases muy bien en la fiesta', explain: 'Wünsche bildet das Spanische mit que + Presente de subjuntivo.' },
  ],
},
{
  id: 'c1_alternancia_modo',
  name: 'Un verbo, dos modos',
  de: 'Ein Verb, zwei Modi, zwei Bedeutungen',
  desc: 'Dice que viene oder dice que vengas — der Modus ändert, was das Verb bedeutet',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Bisher hast du gelernt: Dieses Verb verlangt Indikativ, jenes Subjuntivo. Bei einigen Verben stimmt das nicht. Sie können beides, und der Modus zeigt, <b>welche Bedeutung</b> gemeint ist. Das Grundprinzip kennst du schon: Der Indikativ teilt etwas mit, der Subjuntivo steht bei Aufforderung, Gefühl und Wertung.</p>
<h3>Mitteilen oder auffordern</h3>
<table>
<thead><tr><th>Verb</th><th>+ Indikativ</th><th>+ Subjuntivo</th></tr></thead>
<tbody>
<tr><td>decir, escribir, repetir</td><td>Dice que <b>viene</b>. (Er sagt, dass er kommt.)</td><td>Dice que <b>vengas</b>. (Er sagt, du sollst kommen.)</td></tr>
<tr><td>insistir en que</td><td>Insiste en que <b>tiene</b> razón. (beharrt darauf)</td><td>Insiste en que <b>nos quedemos</b>. (drängt)</td></tr>
<tr><td>avisar (de) que, recordar que</td><td>Te recuerdo que <b>hay</b> clase.</td><td>Recuérdale que <b>traiga</b> el libro.</td></tr>
<tr><td>convencer de que</td><td>Lo convencí de que <b>era</b> verdad. (überzeugen)</td><td>Lo convencí de que <b>viniera</b>. (überreden)</td></tr>
</tbody>
</table>
<h3>Wahrnehmen oder werten</h3>
<table>
<thead><tr><th>Verb</th><th>+ Indikativ</th><th>+ Subjuntivo</th></tr></thead>
<tbody>
<tr><td>sentir que</td><td>Siento que algo <b>va</b> mal. (spüren)</td><td>Siento que <b>te vayas</b>. (bedauern)</td></tr>
<tr><td>entender, comprender que</td><td>Entiendo que no <b>quieres</b> venir. (Ich schließe daraus.)</td><td>Entiendo que no <b>quieras</b> venir. (Ich habe Verständnis.)</td></tr>
<tr><td>admitir que</td><td>Admito que <b>me equivoqué</b>. (zugeben)</td><td>No admito que <b>me grites</b>. (dulden)</td></tr>
<tr><td>temer / temerse que</td><td>Me temo que no <b>puedo</b>. (leider, höflich)</td><td>Temo que <b>sea</b> tarde. (Angst haben)</td></tr>
<tr><td>parecer</td><td>Parece que <b>va</b> a llover.</td><td>Parece raro que no <b>llame</b>. No parece que <b>vaya</b> a llover.</td></tr>
</tbody>
</table>
<h3>Weitere Fälle</h3>
<ul>
<li><span class="es">esperar que</span> + Subjuntivo = hoffen: <span class="es">Espero que vengas.</span> <span class="es">esperar <b>a</b> que</span> + Subjuntivo = warten, bis: <span class="es">Espero a que termines.</span></li>
<li><span class="es">suponer que</span> + Indikativ = annehmen: <span class="es">Supongo que vendrá.</span> Als Gedankenspiel mit Subjuntivo: <span class="es">Suponiendo que venga…</span></li>
<li><span class="es">el hecho de que</span>: meist Subjuntivo, weil die Sache schon bekannt ist und nur bewertet wird: <span class="es">El hecho de que no haya llamado me preocupa.</span> Mit Indikativ stellst du sie als neue Information hin.</li>
<li><span class="es">se trata de que</span> + Subjuntivo nennt ein Ziel: <span class="es">Se trata de que todos participen.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche zeigt die Aufforderung mit «sollen»: «Er sagt, du <b>sollst</b> kommen.» Deutsche Lerner bauen das mit <span class="es">deber</span> nach oder vergessen den Modus ganz. <span class="es">Dice que vienes</span> heißt aber: Er behauptet, dass du kommst. Für «du sollst kommen» reicht der Subjuntivo: <span class="es">Dice que vengas.</span> Bei <span class="es">sentir</span> hilft die Kontrolle: «Es tut mir leid, dass» = Subjuntivo, «ich habe das Gefühl, dass» = Indikativ. Und «Ich fürchte, ich kann nicht» ist höflich gemeint, nicht ängstlich: <span class="es">Me temo que no puedo</span>, mit Indikativ.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Die Verneinung kippt oft den Modus: <span class="es">Parece que está</span>, aber <span class="es">No parece que esté</span>.</li>
<li><span class="es">parece</span> + Adjektiv oder Substantiv + <span class="es">que</span> ist eine Wertung: <span class="es">Parece mentira que…</span> + Subjuntivo.</li>
<li>Die Präposition bleibt: <span class="es">insistir <b>en</b> que</span>, <span class="es">convencer <b>de</b> que</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Frag dich: Gebe ich eine Information weiter? Dann Indikativ. Will jemand, dass etwas geschieht, oder bewertet jemand etwas? Dann Subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: '¡Niños! Mamá dice que ___ a cenar ya, que se enfría la sopa.', choices: ['venís', 'vengáis', 'vendréis', 'veníais'], correct: 1, explain: 'Die Mutter fordert auf: decir que + Subjuntivo. Venís wäre nur eine Mitteilung.' },
    { type: 'mc', q: 'El médico insiste en que el análisis ___ perfectamente normal, así que no te preocupes.', choices: ['sea', 'fuera', 'es', 'haya sido'], correct: 2, explain: 'Der Arzt beharrt auf einer Tatsache: insistir en que + Indikativ.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Siento que te vayas.»', choices: ['Ich spüre, dass du gehst.', 'Ich bedaure, dass du gehst.', 'Ich höre, dass du gehst.'], correct: 1, explain: 'Sentir que + Subjuntivo = bedauern. Mit Indikativ (siento que te vas) wäre es «spüren».' },
    { type: 'mc', q: 'En una ventanilla: «Me temo que no ___ ayudarle, señora: la oficina ya está cerrada.»', choices: ['pueda', 'puedo', 'pudiera', 'haya podido'], correct: 1, explain: 'Me temo que ist eine höfliche Formel für eine unangenehme Mitteilung und steht mit Indikativ.' },
    { type: 'mc', q: 'Daniel no quería salir, pero lo convencimos de que ___ con nosotros a la playa, y al final se apuntó.', choices: ['venía', 'vino', 'viniera', 'había venido'], correct: 2, explain: 'Convencer de que + Subjuntivo = überreden, etwas zu tun. Mit Indikativ heißt es «von einer Tatsache überzeugen».' },
    { type: 'mc', q: 'Entiendo perfectamente que ___ enfadada: yo en tu lugar también lo estaría.', choices: ['estarás', 'estarías', 'estuviste', 'estés'], correct: 3, explain: 'Der Sprecher zeigt Verständnis, er bewertet also: entender que + Subjuntivo.' },
    { type: 'mc', q: 'Parece mentira que con cuarenta años todavía no ___ freír un huevo.', choices: ['sepas', 'sabes', 'sabrás', 'sabías'], correct: 0, explain: 'Parece + Substantiv oder Adjektiv + que ist eine Wertung und verlangt Subjuntivo. Nur parece que allein steht mit Indikativ.' },
    { type: 'bucket', q: 'Information oder Aufforderung?', buckets: ['Information (Indikativ)', 'Aufforderung (Subjuntivo)'], entries: [['Dice que llega tarde', 0], ['Dice que lo esperemos', 1], ['Me avisó de que había huelga', 0], ['Me avisó de que no saliera', 1], ['Insiste en que es inocente', 0], ['Insiste en que firmemos hoy', 1]], explain: 'Dieselben Verben teilen mit dem Indikativ etwas mit und fordern mit dem Subjuntivo zu etwas auf.' },
    { type: 'pairs', q: 'Was bedeutet das Verb in diesem Satz?', pairs: [['Siento que hace frío', 'ich spüre'], ['Siento que haga frío', 'ich bedaure'], ['Admito que es difícil', 'ich gebe zu'], ['No admito que me grites', 'ich dulde nicht'], ['Espero a que termines', 'ich warte, bis']], explain: 'Der Modus zeigt die Bedeutung: sentir (spüren oder bedauern), admitir (zugeben oder dulden). Esperar a que heißt «warten, bis».' },
    { type: 'fill', q: 'Recuérdale a tu hermano que ___ (comprar) pan cuando vuelva del trabajo, que no queda nada.', answer: 'compre', explain: 'Recordar que + Subjuntivo: jemanden daran erinnern, etwas zu tun.' },
    { type: 'fill', q: 'El hecho de que no te ___ (él, llamar) en toda la semana no significa que se haya olvidado de ti.', answer: 'haya llamado|llamara|llamase', explain: 'Die Sache ist schon bekannt und wird nur bewertet: el hecho de que + Subjuntivo.' },
    { type: 'fill', q: 'No se trata de que ___ (tú, ganar) siempre, sino de que disfrutes jugando.', answer: 'ganes', explain: 'Se trata de que nennt ein Ziel und steht mit Subjuntivo, genau wie der zweite Teil (disfrutes).' },
    { type: 'fill', q: 'Siento que algo ___ (ir) mal entre nosotros, aunque no sé explicar qué es.', answer: 'va', explain: 'Hier heißt sentir «spüren, das Gefühl haben». Das ist eine Wahrnehmung: Indikativ.' },
    { type: 'fill', q: 'Le escribí a Laura que ___ (traer) el portátil a la reunión, pero se le olvidó.', answer: 'trajera|trajese', explain: 'Escribir que + Subjuntivo ist eine Aufforderung. Nach escribí steht das Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Comprendo que no ___ (vosotros, querer) venir después de lo que pasó; no os lo reprocho en absoluto.', answer: 'queráis', explain: 'Der Sprecher zeigt Verständnis (no os lo reprocho): comprender que + Subjuntivo.' },
    { type: 'cloze', q: '—¿Qué dice Marta en el mensaje?\n—Dice que {1} (ella, estar) en un atasco y que {2} (nosotros, empezar) a cenar sin ella.\n—Pues contéstale que no {3} (ella, preocuparse), que la esperamos.', answer: ['está', 'empecemos', 'se preocupe'], explain: 'Mitteilung: dice que está. Aufforderung: dice que empecemos, contéstale que no se preocupe.' },
    { type: 'cloze', q: 'El director insistió en que los datos {1} (ser) correctos, pero la auditora insistió en que se {2} (revisar) todo de nuevo. Al final lo convenció de que {3} (hacer) falta una segunda opinión.', answer: ['eran', 'revisara|revisase', 'hacía'], explain: 'Er beharrt auf einer Tatsache (eran). Sie verlangt eine Handlung (se revisara). Am Ende überzeugt sie ihn von einer Tatsache (hacía falta).' },
    { type: 'cloze', q: '—Me temo que no {1} (yo, poder) ir a tu fiesta: tengo guardia en el hospital.\n—¡Vaya! Siento mucho que no {2} (tú, poder) venir.\n—Yo también. Y temo que el jefe me {3} (poner) otra guardia en Navidad.', answer: ['puedo|podré|voy a poder', 'puedas', 'ponga'], explain: 'Me temo que (höfliche Mitteilung) + Indikativ. Sentir que (bedauern) und temer que (Angst haben) + Subjuntivo.' },
    { type: 'sort', q: 'Sag ihm, er soll mich heute Abend anrufen.', words: ['dile', 'que', 'me', 'llame', 'esta noche'], answer: 'Dile que me llame esta noche|Dile que esta noche me llame', explain: '«Er soll» ist im Spanischen decir que + Subjuntivo: que me llame.' },
    { type: 'sort', q: 'Kaum zu glauben, dass du es nicht weißt.', words: ['parece', 'mentira', 'que', 'no', 'lo', 'sepas'], answer: 'Parece mentira que no lo sepas', explain: 'Parece mentira que ist eine Wertung: Subjuntivo (sepas).' },
    { type: 'error', q: 'El profesor nos ha dicho que traemos el diccionario mañana sin falta.', bad: 'traemos', answer: 'traigamos', explain: 'Der Lehrer fordert auf («wir sollen»): decir que + Subjuntivo.' },
    { type: 'error', q: 'Siento que no puedes venir a mi boda; me hacía mucha ilusión.', bad: 'puedes', answer: 'puedas', explain: 'Sentir im Sinn von «bedauern» verlangt Subjuntivo: siento que no puedas.' },
    { type: 'error', q: 'Insisto en que usted se sienta en esta silla, por favor, y me escuche con calma.', bad: 'sienta', answer: 'siente', explain: 'Insistir en que als Aufforderung verlangt Subjuntivo. Bei sentarse (sich setzen) ist se sienta der Indikativ, der Subjuntivo heißt se siente.' },
    { type: 'transform', instr: 'Gib die Aufforderung wieder. Beginne mit «Dice que».', q: '«Esperadme en la puerta.»', answer: 'Dice que lo esperemos en la puerta|Dice que la esperemos en la puerta|Dice que le esperemos en la puerta', explain: 'Aus dem Imperativ wird decir que + Subjuntivo: que lo esperemos.' },
    { type: 'transform', instr: 'Gib die Information wieder. Beginne mit «Dice que».', q: '«Os espero en la puerta.»', answer: 'Dice que nos espera en la puerta', explain: 'Eine Mitteilung bleibt im Indikativ: dice que nos espera.' },
    { type: 'transform', instr: 'Verneine den Hauptsatz und passe den Modus an.', q: 'Parece que está contento con el resultado.', answer: 'No parece que esté contento con el resultado', explain: 'Parece que + Indikativ, aber no parece que + Subjuntivo.' },
    { type: 'translate', q: 'Meine Mutter sagt, du sollst sie anrufen.', answer: 'Mi madre dice que la llames|Mi madre dice que le llames|Dice mi madre que la llames|Mi madre dice que la llames por teléfono|Mi mamá dice que la llames', explain: '«Du sollst» nach sagen = decir que + Subjuntivo. Kein deber nötig.' },
    { type: 'translate', q: 'Ich fürchte, wir haben keine freien Zimmer mehr. (höflich, an der Rezeption)', answer: 'Me temo que no nos quedan habitaciones libres|Me temo que ya no nos quedan habitaciones libres|Me temo que no quedan habitaciones libres|Me temo que ya no quedan habitaciones libres|Me temo que ya no tenemos habitaciones libres|Me temo que no tenemos más habitaciones libres|Me temo que no tenemos habitaciones libres|Me temo que ya no hay habitaciones libres|Me temo que no hay habitaciones libres|Me temo que no hay más habitaciones libres', explain: 'Höfliches «ich fürchte» = me temo que + Indikativ.' },
    { type: 'translate', q: 'Ich verstehe gut, dass du müde bist. (Verständnis zeigen)', answer: 'Entiendo que estés cansado|Entiendo que estés cansada|Comprendo que estés cansado|Comprendo que estés cansada|Entiendo bien que estés cansado|Entiendo bien que estés cansada|Entiendo perfectamente que estés cansado|Entiendo perfectamente que estés cansada|Comprendo bien que estés cansado|Comprendo bien que estés cansada|Comprendo perfectamente que estés cansado|Comprendo perfectamente que estés cansada', explain: 'Verständnis ist eine Wertung: entender que + Subjuntivo.' },
    { type: 'translate', q: 'Wir haben ihn überredet, mit uns zu kommen. (mit «convencer de que»)', answer: 'Lo convencimos de que viniera con nosotros|Le convencimos de que viniera con nosotros|Lo convencimos de que viniese con nosotros|Le convencimos de que viniese con nosotros|Lo hemos convencido de que venga con nosotros|Le hemos convencido de que venga con nosotros|Lo convencimos de que se viniera con nosotros|Le convencimos de que se viniera con nosotros|Lo hemos convencido de que viniera con nosotros|Le hemos convencido de que viniera con nosotros', explain: 'Überreden = convencer de que + Subjuntivo.' },
  ],
},
{
  id: 'c1_correlacion_tiempos',
  name: 'La correlación de tiempos',
  de: 'Zeitenfolge mit ihren Ausnahmen',
  desc: 'Quiero que vengas, quería que vinieras — und wann die Regel nicht gilt',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Der Subjuntivo hat vier Zeiten. Welche du im Nebensatz nimmst, hängt zuerst von der Zeit im Hauptsatz ab. Das nennt man Zeitenfolge (<span class="es">correlación de tiempos</span>). Das Grundschema kennst du aus B2. Hier lernst du, wo es nicht gilt, und warum: Am Ende zählt, <b>wann</b> die Handlung des Nebensatzes wirklich liegt.</p>
<h3>Das Grundschema</h3>
<table>
<thead><tr><th>Hauptsatz</th><th>Nebensatz: gleichzeitig oder später</th><th>Nebensatz: vorher</th></tr></thead>
<tbody>
<tr><td>Presente, Futuro, Imperativ, Perfecto</td><td>Presente de subjuntivo: Quiero que <b>vengas</b>.</td><td>Perfecto de subjuntivo: Me alegra que <b>hayas venido</b>.</td></tr>
<tr><td>Indefinido, Imperfecto, Pluscuamperfecto, Condicional</td><td>Imperfecto de subjuntivo: Quería que <b>vinieras</b>.</td><td>Pluscuamperfecto de subjuntivo: Me alegró que <b>hubieras venido</b>.</td></tr>
</tbody>
</table>
<p>Wichtig: Auch das <b>Condicional</b> gehört zur zweiten Zeile. <span class="es">Me gustaría que vinieras.</span> <span class="es">Sería mejor que lo hicieras tú.</span> Nach dem Condicional compuesto steht Imperfecto oder Pluscuamperfecto: <span class="es">Me habría gustado que vinieras</span> oder <span class="es">que hubieras venido</span>.</p>
<h3>Die Ausnahmen</h3>
<ul>
<li><b>Hauptsatz in der Gegenwart, Nebensatz in der Vergangenheit:</b> Wenn du heute etwas über gestern denkst, steht im Nebensatz die Zeit, die dort passt. <span class="es">No creo que <b>estuviera</b> en casa ayer.</span> <span class="es">Me alegro de que <b>vinieras</b>.</span></li>
<li><b>Hauptsatz in der Vergangenheit, Aufforderung noch gültig:</b> <span class="es">Dijo que <b>vengas</b> mañana.</span> Der Auftrag ist noch offen, deshalb ist das Presente de subjuntivo möglich. Mit <span class="es">vinieras</span> bist du immer auf der sicheren Seite.</li>
<li><b>Perfecto im Hauptsatz:</b> beides möglich. <span class="es">Me ha pedido que <b>vaya</b></span> (noch zu tun) oder <span class="es">que <b>fuera</b></span> (schon erledigt oder ferner).</li>
<li><b>Allgemeine Wahrheiten in der indirekten Rede:</b> Sie bleiben im Presente de indicativo. <span class="es">Galileo afirmó que la Tierra <b>gira</b> alrededor del Sol.</span></li>
<li><b>como si</b> und <b>ni que</b> kümmern sich nie um den Hauptsatz: immer Imperfecto oder Pluscuamperfecto de subjuntivo.</li>
</ul>
<p>In Lateinamerika hörst du oft <span class="es">Me gustaría que vengas</span> oder <span class="es">Quería que lo sepas</span>. In gepflegter Schriftsprache und in Prüfungen gilt aber das Schema: <span class="es">que vinieras, que lo supieras</span>. Möglich, aber selten ist nach dem Condicional das Perfecto, wenn etwas bis jetzt geschehen sein soll: <span class="es">Me gustaría que lo hayas entendido.</span></p>
<div class="ex">—¿Qué te dijo la jefa? — Was hat die Chefin dir gesagt?<br>—Que te <b>llame</b> ahora mismo. Quería que <b>fueras</b> ayer a su despacho y no fuiste. — Ich soll dich sofort anrufen. Sie wollte, dass du gestern in ihr Büro kommst, und du warst nicht da.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche kennt keine Zeitenfolge. «Ich wollte, dass er <b>kommt</b>» steht im Präsens, obwohl der Hauptsatz in der Vergangenheit liegt. Deutsche Lerner sagen deshalb <span class="es">Quería que venga</span>. Richtig ist <span class="es">Quería que viniera</span>. Dieselbe Falle bei «Ich möchte gern, dass du kommst»: Weil <span class="es">me gustaría</span> ein Condicional ist, heißt es <span class="es">Me gustaría que vinieras</span>. Merke: «wollte», «möchte gern», «wäre gut» ziehen das Imperfecto de subjuntivo nach sich.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">Quisiera</span> und <span class="es">quería</span> als Höflichkeitsformen zählen wie Vergangenheit: <span class="es">Quisiera que me ayudaras.</span></li>
<li>Nach <span class="es">ojalá</span> gibt es keinen Hauptsatz. Dort wählt die Bedeutung die Zeit.</li>
<li>Das Perfecto de subjuntivo (<span class="es">haya venido</span>) steht fast nie nach einem Hauptsatz in der Vergangenheit.</li>
</ul>
<div class="tip"><b>Tipp:</b> Stell dir den Nebensatz als eigenen Satz im Indikativ vor. Presente oder Futuro wird Presente de subjuntivo, Perfecto wird Perfecto, Indefinido und Imperfecto werden Imperfecto de subjuntivo, Pluscuamperfecto bleibt Pluscuamperfecto.</div>
`,
  items: [
    { type: 'mc', q: 'Yo solo quería que me ___ la verdad, nada más.', choices: ['digas', 'dijeras', 'dirías', 'dices'], correct: 1, explain: 'Hauptsatz im Imperfecto (quería): Im Nebensatz steht das Imperfecto de subjuntivo.' },
    { type: 'mc', q: 'In gepflegter Sprache: «Nos gustaría que ___ más a menudo a vernos.»', choices: ['vengáis', 'vendríais', 'vinierais', 'venís'], correct: 2, explain: 'Das Condicional (nos gustaría) zählt wie eine Vergangenheitszeit: Imperfecto de subjuntivo. Nach que steht nie das Condicional.' },
    { type: 'mc', q: 'No creo que Luis ___ ayer en la fiesta; yo al menos no lo vi.', choices: ['esté', 'estaría', 'estaba', 'estuviera'], correct: 3, explain: 'Der Hauptsatz steht in der Gegenwart, aber die Handlung liegt gestern. Aus estuvo wird estuviera.' },
    { type: 'mc', q: 'Me habría encantado que me ___ antes de tomar la decisión, pero ya no tiene remedio.', choices: ['hubieras consultado', 'hayas consultado', 'consultes', 'habrías consultado'], correct: 0, explain: 'Nach dem Condicional compuesto steht Imperfecto oder Pluscuamperfecto de subjuntivo. Hier ist es unwirklich und vorbei: hubieras consultado.' },
    { type: 'mc', q: 'La jefa me ha dicho hace un momento que te ___ ahora mismo: quiere verte ya.', choices: ['llamaría', 'llamaba', 'llame', 'habría llamado'], correct: 2, explain: 'Hauptsatz im Perfecto, und der Auftrag ist noch zu erledigen: Presente de subjuntivo.' },
    { type: 'mc', q: 'Ya en la Antigüedad, algunos sabios griegos demostraron que la Tierra ___ redonda.', choices: ['fuera', 'es', 'sea', 'haya sido'], correct: 1, explain: 'Eine allgemeine Wahrheit kann in der indirekten Rede im Presente de indicativo bleiben. Demostrar que verlangt Indikativ.' },
    { type: 'bucket', q: 'Welche Subjuntivo-Zeit folgt nach dem Grundschema?', buckets: ['Presente oder Perfecto', 'Imperfecto oder Pluscuamperfecto'], entries: [['Quiero que…', 0], ['Quería que…', 1], ['Te pediré que…', 0], ['Me gustaría que…', 1], ['Dile que…', 0], ['Nos había pedido que…', 1]], explain: 'Presente, Futuro und Imperativ: Presente oder Perfecto de subjuntivo. Vergangenheitszeiten und Condicional: Imperfecto oder Pluscuamperfecto.' },
    { type: 'bucket', q: 'Wann liegt die Handlung des Nebensatzes?', buckets: ['gleichzeitig oder später', 'vor dem Hauptsatz'], entries: [['Dudo que venga', 0], ['Dudo que haya venido', 1], ['Dudaba que viniera', 0], ['Dudaba que hubiera venido', 1], ['Me alegra que estés aquí', 0], ['Me alegró que hubieras llamado', 1]], explain: 'Die zusammengesetzten Formen (haya venido, hubiera venido) zeigen, dass die Handlung vor dem Hauptsatz liegt.' },
    { type: 'fill', q: 'El médico me recomendó que ___ (yo, dejar) de fumar, y le hice caso.', answer: 'dejara|dejase', explain: 'Hauptsatz im Indefinido: Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Sería estupendo que ___ (vosotros, poder) quedaros unos días más con nosotros.', answer: 'pudierais|pudieseis', explain: 'Nach dem Condicional (sería) steht das Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Me sorprende que ayer no ___ (tú, decir) nada en la reunión; normalmente hablas mucho.', answer: 'dijeras|dijeses|hayas dicho', explain: 'Hauptsatz in der Gegenwart, Handlung gestern: Imperfecto de subjuntivo (dijeras). Auch das Perfecto (hayas dicho) ist möglich.' },
    { type: 'fill', q: 'La verdad, no me gustó nada que tus amigos ___ (llegar) dos horas tarde a la cena.', answer: 'llegaran|llegasen', explain: 'Hauptsatz im Indefinido (no me gustó): Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Cuando por fin llegué al restaurante, me molestó que ya ___ (ellos, empezar) a comer sin mí.', answer: 'hubieran empezado|hubiesen empezado', explain: 'Das Anfangen liegt vor dem Ärger (me molestó): Pluscuamperfecto de subjuntivo.' },
    { type: 'fill', q: 'Nos han pedido que ___ (nosotros, entregar) el informe antes del viernes, así que hay que darse prisa.', answer: 'entreguemos|entregáramos|entregásemos', explain: 'Nach dem Perfecto steht meist das Presente de subjuntivo, wenn der Auftrag noch offen ist. Das Imperfecto ist auch möglich.' },
    { type: 'cloze', q: 'De pequeño, mis padres siempre querían que {1} (yo, estudiar) Medicina. Ahora solo quieren que {2} (yo, ser) feliz, y se alegran de que por fin {3} (yo, encontrar) un trabajo que me gusta.', answer: ['estudiara|estudiase', 'sea', 'haya encontrado'], explain: 'Querían: Imperfecto de subjuntivo. Quieren: Presente de subjuntivo. Se alegran über etwas schon Geschehenes: Perfecto de subjuntivo.' },
    { type: 'cloze', q: '—Me encantaría que {1} (tú, venir) a mi boda.\n—Y a mí me habría encantado que me {2} (tú, avisar) con más tiempo: ya tengo los billetes para Japón.', answer: ['vinieras|vinieses', 'hubieras avisado|hubieses avisado|avisaras|avisases'], explain: 'Nach dem Condicional: Imperfecto de subjuntivo. Nach dem Condicional compuesto: Pluscuamperfecto (oder Imperfecto) de subjuntivo.' },
    { type: 'cloze', q: 'La semana pasada hablé con la casera. Le pedí que {1} (arreglar) la calefacción cuanto antes, y no me hizo ninguna gracia que me {2} (ella, contestar) de malos modos.', answer: ['arreglara|arreglase', 'contestara|contestase'], explain: 'Beide Hauptsätze stehen im Indefinido und liegen klar in der Vergangenheit: Imperfecto de subjuntivo.' },
    { type: 'sort', q: 'Ich möchte gern, dass du mit mir kommst.', words: ['me gustaría', 'que', 'vinieras', 'conmigo'], answer: 'Me gustaría que vinieras conmigo', explain: 'Nach me gustaría steht das Imperfecto de subjuntivo, auch wenn das Deutsche hier Präsens hat.' },
    { type: 'sort', q: 'Ich glaube nicht, dass er es damals wusste.', words: ['no creo', 'que', 'lo', 'supiera', 'entonces'], answer: 'No creo que lo supiera entonces|No creo que entonces lo supiera', explain: 'Ich glaube heute etwas über damals: Im Nebensatz steht das Imperfecto de subjuntivo.' },
    { type: 'error', q: 'Quería que me ayudes con la mudanza, pero al final lo hice todo solo.', bad: 'ayudes', answer: 'ayudaras|ayudases', explain: 'Deutsche Falle: «Ich wollte, dass du hilfst.» Nach quería steht das Imperfecto de subjuntivo.' },
    { type: 'error', q: 'Me gustaría que tengas más paciencia con tu hermano pequeño.', bad: 'tengas', answer: 'tuvieras|tuvieses', explain: 'Nach dem Condicional verlangt die Norm das Imperfecto de subjuntivo: que tuvieras.' },
    { type: 'error', q: 'Es una pena que no pudiste venir al concierto del sábado.', bad: 'pudiste', answer: 'pudieras|pudieses', explain: 'Es una pena que verlangt Subjuntivo. Für eine Handlung in der Vergangenheit: pudieras (auch möglich: hayas podido).' },
    { type: 'error', q: 'Mi cuñado habla como si sea el dueño del bar.', bad: 'sea', answer: 'fuera|fuese', explain: 'Nach como si steht immer das Imperfecto oder Pluscuamperfecto de subjuntivo, egal welche Zeit der Hauptsatz hat.' },
    { type: 'transform', instr: 'Setze den Hauptsatz ins Imperfecto und passe den Nebensatz an.', q: 'Quiero que me digas la verdad.', answer: 'Quería que me dijeras la verdad|Quería que me dijeses la verdad', explain: 'Quiero que + Presente de subjuntivo wird zu quería que + Imperfecto de subjuntivo.' },
    { type: 'transform', instr: 'Setze den Hauptsatz ins Condicional und passe den Nebensatz an.', q: 'Me gusta que me llames.', answer: 'Me gustaría que me llamaras|Me gustaría que me llamases', explain: 'Nach me gustaría steht das Imperfecto de subjuntivo.' },
    { type: 'transform', instr: 'Beginne mit «No creo que».', q: 'Estaba enfermo.', answer: 'No creo que estuviera enfermo|No creo que estuviese enfermo', explain: 'Aus dem Imperfecto de indicativo wird das Imperfecto de subjuntivo, obwohl der Hauptsatz im Presente steht.' },
    { type: 'translate', q: 'Ich wollte, dass du es weißt.', answer: 'Quería que lo supieras|Quería que lo supieses|Yo quería que lo supieras|Yo quería que lo supieses|Quería que tú lo supieras|Quería que tú lo supieses', explain: 'Im Deutschen Präsens (weißt), im Spanischen Imperfecto de subjuntivo nach quería.' },
    { type: 'translate', q: 'Es wäre besser, wenn ihr morgen kämt. (mit «que»)', answer: 'Sería mejor que vinierais mañana|Sería mejor que vinieseis mañana|Sería mejor que mañana vinierais|Sería mejor que mañana vinieseis', explain: 'Sería mejor que + Imperfecto de subjuntivo.' },
    { type: 'translate', q: 'Ich glaube nicht, dass sie gestern gearbeitet hat.', answer: 'No creo que trabajara ayer|No creo que trabajase ayer|No creo que ayer trabajara|No creo que ayer trabajase|No creo que haya trabajado ayer|No creo que ayer haya trabajado|No creo que ella trabajara ayer|No creo que ella trabajase ayer', explain: 'Heute glaube ich etwas über gestern: Imperfecto de subjuntivo (trabajara). Auch das Perfecto ist verbreitet.' },
    { type: 'translate', q: 'Er bat mich, ihm zu helfen.', answer: 'Me pidió que lo ayudara|Me pidió que lo ayudase|Me pidió que le ayudara|Me pidió que le ayudase|Él me pidió que lo ayudara|Él me pidió que le ayudara', explain: 'Pedir que + Subjuntivo. Nach dem Indefinido steht das Imperfecto de subjuntivo.' },
  ],
},
{
  id: 'c1_condicionales_alternativas',
  name: 'Condiciones sin «si»',
  de: 'Bedingungen ohne «si» und Sonderformen',
  desc: '«De haberlo sabido…», «Como llegues tarde…», «a no ser que», «Si lo sé, no vengo»',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die drei Typen von <span class="es">si</span>-Sätzen beherrschst du. Muttersprachler drücken Bedingungen aber oft ganz ohne <span class="es">si</span> aus: kürzer, eleganter oder mit einem besonderen Unterton wie Drohung, Einschränkung oder Mindestbedingung. In Zeitungen, Verträgen und Gesprächen begegnen dir diese Formen ständig.</p>
<h3>Kurzformen ohne konjugiertes Verb</h3>
<table>
<thead><tr><th>Form</th><th>Beispiel</th><th>Entspricht</th></tr></thead>
<tbody>
<tr><td>de + Infinitiv</td><td><b>De tener</b> tiempo, iría.</td><td>Si tuviera tiempo…</td></tr>
<tr><td>de + haber + Partizip</td><td><b>De haberlo sabido</b>, no habría venido.</td><td>Si lo hubiera sabido…</td></tr>
<tr><td>Gerundio</td><td><b>Yendo</b> en taxi, llegamos a tiempo.</td><td>Si vamos en taxi…</td></tr>
<tr><td>con + Infinitiv</td><td><b>Con estudiar</b> un poco, aprobarías.</td><td>Es reicht, wenn…</td></tr>
<tr><td>yo que tú, yo en tu lugar</td><td><b>Yo que tú</b>, aceptaría.</td><td>Si yo fuera tú…</td></tr>
</tbody>
</table>
<h3>Konjunktionen mit Subjuntivo</h3>
<ul>
<li><span class="es">como</span> + Subjuntivo: Warnung oder Drohung. <span class="es">Como llegues tarde, me enfado.</span></li>
<li><span class="es">a no ser que</span>, <span class="es">salvo que</span>, <span class="es">a menos que</span>, <span class="es">excepto que</span> = es sei denn, außer wenn. <span class="es">Iremos a no ser que llueva.</span></li>
<li><span class="es">en (el) caso de que</span> = falls. <span class="es">En caso de que haya problemas, llámame.</span> Ohne <span class="es">que</span> folgt Infinitiv oder Substantiv: <span class="es">en caso de incendio</span>.</li>
<li><span class="es">siempre que</span>, <span class="es">siempre y cuando</span>, <span class="es">con tal de que</span> = vorausgesetzt, dass. <span class="es">Te lo presto siempre que me lo devuelvas.</span></li>
<li><span class="es">con que</span> = es genügt, dass. <span class="es">Con que me llames, me basta.</span></li>
<li><span class="es">a poco que</span> = wenn auch nur ein bisschen. <span class="es">A poco que te esfuerces, lo conseguirás.</span></li>
</ul>
<p>Achtung: <span class="es">excepto si</span> und <span class="es">salvo si</span> verhalten sich wie <span class="es">si</span> und stehen mit Indikativ: <span class="es">excepto si llueve</span>.</p>
<h3>Sonderformen mit si</h3>
<ul>
<li><b>Umgangssprache:</b> <span class="es">Si lo sé, no vengo.</span> Gemeint ist die Vergangenheit: <span class="es">Si lo hubiera sabido, no habría venido.</span> Das Presente macht den Satz kurz und lebhaft. In geschriebenen Texten nimmst du die volle Form.</li>
<li><b>si + Imperfecto de indicativo</b> in beiden Teilen ist keine unwirkliche Bedingung, sondern heißt «immer wenn»: <span class="es">Si hacía sol, comíamos en el jardín.</span></li>
</ul>
<div class="ex"><b>Como</b> no me <b>devuelvas</b> el dinero, se lo cuento a tu madre. — Wenn du mir das Geld nicht zurückgibst, erzähle ich es deiner Mutter.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche kann das «wenn» weglassen und das Verb nach vorn stellen: «<b>Hätte</b> ich das gewusst, …». Im Spanischen geht das nicht mit dem Verb allein. Du brauchst <span class="es">si</span> oder <span class="es">de</span> + Infinitiv: <span class="es">De haberlo sabido, …</span> Zweite Falle: «falls» und «es sei denn» stehen im Deutschen mit Indikativ, <span class="es">en caso de que</span> und <span class="es">a no ser que</span> immer mit Subjuntivo. Dritte Falle: <span class="es">como</span> + Indikativ am Satzanfang heißt «da, weil» (<span class="es">Como llegas tarde…</span>). Erst der Subjuntivo macht daraus eine Bedingung.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nach <span class="es">de</span> steht der Infinitiv, nie das Gerundio: <span class="es">de haber sabido</span>, nicht <span class="es">de habiendo sabido</span>.</li>
<li><span class="es">siempre que</span> + Indikativ heißt «jedes Mal, wenn»: <span class="es">Siempre que viene, trae flores.</span></li>
<li>Bei <span class="es">yo que tú</span> steht im Hauptsatz das Condicional, locker auch das Imperfecto.</li>
</ul>
<div class="tip"><b>Tipp:</b> Für Texte auf C1 reichen dir drei Formen aktiv: <span class="es">de haber</span> + Partizip, <span class="es">a no ser que</span> und <span class="es">siempre que</span>. Die anderen solltest du sicher verstehen.</div>
`,
  items: [
    { type: 'mc', q: 'De ___ que venías, habría preparado algo especial para cenar.', choices: ['sabido', 'haber sabido', 'habiendo sabido', 'supiera'], correct: 1, explain: 'Unwirkliche Bedingung in der Vergangenheit ohne si: de + haber + Partizip.' },
    { type: 'mc', q: 'Te lo advierto: como ___ a llegar tarde, no te espero más.', choices: ['vuelves', 'volverás', 'vuelvas', 'volverías'], correct: 2, explain: 'Como + Subjuntivo ist eine Warnung: Wenn du noch einmal … Mit Indikativ würde como «da, weil» bedeuten.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Si hacía buen tiempo, comíamos en el jardín.»', choices: ['Wenn schönes Wetter wäre, würden wir im Garten essen.', 'Immer wenn schönes Wetter war, aßen wir im Garten.', 'Wenn schönes Wetter gewesen wäre, hätten wir im Garten gegessen.'], correct: 1, explain: 'Si + Imperfecto de indicativo in beiden Teilen beschreibt eine Gewohnheit: immer wenn.' },
    { type: 'mc', q: 'Was meint jemand, der nach einer langweiligen Party sagt: «Si lo sé, no vengo.»?', choices: ['Wenn ich es erfahre, komme ich nicht.', 'Ich weiß nicht, ob ich komme.', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.'], correct: 2, explain: 'Umgangssprachlich steht das Presente für eine unwirkliche Bedingung in der Vergangenheit: si lo hubiera sabido, no habría venido.' },
    { type: 'mc', q: 'No necesito un informe largo. Con que me ___ un mensaje al llegar, me quedo tranquila.', choices: ['mandas', 'mandes', 'mandarás', 'mandarías'], correct: 1, explain: 'Con que + Subjuntivo nennt eine Mindestbedingung: Es genügt, dass …' },
    { type: 'mc', q: 'No me llames al trabajo, excepto si ___ una emergencia.', choices: ['haya', 'habría', 'hay', 'habrá'], correct: 2, explain: 'Excepto si verhält sich wie si: Presente de indicativo. Mit excepto que stünde der Subjuntivo (haya).' },
    { type: 'bucket', q: 'Was folgt auf den Ausdruck?', buckets: ['Subjuntivo', 'Infinitiv', 'Indikativ'], entries: [['a no ser que', 0], ['en caso de', 1], ['salvo si', 2], ['siempre y cuando', 0], ['de (statt si)', 1], ['a poco que', 0]], explain: 'Konjunktionen mit que verlangen hier den Subjuntivo. Nach de und en caso de (ohne que) steht der Infinitiv. Salvo si und excepto si stehen wie si mit Indikativ.' },
    { type: 'pairs', q: 'Welche Formen bedeuten dasselbe?', pairs: [['De haberlo sabido', 'Si lo hubiera sabido'], ['Yendo en metro', 'Si vas en metro'], ['Yo que tú', 'Si yo fuera tú'], ['Como no vengas', 'Si no vienes (Warnung)'], ['Salvo que llueva', 'Excepto si llueve']], explain: 'Jede Bedingung ohne si lässt sich in einen si-Satz zurückverwandeln.' },
    { type: 'fill', q: 'De ___ (yo, tener) más tiempo libre, te ayudaría con mucho gusto, pero esta semana es imposible.', answer: 'tener', explain: 'De + Infinitiv ersetzt den si-Satz (si tuviera). Der Infinitiv bleibt unverändert.' },
    { type: 'fill', q: 'Puedes venir con nosotros al museo siempre y cuando ___ (tú, portarse) bien.', answer: 'te portes', explain: 'Siempre y cuando = vorausgesetzt, dass. Es steht immer mit Subjuntivo.' },
    { type: 'fill', q: 'A poco que ___ (tú, esforzarse), aprobarás: el examen es facilísimo.', answer: 'te esfuerces', explain: 'A poco que + Subjuntivo: wenn du dich auch nur ein bisschen anstrengst.' },
    { type: 'fill', q: 'Yo que tú, no le ___ (decir) nada todavía; esperaría a que se calmara.', answer: 'diría|decía', explain: 'Nach yo que tú steht das Condicional (diría), in lockerer Sprache auch das Imperfecto (decía).' },
    { type: 'fill', q: 'De niños, si ___ (nevar), no íbamos al colegio y nos pasábamos el día jugando en la calle.', answer: 'nevaba', explain: 'Gewohnheit in der Vergangenheit (immer wenn): si + Imperfecto de indicativo.' },
    { type: 'fill', q: 'Como no ___ (vosotros, callarse) ahora mismo, os quedáis sin postre.', answer: 'os calléis', explain: 'Drohung: como + Subjuntivo. Im Hauptsatz steht oft das Presente.' },
    { type: 'cloze', q: 'Usa el gerundio y «de» + infinitivo compuesto:\n—¿Cogemos el metro?\n—Mejor un taxi: {1} (ir) en taxi, llegamos en diez minutos.\n—¡Qué caro! De {2} (yo, saberlo), habría salido antes de casa.', answer: ['yendo', 'haberlo sabido'], explain: 'Das Gerundio kann eine Bedingung ausdrücken (si vamos). De + haber + Partizip steht für si lo hubiera sabido.' },
    { type: 'cloze', q: '—Mamá, ¿puedo ir al concierto?\n—Sí, siempre que {1} (tú, volver) antes de las doce. Y como {2} (tú, llegar) un minuto tarde, no sales en un mes.\n—Vale. A no ser que {3} (haber) huelga de metro, estaré aquí a las doce menos cuarto.', answer: ['vuelvas', 'llegues', 'haya'], explain: 'Siempre que (vorausgesetzt), como (Drohung) und a no ser que (es sei denn) stehen alle mit Subjuntivo.' },
    { type: 'cloze', q: 'Aviso en un hotel: «En caso de que {1} (sonar) la alarma, abandonen el edificio por las escaleras. No utilicen el ascensor salvo que el personal se lo {2} (indicar). Con {3} (seguir) estas instrucciones, evitarán riesgos innecesarios.»', answer: ['suene', 'indique', 'seguir'], explain: 'En caso de que und salvo que + Subjuntivo. Con + Infinitiv: Es reicht, wenn Sie …' },
    { type: 'sort', q: 'An deiner Stelle würde ich es nicht kaufen.', words: ['yo', 'que', 'tú', 'no', 'lo', 'compraría'], answer: 'Yo que tú no lo compraría', explain: 'Yo que tú + Condicional. Die Reihenfolge yo que tú ist fest.' },
    { type: 'sort', q: 'Hätte ich das gewusst, hätte ich es dir nicht erzählt. (umgangssprachlich)', words: ['si', 'lo sé', 'no', 'te lo', 'cuento'], answer: 'Si lo sé, no te lo cuento', explain: 'In lockerer Sprache steht zweimal das Presente für eine unwirkliche Bedingung in der Vergangenheit.' },
    { type: 'error', q: 'En caso de que llueve, la boda se celebrará en el salón del hotel.', bad: 'llueve', answer: 'llueva', explain: 'Deutsche Falle: «falls es regnet» hat Indikativ, en caso de que verlangt Subjuntivo.' },
    { type: 'error', q: 'A no ser que me llamas antes de las ocho, saldré sin ti.', bad: 'llamas', answer: 'llames', explain: 'A no ser que (es sei denn) steht immer mit Subjuntivo.' },
    { type: 'error', q: 'De habiendo estudiado más, habrías aprobado el examen sin problemas.', bad: 'habiendo', answer: 'haber', explain: 'Nach der Präposition de steht der Infinitiv: de haber estudiado.' },
    { type: 'transform', instr: 'Ersetze den si-Satz durch «de» + Infinitiv.', q: 'Si lo hubiera sabido, te habría avisado.', answer: 'De haberlo sabido, te habría avisado|De haberlo sabido, te hubiera avisado', explain: 'Si + Pluscuamperfecto de subjuntivo wird zu de + haber + Partizip. Das Pronomen lo hängt an haber.' },
    { type: 'transform', instr: 'Ersetze «si no» durch «a no ser que».', q: 'Si no llueve, cenaremos en la terraza.', answer: 'A no ser que llueva, cenaremos en la terraza|Cenaremos en la terraza a no ser que llueva', explain: 'A no ser que enthält die Verneinung schon und verlangt den Subjuntivo: a no ser que llueva.' },
    { type: 'transform', instr: 'Formuliere als Warnung mit «como» + Subjuntivo.', q: 'Si no te das prisa, perdemos el tren.', answer: 'Como no te des prisa, perdemos el tren|Como no te des prisa, perderemos el tren|Como no te des prisa, vamos a perder el tren', explain: 'Como + Subjuntivo: no te des. Der Hauptsatz bleibt, wie er ist.' },
    { type: 'transform', instr: 'Schreibe den umgangssprachlichen Satz in gepflegter Sprache (si + Pluscuamperfecto de subjuntivo).', q: 'Si lo sé, no vengo.', answer: 'Si lo hubiera sabido, no habría venido|Si lo hubiese sabido, no habría venido|Si lo hubiera sabido, no hubiera venido|Si lo hubiese sabido, no hubiera venido|Si lo hubiese sabido, no hubiese venido|Si lo hubiera sabido, no hubiese venido', explain: 'Die volle Form: si + Pluscuamperfecto de subjuntivo, im Hauptsatz Condicional compuesto.' },
    { type: 'translate', q: 'An deiner Stelle würde ich mit ihr sprechen.', answer: 'Yo que tú, hablaría con ella|Yo en tu lugar hablaría con ella|En tu lugar, yo hablaría con ella|En tu lugar hablaría con ella|Yo de ti hablaría con ella|Si yo fuera tú, hablaría con ella|Si fuera tú, hablaría con ella|Yo que tú, hablaba con ella', explain: '«An deiner Stelle» = yo que tú oder yo en tu lugar, dann Condicional.' },
    { type: 'translate', q: 'Falls du Hilfe brauchst, ruf mich an. (mit «en caso de que»)', answer: 'En caso de que necesites ayuda, llámame|En el caso de que necesites ayuda, llámame|Llámame en caso de que necesites ayuda|Llámame en el caso de que necesites ayuda', explain: 'En caso de que + Subjuntivo: necesites.' },
    { type: 'translate', q: 'Wir kommen, es sei denn, unser Sohn ist krank. (mit «a no ser que»)', answer: 'Vendremos a no ser que nuestro hijo esté enfermo|Iremos a no ser que nuestro hijo esté enfermo|Venimos a no ser que nuestro hijo esté enfermo|Vamos a no ser que nuestro hijo esté enfermo|Vendremos a no ser que nuestro hijo esté malo|Iremos a no ser que nuestro hijo esté malo|A no ser que nuestro hijo esté enfermo, vendremos|A no ser que nuestro hijo esté enfermo, iremos|Vamos a ir a no ser que nuestro hijo esté enfermo|Vamos a venir a no ser que nuestro hijo esté enfermo', explain: '«Es sei denn» = a no ser que + Subjuntivo. Krank sein ist ein Zustand: estar enfermo.' },
    { type: 'translate', q: 'Hätte ich es gewusst, wäre ich zu Hause geblieben. (mit «de» + Infinitiv)', answer: 'De haberlo sabido, me habría quedado en casa|De haberlo sabido, me hubiera quedado en casa|De haberlo sabido, me hubiese quedado en casa|De haberlo sabido, yo me habría quedado en casa', explain: 'Das Deutsche stellt das Verb nach vorn (Hätte ich …). Das Spanische nimmt de + haber + Partizip.' },
  ],
},
{
  id: 'c1_concesivas_avanzadas',
  name: 'Concesivas avanzadas',
  de: 'Konzessivsätze für Fortgeschrittene',
  desc: 'por muy … que, aun + Gerundio, si bien, y eso que, digan lo que digan',
  area: 'conectores',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <span class="es">aunque</span> und <span class="es">a pesar de</span> kommst du weit. Auf C1 sollst du aber auch die Formen kennen, mit denen Muttersprachler einen Einwand je nach Situation färben: sachlich in einem Bericht, empört im Gespräch oder trotzig. Jede Form hat ihren Modus und ihr Register.</p>
<h3>Überblick</h3>
<table>
<thead><tr><th>Form</th><th>Modus</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>por (muy) + Adjektiv + que</td><td>Subjuntivo</td><td><b>Por difícil que</b> sea, lo haré.</td></tr>
<tr><td>por mucho / más / poco que</td><td>Subjuntivo (egal wie viel), Indikativ (Tatsache)</td><td><b>Por poco que</b> ganes, ahorra.</td></tr>
<tr><td>aun + Gerundio</td><td>ohne konjugiertes Verb</td><td><b>Aun sabiendo</b> la verdad, calló.</td></tr>
<tr><td>si bien</td><td>Indikativ, formell</td><td><b>Si bien</b> es caro, merece la pena.</td></tr>
<tr><td>y eso que</td><td>Indikativ, gesprochen</td><td>Ha suspendido, <b>y eso que</b> estudió.</td></tr>
<tr><td>con lo que / con lo + Adjektiv + que</td><td>Indikativ, gesprochen</td><td>¡<b>Con lo que</b> ha estudiado!</td></tr>
<tr><td>Verdopplung</td><td>Subjuntivo</td><td><b>Digan lo que digan</b>, iré.</td></tr>
<tr><td>así (= aunque)</td><td>Subjuntivo, nachdrücklich</td><td>No iré <b>así me maten</b>.</td></tr>
</tbody>
</table>
<h3>So benutzt du die Formen</h3>
<ul>
<li><b>Verdopplung:</b> Subjuntivo + Relativwort + derselbe Subjuntivo. <span class="es">pase lo que pase</span>, <span class="es">sea como sea</span>, <span class="es">vayas donde vayas</span>, <span class="es">cueste lo que cueste</span>, <span class="es">quieras o no</span>. Das entspricht dem deutschen «was auch immer», «wie auch immer», «wo auch immer».</li>
<li><b>y eso que</b> steht nach dem Hauptsatz und liefert die Tatsache, die eigentlich dagegen sprach: <span class="es">No tiene frío, y eso que va en camiseta.</span></li>
<li><b>con lo que</b> ist ein Ausruf mit Verwunderung: <span class="es">¡Con lo listo que es, y no encuentra trabajo!</span> Das Adjektiv passt sich an: <span class="es">con lo lista que es ella</span>.</li>
<li><b>aun cuando</b> ist ein förmliches <span class="es">aunque</span>. <b>aun a riesgo de</b> + Infinitiv = selbst auf die Gefahr hin, zu …</li>
<li><b>pese a (que)</b> ist die Schriftform von <span class="es">a pesar de (que)</span>: <span class="es">pese a las críticas</span>, <span class="es">pese a que hubo críticas</span>.</li>
<li><b>(aun) a sabiendas de que</b> + Indikativ = obwohl jemand genau weiß, dass: <span class="es">Lo hizo a sabiendas de que estaba prohibido.</span></li>
</ul>
<div class="ex"><b>Por mucho que</b> me lo <b>expliques</b>, no lo voy a entender. — Du kannst es mir erklären, so viel du willst, ich werde es nicht verstehen.</div>
<div class="de"><b>Anders als im Deutschen:</b> «Was auch immer sie sagen» bauen deutsche Lerner mit <span class="es">siempre</span> oder <span class="es">también</span> nach. Das Spanische verdoppelt einfach das Verb im Subjuntivo: <span class="es">digan lo que digan</span>. Für «so … auch» gibt es kein eigenes Wort, sondern <span class="es">por … que</span> + Subjuntivo: «so müde du auch bist» = <span class="es">por (muy) cansado que estés</span>. Und <span class="es">si bien</span> hat nichts mit «wenn» oder «gut» zu tun: Es heißt «zwar» oder «obwohl» und steht mit Indikativ.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">aun</span> ohne Akzent heißt «sogar, selbst» (<span class="es">aun así, aun sabiendo</span>). <span class="es">aún</span> mit Akzent heißt «noch».</li>
<li>Nach <span class="es">y eso que</span> und <span class="es">si bien</span> steht nie der Subjuntivo.</li>
<li><span class="es">por muy</span> nur vor Adjektiv oder Adverb, <span class="es">por mucho/a/os/as</span> vor Substantiv, <span class="es">por mucho que</span> vor dem Verb.</li>
</ul>
<div class="tip"><b>Tipp:</b> Für deine eigenen Texte: <span class="es">si bien</span> und <span class="es">pese a</span> in Berichten und Briefen, <span class="es">y eso que</span> und <span class="es">con lo que</span> nur im Gespräch.</div>
`,
  items: [
    { type: 'mc', q: 'Por ___ que parezca, nunca he estado en París, y eso que vivo a dos horas.', choices: ['extrañamente', 'extraño', 'tan extraño', 'muy'], correct: 1, explain: 'Por + Adjektiv + que + Subjuntivo: por extraño que parezca. Por muy allein ohne Adjektiv geht nicht.' },
    { type: 'mc', q: '___ sabiendo que era peligroso, decidió cruzar el río a nado.', choices: ['Aún', 'Aunque', 'Aun', 'A pesar'], correct: 2, explain: 'Aun (ohne Akzent) + Gerundio = selbst wenn, obwohl. Aún mit Akzent heißt «noch». Aunque braucht ein konjugiertes Verb.' },
    { type: 'mc', q: 'No ha aprobado el examen, ___ ha estudiado día y noche.', choices: ['si bien que', 'y eso que', 'por mucho', 'aun'], correct: 1, explain: 'Y eso que + Indikativ steht nach dem Hauptsatz und nennt die Tatsache, die dagegen sprach.' },
    { type: 'mc', q: '«___, no pienso cambiar de opinión.»', choices: ['Dicen lo que dicen', 'Digan lo que dicen', 'Dirán lo que digan', 'Digan lo que digan'], correct: 3, explain: 'Verdopplung: zweimal dieselbe Form im Subjuntivo. Digan lo que digan = was sie auch sagen.' },
    { type: 'mc', q: 'Hablando de María: «¡Con lo ___ que es, y todavía no ha encontrado trabajo!»', choices: ['lista', 'muy lista', 'tan lista', 'mucha'], correct: 0, explain: 'Con lo + Adjektiv + que: Das Adjektiv steht ohne muy und richtet sich nach der Person (lista).' },
    { type: 'mc', q: 'No pienso pedirle perdón, así me lo ___ de rodillas.', choices: ['pide', 'pedirá', 'pida', 'pidió'], correct: 2, explain: 'Así im Sinn von aunque steht mit Subjuntivo und klingt sehr nachdrücklich.' },
    { type: 'bucket', q: 'Gespräch oder förmlicher Text?', buckets: ['eher gesprochen', 'eher geschrieben, förmlich'], entries: [['No vino, y eso que se lo pedí', 0], ['Si bien el plan es caro, resulta viable', 1], ['Pese a que hubo críticas, la ley se aprobó', 1], ['¡Con lo que he trabajado yo!', 0], ['Aun cuando existan dudas, el proyecto seguirá', 1], ['¡Con lo bien que estábamos en casa!', 0]], explain: 'Y eso que und con lo que gehören ins Gespräch. Si bien, pese a que und aun cuando findest du in Presse und Berichten.' },
    { type: 'pairs', q: 'Ordne die deutsche Entsprechung zu.', pairs: [['pase lo que pase', 'was auch geschieht'], ['sea como sea', 'wie dem auch sei'], ['vayas donde vayas', 'wohin du auch gehst'], ['quieras o no', 'ob du willst oder nicht'], ['cueste lo que cueste', 'koste es, was es wolle']], explain: 'Die Verdopplung im Subjuntivo entspricht dem deutschen «auch immer».' },
    { type: 'fill', q: 'Por muy tarde que ___ (ser), llámame cuando llegues; no me voy a dormir hasta saber de ti.', answer: 'sea', explain: 'Por muy + Adjektiv oder Adverb + que + Subjuntivo: egal, wie spät es ist.' },
    { type: 'fill', q: 'Por poco que ___ (tú, ganar) en el futuro, siempre podrás ahorrar algo cada mes.', answer: 'ganes', explain: 'Por poco que + Subjuntivo: so wenig du auch verdienst.' },
    { type: 'fill', q: 'Aun ___ (tener) fiebre, la cantante salió al escenario y dio el concierto entero.', answer: 'teniendo', explain: 'Aun + Gerundio ersetzt einen aunque-Satz (aunque tenía fiebre).' },
    { type: 'fill', q: 'Mira a Jorge: no se ha puesto el abrigo, y eso que ___ (hacer) un frío que pela.', answer: 'hace', explain: 'Nach y eso que steht eine Tatsache im Indikativ.' },
    { type: 'fill', q: 'Si bien el Gobierno ___ (prometer) el año pasado bajar los impuestos, hasta ahora no ha hecho nada.', answer: 'prometió', explain: 'Si bien (zwar, obwohl) steht mit Indikativ. El año pasado verlangt das Indefinido.' },
    { type: 'fill', q: 'Aceptó el puesto en el extranjero aun a riesgo de ___ (perder) a sus mejores amigos.', answer: 'perder', explain: 'Aun a riesgo de + Infinitiv: selbst auf die Gefahr hin, zu …' },
    { type: 'cloze', q: '—¿Sabes que Rubén ha suspendido otra vez?\n—¿En serio? ¡Con lo que {1} (estudiar) el pobre este trimestre! Y eso que {2} (ser) el más listo de la clase.\n—Pues ya ves. Por muy listo que {3} (ser), los nervios le pueden.', answer: ['ha estudiado|estudió', 'es', 'sea'], explain: 'Con lo que und y eso que nennen Tatsachen: Indikativ. Por muy + Adjektiv + que verlangt Subjuntivo.' },
    { type: 'cloze', q: 'Noticia: «Si bien la empresa {1} (anunciar) ayer nuevos despidos, los sindicatos mantienen la calma. Pese a {2} (existir) un gran malestar entre los trabajadores, no habrá huelga, {3} (decir) lo que digan algunos medios.»', answer: ['anunció', 'existir', 'digan'], explain: 'Si bien + Indikativ. Pese a ohne que + Infinitiv. Verdopplung: digan lo que digan.' },
    { type: 'cloze', q: '—No pienso ir a esa cena, así me {1} (ellos, pagar) el taxi.\n—Pues por muy enfadado que {2} (tú, estar), deberías ir. Sea como {3} (ser), es tu familia.', answer: ['paguen', 'estés', 'sea'], explain: 'Así (= aunque) + Subjuntivo. Por muy … que + Subjuntivo. Sea como sea ist eine feste Verdopplung.' },
    { type: 'sort', q: 'So schwierig es auch scheint, wir schaffen es.', words: ['por', 'difícil', 'que', 'parezca', 'lo', 'conseguiremos'], answer: 'Por difícil que parezca, lo conseguiremos|Lo conseguiremos por difícil que parezca', explain: 'Por + Adjektiv + que + Subjuntivo. Das Adjektiv steht direkt nach por.' },
    { type: 'sort', q: 'Ob du willst oder nicht, du wirst hingehen müssen.', words: ['quieras', 'o', 'no', 'tendrás', 'que', 'ir'], answer: 'Quieras o no, tendrás que ir|Tendrás que ir, quieras o no', explain: 'Quieras o no ist die Kurzform von quieras o no quieras, im Subjuntivo.' },
    { type: 'error', q: 'Por mucho inteligente que sea, también se equivoca de vez en cuando.', bad: 'mucho', answer: 'muy|más', explain: 'Vor einem Adjektiv steht por muy (oder por más) … que. Por mucho que steht vor dem Verb.' },
    { type: 'error', q: 'Laura no ha venido a la fiesta, y eso que la haya invitado yo misma.', bad: 'haya', answer: 'he', explain: 'Nach y eso que steht immer der Indikativ, weil eine Tatsache genannt wird.' },
    { type: 'error', q: 'Si bien sea cierto que el paro baja, los contratos son cada vez peores.', bad: 'sea', answer: 'es', explain: 'Si bien verlangt den Indikativ, auch wenn es wie aunque klingt.' },
    { type: 'error', q: 'Diga lo que dice tu jefe, no le hagas ningún caso.', bad: 'dice', answer: 'diga', explain: 'Bei der Verdopplung stehen beide Verben im Subjuntivo: diga lo que diga.' },
    { type: 'transform', instr: 'Verbinde mit «y eso que». Die Tatsache, die dagegen sprach, kommt nach hinten.', q: 'Aunque ha dormido diez horas, está cansado.', answer: 'Está cansado, y eso que ha dormido diez horas', explain: 'Y eso que steht nach dem Hauptsatz und verlangt den Indikativ.' },
    { type: 'transform', instr: 'Ersetze den aunque-Satz durch «aun» + Gerundio.', q: 'Aunque vivía lejos, nunca llegaba tarde.', answer: 'Aun viviendo lejos, nunca llegaba tarde|Nunca llegaba tarde, aun viviendo lejos', explain: 'Aun + Gerundio: aun viviendo lejos. Aun steht hier ohne Akzent.' },
    { type: 'transform', instr: 'Ersetze «no importa lo que» durch eine Verdopplung im Subjuntivo.', q: 'No importa lo que hagas, te apoyaré.', answer: 'Hagas lo que hagas, te apoyaré|Te apoyaré hagas lo que hagas', explain: 'Verdopplung: hagas lo que hagas = was du auch tust.' },
    { type: 'translate', q: 'Was auch immer passiert, ich bleibe bei dir.', answer: 'Pase lo que pase, me quedo contigo|Pase lo que pase, me quedaré contigo|Pase lo que pase, estaré contigo|Pase lo que pase, me voy a quedar contigo|Pase lo que pase, yo me quedo contigo|Pase lo que pase, sigo contigo|Pase lo que pase, seguiré contigo|Pase lo que pase, estaré a tu lado|Pase lo que pase, me quedo a tu lado|Pase lo que pase, me quedaré a tu lado|Pase lo que pase, yo me quedaré contigo|Ocurra lo que ocurra, me quedo contigo|Suceda lo que suceda, me quedo contigo', explain: '«Was auch immer» = Verdopplung im Subjuntivo: pase lo que pase.' },
    { type: 'translate', q: 'So teuer es auch ist, ich kaufe es. (mit «por muy … que»)', answer: 'Por muy caro que sea, lo compro|Por muy caro que sea, lo compraré|Por muy caro que sea, lo voy a comprar|Por muy caro que sea, voy a comprarlo|Por muy caro que sea, me lo compro|Por muy caro que sea, me lo compraré|Por muy caro que sea, me lo voy a comprar|Por muy caro que sea, yo lo compro', explain: '«So … auch» = por muy + Adjektiv + que + Subjuntivo.' },
    { type: 'translate', q: 'Er hat die Prüfung nicht bestanden, und dabei hatte er viel gelernt. (mit «y eso que»)', answer: 'No aprobó el examen, y eso que había estudiado mucho|No ha aprobado el examen, y eso que había estudiado mucho|No aprobó el examen, y eso que estudió mucho|No ha aprobado el examen, y eso que ha estudiado mucho|No ha aprobado el examen, y eso que estudió mucho|Suspendió el examen, y eso que había estudiado mucho|Ha suspendido el examen, y eso que había estudiado mucho|Ha suspendido el examen, y eso que ha estudiado mucho|Suspendió el examen, y eso que estudió mucho|No pasó el examen, y eso que había estudiado mucho', explain: '«Und dabei» = y eso que + Indikativ, nach dem Hauptsatz.' },
    { type: 'translate', q: 'Wohin du auch gehst, ich werde dich finden.', answer: 'Vayas donde vayas, te encontraré|Vayas adonde vayas, te encontraré|Vayas a donde vayas, te encontraré|Vayas donde vayas, te voy a encontrar|Vayas adonde vayas, te voy a encontrar|Vayas a donde vayas, te voy a encontrar|Dondequiera que vayas, te encontraré|Adondequiera que vayas, te encontraré|Vayas donde vayas, yo te encontraré', explain: '«Wohin auch» = vayas donde vayas, beide Verben im Subjuntivo.' },
  ],
},
]);
