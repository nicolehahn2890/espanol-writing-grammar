/* B2 — Teil 2: Konzessiv-, Temporal-, Bedingungs-, Kausal- und Finalsätze, indirekte Rede II, Modus nach Meinung, Vermutung, Relativsätze. */
AK.add('B2', [
{
  id: 'b2_concesivas',
  name: 'Oraciones concesivas',
  de: 'Konzessivsätze: obwohl, auch wenn, selbst wenn',
  desc: 'aunque llueve oder aunque llueva — der Modus ändert die Bedeutung',
  area: 'conectores',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit einem Konzessivsatz sagst du: Etwas spricht dagegen, aber es passiert trotzdem. Im Deutschen hast du dafür mehrere Wörter: „obwohl", „auch wenn", „selbst wenn". Im Spanischen reicht meistens ein einziges: <span class="es">aunque</span>. Was du genau meinst, zeigt der <b>Modus</b> dahinter.</p>
<h3>aunque: vier Möglichkeiten</h3>
<table>
<thead><tr><th>aunque +</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Indikativ</td><td>Tatsache, die du mitteilst: „obwohl"</td><td>Aunque <b>llueve</b>, salgo.</td></tr>
<tr><td>Presente de subjuntivo</td><td>offen oder nicht wichtig: „auch wenn"</td><td>Aunque <b>llueva</b>, saldré.</td></tr>
<tr><td>Imperfecto de subjuntivo</td><td>unwahrscheinlich oder unwirklich: „selbst wenn"</td><td>Aunque <b>lloviera</b>, saldría.</td></tr>
<tr><td>Pluscuamperfecto de subjuntivo</td><td>unwirklich in der Vergangenheit</td><td>Aunque <b>hubiera llovido</b>, habría salido.</td></tr>
</tbody>
</table>
<p>Den Subjuntivo nimmst du auch, wenn die Sache zwar stimmt, aber <b>schon bekannt</b> ist und für dich nicht zählt. Du wiederholst dann nur, was der andere gesagt hat:</p>
<div class="ex">—Ese piso es carísimo. — Diese Wohnung ist sehr teuer.<br>—Aunque <b>sea</b> caro, lo voy a alquilar. — Mag sein, dass sie teuer ist, ich miete sie trotzdem.</div>
<h3>Weitere Ausdrücke</h3>
<ul>
<li><span class="es">a pesar de que</span>, <span class="es">pese a que</span> (formeller) + Satz, meistens mit Indikativ: <span class="es">A pesar de que estaba enferma, fue a trabajar.</span></li>
<li><span class="es">a pesar de</span> + Infinitiv (gleiches Subjekt) oder + Substantiv = „trotz": <span class="es">a pesar de estar enferma</span>, <span class="es">a pesar del frío</span>.</li>
<li><span class="es">por más que</span>, <span class="es">por mucho que</span> + Verb = „so sehr auch": <span class="es">Por más que lo intento, no me sale</span> (Tatsache). <span class="es">Por mucho que insistas, no iré</span> (egal, ob und wie sehr).</li>
<li><span class="es">por mucho/a/os/as</span> + Substantiv + <span class="es">que</span>: <span class="es">por muchos amigos que tenga</span>.</li>
<li><span class="es">por muy</span> + Adjektiv oder Adverb + <span class="es">que</span> + Subjuntivo = „egal wie": <span class="es">por muy cansado que estés</span>.</li>
<li><span class="es">aun así</span> = „trotzdem": <span class="es">Estaba enfermo; aun así, fue a trabajar.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche wechselt das Wort, das Spanische den Modus. „<b>Obwohl</b> er Zeit hat" ist eine Tatsache: <span class="es">aunque tiene tiempo</span>. „<b>Auch wenn</b> er Zeit hat" ist offen: <span class="es">aunque tenga tiempo</span>. „<b>Selbst wenn</b> er Zeit hätte" ist unwirklich: <span class="es">aunque tuviera tiempo</span>. Typischer Fehler: Aus „hätte" wird im Spanischen kein Condicional. <span class="es">Aunque tendría tiempo</span> ist falsch. Das Condicional steht nur im Hauptsatz: <span class="es">Aunque tuviera tiempo, no iría.</span></div>
<h3>Stolperfallen</h3>
<ul>
<li>Vor einem Satz brauchst du <span class="es">de que</span>: <span class="es">a pesar <b>de que</b> llueve</span>. Vor einem Infinitiv oder Substantiv nur <span class="es">de</span>.</li>
<li>„Trotzdem" ist nicht <span class="es">a pesar de</span> allein. Sag <span class="es">aun así</span>, <span class="es">sin embargo</span> oder <span class="es">a pesar de eso</span>.</li>
<li><span class="es">por muy</span> steht vor Adjektiven, <span class="es">por mucho que</span> vor Verben.</li>
</ul>
<div class="tip"><b>Tipp:</b> Frag dich bei <span class="es">aunque</span>: Will ich dem anderen etwas Neues mitteilen? Dann Indikativ. Weiß ich es nicht, ist es mir egal oder stelle ich es mir nur vor? Dann Subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: 'No sé qué tiempo hará el sábado, pero aunque ___, haremos la excursión.', choices: ['llueva', 'lloverá', 'llovería', 'llueve'], correct: 0, explain: 'Der Sprecher weiß nicht, ob es regnen wird. Das Hindernis ist offen, also aunque + Presente de subjuntivo.' },
    { type: 'mc', q: 'Aunque ___ todo el dinero del mundo, no compraría esa casa: es horrible.', choices: ['tendría', 'tuviera', 'tenga', 'tuve'], correct: 1, explain: 'Unwirkliche Annahme (selbst wenn ich hätte): aunque + Imperfecto de subjuntivo, im Hauptsatz Condicional. Nach aunque steht nie das Condicional.' },
    { type: 'mc', q: '—Ese móvil es carísimo.\n—Ya lo sé. Pero aunque ___ caro, me lo voy a comprar.', choices: ['sea', 'sería', 'fue', 'será'], correct: 0, explain: 'Der Preis ist schon bekannt und für den Sprecher nicht wichtig. Er wiederholt nur den Einwand: aunque + Subjuntivo.' },
    { type: 'mc', q: '___ estar enfermo, Pablo fue a trabajar.', choices: ['Aunque', 'A pesar de', 'A pesar de que', 'Por más que'], correct: 1, explain: 'Vor einem Infinitiv steht a pesar de. Aunque, a pesar de que und por más que brauchen ein konjugiertes Verb.' },
    { type: 'mc', q: 'Por ___ cansados que estéis, tenéis que terminar el trabajo hoy.', choices: ['mucho', 'muy', 'tan', 'muchos'], correct: 1, explain: 'Vor einem Adjektiv steht por muy … que + Subjuntivo. Por mucho que steht direkt vor einem Verb.' },
    { type: 'mc', q: 'Was meint der Sprecher? «Aunque Marta tenga razón, no se lo voy a decir.»', choices: ['Marta hat recht, und das ist eine neue Information.', 'Ob Marta recht hat, ist offen oder für mich nicht wichtig.', 'Marta hat ganz sicher nicht recht.'], correct: 1, explain: 'Der Subjuntivo (tenga) zeigt: Der Sprecher stellt es nicht als neue Tatsache hin. Es ist offen oder zählt für ihn nicht.' },
    { type: 'bucket', q: 'Tatsache oder nur angenommen? Achte auf den Modus nach aunque.', buckets: ['Tatsache (obwohl)', 'offen oder unwirklich (auch wenn, selbst wenn)'], entries: [['Aunque está cansado, sigue trabajando', 0], ['Aunque me lo pidas de rodillas, no iré', 1], ['Aunque vivía lejos, venía a pie', 0], ['Aunque fuera gratis, no lo querría', 1], ['Aunque no tenía hambre, comió', 0], ['Aunque me lo hubieras dicho, no te habría creído', 1]], explain: 'Indikativ (está, vivía, tenía) stellt eine Tatsache fest. Subjuntivo (pidas, fuera, hubieras dicho) lässt die Sache offen oder macht sie unwirklich.' },
    { type: 'pairs', q: 'Ordne die deutsche Entsprechung zu.', pairs: [['aunque + indicativo', 'obwohl'], ['aunque + imperfecto de subjuntivo', 'selbst wenn'], ['aun así', 'trotzdem'], ['a pesar de + sustantivo', 'trotz'], ['por muy + adjetivo + que', 'egal wie']], explain: 'Das Deutsche hat für jede Bedeutung ein eigenes Wort. Im Spanischen entscheidet bei aunque der Modus.' },
    { type: 'fill', q: 'No sé si Carlos vendrá mañana, pero aunque ___ (venir), no pienso hablar con él.', answer: 'venga', explain: 'Es ist offen, ob Carlos kommt. Deshalb aunque + Presente de subjuntivo: venga.' },
    { type: 'fill', q: 'Aunque anoche ___ (yo, dormir) diez horas, hoy estoy agotado.', answer: 'dormí|he dormido', explain: 'Dass ich zehn Stunden geschlafen habe, ist eine Tatsache, die ich mitteile: aunque + Indikativ.' },
    { type: 'fill', q: 'Aunque me ___ (ellos, ofrecer) un millón de euros, no vendería la casa de mis abuelos.', answer: 'ofrecieran|ofreciesen', explain: 'Unwirkliche Annahme mit Condicional im Hauptsatz (no vendería): aunque + Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Puedes intentarlo, pero por mucho que ___ (tú, gritar), no te van a oír: están demasiado lejos.', answer: 'grites', explain: 'Por mucho que + Subjuntivo: Es ist egal, ob und wie laut du schreist.' },
    { type: 'fill', q: 'A pesar ___ mal tiempo, la fiesta en el jardín fue un éxito.', answer: 'del', explain: 'Trotz + Substantiv heißt a pesar de. Aus de + el wird del.' },
    { type: 'fill', q: 'Aunque ___ (nosotros, salir) una hora antes, no habríamos llegado a tiempo: el atasco era enorme.', answer: 'hubiéramos salido|hubiésemos salido', explain: 'Unwirklich in der Vergangenheit (selbst wenn wir losgefahren wären): aunque + Pluscuamperfecto de subjuntivo, im Hauptsatz Condicional compuesto.' },
    { type: 'fill', q: 'Por muy inteligente que ___ (ser) tu hijo, también tiene que estudiar.', answer: 'sea', explain: 'Nach por muy + Adjektiv + que steht der Subjuntivo: Der Grad der Intelligenz ist egal.' },
    { type: 'cloze', q: '—Dicen que mañana quizá nieve. ¿Vas a ir a la montaña?\n—Sí. Aunque {1} (nevar), iré. Ya lo he decidido.\n—¿Y si te lo prohibiera el médico?\n—Aunque me lo {2} (prohibir) el médico, {3} (yo, ir) igual.', answer: ['nieve', 'prohibiera|prohibiese', 'iría'], explain: 'Offenes Hindernis: aunque nieve. Unwirkliche Annahme: aunque me lo prohibiera, und im Hauptsatz das Condicional iría.' },
    { type: 'cloze', q: 'Ayer Lucía tenía fiebre. Aunque se {1} (encontrar) fatal, fue a la oficina. Pero a pesar de {2} (tener) muchísimo trabajo, su jefe la mandó a casa.', answer: ['encontraba', 'tener'], explain: 'Die Erzählerin teilt Tatsachen mit: aunque + Indikativ (se encontraba). Nach a pesar de ohne que steht der Infinitiv.' },
    { type: 'cloze', q: 'Por {1} que lo intento, no consigo aprobar el examen de conducir. Mi profesor dice que, por {2} nervioso que esté, tengo que respirar hondo. Ya he suspendido tres veces; {3} así, no pienso rendirme.', answer: ['más|mucho', 'muy|más', 'aun'], explain: 'Vor einem Verb: por más que oder por mucho que. Vor einem Adjektiv: por muy (oder por más) … que. Aun así bedeutet trotzdem.' },
    { type: 'sort', q: 'Auch wenn du es nicht glaubst, es ist wahr.', words: ['aunque', 'no', 'lo', 'creas', 'es', 'verdad'], answer: 'Aunque no lo creas, es verdad|Es verdad, aunque no lo creas', explain: 'Aunque + Subjuntivo (creas): Ob du es glaubst, ist egal. Das Pronomen lo steht vor dem Verb.' },
    { type: 'sort', q: 'So viel er auch arbeitet, er verdient wenig.', words: ['por mucho que', 'trabaje', 'gana', 'poco'], answer: 'Por mucho que trabaje, gana poco|Gana poco, por mucho que trabaje', explain: 'Por mucho que steht direkt vor dem Verb. Mit Subjuntivo heißt es: egal, wie viel.' },
    { type: 'error', q: 'Aunque tendría más tiempo, no iría al gimnasio.', bad: 'tendría', answer: 'tuviera|tuviese', explain: 'Deutsche Falle: «selbst wenn ich hätte» ist nach aunque Imperfecto de subjuntivo. Das Condicional steht nur im Hauptsatz.' },
    { type: 'error', q: 'Por muy que estudie, mi primo nunca aprueba.', bad: 'muy', answer: 'mucho|más', explain: 'Vor einem Verb heißt es por mucho que oder por más que. Por muy steht nur vor Adjektiven und Adverbien.' },
    { type: 'error', q: 'No me gusta el fútbol; aunque así, iré contigo al partido.', bad: 'aunque', answer: 'aun', explain: 'Trotzdem heißt aun así. Aunque leitet einen ganzen Nebensatz mit Verb ein.' },
    { type: 'transform', instr: 'Verbinde die beiden Sätze mit aunque. Es ist eine Tatsache.', q: 'Está muy cansada. Sigue estudiando.', answer: 'Aunque está muy cansada, sigue estudiando|Sigue estudiando aunque está muy cansada|Aunque ella está muy cansada, sigue estudiando|Ella sigue estudiando aunque está muy cansada', explain: 'Die Müdigkeit ist eine Tatsache, die du mitteilst: aunque + Indikativ.' },
    { type: 'transform', instr: 'Forme um: Benutze a pesar de + Infinitiv.', q: 'Aunque tiene mucho dinero, no es feliz.', answer: 'A pesar de tener mucho dinero, no es feliz|No es feliz a pesar de tener mucho dinero', explain: 'Bei gleichem Subjekt kannst du a pesar de + Infinitiv benutzen. Das que fällt weg.' },
    { type: 'transform', instr: 'Mache daraus eine unwirkliche Annahme (selbst wenn …).', q: 'Aunque me invite, no iré a su boda.', answer: 'Aunque me invitara, no iría a su boda|Aunque me invitase, no iría a su boda|No iría a su boda aunque me invitara|No iría a su boda aunque me invitase', explain: 'Unwirklich: aunque + Imperfecto de subjuntivo, im Hauptsatz Condicional.' },
    { type: 'translate', q: 'Obwohl er kein Geld hat, reist er viel.', answer: 'Aunque no tiene dinero, viaja mucho|Viaja mucho aunque no tiene dinero|Aunque él no tiene dinero, viaja mucho|A pesar de que no tiene dinero, viaja mucho|A pesar de no tener dinero, viaja mucho|Pese a que no tiene dinero, viaja mucho|Pese a no tener dinero, viaja mucho|Viaja mucho a pesar de que no tiene dinero|Viaja mucho a pesar de no tener dinero', explain: '«Obwohl» nennt eine Tatsache: aunque + Indikativ. Möglich ist auch a pesar de (que).' },
    { type: 'translate', q: 'Selbst wenn ich Zeit hätte, würde ich nicht hingehen.', answer: 'Aunque tuviera tiempo, no iría|Aunque tuviese tiempo, no iría|No iría aunque tuviera tiempo|No iría aunque tuviese tiempo|Aunque yo tuviera tiempo, no iría|Aunque yo tuviese tiempo, no iría', explain: '«Selbst wenn … hätte» ist unwirklich: aunque + Imperfecto de subjuntivo. Das deutsche «würde» wird zum Condicional im Hauptsatz.' },
    { type: 'translate', q: 'Trotz des Regens haben wir gestern einen Spaziergang gemacht.', hint: 'einen Spaziergang machen = dar un paseo', answer: 'A pesar de la lluvia, ayer dimos un paseo|Ayer, a pesar de la lluvia, dimos un paseo|Ayer dimos un paseo a pesar de la lluvia|A pesar de la lluvia, dimos un paseo ayer|Pese a la lluvia, ayer dimos un paseo|Ayer dimos un paseo pese a la lluvia|Dimos un paseo ayer a pesar de la lluvia', explain: '«Trotz» + Substantiv ist a pesar de (oder pese a). Mit ayer steht das Indefinido.' },
    { type: 'translate', q: 'Egal wie müde du bist, du musst mich anrufen.', answer: 'Por muy cansado que estés, tienes que llamarme|Por muy cansada que estés, tienes que llamarme|Por muy cansado que estés, me tienes que llamar|Por muy cansada que estés, me tienes que llamar|Por más cansado que estés, tienes que llamarme|Por más cansada que estés, tienes que llamarme|Por más cansado que estés, me tienes que llamar|Por más cansada que estés, me tienes que llamar|Por muy cansado que estés, debes llamarme|Por muy cansada que estés, debes llamarme', explain: '«Egal wie» + Adjektiv: por muy + Adjektiv + que + Subjuntivo (estés).' },
  ],
},
{
  id: 'b2_temporales',
  name: 'Oraciones temporales',
  de: 'Temporalsätze für Fortgeschrittene',
  desc: 'en cuanto, hasta que, mientras, antes de que — Zukunft mit Subjuntivo',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <span class="es">cuando</span> kannst du schon sagen, wann etwas passiert. Jetzt lernst du genauere Wörter: „sobald", „bis", „solange", „bevor", „seit". Für fast alle gilt dieselbe Regel wie bei <span class="es">cuando</span>.</p>
<h3>Die Grundregel</h3>
<table>
<thead><tr><th>Der Nebensatz spricht von …</th><th>Modus</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>einer Gewohnheit</td><td>Indikativ</td><td>En cuanto <b>llego</b> a casa, me ducho.</td></tr>
<tr><td>der Vergangenheit</td><td>Indikativ</td><td>En cuanto <b>llegué</b> a casa, me duché.</td></tr>
<tr><td>der Zukunft (noch nicht passiert)</td><td>Subjuntivo</td><td>En cuanto <b>llegue</b> a casa, me ducharé.</td></tr>
</tbody>
</table>
<h3>Die wichtigsten Wörter</h3>
<ul>
<li><span class="es">en cuanto, tan pronto como, apenas</span> = sobald</li>
<li><span class="es">una vez que</span> = sobald, wenn erst einmal: <span class="es">Una vez que lo pruebes, te encantará.</span></li>
<li><span class="es">hasta que</span> = bis: <span class="es">Espera aquí hasta que yo vuelva.</span></li>
<li><span class="es">siempre que, cada vez que</span> = immer wenn: <span class="es">Cada vez que viene, trae flores.</span></li>
<li><span class="es">desde que</span> = seit, mit Indikativ: <span class="es">Desde que vivo aquí, duermo mejor.</span></li>
<li><span class="es">después de que</span> = nachdem. Für die Zukunft mit Subjuntivo: <span class="es">Hablaremos después de que cenen los niños.</span></li>
</ul>
<h3>Zwei besondere Fälle</h3>
<p><b>mientras</b> hat zwei Bedeutungen. Mit Indikativ heißt es „während": <span class="es">Mientras yo cocino, tú pones la mesa.</span> Mit Subjuntivo heißt es „solange" und ist fast eine Bedingung: <span class="es">Mientras vivas en esta casa, respetarás las normas.</span></p>
<p><b>antes de que</b> steht <b>immer</b> mit Subjuntivo, auch in der Vergangenheit. Denn was nach „bevor" kommt, war in diesem Moment noch nicht passiert:</p>
<div class="ex">Vete antes de que te <b>vean</b>. — Geh, bevor sie dich sehen.<br>Me fui antes de que me <b>vieran</b>. — Ich ging, bevor sie mich sahen.</div>
<h3>Zukunft, von früher aus gesehen</h3>
<p>Erzählst du in der Vergangenheit von etwas, das damals noch Zukunft war, wird der Presente de subjuntivo zum <b>Imperfecto de subjuntivo</b>:</p>
<div class="ex">«Te llamaré cuando <b>llegue</b>.» → Dijo que me llamaría cuando <b>llegara</b>.</div>
<h3>Kurz mit Infinitiv</h3>
<ul>
<li>Gleiches Subjekt: <span class="es">antes de, después de, hasta</span> + Infinitiv: <span class="es">Llámame antes de salir.</span></li>
<li><span class="es">al</span> + Infinitiv = als, beim: <span class="es">Al llegar a casa, vi la carta.</span></li>
<li><span class="es">nada más</span> + Infinitiv = gleich nachdem, kaum: <span class="es">Nada más llegar, se acostó.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steht nach „sobald", „bis" oder „bevor" einfach das Präsens: „Sobald ich <b>ankomme</b>, rufe ich an." Wenn du das wörtlich übersetzt, entsteht der Fehler <span class="es">en cuanto llego, te llamaré</span>. Auch das Futur ist falsch: <span class="es">en cuanto llegaré</span> gibt es nicht. Für alles, was noch nicht passiert ist, brauchst du den Subjuntivo: <span class="es">en cuanto llegue</span>.</div>
<div class="tip"><b>Tipp:</b> Schau auf den Hauptsatz. Steht dort Futur, Imperativ oder ein Plan, dann ist der Nebensatz Zukunft und braucht den Subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: 'En cuanto ___ los resultados, te los enviaré por correo.', choices: ['tendré', 'tenga', 'tengo', 'tendría'], correct: 1, explain: 'Der Hauptsatz steht im Futur, der Nebensatz ist also noch nicht passiert: en cuanto + Subjuntivo. Das Futur ist nach en cuanto nicht möglich.' },
    { type: 'mc', q: 'De niña, en cuanto ___ del colegio, me ponía a ver dibujos animados.', choices: ['llegara', 'llegue', 'llegaba', 'llegaré'], correct: 2, explain: 'Eine Gewohnheit in der Vergangenheit: Indikativ, hier Imperfecto wie im Hauptsatz (me ponía).' },
    { type: 'mc', q: 'Sal de ahí antes de que te ___ el jefe.', choices: ['ve', 'verá', 'vea', 'viera'], correct: 2, explain: 'Antes de que steht immer mit Subjuntivo. Der Hauptsatz ist ein Imperativ, deshalb Presente de subjuntivo.' },
    { type: 'mc', q: 'Mientras ___ en mi casa, harás lo que yo diga.', choices: ['vivas', 'vivirás', 'vivías', 'vivirías'], correct: 0, explain: 'Mientras + Subjuntivo bedeutet «solange» und blickt in die Zukunft. Das Futur ist im Nebensatz nicht möglich.' },
    { type: 'mc', q: 'El año pasado, antes de su viaje, Marta me prometió que me escribiría tan pronto como ___ al hotel.', choices: ['llegaría', 'llegue', 'llegara', 'llegó'], correct: 2, explain: 'Zukunft aus Sicht der Vergangenheit: Im Hauptsatz Condicional (escribiría), im Temporalsatz Imperfecto de subjuntivo.' },
    { type: 'mc', q: '___ llegar a casa, se dio cuenta de que había perdido las llaves.', choices: ['En cuanto', 'Al', 'Mientras', 'Cuando'], correct: 1, explain: 'Vor einem Infinitiv steht al (= als, beim). En cuanto, mientras und cuando brauchen ein konjugiertes Verb.' },
    { type: 'bucket', q: 'Wovon spricht der Nebensatz?', buckets: ['Gewohnheit oder Vergangenheit', 'noch nicht passiert'], entries: [['Cuando termine, te aviso', 1], ['En cuanto llegó, nos llamó', 0], ['Cada vez que viene, trae vino', 0], ['No salgo hasta que pare de llover', 1], ['Una vez que lo pruebes, te encantará', 1], ['Siempre que podía, iba a verla', 0]], explain: 'Indikativ (llegó, viene, podía) steht für Gewohnheit und Vergangenheit. Subjuntivo (termine, pare, pruebes) steht für das, was noch kommt.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['en cuanto', 'sobald'], ['hasta que', 'bis'], ['mientras + subjuntivo', 'solange'], ['desde que', 'seit'], ['antes de que', 'bevor']], explain: 'Diese Wörter leiten Temporalsätze ein. Mientras heißt mit Indikativ «während», mit Subjuntivo «solange».' },
    { type: 'fill', q: 'Te devolveré el libro tan pronto como lo ___ (yo, terminar).', answer: 'termine|haya terminado', explain: 'Der Hauptsatz steht im Futur. Nach tan pronto como folgt deshalb der Subjuntivo.' },
    { type: 'fill', q: 'Nos quedaremos en la playa hasta que se ___ (poner) el sol.', answer: 'ponga', explain: 'Der Sonnenuntergang liegt noch in der Zukunft: hasta que + Subjuntivo.' },
    { type: 'fill', q: 'Ayer esperamos en la parada hasta que por fin ___ (venir) el autobús.', answer: 'vino', explain: 'Der Bus ist wirklich gekommen, es ist eine Tatsache der Vergangenheit: hasta que + Indefinido.' },
    { type: 'fill', q: 'Cada vez que ___ (nosotros, ir) a Sevilla, comemos en el mismo bar.', answer: 'vamos', explain: 'Cada vez que beschreibt hier eine Gewohnheit. Deshalb steht der Indikativ.' },
    { type: 'fill', q: 'Quería hablar con ella antes de que se ___ (ir) de vacaciones.', answer: 'fuera|fuese', explain: 'Antes de que verlangt immer den Subjuntivo. Der Hauptsatz steht in der Vergangenheit (quería), also Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Una vez que ___ (vosotros, leer) el contrato, firmadlo, por favor.', answer: 'hayáis leído|leáis', explain: 'Das Lesen liegt noch in der Zukunft: una vez que + Subjuntivo. Mit hayáis leído betonst du, dass es vorher fertig sein muss.' },
    { type: 'fill', q: 'Nada más ___ (terminar) la carrera, Elena encontró trabajo en Bilbao.', answer: 'terminar', explain: 'Nach nada más steht der Infinitiv. Es bedeutet: gleich nachdem, kaum dass.' },
    { type: 'cloze', q: '—¿Me avisas cuando {1} (tú, llegar) a Madrid?\n—Claro. En cuanto {2} (yo, bajar) del tren, te mando un mensaje.\n—Vale. No me acuesto hasta que me {3} (tú, escribir).', answer: ['llegues', 'baje', 'escribas'], explain: 'Alles liegt noch in der Zukunft. Nach cuando, en cuanto und hasta que steht deshalb der Presente de subjuntivo.' },
    { type: 'cloze', q: 'Mi abuela siempre decía que dejaría de trabajar cuando {1} (ella, cumplir) sesenta y cinco años y que, en cuanto {2} (ella, tener) tiempo, viajaría por todo el mundo. Y así fue: nada más {3} (jubilarse), compró un billete para Argentina.', answer: ['cumpliera|cumpliese', 'tuviera|tuviese', 'jubilarse'], explain: 'Zukunft aus Sicht der Vergangenheit: Condicional im Hauptsatz, Imperfecto de subjuntivo im Temporalsatz. Nach nada más steht der Infinitiv.' },
    { type: 'cloze', q: 'Normalmente, cuando {1} (yo, salir) del trabajo, voy al gimnasio. Pero hoy, cuando {2} (yo, salir), iré directamente a casa, porque quiero cenar antes de que {3} (empezar) el partido.', answer: ['salgo', 'salga', 'empiece'], explain: 'Gewohnheit: Indikativ (salgo). Heute, noch nicht passiert: Subjuntivo (salga). Nach antes de que immer Subjuntivo (empiece).' },
    { type: 'sort', q: 'Ruf mich an, sobald du etwas weißt.', words: ['llámame', 'en cuanto', 'sepas', 'algo'], answer: 'Llámame en cuanto sepas algo|En cuanto sepas algo, llámame', explain: 'Nach dem Imperativ liegt der Nebensatz in der Zukunft: en cuanto + Subjuntivo (sepas).' },
    { type: 'sort', q: 'Ich aß zu Abend, bevor sie ankamen.', words: ['cené', 'antes de que', 'ellos', 'llegaran'], answer: 'Cené antes de que ellos llegaran|Cené antes de que llegaran ellos|Antes de que ellos llegaran, cené|Antes de que llegaran ellos, cené', explain: 'Antes de que steht auch in der Vergangenheit mit Subjuntivo, hier Imperfecto de subjuntivo.' },
    { type: 'error', q: 'Cuando llegaré a casa, te llamaré enseguida.', bad: 'llegaré', answer: 'llegue', explain: 'Deutsche Falle: Nach cuando steht für die Zukunft nie das Futur, sondern der Presente de subjuntivo.' },
    { type: 'error', q: 'Voy a recoger la cocina antes de que vienen los invitados.', bad: 'vienen', answer: 'vengan', explain: 'Antes de que verlangt immer den Subjuntivo, auch wenn im Deutschen der Indikativ steht.' },
    { type: 'error', q: 'De pequeño, siempre que estuviera enfermo, mi abuela me preparaba sopa.', bad: 'estuviera', answer: 'estaba', explain: 'Siempre que beschreibt hier eine Gewohnheit in der Vergangenheit (immer wenn). Dafür steht der Indikativ.' },
    { type: 'transform', instr: 'Setze den Satz in die Zukunft. Beginne mit «Mañana, en cuanto …».', q: 'Ayer, en cuanto llegué a casa, me duché.', answer: 'Mañana, en cuanto llegue a casa, me ducharé|Mañana, en cuanto llegue a casa, me voy a duchar|Mañana, en cuanto llegue a casa, voy a ducharme|Mañana, en cuanto llegue a casa, me ducho', explain: 'In der Vergangenheit Indikativ (llegué), für die Zukunft Subjuntivo (llegue). Im Hauptsatz steht das Futur.' },
    { type: 'transform', instr: 'Gib den Satz in der Vergangenheit wieder. Beginne mit «Dijo que me …».', q: '«Te llamaré cuando termine.»', answer: 'Dijo que me llamaría cuando terminara|Dijo que me llamaría cuando terminase|Dijo que me iba a llamar cuando terminara|Dijo que me iba a llamar cuando terminase', explain: 'Futuro wird zu Condicional, Presente de subjuntivo wird zu Imperfecto de subjuntivo.' },
    { type: 'transform', instr: 'Forme um: Benutze al + Infinitiv.', q: 'Cuando salí de casa, vi a mi vecino.', answer: 'Al salir de casa, vi a mi vecino|Vi a mi vecino al salir de casa', explain: 'Al + Infinitiv ersetzt einen Satz mit cuando, wenn klar ist, wer handelt.' },
    { type: 'translate', q: 'Sobald ich Zeit habe, besuche ich dich.', answer: 'En cuanto tenga tiempo, te visitaré|En cuanto tenga tiempo, te visito|En cuanto tenga tiempo, te voy a visitar|En cuanto tenga tiempo, voy a visitarte|En cuanto tenga tiempo, iré a verte|En cuanto tenga tiempo, voy a verte|Tan pronto como tenga tiempo, te visitaré|Tan pronto como tenga tiempo, te visito|Tan pronto como tenga tiempo, iré a verte|Apenas tenga tiempo, te visitaré|Apenas tenga tiempo, te visito|Te visitaré en cuanto tenga tiempo|Te visito en cuanto tenga tiempo|Iré a verte en cuanto tenga tiempo|Te visitaré tan pronto como tenga tiempo', explain: 'Im Deutschen Präsens, im Spanischen Subjuntivo: Was nach «sobald» kommt, ist noch nicht passiert.' },
    { type: 'translate', q: 'Wir warten hier, bis du zurückkommst.', answer: 'Esperamos aquí hasta que vuelvas|Esperaremos aquí hasta que vuelvas|Vamos a esperar aquí hasta que vuelvas|Esperamos aquí hasta que regreses|Esperaremos aquí hasta que regreses|Te esperamos aquí hasta que vuelvas|Te esperaremos aquí hasta que vuelvas|Nosotros esperamos aquí hasta que vuelvas|Aquí esperamos hasta que vuelvas|Te esperamos aquí hasta que regreses', explain: 'Die Rückkehr liegt in der Zukunft: hasta que + Subjuntivo.' },
    { type: 'translate', q: 'Solange du hier wohnst, musst du mir helfen.', answer: 'Mientras vivas aquí, tienes que ayudarme|Mientras vivas aquí, me tienes que ayudar|Mientras vivas aquí, tendrás que ayudarme|Mientras vivas aquí, me tendrás que ayudar|Mientras vivas aquí, debes ayudarme|Mientras vivas aquí, me debes ayudar|Tienes que ayudarme mientras vivas aquí|Me tienes que ayudar mientras vivas aquí|Mientras tú vivas aquí, tienes que ayudarme', explain: '«Solange» ist mientras + Subjuntivo. Mit Indikativ würde mientras «während» bedeuten.' },
    { type: 'translate', q: 'Seit sie in Madrid wohnt, sehen wir uns kaum.', hint: 'kaum = apenas', answer: 'Desde que vive en Madrid, apenas nos vemos|Desde que vive en Madrid, casi no nos vemos|Desde que ella vive en Madrid, apenas nos vemos|Desde que ella vive en Madrid, casi no nos vemos|Apenas nos vemos desde que vive en Madrid|Casi no nos vemos desde que vive en Madrid|Desde que vive en Madrid, no nos vemos apenas|Apenas nos vemos desde que ella vive en Madrid', explain: 'Desde que nennt eine Tatsache und steht mit Indikativ.' },
  ],
},
{
  id: 'b2_condicionales_nexos',
  name: 'Condicionales sin «si»',
  de: 'Bedingungen ohne si',
  desc: 'siempre que, a no ser que, en caso de que, por si — fast immer Subjuntivo',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Nicht jede Bedingung beginnt mit <span class="es">si</span>. Willst du „vorausgesetzt, dass", „es sei denn" oder „falls" sagen, brauchst du andere Ausdrücke. Sie klingen genauer und sind in Verträgen, Regeln und Verhandlungen sehr häufig.</p>
<h3>Die Ausdrücke</h3>
<table>
<thead><tr><th>Ausdruck</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>siempre que, siempre y cuando</td><td>vorausgesetzt, dass</td><td>Te lo presto siempre que me lo <b>devuelvas</b>.</td></tr>
<tr><td>con tal de que</td><td>Hauptsache, dass (einzige Bedingung)</td><td>Haré lo que quieras con tal de que te <b>calles</b>.</td></tr>
<tr><td>a condición de que</td><td>unter der Bedingung, dass</td><td>Acepto a condición de que me <b>paguen</b> más.</td></tr>
<tr><td>a no ser que, a menos que, salvo que, excepto que</td><td>es sei denn, außer wenn</td><td>Iremos a pie, a no ser que <b>llueva</b>.</td></tr>
<tr><td>en caso de que</td><td>falls</td><td>En caso de que <b>haya</b> problemas, llámame.</td></tr>
<tr><td>mientras</td><td>solange</td><td>Mientras no <b>estudies</b>, no hay móvil.</td></tr>
<tr><td>como (am Satzanfang)</td><td>wehe, wenn (Drohung, Warnung)</td><td>Como <b>llegues</b> tarde, me enfado.</td></tr>
</tbody>
</table>
<p>Alle diese Ausdrücke stehen mit <b>Subjuntivo</b>. Der Indikativ ist hier nie richtig.</p>
<h3>Welche Zeit?</h3>
<ul>
<li>Hauptsatz in Gegenwart, Zukunft oder Imperativ → Presente de subjuntivo: <span class="es">Puedes salir siempre que vuelvas pronto.</span></li>
<li>Hauptsatz in der Vergangenheit oder im Condicional → Imperfecto de subjuntivo: <span class="es">Dijo que podía salir siempre que volviera pronto.</span> <span class="es">Iría contigo, a no ser que lloviera.</span></li>
</ul>
<h3>Drei Sonderfälle</h3>
<ul>
<li><b>por si</b> (für den Fall, dass) ist die Ausnahme: Es steht normalerweise mit <b>Indikativ</b>. <span class="es">Llévate el paraguas por si llueve.</span> Du triffst eine Vorsichtsmaßnahme.</li>
<li><b>de + Infinitiv</b> ersetzt einen si-Satz: <span class="es">De haberlo sabido, no habría venido</span> = <span class="es">Si lo hubiera sabido …</span></li>
<li>Gleiches Subjekt: <span class="es">con tal de</span> + Infinitiv: <span class="es">Haría cualquier cosa con tal de aprobar.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Nach „falls", „es sei denn" oder „vorausgesetzt" steht im Deutschen der normale Indikativ: „falls es <b>regnet</b>". Im Spanischen brauchst du den Subjuntivo: <span class="es">en caso de que llueva</span>. Bei <span class="es">si</span> ist es genau umgekehrt: Nach <span class="es">si</span> steht <b>nie</b> der Presente de subjuntivo. Richtig: <span class="es">si llueve</span>. Falsch: <span class="es">si llueva</span>. Lerne also: <span class="es">si</span> + Indikativ, die anderen Ausdrücke + Subjuntivo.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">siempre que</span> + Indikativ heißt „immer wenn" (Zeit): <span class="es">Siempre que viene, trae flores.</span> Mit Subjuntivo ist es eine Bedingung.</li>
<li><span class="es">como</span> + Indikativ am Satzanfang heißt „da, weil": <span class="es">Como llegas tarde, empezamos sin ti.</span> Mit Subjuntivo ist es eine Drohung.</li>
<li><span class="es">a no ser que</span> und <span class="es">a menos que</span> enthalten schon die Verneinung: <span class="es">a menos que llueva</span> = <span class="es">si no llueve</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Enthält der Ausdruck ein <span class="es">que</span> und nennt er eine Bedingung, dann folgt der Subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: 'Te dejo mi coche siempre que me lo ___ antes del lunes.', choices: ['devuelves', 'devuelvas', 'devolverás', 'devolverías'], correct: 1, explain: 'Siempre que nennt hier eine Bedingung (vorausgesetzt, dass). Deshalb steht der Subjuntivo.' },
    { type: 'mc', q: 'Mañana iremos a la playa, a no ser que ___.', choices: ['llueve', 'lloverá', 'llueva', 'llovería'], correct: 2, explain: 'A no ser que (es sei denn) steht immer mit Subjuntivo. Der Hauptsatz steht im Futur, also Presente de subjuntivo.' },
    { type: 'mc', q: 'Llévate una chaqueta por si ___ frío por la noche.', choices: ['haga', 'hace', 'hará', 'haría'], correct: 1, explain: 'Por si ist die Ausnahme: Es steht mit Indikativ, auch wenn es um eine Möglichkeit geht.' },
    { type: 'mc', q: '¡Como ___ a coger mi móvil sin permiso, te quedas sin paga!', choices: ['vuelves', 'vuelvas', 'volverás', 'volverías'], correct: 1, explain: 'Como + Subjuntivo am Satzanfang ist eine Drohung oder Warnung: wehe, wenn …' },
    { type: 'mc', q: 'La semana pasada mi jefa dijo que me daría el viernes libre a condición de que ___ el informe antes.', choices: ['termine', 'terminaría', 'terminara', 'terminé'], correct: 2, explain: 'A condición de que + Subjuntivo. Der Hauptsatz steht in der Vergangenheit mit Condicional, also Imperfecto de subjuntivo.' },
    { type: 'mc', q: 'In welchem Satz bedeutet siempre que «vorausgesetzt, dass»?', choices: ['Siempre que voy a Madrid, visito el Prado.', 'Puedes ir a Madrid siempre que vuelvas el domingo.', 'Siempre que iba a Madrid, llovía.'], correct: 1, explain: 'Mit Subjuntivo (vuelvas) nennt siempre que eine Bedingung. Mit Indikativ (voy, iba) heißt es «immer wenn».' },
    { type: 'bucket', q: 'Welcher Modus folgt normalerweise?', buckets: ['+ Indikativ', '+ Subjuntivo'], entries: [['por si …', 0], ['si … (reale Bedingung, heute)', 0], ['a menos que …', 1], ['en caso de que …', 1], ['con tal de que …', 1], ['salvo que …', 1]], explain: 'Nach si (reale Bedingung) und por si steht der Indikativ. Die Ausdrücke mit que verlangen den Subjuntivo.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['a no ser que', 'es sei denn, dass'], ['siempre y cuando', 'vorausgesetzt, dass'], ['por si', 'vorsichtshalber, für den Fall, dass'], ['como + subjuntivo', 'wehe, wenn'], ['mientras + subjuntivo', 'solange']], explain: 'Jeder Ausdruck färbt die Bedingung anders: Ausnahme, Voraussetzung, Vorsicht, Drohung oder Dauer.' },
    { type: 'fill', q: 'Podéis jugar en el jardín siempre y cuando no ___ (vosotros, hacer) mucho ruido.', answer: 'hagáis', explain: 'Siempre y cuando nennt eine Bedingung und verlangt den Subjuntivo: hagáis.' },
    { type: 'fill', q: 'En caso de que ___ (haber) algún problema, llámeme a este número.', answer: 'haya', explain: 'En caso de que steht immer mit Subjuntivo. Der Subjuntivo von hay ist haya.' },
    { type: 'fill', q: 'No pienso ir a esa cena, a menos que me ___ (acompañar) tú.', answer: 'acompañes', explain: 'A menos que (es sei denn) + Subjuntivo. Der Hauptsatz steht in der Gegenwart, also Presente de subjuntivo.' },
    { type: 'fill', q: 'Le dije que le prestaría el dinero con tal de que me lo ___ (él, devolver) en un mes.', answer: 'devolviera|devolviese', explain: 'Con tal de que + Subjuntivo. Nach einem Hauptsatz in der Vergangenheit steht das Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Ana dijo que vendría a la reunión, salvo que ___ (surgir) algún imprevisto.', answer: 'surgiera|surgiese', explain: 'Salvo que (außer wenn) + Subjuntivo. Die Zeitenfolge mit dijo que vendría verlangt das Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Mientras no me ___ (tú, pedir) perdón, no pienso hablar contigo.', answer: 'pidas', explain: 'Mientras + Subjuntivo bedeutet «solange» und stellt eine Bedingung.' },
    { type: 'fill', q: 'Te dejo las llaves debajo de la maceta por si ___ (tú, llegar) antes que yo.', answer: 'llegas|llegaras|llegases', explain: 'Nach por si steht normalerweise der Indikativ (llegas). Das Imperfecto de subjuntivo ist auch möglich und klingt unsicherer. Falsch wäre der Presente de subjuntivo.' },
    { type: 'cloze', q: '—Mamá, ¿puedo ir al concierto?\n—Sí, con tal de que {1} (tú, volver) antes de la una. Y llévate el móvil por si {2} (pasar) algo.\n—Vale, vale.\n—Y como {3} (tú, llegar) tarde, no sales en un mes.', answer: ['vuelvas', 'pasa|pasara|pasase', 'llegues'], explain: 'Con tal de que + Subjuntivo (Bedingung), por si + Indikativ (Vorsicht), como + Subjuntivo (Drohung).' },
    { type: 'cloze', q: 'El contrato decía que podíamos dejar el piso cuando quisiéramos, siempre que {1} (nosotros, avisar) con un mes de antelación, y que nos devolverían la fianza a no ser que {2} (haber) daños.', answer: ['avisáramos|avisásemos', 'hubiera|hubiese'], explain: 'Der ganze Text steht in der Vergangenheit. Nach siempre que und a no ser que folgt deshalb das Imperfecto de subjuntivo.' },
    { type: 'cloze', q: 'De {1} (saber) que venías, habría preparado algo de cena. Pero tranquilo: en caso de que {2} (tú, tener) hambre, pedimos una pizza, a menos que {3} (tú, preferir) salir.', answer: ['haber sabido', 'tengas', 'prefieras'], explain: 'De + Infinitiv compuesto ersetzt si hubiera sabido. Nach en caso de que und a menos que steht der Presente de subjuntivo.' },
    { type: 'sort', q: 'Ich komme, es sei denn, ich muss arbeiten.', words: ['iré', 'a no ser que', 'tenga que', 'trabajar'], answer: 'Iré a no ser que tenga que trabajar|A no ser que tenga que trabajar, iré', explain: 'A no ser que + Subjuntivo (tenga). Der Ausdruck enthält schon die Verneinung.' },
    { type: 'sort', q: 'Falls du mich brauchst, ruf mich an.', words: ['en caso de que', 'me', 'necesites', 'llámame'], answer: 'En caso de que me necesites, llámame|Llámame en caso de que me necesites', explain: 'En caso de que + Subjuntivo. Das Pronomen me steht vor dem konjugierten Verb, beim Imperativ wird es angehängt.' },
    { type: 'error', q: 'Te ayudo con la mudanza con tal de que me invitas a cenar.', bad: 'invitas', answer: 'invites', explain: 'Con tal de que verlangt den Subjuntivo. Der deutsche Indikativ (du lädst ein) führt hier in die Irre.' },
    { type: 'error', q: 'Siempre llevo un paraguas en el bolso por si llueva.', bad: 'llueva', answer: 'llueve|lloviera|lloviese', explain: 'Por si ist die Ausnahme unter den Bedingungen: Es steht mit Indikativ.' },
    { type: 'error', q: 'Si tengas tiempo mañana, ven a verme.', bad: 'tengas', answer: 'tienes', explain: 'Nach si steht nie der Presente de subjuntivo. Eine reale Bedingung hat si + Presente de indicativo.' },
    { type: 'transform', instr: 'Ersetze «si no» durch «a menos que».', q: 'Si no llueve, cenaremos en la terraza.', answer: 'A menos que llueva, cenaremos en la terraza|Cenaremos en la terraza a menos que llueva', explain: 'A menos que enthält schon die Verneinung und verlangt den Subjuntivo: llueva.' },
    { type: 'transform', instr: 'Ersetze «si» durch «en caso de que».', q: 'Si necesitas ayuda, avísame.', answer: 'En caso de que necesites ayuda, avísame|Avísame en caso de que necesites ayuda', explain: 'Si + Indikativ (necesitas), aber en caso de que + Subjuntivo (necesites).' },
    { type: 'transform', instr: 'Forme um: Benutze de + Infinitiv statt si.', q: 'Si lo hubiera sabido, no habría venido.', answer: 'De haberlo sabido, no habría venido|No habría venido de haberlo sabido', explain: 'De + haber + Partizip ersetzt si + Pluscuamperfecto de subjuntivo. Das Pronomen lo wird an haber angehängt.' },
    { type: 'translate', q: 'Du kannst kommen, vorausgesetzt, du bezahlst deine Eintrittskarte.', hint: 'Eintrittskarte = la entrada', answer: 'Puedes venir siempre que pagues tu entrada|Puedes venir siempre y cuando pagues tu entrada|Puedes venir con tal de que pagues tu entrada|Puedes venir a condición de que pagues tu entrada|Puedes venir siempre que te pagues tu entrada|Puedes venir siempre y cuando te pagues tu entrada|Puedes venir siempre que pagues la entrada|Puedes venir siempre y cuando pagues la entrada|Puedes venir con tal de que pagues la entrada|Puedes venir siempre que tú pagues tu entrada', explain: '«Vorausgesetzt, dass» ist siempre que oder siempre y cuando, beide mit Subjuntivo.' },
    { type: 'translate', q: 'Falls es regnet, bleiben wir zu Hause.', hint: 'falls = en caso de que', answer: 'En caso de que llueva, nos quedamos en casa|En caso de que llueva, nos quedaremos en casa|En caso de que llueva, nos vamos a quedar en casa|Nos quedamos en casa en caso de que llueva|Nos quedaremos en casa en caso de que llueva|En caso de que llueva, vamos a quedarnos en casa', explain: 'En caso de que verlangt den Subjuntivo. Mit si wäre es Indikativ: si llueve.' },
    { type: 'translate', q: 'Ich gehe nicht hin, es sei denn, du kommst mit mir.', answer: 'No voy a menos que vengas conmigo|No voy a no ser que vengas conmigo|No iré a menos que vengas conmigo|No iré a no ser que vengas conmigo|No voy salvo que vengas conmigo|No iré salvo que vengas conmigo|No voy a ir a menos que vengas conmigo|No voy a ir a no ser que vengas conmigo|No voy a menos que tú vengas conmigo|No voy a no ser que tú vengas conmigo|No voy excepto que vengas conmigo|No iré a menos que tú vengas conmigo|No iré a no ser que tú vengas conmigo|No voy a ir salvo que vengas conmigo', explain: '«Es sei denn» ist a menos que, a no ser que oder salvo que, immer mit Subjuntivo.' },
    { type: 'translate', q: 'Nimm Bargeld mit, für den Fall, dass die Karte nicht funktioniert.', hint: 'Bargeld = dinero en efectivo', answer: 'Lleva dinero en efectivo por si la tarjeta no funciona|Llévate dinero en efectivo por si la tarjeta no funciona|Lleva dinero en efectivo por si no funciona la tarjeta|Llévate dinero en efectivo por si no funciona la tarjeta|Coge dinero en efectivo por si la tarjeta no funciona|Coge dinero en efectivo por si no funciona la tarjeta|Lleva dinero en efectivo por si acaso la tarjeta no funciona|Llévate dinero en efectivo por si acaso no funciona la tarjeta|Lleva efectivo por si la tarjeta no funciona|Llévate efectivo por si la tarjeta no funciona|Lleva efectivo por si no funciona la tarjeta|Llévate efectivo por si no funciona la tarjeta|Lleva dinero en efectivo por si la tarjeta no funcionara|Llévate dinero en efectivo por si la tarjeta no funcionara|Lleva dinero en efectivo por si la tarjeta no funcionase|Llévate dinero en efectivo por si la tarjeta no funcionase', explain: '«Für den Fall, dass» als Vorsichtsmaßnahme ist por si + Indikativ.' },
  ],
},
{
  id: 'b2_causales_finales',
  name: 'Causa, finalidad y consecuencia',
  de: 'Grund, Zweck und Folge',
  desc: 'como, ya que, no porque, para que, de modo que, de ahí que',
  area: 'conectores',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wer gut argumentieren will, muss drei Dinge ausdrücken können: <b>warum</b> etwas passiert (Grund), <b>wozu</b> man etwas tut (Zweck) und <b>was daraus folgt</b> (Folge). Die einfachen Wörter <span class="es">porque, para que</span> und <span class="es">por eso</span> kennst du schon. Jetzt kommen die feineren Varianten und die Frage: Indikativ oder Subjuntivo?</p>
<h3>1. Grund: normalerweise Indikativ</h3>
<ul>
<li><span class="es">porque</span> steht nach dem Hauptsatz: <span class="es">No salgo porque llueve.</span></li>
<li><span class="es">como</span> steht am Satzanfang (da): <span class="es">Como llueve, no salgo.</span></li>
<li><span class="es">ya que, puesto que, dado que</span> (da ja, formeller): <span class="es">Ya que estás aquí, ayúdame.</span></li>
</ul>
<p>Wird ein Grund <b>verneint</b>, also als falsch abgelehnt, steht der Subjuntivo. Der richtige Grund folgt im Indikativ:</p>
<div class="ex">No lo hago <b>porque</b> me <b>obliguen</b>, sino porque <b>quiero</b>. — Ich tue es nicht, weil man mich zwingt, sondern weil ich will.<br><b>No es que</b> no <b>quiera</b> ir, es que no <b>tengo</b> tiempo. — Es ist nicht so, dass ich nicht will, ich habe nur keine Zeit.</div>
<h3>2. Zweck: immer Subjuntivo</h3>
<p><span class="es">para que, a fin de que, con el fin de que, con el objeto de que</span> (die letzten drei sind formell). Der Zweck ist ein Ziel, noch keine Tatsache. Achte auf die Zeitenfolge:</p>
<div class="ex">Te lo <b>digo</b> para que lo <b>sepas</b>. — Ich sage es dir, damit du es weißt.<br>Te lo <b>dije</b> para que lo <b>supieras</b>. — Ich sagte es dir, damit du es wusstest.</div>
<h3>3. Folge</h3>
<table>
<thead><tr><th>Ausdruck</th><th>Modus</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>así que, por eso, por lo tanto</td><td>Indikativ</td><td>Llovía, así que nos quedamos.</td></tr>
<tr><td>tan + Adjektiv + que, tanto que</td><td>Indikativ</td><td>Estaba tan cansado que se durmió.</td></tr>
<tr><td>de modo que, de manera que</td><td>Indikativ = Folge</td><td>Habló claro, de modo que todos lo <b>entendieron</b>.</td></tr>
<tr><td>de modo que, de manera que</td><td>Subjuntivo = Zweck</td><td>Habla claro, de modo que todos te <b>entiendan</b>.</td></tr>
<tr><td>de ahí que</td><td>Subjuntivo</td><td>Duerme poco; de ahí que <b>esté</b> cansado.</td></tr>
</tbody>
</table>
<p><span class="es">de ahí que</span> (daher kommt es, dass) ist die Ausnahme: Es nennt eine Folge, steht aber immer mit Subjuntivo.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen kann „weil" am Satzanfang stehen: „Weil es regnet, bleibe ich hier." Im Spanischen nimmst du dort <span class="es">como</span>, nicht <span class="es">porque</span>. Und: Im Deutschen steht nach „damit" der Indikativ („damit du es <b>weißt</b>"). Im Spanischen steht nach <span class="es">para que</span> immer der Subjuntivo. Bei gleichem Subjekt („um zu") nimmst du <span class="es">para</span> + Infinitiv: <span class="es">Estudio para aprobar.</span> Bei verschiedenen Subjekten ist der Infinitiv falsch: <span class="es">Te llamo para que vengas</span>, nicht <span class="es">para venir</span>.</div>
<div class="tip"><b>Tipp:</b> Ist es wirklich passiert? Dann Indikativ (Folge). Ist es nur das Ziel? Dann Subjuntivo (Zweck).</div>
`,
  items: [
    { type: 'mc', q: '___ no tenía dinero, me quedé en casa todo el fin de semana.', choices: ['Porque', 'Como', 'Por eso', 'De ahí que'], correct: 1, explain: 'Steht der Grund am Satzanfang, nimmst du como (da). Porque steht normalerweise nach dem Hauptsatz.' },
    { type: 'mc', q: 'No voy a la fiesta, pero no porque no ___ ganas, sino porque tengo que trabajar.', choices: ['tengo', 'tenga', 'tendré', 'tendría'], correct: 1, explain: 'Ein abgelehnter Grund steht nach no porque im Subjuntivo. Der wirkliche Grund (sino porque) steht im Indikativ.' },
    { type: 'mc', q: 'Te dejo la cena en el horno para que no ___ que cocinar.', choices: ['tienes', 'tengas', 'tener', 'tuvieras'], correct: 1, explain: 'Para que + Subjuntivo. Der Hauptsatz steht in der Gegenwart, also Presente de subjuntivo.' },
    { type: 'mc', q: 'Nevó toda la noche, de modo que por la mañana no ___ salir de casa.', choices: ['pudiéramos', 'pudimos', 'podamos', 'poder'], correct: 1, explain: 'Hier nennt de modo que eine Folge, die wirklich eingetreten ist. Deshalb steht der Indikativ.' },
    { type: 'mc', q: 'Siempre llega tarde; de ahí que nadie ___ trabajar con él.', choices: ['quiere', 'quiera', 'querrá', 'querer'], correct: 1, explain: 'De ahí que (daher kommt es, dass) steht immer mit Subjuntivo, obwohl es eine Folge nennt.' },
    { type: 'mc', q: 'No es que no me ___ tu regalo, es que ya tengo ese libro.', choices: ['gusta', 'guste', 'gustaría', 'gustará'], correct: 1, explain: 'No es que lehnt eine Erklärung ab und verlangt den Subjuntivo. Die richtige Erklärung folgt nach es que im Indikativ.' },
    { type: 'bucket', q: 'Was drückt der Ausdruck aus?', buckets: ['Grund', 'Zweck', 'Folge'], entries: [['ya que', 0], ['puesto que', 0], ['a fin de que', 1], ['con el objeto de que', 1], ['así que', 2], ['por lo tanto', 2]], explain: 'Ya que und puesto que nennen einen Grund, a fin de que und con el objeto de que einen Zweck, así que und por lo tanto eine Folge.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['como (am Satzanfang)', 'da'], ['para que', 'damit'], ['de ahí que', 'daher kommt es, dass'], ['no es que', 'es ist nicht so, dass'], ['tan … que', 'so … dass']], explain: 'Como und tan … que stehen mit Indikativ. Para que, de ahí que und no es que verlangen den Subjuntivo.' },
    { type: 'fill', q: 'Te lo explico otra vez para que lo ___ (tú, entender) bien.', answer: 'entiendas', explain: 'Para que + Subjuntivo. Hauptsatz in der Gegenwart, also Presente de subjuntivo.' },
    { type: 'fill', q: 'Ayer el profesor habló muy despacio para que todos lo ___ (entender).', answer: 'entendieran|entendiesen|entendiéramos|entendiésemos', explain: 'Para que + Subjuntivo. Der Hauptsatz steht im Indefinido, deshalb Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'No lo hago porque me lo ___ (pedir) mi jefe, sino porque me parece justo.', answer: 'pida|haya pedido', explain: 'Der Grund wird abgelehnt (no … porque), deshalb Subjuntivo. Der wirkliche Grund steht im Indikativ: me parece.' },
    { type: 'fill', q: 'Estaba tan nerviosa que no ___ (poder) decir ni una palabra.', answer: 'pudo|podía', explain: 'Tan … que nennt eine Folge, die wirklich eingetreten ist. Deshalb steht der Indikativ.' },
    { type: 'fill', q: 'El ayuntamiento cierra la calle los domingos a fin de que los niños ___ (poder) jugar tranquilos.', answer: 'puedan', explain: 'A fin de que ist ein formelles para que und verlangt den Subjuntivo.' },
    { type: 'fill', q: 'Ya ___ estás aquí, ayúdame a poner la mesa.', answer: 'que', explain: 'Ya que bedeutet «da ja» und nennt einen Grund, den beide kennen.' },
    { type: 'fill', q: 'No es que Jaime ___ (ser) mala persona, es que nunca piensa en los demás.', answer: 'sea', explain: 'No es que + Subjuntivo: Diese Erklärung wird abgelehnt.' },
    { type: 'cloze', q: '—¿Por qué no viniste ayer?\n—{1} no me encontraba bien. Y {2} no tenía tu número, no pude avisarte.\n—Pues apúntalo ahora, para que no {3} (volver) a pasar.', answer: ['Porque', 'como', 'vuelva'], explain: 'Antwort auf ¿por qué?: porque. Grund am Satzanfang: como. Zweck: para que + Subjuntivo.' },
    { type: 'cloze', q: 'Antes de la charla: «Coloca las sillas de manera que todos {1} (poder) ver la pantalla.»\nDespués de la charla: «Las colocaron fatal, de manera que la mitad del público no {2} (ver) nada.»', answer: ['puedan', 'vio|veía'], explain: 'Vorher ist es ein Ziel: de manera que + Subjuntivo. Nachher ist es eine eingetretene Folge: de manera que + Indikativ.' },
    { type: 'cloze', q: 'Mis padres ahorraron durante años con el fin de que mi hermana y yo {1} (poder) estudiar en el extranjero. Dado que la universidad {2} (ser) carísima, tuvieron que renunciar a muchas cosas; de ahí que yo les {3} (estar) tan agradecido.', answer: ['pudiéramos|pudiésemos', 'era', 'esté'], explain: 'Con el fin de que + Imperfecto de subjuntivo (Hauptsatz in der Vergangenheit). Dado que + Indikativ (Grund). De ahí que + Subjuntivo.' },
    { type: 'sort', q: 'Ich sage es dir, damit du es weißt.', words: ['te lo digo', 'para que', 'lo', 'sepas'], answer: 'Te lo digo para que lo sepas|Para que lo sepas, te lo digo', explain: 'Para que + Subjuntivo (sepas). Das Pronomen lo steht vor dem konjugierten Verb.' },
    { type: 'sort', q: 'Da es regnete, blieben wir zu Hause.', words: ['como', 'llovía', 'nos quedamos', 'en casa'], answer: 'Como llovía, nos quedamos en casa', explain: 'Como (da) steht mit dem Grund immer am Satzanfang, vor dem Hauptsatz.' },
    { type: 'error', q: 'Te llamo para que me cuentas qué pasó ayer.', bad: 'cuentas', answer: 'cuentes', explain: 'Nach para que steht immer der Subjuntivo, auch wenn im Deutschen nach «damit» der Indikativ steht.' },
    { type: 'error', q: 'Vive muy lejos del centro; de ahí que siempre llega tarde.', bad: 'llega', answer: 'llegue', explain: 'De ahí que verlangt den Subjuntivo.' },
    { type: 'error', q: 'No es que estoy enfadado contigo, es que tengo mucho sueño.', bad: 'estoy', answer: 'esté', explain: 'No es que + Subjuntivo. Erst nach es que folgt der Indikativ.' },
    { type: 'transform', instr: 'Setze den Satz in die Vergangenheit. Beginne mit «Te lo dije …».', q: 'Te lo digo para que tengas cuidado.', answer: 'Te lo dije para que tuvieras cuidado|Te lo dije para que tuvieses cuidado', explain: 'Hauptsatz im Indefinido: Nach para que steht dann das Imperfecto de subjuntivo.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit «como». Der Grund steht am Anfang.', q: 'Estaba lloviendo. Cogimos un taxi.', answer: 'Como estaba lloviendo, cogimos un taxi', explain: 'Como + Indikativ nennt den Grund und steht vor dem Hauptsatz.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit «tan … que».', q: 'La película era muy aburrida. Por eso me dormí.', answer: 'La película era tan aburrida que me dormí', explain: 'Tan + Adjektiv + que + Indikativ: Die Folge ist wirklich eingetreten.' },
    { type: 'translate', q: 'Ich rufe dich an, damit du dir keine Sorgen machst.', answer: 'Te llamo para que no te preocupes|Te llamaré para que no te preocupes|Te voy a llamar para que no te preocupes|Voy a llamarte para que no te preocupes|Yo te llamo para que no te preocupes|Te llamo a fin de que no te preocupes|Te estoy llamando para que no te preocupes', explain: 'Verschiedene Subjekte (ich, du): para que + Subjuntivo. Der Infinitiv wäre hier falsch.' },
    { type: 'translate', q: 'Da ich kein Auto habe, fahre ich mit dem Bus.', answer: 'Como no tengo coche, voy en autobús|Como no tengo coche, voy en bus|Ya que no tengo coche, voy en autobús|Puesto que no tengo coche, voy en autobús|Dado que no tengo coche, voy en autobús|Como no tengo coche, cojo el autobús|Como no tengo coche, tomo el autobús|Como no tengo auto, voy en autobús|Como no tengo carro, voy en autobús|Como yo no tengo coche, voy en autobús|Como no tengo coche, voy en el autobús|Ya que no tengo coche, voy en bus', explain: 'Der Grund steht am Satzanfang: como (oder ya que, puesto que) + Indikativ. Porque passt hier nicht.' },
    { type: 'translate', q: 'Es ist nicht so, dass ich nicht will. Ich kann nicht.', answer: 'No es que no quiera, es que no puedo|No es que no quiera. No puedo|No es que no quiera, sino que no puedo|No es que yo no quiera, es que no puedo|No es que no quiera. Es que no puedo|No es que yo no quiera. No puedo', explain: 'No es que + Subjuntivo (quiera) lehnt eine Erklärung ab. Die wirkliche Erklärung steht im Indikativ (puedo).' },
    { type: 'translate', q: 'Er sprach so leise, dass ihn niemand hörte.', hint: 'leise = bajo', answer: 'Habló tan bajo que nadie lo oyó|Hablaba tan bajo que nadie lo oía|Habló tan bajo que nadie le oyó|Hablaba tan bajo que nadie le oía|Habló tan bajo que no lo oyó nadie|Hablaba tan bajo que no lo oía nadie|Habló tan bajo que no le oyó nadie|Hablaba tan bajo que no le oía nadie|Hablaba tan bajo que nadie lo oyó|Hablaba tan bajo que nadie le oyó|Habló tan bajo que nadie lo escuchó|Hablaba tan bajo que nadie lo escuchaba|Él habló tan bajo que nadie lo oyó|Él hablaba tan bajo que nadie lo oía', explain: 'Tan + Adverb + que + Indikativ: Die Folge ist eine Tatsache. Bei nadie vor dem Verb fällt no weg.' },
  ],
},
{
  id: 'b2_estilo_indirecto_pasado',
  name: 'Estilo indirecto en pasado',
  de: 'Indirekte Rede II: in der Vergangenheit',
  desc: 'Dijo que estaba, que iría, que viniera — alle Zeiten verschieben',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du erzählst weiter, was jemand gesagt, gefragt oder verlangt hat. Steht das Redeverb in der Vergangenheit (<span class="es">dijo, me contó, preguntó</span>), rutschen die Zeiten der ursprünglichen Aussage einen Schritt zurück. Das nennt man Zeitverschiebung.</p>
<h3>Die Verschiebungen</h3>
<table>
<thead><tr><th>Wörtliche Rede</th><th>Indirekte Rede</th><th>Beispiel: Dijo que …</th></tr></thead>
<tbody>
<tr><td>Presente</td><td>Imperfecto</td><td>«Estoy cansado.» → … <b>estaba</b> cansado.</td></tr>
<tr><td>Indefinido, Perfecto</td><td>Pluscuamperfecto</td><td>«Llegué tarde.» → … <b>había llegado</b> tarde.</td></tr>
<tr><td>Futuro</td><td>Condicional</td><td>«Iré.» → … <b>iría</b>.</td></tr>
<tr><td>Imperativ</td><td>Imperfecto de subjuntivo</td><td>«Ven.» → Me pidió que <b>viniera</b>.</td></tr>
<tr><td>Presente de subjuntivo</td><td>Imperfecto de subjuntivo</td><td>«Quiero que vengas.» → … quería que <b>viniera</b>.</td></tr>
<tr><td>Imperfecto, Pluscuamperfecto, Condicional</td><td>bleiben gleich</td><td>«Antes fumaba.» → … antes <b>fumaba</b>.</td></tr>
</tbody>
</table>
<p>Ist die Aussage <b>jetzt noch gültig</b>, darfst du die Zeit behalten: <span class="es">Dijo que Lima es la capital de Perú.</span></p>
<h3>Fragen</h3>
<ul>
<li>Ja/Nein-Frage → <span class="es">si</span> (ob): <span class="es">«¿Tienes hambre?» → Me preguntó <b>si</b> tenía hambre.</span></li>
<li>Frage mit Fragewort → das Fragewort bleibt, mit Akzent: <span class="es">«¿Dónde vives?» → Me preguntó <b>dónde</b> vivía.</span></li>
</ul>
<h3>Redeverben</h3>
<p>Statt immer <span class="es">decir</span> kannst du genauer sein: <span class="es">asegurar</span> (versichern), <span class="es">advertir</span> (warnen), <span class="es">recordar</span> (erinnern), <span class="es">proponer</span> (vorschlagen), <span class="es">negar</span> (bestreiten), <span class="es">contar</span>, <span class="es">explicar</span>. Nach Bitten, Befehlen und Vorschlägen (<span class="es">pedir, ordenar, aconsejar, proponer</span>) steht der Subjuntivo: <span class="es">Propuso que fuéramos al cine.</span></p>
<h3>Zeit, Ort und Richtung</h3>
<ul>
<li><span class="es">hoy → ese día</span> · <span class="es">mañana → al día siguiente</span> · <span class="es">ayer → el día anterior</span> · <span class="es">ahora → entonces</span></li>
<li><span class="es">aquí → allí</span> · <span class="es">este → ese, aquel</span></li>
<li>Bist du nicht mehr am selben Ort, wird <span class="es">venir</span> zu <span class="es">ir</span> und <span class="es">traer</span> zu <span class="es">llevar</span>: <span class="es">«Ven aquí y tráeme el libro.» → Me pidió que <b>fuera allí</b> y le <b>llevara</b> el libro.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen benutzt du in der indirekten Rede oft den Konjunktiv: „Er sagte, er <b>sei</b> müde." Im Spanischen steht hier der <b>Indikativ</b>: <span class="es">Dijo que estaba cansado.</span> Der Satz <span class="es">Dijo que estuviera cansado</span> ist falsch. Den Subjuntivo brauchst du nur, wenn ein Befehl oder eine Bitte wiedergegeben wird. Außerdem darfst du <span class="es">que</span> nie weglassen: „Er sagte, er komme" heißt <span class="es">Dijo <b>que</b> vendría.</span></div>
<div class="tip"><b>Tipp:</b> <span class="es">decir</span> hat zwei Bedeutungen. Mitteilen: <span class="es">Me dijo que venía</span> (Indikativ). Auffordern: <span class="es">Me dijo que viniera</span> (Subjuntivo).</div>
`,
  items: [
    { type: 'mc', q: '«Estoy muy cansada.» → Ana dijo que ___ muy cansada.', choices: ['estaba', 'estuviera', 'estuvo', 'estaría'], correct: 0, explain: 'Presente wird in der indirekten Rede zu Imperfecto. Der Subjuntivo ist hier falsch: Es ist eine Mitteilung, kein Befehl.' },
    { type: 'mc', q: '«Iré a verte el domingo.» → Me prometió que ___ a verme el domingo.', choices: ['iría', 'fuera', 'fue', 'había ido'], correct: 0, explain: 'Futuro wird nach einem Redeverb in der Vergangenheit zu Condicional.' },
    { type: 'mc', q: '«¡Cierra la puerta!» → Me ordenó que ___ la puerta.', choices: ['cerraba', 'cerrara', 'cerraría', 'cerré'], correct: 1, explain: 'Ein Imperativ wird in der indirekten Rede zu que + Subjuntivo. Nach ordenó steht das Imperfecto de subjuntivo.' },
    { type: 'mc', q: '«¿Tienes hambre?» → Me preguntó ___ tenía hambre.', choices: ['que', 'si', 'qué', 'cuando'], correct: 1, explain: 'Eine Ja/Nein-Frage wird mit si (ob) eingeleitet.' },
    { type: 'mc', q: '«Ayer perdí el móvil.» → Luis me contó que el día anterior ___ el móvil.', choices: ['perdía', 'perdiera', 'había perdido', 'perdería'], correct: 2, explain: 'Indefinido wird zu Pluscuamperfecto: Das Verlieren lag vor dem Moment des Erzählens.' },
    { type: 'mc', q: 'Paula te dice in Sevilla am Telefon: «Ven aquí mañana.» Du erzählst es eine Woche später in Berlin: Me pidió que ___', choices: ['viniera aquí mañana.', 'fuera allí al día siguiente.', 'iría allí al día siguiente.', 'fuera aquí el día anterior.'], correct: 1, explain: 'Der Imperativ wird zu Imperfecto de subjuntivo. Weil du woanders bist, wird venir zu ir, aquí zu allí und mañana zu al día siguiente.' },
    { type: 'bucket', q: 'Das Redeverb steht in der Vergangenheit (dijo que …). Was passiert mit der Zeit der Aussage?', buckets: ['verschiebt sich', 'bleibt gleich'], entries: [['Presente', 0], ['Futuro', 0], ['Indefinido', 0], ['Imperfecto', 1], ['Pluscuamperfecto', 1], ['Condicional', 1]], explain: 'Presente wird zu Imperfecto, Futuro zu Condicional, Indefinido zu Pluscuamperfecto. Imperfecto, Pluscuamperfecto und Condicional bleiben.' },
    { type: 'pairs', q: 'Wie ändern sich die Angaben, wenn du später und an einem anderen Ort erzählst?', pairs: [['hoy', 'ese día'], ['mañana', 'al día siguiente'], ['ayer', 'el día anterior'], ['aquí', 'allí'], ['ahora', 'entonces']], explain: 'Zeit- und Ortsangaben passen sich an den neuen Standpunkt des Erzählers an.' },
    { type: 'fill', q: '«No puedo ir.» → Marta dijo que no ___ ir.', answer: 'podía', explain: 'Presente (puedo) wird zu Imperfecto (podía).' },
    { type: 'fill', q: '«He terminado el informe.» → El lunes Pablo aseguró que ya ___ el informe.', answer: 'había terminado', explain: 'Perfecto wird zu Pluscuamperfecto: había + Partizip.' },
    { type: 'fill', q: '«Llámame esta noche.» → Elena me pidió que la ___ (llamar) esa noche.', answer: 'llamara|llamase', explain: 'Der Imperativ wird nach pidió que zu Imperfecto de subjuntivo.' },
    { type: 'fill', q: '«Os ayudaremos con la mudanza.» → Nos prometieron que nos ___ con la mudanza.', answer: 'ayudarían|iban a ayudar', explain: 'Futuro (ayudaremos) wird zu Condicional (ayudarían). Die Person ändert sich: Aus «wir» wird «sie».' },
    { type: 'fill', q: '«¿Dónde vives?» → Me preguntó ___ vivía.', answer: 'dónde', explain: 'Das Fragewort bleibt in der indirekten Frage erhalten und behält seinen Akzent.' },
    { type: 'fill', q: '«No toquéis nada.» → El guía nos advirtió que no ___ (tocar) nada.', answer: 'tocáramos|tocásemos', explain: 'Verneinter Imperativ an vosotros: In der indirekten Rede wird daraus Imperfecto de subjuntivo in der nosotros-Form.' },
    { type: 'fill', q: 'Ahora estoy en la oficina y cuento lo que pasó ayer en casa. Mi abuela, desde el salón: «Tráeme un vaso de agua.» → Mi abuela me pidió que le ___ un vaso de agua.', answer: 'llevara|llevase', explain: 'Du bist nicht mehr dort, wo die Großmutter war. Deshalb wird traer (herbringen) zu llevar (hinbringen), im Imperfecto de subjuntivo.' },
    { type: 'cloze', q: 'Sara: «Estoy harta de mi trabajo. He hablado con mi jefe y buscaré otra cosa.»\nSara me contó que {1} harta de su trabajo, que {2} con su jefe y que {3} otra cosa.', answer: ['estaba', 'había hablado', 'buscaría|iba a buscar'], explain: 'Presente wird zu Imperfecto, Perfecto zu Pluscuamperfecto, Futuro zu Condicional.' },
    { type: 'cloze', q: 'El médico: «¿Fuma usted? Haga más deporte y no coma tanta sal.»\nEl médico me preguntó {1} fumaba y me recomendó que {2} (hacer) más deporte y que no {3} (comer) tanta sal.', answer: ['si', 'hiciera|hiciese', 'comiera|comiese'], explain: 'Ja/Nein-Frage: si. Die Imperative werden nach recomendó que zu Imperfecto de subjuntivo.' },
    { type: 'cloze', q: 'Carlos, el lunes pasado: «Mañana tengo un examen y hoy no puedo salir.»\nEl lunes pasado Carlos me dijo que {1} tenía un examen y que {2} no {3} salir.', answer: ['al día siguiente', 'ese día|aquel día', 'podía'], explain: 'Mañana wird zu al día siguiente, hoy zu ese día. Presente (puedo) wird zu Imperfecto (podía).' },
    { type: 'sort', q: 'Er fragte mich, ob ich Zeit hätte.', words: ['me', 'preguntó', 'si', 'tenía', 'tiempo'], answer: 'Me preguntó si tenía tiempo', explain: 'Indirekte Ja/Nein-Frage: preguntar + si + Indikativ. Kein Subjuntivo, auch wenn im Deutschen «hätte» steht.' },
    { type: 'sort', q: 'Sie bat mich, ihr zu helfen.', words: ['me', 'pidió', 'que', 'la', 'ayudara'], answer: 'Me pidió que la ayudara', explain: 'Bitte in der Vergangenheit: pedir que + Imperfecto de subjuntivo. Der deutsche Infinitiv (zu helfen) geht hier nicht.' },
    { type: 'error', q: 'Mi hermano dijo que estuviera enfermo y que no podía venir.', bad: 'estuviera', answer: 'estaba', explain: 'Deutsche Falle: «er sei krank» ist im Spanischen Indikativ. Der Subjuntivo steht nur bei Befehlen und Bitten.' },
    { type: 'error', q: 'La profesora nos pidió que hacíamos los deberes para el lunes.', bad: 'hacíamos', answer: 'hiciéramos|hiciésemos', explain: 'Nach pedir que steht der Subjuntivo. Weil pidió Vergangenheit ist, brauchst du das Imperfecto de subjuntivo.' },
    { type: 'error', q: 'El camarero nos preguntó que queríamos postre o café.', bad: 'que', answer: 'si', explain: 'Eine Frage ohne Fragewort wird in der indirekten Rede mit si (ob) eingeleitet.' },
    { type: 'transform', instr: 'Gib in indirekter Rede wieder. Beginne mit «Dijo que …».', q: '«No tengo tiempo.»', answer: 'Dijo que no tenía tiempo', explain: 'Presente wird zu Imperfecto, und aus «ich» wird «er/sie».' },
    { type: 'transform', instr: 'Gib in indirekter Rede wieder. Beginne mit «Me preguntó …».', q: '«¿Has visto a Pedro?»', answer: 'Me preguntó si había visto a Pedro|Me preguntó si yo había visto a Pedro', explain: 'Ja/Nein-Frage: si. Perfecto (has visto) wird zu Pluscuamperfecto (había visto).' },
    { type: 'transform', instr: 'Gib in indirekter Rede wieder. Beginne mit «Marta me pidió que …».', q: 'Marta: «Espérame en la puerta.»', answer: 'Marta me pidió que la esperara en la puerta|Marta me pidió que la esperase en la puerta|Marta me pidió que le esperara en la puerta|Marta me pidió que le esperase en la puerta', explain: 'Imperativ wird zu Imperfecto de subjuntivo. Aus me (mich) wird la (sie).' },
    { type: 'translate', q: 'Sie sagte, sie sei müde.', answer: 'Dijo que estaba cansada|Ella dijo que estaba cansada|Me dijo que estaba cansada|Ella me dijo que estaba cansada', explain: 'Der deutsche Konjunktiv (sei) wird im Spanischen zum Indikativ Imperfecto. Que darf nicht fehlen.' },
    { type: 'translate', q: 'Er fragte mich, wo ich arbeitete.', answer: 'Me preguntó dónde trabajaba|Él me preguntó dónde trabajaba|Me preguntó dónde trabajaba yo|Me preguntó que dónde trabajaba|Me preguntó en dónde trabajaba|Me preguntó dónde yo trabajaba', explain: 'Das Fragewort dónde bleibt. Das Verb steht im Imperfecto.' },
    { type: 'translate', q: 'Meine Mutter bat mich, Brot zu kaufen.', answer: 'Mi madre me pidió que comprara pan|Mi madre me pidió que comprase pan|Mi mamá me pidió que comprara pan|Mi mamá me pidió que comprase pan|Mi madre me dijo que comprara pan|Mi madre me dijo que comprase pan', explain: 'Im Deutschen Infinitiv mit «zu», im Spanischen pedir que + Imperfecto de subjuntivo.' },
    { type: 'translate', q: 'Sie versicherten uns, dass sie am nächsten Tag kommen würden.', answer: 'Nos aseguraron que vendrían al día siguiente|Nos aseguraron que al día siguiente vendrían|Nos aseguraron que iban a venir al día siguiente|Nos aseguraron que vendrían el día siguiente|Ellos nos aseguraron que vendrían al día siguiente|Ellas nos aseguraron que vendrían al día siguiente|Nos aseguraron que llegarían al día siguiente', explain: 'Zukunft aus Sicht der Vergangenheit: Condicional (vendrían). «Am nächsten Tag» ist al día siguiente.' },
  ],
},
{
  id: 'b2_opinion_negada',
  name: 'Opinión, certeza y duda',
  de: 'Indikativ oder Subjuntivo nach Meinung, Gewissheit und Zweifel',
  desc: 'creo que es, no creo que sea, dudo que, no creas que, parece mentira que',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>In jeder Diskussion sagst du, was du glaubst, was sicher ist und was du bezweifelst. Die Grundregel kennst du schon: <span class="es">creo que</span> + Indikativ, <span class="es">no creo que</span> + Subjuntivo. Hier lernst du das ganze System mit seinen Ausnahmen.</p>
<h3>Die Grundregel</h3>
<p>Der Indikativ <b>behauptet</b> etwas. Der Subjuntivo behauptet nichts: Er lässt offen oder lehnt ab.</p>
<table>
<thead><tr><th>+ Indikativ (ich behaupte es)</th><th>+ Subjuntivo (ich behaupte es nicht)</th></tr></thead>
<tbody>
<tr><td>creo que, pienso que, me parece que</td><td>no creo que, no pienso que, no me parece que</td></tr>
<tr><td>es verdad que, es cierto que</td><td>no es verdad que, no es cierto que</td></tr>
<tr><td>es evidente que, está claro que, está demostrado que</td><td>no es evidente que, no está claro que</td></tr>
<tr><td>estoy seguro de que</td><td>no estoy seguro de que</td></tr>
<tr><td>no dudo que (= ich bin sicher)</td><td>dudo que, niego que</td></tr>
</tbody>
</table>
<div class="ex">Creo que <b>tiene</b> razón. — No creo que <b>tenga</b> razón.<br>Está claro que <b>miente</b>. — No está claro que <b>mienta</b>.</div>
<h3>Wenn «no» nicht den Subjuntivo auslöst</h3>
<ul>
<li><b>Verneinter Imperativ:</b> <span class="es">No creas que <b>es</b> fácil.</span> Du sagst dem anderen, was Sache ist: Es ist nicht leicht.</li>
<li><b>Verneinte Frage:</b> <span class="es">¿No crees que <b>es</b> mejor esperar?</span> Du glaubst es selbst und suchst Zustimmung.</li>
</ul>
<h3>parecer und el hecho de que</h3>
<ul>
<li><span class="es">parece que</span> + Indikativ: <span class="es">Parece que va a llover.</span></li>
<li><span class="es">no parece que</span> + Subjuntivo: <span class="es">No parece que vaya a llover.</span></li>
<li><span class="es">parece mentira que</span>, <span class="es">parece</span> + Adjektiv + <span class="es">que</span> sind Bewertungen, also Subjuntivo: <span class="es">Parece mentira que tenga ya 80 años.</span></li>
<li><span class="es">el hecho de que</span> (die Tatsache, dass) steht meistens mit Subjuntivo, obwohl es um eine Tatsache geht: <span class="es">El hecho de que sea rico no le da derecho a todo.</span></li>
</ul>
<h3>Welche Zeit des Subjuntivo?</h3>
<ul>
<li>jetzt oder später: <span class="es">No creo que <b>venga</b>.</span></li>
<li>schon passiert: <span class="es">No creo que <b>haya venido</b>.</span> Mit genauer Zeitangabe auch: <span class="es">No creo que <b>viniera</b> ayer.</span></li>
<li>Hauptsatz in der Vergangenheit: <span class="es">No creía que <b>viniera</b>.</span> <span class="es">No creía que <b>hubiera venido</b>.</span></li>
</ul>
<p>Bei gleichem Subjekt ist auch der Infinitiv möglich: <span class="es">No creo poder ir.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen ändert sich nichts: „Ich glaube, dass er recht <b>hat</b>" und „Ich glaube nicht, dass er recht <b>hat</b>". Im Spanischen musst du bei der Verneinung den Modus wechseln. Zwei typische Fehler: Erstens bleibt der Indikativ stehen (<span class="es">no creo que tiene</span>). Zweitens setzen Lerner aus Vorsicht überall den Subjuntivo, auch nach <span class="es">creo que</span>. Aber <span class="es">creo que sea</span> ist falsch: Wer glaubt, behauptet etwas.</div>
<div class="tip"><b>Tipp:</b> Frag dich: Stelle ich das als wahr hin? Ja → Indikativ. Nein oder nicht sicher → Subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: 'No creo que Laura ___ razón esta vez.', choices: ['tiene', 'tenga', 'tendrá', 'tendría'], correct: 1, explain: 'No creo que behauptet nichts, sondern stellt die Aussage infrage. Deshalb steht der Subjuntivo.' },
    { type: 'mc', q: 'Está claro que el plan no ___.', choices: ['funcione', 'funciona', 'funcionara', 'haya funcionado'], correct: 1, explain: 'Está claro que drückt Gewissheit aus und steht mit Indikativ. Das no gehört zum Nebensatz und ändert daran nichts.' },
    { type: 'mc', q: 'No creas que ___ fácil aprobar este examen. Yo lo intenté tres veces.', choices: ['sea', 'es', 'fuera', 'haya sido'], correct: 1, explain: 'Nach einem verneinten Imperativ (no creas que) steht normalerweise der Indikativ: Der Sprecher sagt, wie es wirklich ist.' },
    { type: 'mc', q: '«¿No crees que es mejor esperar?» Was denkt der Sprecher selbst?', choices: ['Er findet auch, dass Warten besser ist.', 'Er bezweifelt, dass Warten besser ist.', 'Er hat dazu keine Meinung.'], correct: 0, explain: 'Die verneinte Frage mit Indikativ (es) ist eine höfliche Art, die eigene Meinung zu sagen und Zustimmung zu suchen.' },
    { type: 'mc', q: 'No creía que Pedro ___ capaz de hacer algo así.', choices: ['es', 'sea', 'fuera', 'será'], correct: 2, explain: 'Der Hauptsatz steht im Imperfecto (no creía). Deshalb folgt das Imperfecto de subjuntivo.' },
    { type: 'mc', q: 'Parece mentira que todavía no ___ el tren.', choices: ['ha llegado', 'haya llegado', 'llegó', 'llegará'], correct: 1, explain: 'Parece mentira que ist eine Bewertung (es ist kaum zu glauben) und verlangt den Subjuntivo.' },
    { type: 'bucket', q: 'Welcher Modus folgt?', buckets: ['+ Indikativ', '+ Subjuntivo'], entries: [['Es evidente que …', 0], ['No es verdad que …', 1], ['Está demostrado que …', 0], ['Dudo que …', 1], ['Me parece que …', 0], ['No está claro que …', 1]], explain: 'Bejahte Gewissheit und Meinung stehen mit Indikativ. Verneinung und Zweifel stehen mit Subjuntivo.' },
    { type: 'bucket', q: 'Sonderfälle: Welcher Modus folgt normalerweise?', buckets: ['+ Indikativ', '+ Subjuntivo'], entries: [['Parece que …', 0], ['Parece mentira que …', 1], ['No parece que …', 1], ['No creas que …', 0], ['Niego que …', 1], ['Estoy segura de que …', 0]], explain: 'Parece que und der verneinte Imperativ no creas que stehen mit Indikativ. Bewertung (parece mentira), Verneinung und negar verlangen den Subjuntivo.' },
    { type: 'fill', q: 'Es evidente que el clima ___ (estar) cambiando.', answer: 'está', explain: 'Es evidente que drückt Gewissheit aus: Indikativ.' },
    { type: 'fill', q: 'No es verdad que yo ___ (decir) eso ayer en la reunión.', answer: 'dijera|dijese|haya dicho', explain: 'No es verdad que + Subjuntivo. Weil es um gestern geht, steht eine Vergangenheitsform des Subjuntivo.' },
    { type: 'fill', q: 'No me parece que este restaurante ___ (ser) tan bueno como dicen.', answer: 'sea', explain: 'Me parece que + Indikativ, aber verneint: no me parece que + Subjuntivo.' },
    { type: 'fill', q: 'En el juicio, el acusado negó que ___ (él, conocer) a la víctima.', answer: 'conociera|conociese', explain: 'Negar que + Subjuntivo. Der Hauptsatz steht im Indefinido, also Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'No creo que Marta ___ (llegar) todavía; su coche no está en la puerta.', answer: 'haya llegado', explain: 'Die Ankunft läge vor dem jetzigen Moment. Dafür steht der Perfecto de subjuntivo: haya + Partizip.' },
    { type: 'fill', q: 'El hecho de que Andrés ___ (tener) mucho dinero no significa que sea feliz.', answer: 'tenga', explain: 'Nach el hecho de que steht meistens der Subjuntivo, auch wenn die Sache stimmt.' },
    { type: 'fill', q: 'Yo no pensaba que el examen ___ (ir) a ser tan difícil.', answer: 'fuera|fuese', explain: 'Verneinte Meinung in der Vergangenheit (no pensaba que): Imperfecto de subjuntivo.' },
    { type: 'cloze', q: '—Creo que Javi {1} (estar) enfadado conmigo.\n—Pues yo no creo que lo {2} (estar). Me parece que simplemente {3} (tener) mucho trabajo.', answer: ['está', 'esté', 'tiene'], explain: 'Creo que und me parece que behaupten etwas: Indikativ. No creo que stellt es infrage: Subjuntivo.' },
    { type: 'cloze', q: '—Me han dicho que Lucía ha dejado el trabajo.\n—No, no es cierto que lo {1} (dejar). Lo que pasa es que {2} (estar) de vacaciones. Pero es verdad que {3} (querer) cambiar de empresa.', answer: ['haya dejado', 'está', 'quiere'], explain: 'No es cierto que + Subjuntivo (hier Perfecto, weil es schon passiert wäre). Lo que pasa es que und es verdad que stehen mit Indikativ.' },
    { type: 'cloze', q: 'Cuando empecé a estudiar español, no creía que {1} (ser) tan difícil. Estaba segura de que en un año lo {2} (yo, hablar) perfectamente. Ahora dudo que algún día {3} (yo, llegar) a hablarlo sin acento, pero no me importa.', answer: ['fuera|fuese', 'hablaría|iba a hablar', 'llegue'], explain: 'No creía que + Imperfecto de subjuntivo. Estaba segura de que + Indikativ (Zukunft von damals: Condicional). Dudo que + Presente de subjuntivo.' },
    { type: 'sort', q: 'Ich glaube nicht, dass sie zu Hause sind.', words: ['no', 'creo', 'que', 'estén', 'en casa'], answer: 'No creo que estén en casa', explain: 'No creo que + Subjuntivo: estén.' },
    { type: 'sort', q: 'Es sieht nicht so aus, als würde es regnen.', words: ['no', 'parece', 'que', 'vaya a', 'llover'], answer: 'No parece que vaya a llover', explain: 'Parece que + Indikativ, aber no parece que + Subjuntivo: vaya a llover.' },
    { type: 'error', q: 'Creo que sea una buena idea hablar con ella.', bad: 'sea', answer: 'es', explain: 'Creo que behauptet etwas und steht mit Indikativ. Der Subjuntivo kommt erst bei der Verneinung: no creo que sea.' },
    { type: 'error', q: 'No pienso que tienes razón en este tema.', bad: 'tienes', answer: 'tengas', explain: 'Deutsche Falle: Im Deutschen bleibt der Indikativ. Im Spanischen verlangt no pienso que den Subjuntivo.' },
    { type: 'error', q: 'Dudo que mi equipo gana el partido de mañana.', bad: 'gana', answer: 'gane', explain: 'Dudar que drückt Zweifel aus und steht mit Subjuntivo.' },
    { type: 'transform', instr: 'Verneine den Hauptsatz.', q: 'Creo que Luis viene mañana.', answer: 'No creo que Luis venga mañana|No creo que venga Luis mañana|No creo que mañana venga Luis|Yo no creo que Luis venga mañana|No creo que Luis vaya a venir mañana', explain: 'Mit der Verneinung wechselt der Modus: creo que viene, aber no creo que venga.' },
    { type: 'transform', instr: 'Setze den Satz in die Vergangenheit. Beginne mit «No creía que …».', q: 'No creo que puedan ayudarnos.', answer: 'No creía que pudieran ayudarnos|No creía que pudiesen ayudarnos|No creía que nos pudieran ayudar|No creía que nos pudiesen ayudar', explain: 'Hauptsatz im Imperfecto: Aus dem Presente de subjuntivo wird das Imperfecto de subjuntivo.' },
    { type: 'transform', instr: 'Streiche die Verneinung und passe das Verb an.', q: 'No es verdad que cueste mucho.', answer: 'Es verdad que cuesta mucho', explain: 'Es verdad que stellt eine Tatsache fest und steht mit Indikativ: cuesta.' },
    { type: 'translate', q: 'Ich glaube nicht, dass er die Wahrheit sagt.', answer: 'No creo que diga la verdad|No creo que él diga la verdad|Yo no creo que diga la verdad|No creo que esté diciendo la verdad|No pienso que diga la verdad|Yo no creo que él diga la verdad', explain: 'Im Deutschen Indikativ (sagt), im Spanischen nach no creo que Subjuntivo (diga).' },
    { type: 'translate', q: 'Es ist klar, dass wir mehr Zeit brauchen.', answer: 'Está claro que necesitamos más tiempo|Es evidente que necesitamos más tiempo|Es obvio que necesitamos más tiempo|Está claro que nos hace falta más tiempo|Es claro que necesitamos más tiempo|Está claro que nosotros necesitamos más tiempo', explain: 'Está claro que drückt Gewissheit aus und steht mit Indikativ.' },
    { type: 'translate', q: 'Ich bezweifle, dass sie es gewusst haben.', answer: 'Dudo que lo hayan sabido|Dudo que lo supieran|Dudo que lo supiesen|Dudo de que lo hayan sabido|Dudo de que lo supieran|Dudo que ellos lo hayan sabido|Dudo que ellas lo hayan sabido|Yo dudo que lo hayan sabido', explain: 'Dudar que + Subjuntivo. Weil es schon vorbei ist, steht der Perfecto de subjuntivo (hayan sabido) oder das Imperfecto.' },
    { type: 'translate', q: 'Glaub nicht, dass ich es vergessen habe!', answer: 'No creas que lo he olvidado|No creas que se me ha olvidado|No pienses que lo he olvidado|No creas que me he olvidado|No creas que lo olvidé|No creas que me olvidé|No creas que se me olvidó|No pienses que se me ha olvidado|No creas que yo lo he olvidado', explain: 'Nach dem verneinten Imperativ no creas que steht der Indikativ: Der Sprecher stellt klar, dass er es nicht vergessen hat.' },
  ],
},
{
  id: 'b2_probabilidad',
  name: 'Probabilidad y reproche',
  de: 'Vermutung und «hätte können/sollen»',
  desc: 'estará, habrá salido, estaría, puede que, deberías haber llamado',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Oft weißt du etwas nicht sicher und vermutest nur: „Er wird wohl im Büro sein." Oder du ärgerst dich über etwas Vergangenes: „Du hättest anrufen sollen!" Für beides hat das Spanische feste Muster.</p>
<h3>1. Vermuten mit Futuro und Condicional</h3>
<p>Du nimmst die Zeit, die du bei einer sicheren Aussage benutzen würdest, und ersetzt sie so:</p>
<table>
<thead><tr><th>Ich weiß es</th><th>Ich vermute es</th><th>Deutsch</th></tr></thead>
<tbody>
<tr><td>Presente: <b>Está</b> en casa.</td><td>Futuro: <b>Estará</b> en casa.</td><td>Er ist wohl zu Hause.</td></tr>
<tr><td>Perfecto: <b>Ha salido</b>.</td><td>Futuro perfecto: <b>Habrá salido</b>.</td><td>Er ist wohl weggegangen.</td></tr>
<tr><td>Imperfecto, Indefinido: <b>Estaba</b> enfermo.</td><td>Condicional: <b>Estaría</b> enfermo.</td><td>Er war wohl krank.</td></tr>
<tr><td>Pluscuamperfecto: <b>Había salido</b>.</td><td>Condicional compuesto: <b>Habría salido</b>.</td><td>Er war wohl schon weg.</td></tr>
</tbody>
</table>
<h3>2. Andere Wege zu vermuten</h3>
<ul>
<li><span class="es">deber de</span> + Infinitiv (müsste wohl): <span class="es">Debe de estar en casa.</span> <span class="es">Debe de haber perdido el tren.</span> Ohne <span class="es">de</span> ist es eine Pflicht: <span class="es">Debes estudiar más.</span></li>
<li><span class="es">puede que, es posible que, es probable que</span> + <b>Subjuntivo</b>: <span class="es">Puede que esté enfermo.</span> Schon passiert: <span class="es">Puede que haya salido.</span> Weiter zurück: <span class="es">Puede que estuviera enfermo.</span> <span class="es">Puede que ya hubiera salido.</span></li>
<li><span class="es">a lo mejor</span> und umgangssprachlich <span class="es">igual, lo mismo</span> + <b>Indikativ</b>: <span class="es">A lo mejor viene.</span> <span class="es">Igual llueve.</span></li>
</ul>
<h3>3. Hätte können, hätte sollen</h3>
<p>Für Vorwürfe und Bedauern nimmst du das Modalverb im Condicional oder Imperfecto und danach <b>haber + Partizip</b>:</p>
<div class="ex"><b>Podrías haber</b> llamado. / <b>Podías haber</b> llamado. — Du hättest anrufen können.<br><b>Deberías haber</b>me avisado. / <b>Debías haber</b>me avisado. — Du hättest mir Bescheid sagen sollen.<br><b>Tenías que haber</b>lo dicho. — Du hättest es sagen müssen.</div>
<p>Pronomen hängst du an <span class="es">haber</span> an (<span class="es">habérmelo dicho</span>) oder stellst sie vor das Modalverb (<span class="es">me lo deberías haber dicho</span>).</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steckt die Vergangenheit im Hilfsverb: „Du <b>hättest</b> anrufen <b>sollen</b>." Im Spanischen bleibt das Modalverb einfach, und die Vergangenheit steckt im Infinitiv: <span class="es">Deberías <b>haber llamado</b>.</span> Übersetze also nicht Wort für Wort. Bei der Vermutung hilft dir das Deutsche dagegen: „Er <b>wird</b> krank <b>sein</b>" funktioniert wie <span class="es">Estará enfermo</span>. Nur für die Vergangenheit brauchst du im Spanischen das Condicional: „Er war wohl krank" = <span class="es">Estaría enfermo.</span></div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">a lo mejor</span> steht nie mit Subjuntivo, <span class="es">puede que</span> immer.</li>
<li>Nach dem Modalverb folgt <span class="es">haber</span> im Infinitiv, danach das Partizip: <span class="es">podrías haber venido</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Wenn du im Deutschen „wohl" sagen würdest, probiere im Spanischen das Futuro (Gegenwart) oder das Condicional (Vergangenheit).</div>
`,
  items: [
    { type: 'mc', q: '—¿Dónde está Juan?\n—No lo sé. ___ en la biblioteca; siempre estudia allí.', choices: ['Estará', 'Esté', 'Estaría', 'Estuviera'], correct: 0, explain: 'Vermutung über die Gegenwart: Futuro. Estará = er ist wohl.' },
    { type: 'mc', q: '—¿Cuántos años tenía tu abuelo cuando emigró a Argentina?\n—No estoy segura. ___ unos veinte.', choices: ['Tendrá', 'Tendría', 'Tenga', 'Tuviera'], correct: 1, explain: 'Vermutung über die Vergangenheit (sicher wäre: tenía): Condicional. Tendría = er war wohl.' },
    { type: 'mc', q: '—No encuentro las llaves.\n—Las ___ en el coche, como siempre.', choices: ['habrás dejado', 'hayas dejado', 'dejarías', 'dejarás'], correct: 0, explain: 'Vermutung über etwas, das gerade passiert ist (sicher: las has dejado): Futuro perfecto.' },
    { type: 'mc', q: 'A lo mejor ___ a verte este fin de semana, pero todavía no lo sé.', choices: ['vaya', 'voy', 'fuera', 'haya ido'], correct: 1, explain: 'A lo mejor steht immer mit Indikativ, auch wenn es «vielleicht» bedeutet.' },
    { type: 'mc', q: 'Puede que ya ___ la tienda; son las nueve y media.', choices: ['han cerrado', 'hayan cerrado', 'habrán cerrado', 'cerraron'], correct: 1, explain: 'Puede que verlangt immer den Subjuntivo. Für etwas schon Geschehenes: Perfecto de subjuntivo.' },
    { type: 'mc', q: '¡Qué susto me has dado! ___ que venías.', choices: ['Podías haberme dicho', 'Has podido decirme', 'Podrás haberme dicho', 'Puedes haberme dicho'], correct: 0, explain: 'Vorwurf (du hättest mir sagen können): poder im Imperfecto oder Condicional + haber + Partizip.' },
    { type: 'bucket', q: 'Weiß der Sprecher es sicher, oder vermutet er nur?', buckets: ['weiß es', 'vermutet es'], entries: [['Son las diez', 0], ['Serán las diez', 1], ['Ha perdido el tren', 0], ['Habrá perdido el tren', 1], ['Ayer estaba en casa', 0], ['Ayer estaría en casa', 1]], explain: 'Futuro, Futuro perfecto und Condicional können eine Vermutung ausdrücken. Presente, Perfecto und Imperfecto stellen fest.' },
    { type: 'pairs', q: 'Ordne die Übersetzung zu.', pairs: [['Estará enfermo.', 'Er ist wohl krank.'], ['Habrá estado enfermo.', 'Er ist wohl krank gewesen.'], ['Estaría enfermo.', 'Er war wohl krank.'], ['Debería haber ido.', 'Er hätte hingehen sollen.'], ['Podría haber ido.', 'Er hätte hingehen können.']], explain: 'Futuro und Condicional drücken Vermutungen aus. Modalverb + haber + Partizip drückt aus, was nicht passiert ist.' },
    { type: 'fill', q: '—¿Qué hora es?\n—No llevo reloj, pero ___ (ser) las cinco más o menos.', answer: 'serán', explain: 'Vermutung über die Gegenwart: Futuro. Serán las cinco = es wird wohl fünf sein.' },
    { type: 'fill', q: '—Luis tiene muy mala cara esta mañana.\n—No ___ (dormir) bien esta noche.', answer: 'habrá dormido', explain: 'Vermutung über etwas gerade Vergangenes (sicher: no ha dormido): Futuro perfecto.' },
    { type: 'fill', q: '—Anoche vi luz en la oficina a las doce.\n—___ (ser) la gente de la limpieza.', answer: 'Sería', explain: 'Vermutung über die Vergangenheit (anoche): Condicional.' },
    { type: 'fill', q: 'Es posible que el tren ___ (salir) ya; vamos a preguntar en información.', answer: 'haya salido', explain: 'Es posible que + Subjuntivo. Mit ya geht es um etwas schon Geschehenes: Perfecto de subjuntivo.' },
    { type: 'fill', q: 'Deberías ___ (avisar) antes de venir; ahora no tengo nada para cenar.', answer: 'haber avisado|haberme avisado', explain: 'Vorwurf über etwas Vergangenes: deberías + haber + Partizip.' },
    { type: 'fill', q: 'Carmen debe ___ estar en una reunión, porque tiene el móvil apagado.', answer: 'de', explain: 'Deber de + Infinitiv drückt eine Vermutung aus. Deber ohne de ist eine Pflicht.' },
    { type: 'fill', q: 'Puede que ayer Pablo no ___ (oír) el teléfono; estaba en el jardín.', answer: 'oyera|oyese|haya oído', explain: 'Puede que + Subjuntivo. Für die Vergangenheit steht das Imperfecto oder der Perfecto de subjuntivo.' },
    { type: 'cloze', q: '—¿Sabes cuántos años tiene la nueva jefa?\n—Ni idea. {1} (tener) unos cuarenta.\n—¿Y por qué dejó su trabajo anterior?\n—No sé. No {2} (estar) contenta con el sueldo.\n—¿Y dónde está ahora? No la veo.\n—{3} (salir) a comer.', answer: ['Tendrá', 'estaría', 'Habrá salido'], explain: 'Gegenwart: Futuro (tendrá). Vergangenheit: Condicional (estaría). Gerade passiert: Futuro perfecto (habrá salido).' },
    { type: 'cloze', q: 'He suspendido el examen. Ahora lo veo claro: {1} (yo, deber) haber estudiado más y no {2} (yo, tener) que haber salido la noche anterior. Además, mis amigos {3} (poder) haberme avisado de que era tan difícil.', answer: ['debería|debía', 'tenía|tendría', 'podrían|podían'], explain: 'Bedauern und Vorwurf: Modalverb im Condicional oder Imperfecto + haber + Partizip.' },
    { type: 'cloze', q: 'Marta no ha venido a la cena. Puede que se le {1} (olvidar), aunque es raro en ella. A lo mejor {2} (estar) enferma. Es probable que nos {3} (llamar) más tarde para explicarlo.', answer: ['haya olvidado|olvidara|olvidase', 'está', 'llame'], explain: 'Puede que und es probable que + Subjuntivo. A lo mejor + Indikativ.' },
    { type: 'sort', q: 'Du hättest mich vorher anrufen sollen.', words: ['deberías', 'haberme', 'llamado', 'antes'], answer: 'Deberías haberme llamado antes|Antes deberías haberme llamado', explain: 'Modalverb + haber + Partizip. Das Pronomen me hängt an haber.' },
    { type: 'sort', q: 'Sie werden wohl schon zu Hause angekommen sein.', words: ['ya', 'habrán', 'llegado', 'a casa'], answer: 'Ya habrán llegado a casa|Habrán llegado ya a casa|Habrán llegado a casa ya', explain: 'Futuro perfecto als Vermutung: habrán + Partizip. Zwischen haber und Partizip steht nichts.' },
    { type: 'error', q: 'A lo mejor tenga tiempo el viernes por la tarde.', bad: 'tenga', answer: 'tengo', explain: 'A lo mejor steht mit Indikativ. Mit Subjuntivo ginge es nur nach puede que oder es posible que.' },
    { type: 'error', q: 'Puede que Pedro está todavía en casa; llámalo.', bad: 'está', answer: 'esté', explain: 'Puede que verlangt immer den Subjuntivo.' },
    { type: 'error', q: 'Deberías haber llamar antes de venir tan tarde.', bad: 'llamar', answer: 'llamado', explain: 'Nach haber steht das Partizip: deberías haber llamado. Das Deutsche hat hier zwei Infinitive (anrufen sollen), das Spanische nicht.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit der Verbform aus, ohne «probablemente».', q: 'Probablemente ha perdido el tren.', answer: 'Habrá perdido el tren', explain: 'Aus dem Perfecto (ha perdido) wird als Vermutung das Futuro perfecto (habrá perdido).' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit der Verbform aus, ohne «probablemente».', q: 'Probablemente eran las tres cuando llegó.', answer: 'Serían las tres cuando llegó', explain: 'Aus dem Imperfecto (eran) wird als Vermutung das Condicional (serían).' },
    { type: 'transform', instr: 'Forme um mit «puede que».', q: 'A lo mejor llueve mañana.', answer: 'Puede que llueva mañana|Puede que mañana llueva', explain: 'A lo mejor + Indikativ, aber puede que + Subjuntivo.' },
    { type: 'translate', q: 'Sie wird wohl im Büro sein.', answer: 'Estará en la oficina|Debe de estar en la oficina|Ella estará en la oficina|Debe estar en la oficina|Seguramente está en la oficina|Seguramente estará en la oficina|Probablemente está en la oficina|Probablemente esté en la oficina|Estará en el despacho|Debe de estar en el despacho', explain: 'Vermutung über die Gegenwart: Futuro (estará) oder deber de + Infinitiv.' },
    { type: 'translate', q: 'Du hättest es mir sagen sollen.', answer: 'Deberías habérmelo dicho|Debías habérmelo dicho|Tenías que habérmelo dicho|Me lo deberías haber dicho|Me lo debías haber dicho|Me lo tenías que haber dicho|Tendrías que habérmelo dicho|Me lo tendrías que haber dicho|Debiste decírmelo|Debiste habérmelo dicho|Me lo debiste decir', explain: 'Modalverb im Condicional oder Imperfecto + haber + Partizip. Die Pronomen me lo hängen an haber oder stehen ganz vorn.' },
    { type: 'translate', q: 'Vielleicht hat er den Bus verpasst.', hint: 'verpassen = perder', answer: 'Puede que haya perdido el autobús|A lo mejor ha perdido el autobús|Quizá haya perdido el autobús|Quizás haya perdido el autobús|Tal vez haya perdido el autobús|Quizá ha perdido el autobús|Quizás ha perdido el autobús|Tal vez ha perdido el autobús|Igual ha perdido el autobús|Lo mismo ha perdido el autobús|Es posible que haya perdido el autobús|A lo mejor perdió el autobús|Habrá perdido el autobús|Puede que haya perdido el bus|A lo mejor ha perdido el bus|Quizá perdió el autobús|Quizás perdió el autobús|Tal vez perdió el autobús|Puede que perdiera el autobús|Puede que perdiese el autobús', explain: 'Puede que + Subjuntivo (haya perdido) oder a lo mejor + Indikativ (ha perdido). Auch das Futuro perfecto passt: habrá perdido.' },
    { type: 'translate', q: 'Wir hätten früher losgehen können.', answer: 'Podríamos haber salido antes|Podíamos haber salido antes|Habríamos podido salir antes|Hubiéramos podido salir antes|Hubiésemos podido salir antes|Pudimos haber salido antes|Podríamos habernos ido antes|Podíamos habernos ido antes|Podríamos haber salido más temprano|Podíamos haber salido más temprano|Nosotros podríamos haber salido antes', explain: 'Die Vergangenheit steckt im Infinitiv: podríamos + haber + Partizip.' },
  ],
},
{
  id: 'b2_relativos',
  name: 'Oraciones de relativo avanzadas',
  de: 'Relativsätze für Fortgeschrittene',
  desc: 'cuyo, el cual, quien, lo cual — und der Subjuntivo im Relativsatz',
  area: 'pronombres',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <span class="es">que</span>, <span class="es">donde</span> und <span class="es">lo que</span> kommst du im Alltag weit. In Texten, Nachrichten und im Beruf begegnen dir aber auch <span class="es">cuyo</span>, <span class="es">el cual</span>, <span class="es">quien</span> und <span class="es">lo cual</span>. Hier lernst du, wann welches Wort passt.</p>
<h3>Zwei Arten von Relativsätzen</h3>
<div class="ex">Los alumnos <b>que estudiaron</b> aprobaron. — Nur die Schüler, die gelernt hatten, bestanden. (einschränkend, ohne Komma)<br>Los alumnos, <b>que estudiaron mucho</b>, aprobaron. — Alle Schüler bestanden; sie hatten übrigens viel gelernt. (erläuternd, mit Kommas)</div>
<h3>Welches Pronomen?</h3>
<table>
<thead><tr><th>Pronomen</th><th>Gebrauch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>que</td><td>immer möglich, für Personen und Sachen</td><td>el libro que leo</td></tr>
<tr><td>quien, quienes</td><td>nur Personen; nach Präposition oder im erläuternden Satz</td><td>la chica con quien vivo</td></tr>
<tr><td>el que, la que …</td><td>nach Präposition</td><td>la empresa para la que trabajo</td></tr>
<tr><td>el cual, la cual, los cuales, las cuales</td><td>formeller; nach Präposition oder im erläuternden Satz</td><td>la razón por la cual vine</td></tr>
<tr><td>lo cual, lo que</td><td>bezieht sich auf den ganzen Satz davor</td><td>Llegó tarde, lo cual me molestó.</td></tr>
<tr><td>cuyo, cuya, cuyos, cuyas</td><td>dessen, deren</td><td>el autor cuyas novelas leo</td></tr>
</tbody>
</table>
<ul>
<li>Im einschränkenden Satz ohne Präposition geht nur <span class="es">que</span>: <span class="es">el hombre <b>que</b> vino</span>. Falsch: <span class="es">el hombre quien vino</span>, <span class="es">el hombre el cual vino</span>.</li>
<li><span class="es">donde</span>, <span class="es">cuando</span> und <span class="es">como</span> können auch Relativsätze einleiten: <span class="es">la casa donde nací</span>, <span class="es">la manera como lo dijo</span>.</li>
</ul>
<h3>Indikativ oder Subjuntivo?</h3>
<p>Kennst du die Person oder Sache, steht der Indikativ. Suchst du sie nur, ist sie unbekannt oder gibt es sie nicht, steht der Subjuntivo. In der Vergangenheit gilt die Zeitenfolge:</p>
<div class="ex">Busco a alguien que <b>sepa</b> chino. → Buscaba a alguien que <b>supiera</b> chino.<br>No hay nadie que <b>pueda</b> ayudarme. → No había nadie que <b>pudiera</b> ayudarme.</div>
<p><span class="es">el que</span> oder <span class="es">quien</span> + Subjuntivo bedeutet „wer auch immer": <span class="es">El que quiera venir, que venga.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> „Dessen" und „deren" richten sich nach dem <b>Besitzer</b>: „die Frau, <b>deren</b> Sohn …". <span class="es">cuyo</span> richtet sich dagegen nach dem <b>Besitz</b>, also nach dem Wort dahinter: <span class="es">la mujer <b>cuyo</b> hijo</span>, <span class="es">el hombre <b>cuyas</b> hijas</span>. Nach <span class="es">cuyo</span> steht kein Artikel. Zweiter Unterschied: Im Deutschen steht vor jedem Relativsatz ein Komma. Im Spanischen ändert das Komma die Bedeutung. Und „was" nach einem ganzen Satz ist <span class="es">lo cual</span> oder <span class="es">lo que</span>, nie nur <span class="es">que</span>.</div>
<div class="tip"><b>Tipp:</b> Wenn du unsicher bist: Ohne Präposition nimm <span class="es">que</span>, mit Präposition <span class="es">el que / la que</span>. Das ist fast immer richtig.</div>
`,
  items: [
    { type: 'mc', q: 'Esa es la escritora ___ novelas se han traducido a veinte idiomas.', choices: ['cuya', 'cuyas', 'cuyo', 'de que'], correct: 1, explain: 'Cuyo richtet sich nach dem Besitz, nicht nach dem Besitzer: novelas ist feminin Plural, also cuyas.' },
    { type: 'mc', q: 'El chico ___ sale Marta es de Bilbao.', choices: ['quien', 'con quien', 'que', 'con cual'], correct: 1, explain: 'Salir con alguien: Die Präposition con steht vor dem Relativpronomen. Für Personen passt con quien.' },
    { type: 'mc', q: 'Al final Pedro no vino, ___ sorprendió a toda la familia.', choices: ['que', 'lo cual', 'el cual', 'cuyo'], correct: 1, explain: 'Das Pronomen bezieht sich auf den ganzen Satz davor (dass Pedro nicht kam). Dafür steht lo cual oder lo que.' },
    { type: 'mc', q: 'Necesitábamos un guía que ___ alemán, pero no encontramos ninguno.', choices: ['habla', 'hablaba', 'hablara', 'hablaría'], correct: 2, explain: 'Der Führer war nur gesucht, nicht bekannt: Subjuntivo. Der Hauptsatz steht in der Vergangenheit, also Imperfecto de subjuntivo.' },
    { type: 'mc', q: 'Los pasajeros, ___ llevaban horas esperando, empezaron a protestar.', choices: ['cuyos', 'quienes', 'lo cual', 'cuales'], correct: 1, explain: 'Im erläuternden Relativsatz (mit Kommas) kann für Personen quienes stehen. Cuales braucht immer den Artikel: los cuales.' },
    { type: 'mc', q: 'In welchem Satz haben ALLE Nachbarn einen Brief bekommen?', choices: ['Los vecinos que protestaron recibieron una carta.', 'Los vecinos, que habían protestado mucho, recibieron una carta.', 'Los vecinos que no protestaron recibieron una carta.'], correct: 1, explain: 'Mit Kommas ist der Relativsatz nur eine Zusatzinformation: Alle Nachbarn sind gemeint. Ohne Komma schränkt er die Gruppe ein.' },
    { type: 'bucket', q: 'Welche Form von cuyo passt in die Lücke?', buckets: ['cuyo', 'cuya', 'cuyas'], entries: [['el vecino ___ perro ladra', 0], ['la chica ___ padre es médico', 0], ['el país ___ capital es Lima', 1], ['un hombre ___ hermana conozco', 1], ['la autora ___ novelas leo', 2], ['el pueblo ___ calles son estrechas', 2]], explain: 'Cuyo stimmt mit dem Wort überein, das direkt folgt (dem Besitz): cuyo perro, cuya capital, cuyas novelas.' },
    { type: 'bucket', q: 'Bekannt oder nur gesucht? Achte auf den Modus im Relativsatz.', buckets: ['bekannt, wirklich vorhanden', 'gesucht, unbekannt oder nicht vorhanden'], entries: [['Tengo un amigo que habla chino', 0], ['Busco a alguien que hable chino', 1], ['No hay nadie que lo sepa', 1], ['Conozco un bar que abre a las seis', 0], ['Quien quiera café, que lo diga', 1], ['Vivía en un piso que tenía terraza', 0]], explain: 'Indikativ (habla, abre, tenía): Die Person oder Sache gibt es und ist bekannt. Subjuntivo (hable, sepa, quiera): Sie ist offen oder existiert nicht.' },
    { type: 'fill', q: 'Es un pueblo ___ habitantes viven sobre todo del turismo.', answer: 'cuyos', explain: 'Dessen Einwohner: cuyo richtet sich nach habitantes (maskulin Plural), also cuyos.' },
    { type: 'fill', q: 'Esta es la razón por la ___ no quiero volver a ese hotel.', answer: 'cual|que', explain: 'Nach Präposition + Artikel steht cual oder que: la razón por la cual, la razón por la que.' },
    { type: 'fill', q: 'La mujer con ___ hablaste ayer es mi jefa.', answer: 'quien|la que|la cual', explain: 'Nach einer Präposition steht für Personen quien. Möglich sind auch la que und la cual.' },
    { type: 'fill', q: 'Buscaban un piso que ___ (tener) ascensor, porque la abuela ya no podía subir escaleras.', answer: 'tuviera|tuviese', explain: 'Die Wohnung war nur gesucht: Subjuntivo. Nach buscaban (Vergangenheit) steht das Imperfecto de subjuntivo.' },
    { type: 'fill', q: 'Mi hermano ha dejado de fumar, lo ___ me alegra muchísimo.', answer: 'cual|que', explain: 'Lo cual oder lo que bezieht sich auf den ganzen Satz: dass er aufgehört hat zu rauchen.' },
    { type: 'fill', q: 'El que ___ (terminar) primero podrá irse a casa.', answer: 'termine', explain: 'El que + Subjuntivo bedeutet «wer auch immer»: Es steht noch nicht fest, wer das sein wird.' },
    { type: 'fill', q: 'No había nadie en la oficina que ___ (saber) arreglar la impresora.', answer: 'supiera|supiese', explain: 'Nach nadie que steht der Subjuntivo, weil es die Person nicht gibt. Vergangenheit: Imperfecto de subjuntivo.' },
    { type: 'cloze', q: 'Mi vecina Carmen, {1} hijo estudia conmigo, me ha recomendado una academia en {2} dan clases de alemán. Dice que los profesores, con {3} ha hablado varias veces, son estupendos.', answer: ['cuyo', 'la que|la cual|que|donde', 'quienes|los que|los cuales'], explain: 'Cuyo hijo: deren Sohn (cuyo richtet sich nach hijo). Nach Präposition: en la que, con quienes.' },
    { type: 'cloze', q: '—¿Conoces a alguien que {1} (saber) arreglar bicicletas?\n—Sí, tengo un primo que {2} (trabajar) en un taller. Pero el otro día yo buscaba a alguien que me {3} (ayudar) con la mudanza y él no me cogió el teléfono.', answer: ['sepa', 'trabaja', 'ayudara|ayudase'], explain: 'Unbekannte Person: Subjuntivo (sepa). Bekannte Person: Indikativ (trabaja). Gesucht in der Vergangenheit: Imperfecto de subjuntivo.' },
    { type: 'cloze', q: 'El director habló durante dos horas, {1} cual aburrió a todo el mundo. Los empleados {2} estaban sentados al fondo se fueron sin hacer ruido. Al final dijo: «{3} tenga preguntas, que levante la mano».', answer: ['lo', 'que', 'Quien|El que'], explain: 'Lo cual bezieht sich auf den ganzen Satz. Im einschränkenden Satz ohne Präposition steht nur que. Quien oder el que + Subjuntivo: wer auch immer.' },
    { type: 'sort', q: 'Das ist der Freund, von dem ich dir erzählt habe.', words: ['este es', 'el amigo', 'del que', 'te hablé'], answer: 'Este es el amigo del que te hablé', explain: 'Hablar de alguien: Die Präposition de steht vor dem Relativpronomen (de + el que = del que).' },
    { type: 'sort', q: 'Ich suchte jemanden, der mir helfen konnte.', words: ['buscaba', 'a alguien', 'que', 'pudiera', 'ayudarme'], answer: 'Buscaba a alguien que pudiera ayudarme', explain: 'Gesuchte, unbekannte Person in der Vergangenheit: Relativsatz mit Imperfecto de subjuntivo.' },
    { type: 'error', q: 'Es una escritora cuya libros me encantan.', bad: 'cuya', answer: 'cuyos', explain: 'Deutsche Falle: «deren» richtet sich nach der Besitzerin, cuyo aber nach dem Besitz. Libros ist maskulin Plural: cuyos.' },
    { type: 'error', q: 'El hombre quien llamó ayer no dejó su nombre.', bad: 'quien', answer: 'que', explain: 'Im einschränkenden Relativsatz ohne Präposition steht que, nicht quien.' },
    { type: 'error', q: 'Quiero encontrar un trabajo que me permite viajar más.', bad: 'permite', answer: 'permita', explain: 'Die Arbeit ist nur gewünscht und noch nicht gefunden. Deshalb steht im Relativsatz der Subjuntivo.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit der passenden Form von cuyo.', q: 'Tengo un vecino. Su perro ladra toda la noche.', answer: 'Tengo un vecino cuyo perro ladra toda la noche', explain: 'Cuyo ersetzt su und richtet sich nach perro. Danach steht kein Artikel.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit einem Relativsatz. Achte auf die Präposition.', q: 'Esta es la empresa. Trabajo para esta empresa.', answer: 'Esta es la empresa para la que trabajo|Esta es la empresa para la cual trabajo|Esta es la empresa para la que yo trabajo', explain: 'Die Präposition para wandert vor das Relativpronomen: para la que oder para la cual.' },
    { type: 'transform', instr: 'Setze den Satz in die Vergangenheit. Beginne mit «Buscábamos …».', q: 'Buscamos un hotel que esté cerca de la playa.', answer: 'Buscábamos un hotel que estuviera cerca de la playa|Buscábamos un hotel que estuviese cerca de la playa', explain: 'Zeitenfolge: Nach einem Hauptsatz im Imperfecto wird esté zu estuviera.' },
    { type: 'translate', q: 'Das ist die Frau, deren Sohn in Berlin lebt.', answer: 'Esta es la mujer cuyo hijo vive en Berlín|Esa es la mujer cuyo hijo vive en Berlín|Es la mujer cuyo hijo vive en Berlín|Esta es la señora cuyo hijo vive en Berlín|Esa es la señora cuyo hijo vive en Berlín|Aquella es la mujer cuyo hijo vive en Berlín', explain: '«Deren Sohn»: cuyo richtet sich nach hijo (maskulin Singular), nicht nach der Frau.' },
    { type: 'translate', q: 'Er hat mich nicht angerufen, was mich überrascht hat.', answer: 'No me ha llamado, lo cual me ha sorprendido|No me ha llamado, lo que me ha sorprendido|No me llamó, lo cual me sorprendió|No me llamó, lo que me sorprendió|No me ha llamado, lo cual me sorprendió|No me ha llamado, lo que me sorprendió|No me llamó, cosa que me sorprendió|No me ha llamado, cosa que me ha sorprendido|Él no me ha llamado, lo cual me ha sorprendido|Él no me llamó, lo cual me sorprendió', explain: '«Was» bezieht sich auf den ganzen Satz: lo cual oder lo que. Nur que wäre falsch.' },
    { type: 'translate', q: 'Die Freunde, mit denen ich reise, sind aus Chile.', answer: 'Los amigos con los que viajo son de Chile|Los amigos con quienes viajo son de Chile|Los amigos con los cuales viajo son de Chile|Las amigas con las que viajo son de Chile|Las amigas con quienes viajo son de Chile|Los amigos con que viajo son de Chile|Los amigos con los que viajo son chilenos|Los amigos con quienes viajo son chilenos|Los amigos con los que estoy viajando son de Chile|Los amigos con quienes estoy viajando son de Chile', explain: 'Die Präposition con steht vor dem Relativpronomen: con los que oder con quienes.' },
    { type: 'translate', q: 'Wer Hunger hat, soll es sagen.', hint: 'soll es sagen = que lo diga', answer: 'Quien tenga hambre, que lo diga|El que tenga hambre, que lo diga|Los que tengan hambre, que lo digan|Quienes tengan hambre, que lo digan|La que tenga hambre, que lo diga', explain: '«Wer auch immer»: quien oder el que + Subjuntivo, weil offen ist, wer gemeint ist.' },
  ],
},
]);
