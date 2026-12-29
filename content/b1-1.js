/* B1 — Teil 1: Futuro, Condicional, Pluscuamperfecto, Erzählzeiten, Presente de subjuntivo. */
AK.add('B1', [
{
  id: 'b1_futuro',
  name: 'Futuro simple',
  de: 'Das Futur: Vorhersage, Versprechen, Vermutung',
  desc: 'hablaré, tendré, será — Zukunft und «wird wohl»',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit dem Futuro simple sprichst du über das, was <b>kommen wird</b>: Vorhersagen, Versprechen, Pläne in weiter Ferne. Und es kann noch etwas, das viele überrascht: Es drückt eine <b>Vermutung über jetzt</b> aus. <span class="es">Serán las tres</span> heißt: Es wird wohl drei Uhr sein.</p>
<h3>1. Bildung: Infinitiv + Endung</h3>
<p>Du hängst die Endung an den <b>ganzen Infinitiv</b>. Die Endungen sind für -ar, -er und -ir gleich.</p>
<table>
<thead><tr><th>Person</th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead>
<tbody>
<tr><td>yo</td><td>hablar<b>é</b></td><td>comer<b>é</b></td><td>vivir<b>é</b></td></tr>
<tr><td>tú</td><td>hablar<b>ás</b></td><td>comer<b>ás</b></td><td>vivir<b>ás</b></td></tr>
<tr><td>él/ella/usted</td><td>hablar<b>á</b></td><td>comer<b>á</b></td><td>vivir<b>á</b></td></tr>
<tr><td>nosotros</td><td>hablar<b>emos</b></td><td>comer<b>emos</b></td><td>vivir<b>emos</b></td></tr>
<tr><td>vosotros</td><td>hablar<b>éis</b></td><td>comer<b>éis</b></td><td>vivir<b>éis</b></td></tr>
<tr><td>ellos/ustedes</td><td>hablar<b>án</b></td><td>comer<b>án</b></td><td>vivir<b>án</b></td></tr>
</tbody>
</table>
<p>Alle Formen außer <span class="es">nosotros</span> tragen einen Akzent.</p>
<h3>2. Zwölf Verben mit besonderem Stamm</h3>
<p>Die Endungen bleiben gleich, nur der Stamm ist kürzer oder bekommt ein d.</p>
<table>
<thead><tr><th>Muster</th><th>Verben</th></tr></thead>
<tbody>
<tr><td>Vokal fällt weg</td><td>poder → <b>podr</b>é, saber → <b>sabr</b>é, querer → <b>querr</b>é, haber → <b>habr</b>é, caber → <b>cabr</b>é</td></tr>
<tr><td>Vokal wird zu d</td><td>tener → <b>tendr</b>é, poner → <b>pondr</b>é, salir → <b>saldr</b>é, venir → <b>vendr</b>é, valer → <b>valdr</b>é</td></tr>
<tr><td>ganz kurz</td><td>hacer → <b>har</b>é, decir → <b>dir</b>é</td></tr>
</tbody>
</table>
<p>Von <span class="es">hay</span> gibt es nur eine Form: <span class="es">habrá</span> (es wird geben).</p>
<h3>3. Gebrauch</h3>
<ul>
<li><b>Vorhersage:</b> <span class="es">Mañana lloverá en el norte.</span></li>
<li><b>Versprechen:</b> <span class="es">Te llamaré, te lo prometo.</span></li>
<li><b>Vermutung über die Gegenwart:</b> <span class="es">—¿Dónde está Ana? —Estará en casa.</span> (Sie wird wohl zu Hause sein.)</li>
</ul>
<h3>4. Futuro, ir a oder Presente?</h3>
<ul>
<li><span class="es">Voy a estudiar Medicina.</span> — fester Plan, Absicht. Im Alltag am häufigsten.</li>
<li><span class="es">Mañana trabajo.</span> — fester Termin mit Zeitangabe.</li>
<li><span class="es">Algún día viviré en Chile.</span> — Vorhersage, Versprechen, fernere oder unsichere Zukunft.</li>
</ul>
<div class="ex">Si <b>tengo</b> tiempo, te <b>ayudaré</b>. — Wenn ich Zeit habe, werde ich dir helfen.</div>
<p>Nach <span class="es">si</span> (wenn, falls) steht <b>nie</b> das Futuro, sondern das Presente.</p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche braucht das Hilfsverb «werden» + Infinitiv. Im Spanischen ist das Futuro <b>ein einziges Wort</b>: <span class="es">vendré</span> = ich werde kommen. Und Vorsicht: «werden» ist nicht immer Futur! «Er will Arzt werden» heißt <span class="es">Quiere ser médico</span>, «Er wird müde» heißt <span class="es">Se cansa</span>. Nur wenn «werden» die Zukunft oder eine Vermutung («wird wohl») meint, nimmst du das Futuro.</div>
<div class="tip"><b>Tipp:</b> Die Endungen sehen aus wie das Presente von <span class="es">haber</span>: (h)e, (h)as, (h)a, (h)emos, (hab)éis, (h)an. Infinitiv + haber = Futuro.</div>
`,
  items: [
    { type: 'mc', q: 'Mañana (yo) ___ con el director.', choices: ['hablaré', 'hableré', 'hablaba', 'hablé'], correct: 0, explain: 'Futuro: ganzer Infinitiv + Endung. hablar + é = hablaré.' },
    { type: 'mc', q: '¿A qué hora ___ (vosotros) mañana de casa?', choices: ['saliréis', 'saldréis', 'saldráis', 'salgréis'], correct: 1, explain: 'salir hat im Futuro den Stamm saldr-. Die vosotros-Endung ist -éis: saldréis.' },
    { type: 'mc', q: '—¿Dónde está Pablo?\n—No lo sé, ___ en el gimnasio.', choices: ['estará', 'estuvo', 'estando'], correct: 0, explain: 'Vermutung über jetzt: Futuro. Estará en el gimnasio = Er wird wohl im Fitnessstudio sein.' },
    { type: 'mc', q: 'Was bedeutet «Serán las tres»?', choices: ['Es ist wohl drei Uhr. (Vermutung über jetzt)', 'Um drei Uhr geht es los. (Plan)', 'Es war drei Uhr. (Vergangenheit)'], correct: 0, explain: 'Das Futuro kann eine Vermutung über die Gegenwart ausdrücken, wie im Deutschen «wird wohl».' },
    { type: 'mc', q: 'Si mañana ___ buen tiempo, iremos a la playa.', choices: ['hará', 'hace', 'hacía'], correct: 1, explain: 'Nach si (wenn, falls) steht das Presente, nie das Futuro. Das Futuro steht nur im Hauptsatz: iremos.' },
    { type: 'mc', q: 'Welcher deutsche Satz wird im Spanischen mit dem Futuro simple übersetzt?', choices: ['Er wird schnell müde.', 'Das Haus wird gerade gebaut.', 'Morgen wird es regnen.'], correct: 2, tag: 'lexico', explain: 'Nur hier meint «werden» die Zukunft: Mañana lloverá. «Müde werden» und «gebaut werden» sind kein Futur.' },
    { type: 'pairs', q: 'Ordne dem Infinitiv die yo-Form im Futuro zu.', pairs: [['tener', 'tendré'], ['hacer', 'haré'], ['decir', 'diré'], ['querer', 'querré'], ['saber', 'sabré']], explain: 'Besondere Stämme: tendr-, har-, dir-, querr-, sabr-. Die Endung -é bleibt regelmäßig.' },
    { type: 'bucket', q: 'Zukunft oder Vermutung über jetzt?', buckets: ['Zukunft', 'Vermutung über jetzt'], entries: [['El lunes empezaré a trabajar.', 0], ['¿Qué hora será ahora?', 1], ['Ana no contesta; estará durmiendo.', 1], ['En 2050 viviremos de otra manera.', 0], ['Ese reloj costará unos mil euros, ¿no?', 1], ['Te llamaré esta noche.', 0]], explain: 'Mit Zeitangaben wie el lunes, en 2050, esta noche geht es um die Zukunft. Ohne sie drückt das Futuro oft eine Vermutung aus: wird wohl …' },
    { type: 'fill', q: 'Te prometo que mañana te ___ el dinero. (yo, devolver)', answer: 'devolveré', explain: 'Versprechen für die Zukunft: Futuro. Infinitiv devolver + é.' },
    { type: 'fill', q: 'Según el periódico, el domingo ___ en toda España. (llover)', answer: 'lloverá', explain: 'Vorhersage: Futuro. llover + á = lloverá (nur 3. Person).' },
    { type: 'fill', q: 'El mes que viene mis padres ___ a visitarnos. (venir)', answer: 'vendrán', explain: 'venir hat den Futuro-Stamm vendr-. Für ellos: vendrán.' },
    { type: 'fill', q: 'Algún día (yo) ___ hablar español sin problemas. (poder)', answer: 'podré', explain: 'poder verliert im Futuro das e: Stamm podr-, also podré.' },
    { type: 'fill', q: 'En el futuro ___ coches sin conductor en todas las ciudades. (haber)', answer: 'habrá', explain: 'Das Futuro von hay ist habrá. Es bleibt im Singular, auch wenn danach ein Plural steht.' },
    { type: 'fill', q: 'Dentro de diez años este piso ___ el doble. (valer)', answer: 'valdrá', explain: 'valer hat den Futuro-Stamm valdr-: valdrá.' },
    { type: 'cloze', q: '—¿Qué {1} (tú, hacer) después de los exámenes?\n—Todavía no lo sé. Creo que {2} (yo, buscar) trabajo y {3} (yo, ahorrar) para un viaje.', answer: ['harás', 'buscaré', 'ahorraré'], explain: 'hacer hat den kurzen Stamm har-: harás. buscar und ahorrar sind regelmäßig: Infinitiv + é.' },
    { type: 'cloze', q: '—Llaman a la puerta. ¿Quién {1} (ser) a estas horas?\n—No tengo ni idea. {2} (ser) el vecino; {3} (querer) pedirnos sal otra vez.', answer: ['será', 'Será', 'querrá'], explain: 'Vermutungen über jetzt stehen im Futuro: Wer wird das wohl sein? Es wird wohl der Nachbar sein. querer hat den Stamm querr-.' },
    { type: 'cloze', q: 'Si {1} (tú, estudiar) un poco cada día, {2} (tú, aprobar) el examen y tus padres {3} (ponerse) muy contentos.', answer: ['estudias', 'aprobarás', 'se pondrán'], explain: 'Nach si steht das Presente (estudias). Die Folge steht im Futuro: aprobarás, se pondrán (Stamm pondr-).' },
    { type: 'sort', q: 'Nächstes Jahr werden wir in Madrid wohnen.', words: ['el año', 'que viene', 'viviremos', 'en', 'Madrid'], answer: 'El año que viene viviremos en Madrid|Viviremos en Madrid el año que viene', explain: 'Das Futuro ist ein Wort: viviremos. Ein Hilfsverb wie «werden» gibt es nicht.' },
    { type: 'sort', q: 'Ich werde es dir morgen sagen.', words: ['te', 'lo', 'diré', 'mañana'], answer: 'Te lo diré mañana|Mañana te lo diré', explain: 'Die Pronomen te lo stehen vor dem konjugierten Verb. decir hat den Stamm dir-: diré.' },
    { type: 'error', q: 'Mañana teneré que levantarme muy temprano.', bad: 'teneré', answer: 'tendré', explain: 'tener hat im Futuro den Stamm tendr-: tendré.' },
    { type: 'error', q: 'Si tendré tiempo, te ayudaré con la mudanza.', bad: 'tendré', answer: 'tengo', explain: 'Nach si steht das Presente, nie das Futuro: Si tengo tiempo, te ayudaré.' },
    { type: 'error', q: 'Mis amigos dicen que venirán a la boda en tren.', bad: 'venirán', answer: 'vendrán', explain: 'venir hat im Futuro den Stamm vendr-: vendrán.' },
    { type: 'transform', instr: 'Sag dasselbe mit dem Futuro simple.', q: 'Voy a llamarte esta noche.', answer: 'Te llamaré esta noche|Esta noche te llamaré', explain: 'Statt ir a + Infinitiv: llamar + é. Das Pronomen te steht jetzt vor dem Verb.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit dem Futuro aus (ohne «creo que»).', q: 'Creo que Marta está en casa.', answer: 'Marta estará en casa|Estará en casa|Estará Marta en casa', explain: 'Das Futuro allein drückt schon die Vermutung aus: Marta estará en casa = Marta wird wohl zu Hause sein.' },
    { type: 'transform', instr: 'Sag dasselbe über morgen. Beginne mit «Mañana» und verwende das Futuro simple.', q: 'Hoy hace frío y no salimos de casa.', answer: 'Mañana hará frío y no saldremos de casa', explain: 'hacer → hará (Stamm har-), salir → saldremos (Stamm saldr-).' },
    { type: 'translate', q: 'Morgen wird es regnen. (Futuro simple)', answer: 'Mañana lloverá|Lloverá mañana', explain: 'Vorhersage: Futuro. Ein Wort statt «wird regnen»: lloverá.' },
    { type: 'translate', q: 'Es wird wohl in der Küche sein. (dein Handy; Vermutung mit dem Futuro)', answer: 'Estará en la cocina', explain: 'Vermutung über jetzt: Futuro von estar (Ort). «wohl» wird nicht extra übersetzt.' },
    { type: 'translate', q: 'Wenn ich Zeit habe, werde ich dich besuchen.', answer: 'Si tengo tiempo, te visitaré|Te visitaré si tengo tiempo|Si tengo tiempo, iré a visitarte|Si tengo tiempo, te iré a visitar|Si tengo tiempo, iré a verte|Iré a verte si tengo tiempo|Iré a visitarte si tengo tiempo|Si tengo tiempo, voy a visitarte|Si tengo tiempo, te voy a visitar', explain: 'Nach si steht das Presente (tengo), im Hauptsatz das Futuro (visitaré).' },
    { type: 'translate', q: 'Mein Bruder will Arzt werden.', answer: 'Mi hermano quiere ser médico', tag: 'lexico', explain: '«werden» + Beruf ist kein Futur: Man sagt querer ser. Beim Beruf steht kein Artikel.' },
  ],
},
{
  id: 'b1_condicional',
  name: 'Condicional simple',
  de: 'Das Konditional: würde, hätte, wäre, könnte',
  desc: 'Höflich bitten, raten, wünschen: me gustaría, podrías, yo que tú …',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Das Condicional ist die Form für alles, was <b>nicht (oder noch nicht) Wirklichkeit</b> ist: höfliche Bitten, Ratschläge, Wünsche und Vorstellungen. Auf Deutsch sagst du dafür «würde», «hätte», «wäre», «könnte» oder «sollte».</p>
<h3>1. Bildung: Infinitiv + -ía</h3>
<p>Wie beim Futuro hängst du die Endung an den <b>ganzen Infinitiv</b>. Die Endungen kennst du schon vom Imperfecto der Verben auf -er und -ir.</p>
<table>
<thead><tr><th>Person</th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead>
<tbody>
<tr><td>yo</td><td>hablar<b>ía</b></td><td>comer<b>ía</b></td><td>vivir<b>ía</b></td></tr>
<tr><td>tú</td><td>hablar<b>ías</b></td><td>comer<b>ías</b></td><td>vivir<b>ías</b></td></tr>
<tr><td>él/ella/usted</td><td>hablar<b>ía</b></td><td>comer<b>ía</b></td><td>vivir<b>ía</b></td></tr>
<tr><td>nosotros</td><td>hablar<b>íamos</b></td><td>comer<b>íamos</b></td><td>vivir<b>íamos</b></td></tr>
<tr><td>vosotros</td><td>hablar<b>íais</b></td><td>comer<b>íais</b></td><td>vivir<b>íais</b></td></tr>
<tr><td>ellos/ustedes</td><td>hablar<b>ían</b></td><td>comer<b>ían</b></td><td>vivir<b>ían</b></td></tr>
</tbody>
</table>
<p>Die zwölf besonderen Stämme sind <b>dieselben wie im Futuro</b>: <span class="es">tendría, pondría, saldría, vendría, valdría, podría, sabría, querría, habría, cabría, haría, diría</span>.</p>
<h3>2. Gebrauch</h3>
<ul>
<li><b>Höfliche Bitte:</b> <span class="es">¿Podrías ayudarme? · ¿Le importaría cerrar la ventana?</span></li>
<li><b>Rat:</b> <span class="es">Yo que tú, hablaría con ella. · Yo en tu lugar no iría. · Deberías descansar.</span></li>
<li><b>Wunsch:</b> <span class="es">Me gustaría viajar a Perú. · Me encantaría ir contigo.</span></li>
<li><b>Vorstellung, Hypothese:</b> <span class="es">Con más dinero, compraría una casa. · Yo nunca haría eso.</span></li>
<li><b>Zukunft von früher aus gesehen:</b> <span class="es">Dijo que vendría.</span> (Er sagte, er würde kommen.)</li>
</ul>
<div class="ex">«Llegaré tarde». → Ana dijo que <b>llegaría</b> tarde.</div>
<p>Was jemand im Futuro gesagt hat, gibst du später mit dem Condicional wieder.</p>
<h3>3. Deutsch → Spanisch</h3>
<table>
<thead><tr><th>Deutsch</th><th>Spanisch</th></tr></thead>
<tbody>
<tr><td>ich würde gehen</td><td>iría</td></tr>
<tr><td>ich hätte</td><td>tendría</td></tr>
<tr><td>ich wäre</td><td>sería / estaría</td></tr>
<tr><td>ich könnte</td><td>podría</td></tr>
<tr><td>ich sollte</td><td>debería</td></tr>
<tr><td>ich hätte gern …</td><td>me gustaría …</td></tr>
</tbody>
</table>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche baut mit «würde» + Infinitiv oder benutzt eigene Formen wie «hätte» und «wäre». Im Spanischen gibt es nur <b>ein Wort</b>: <span class="es">iría</span> = ich würde gehen. Übersetze «würde» also nie einzeln! Und «Ich hätte gern einen Tee» hat mit <span class="es">tener</span> nichts zu tun: <span class="es">Me gustaría tomar un té.</span></div>
<div class="tip"><b>Tipp:</b> <span class="es">yo</span> und <span class="es">él/ella</span> haben dieselbe Form (<span class="es">hablaría</span>). Wenn unklar ist, wer gemeint ist, setz das Pronomen dazu: <span class="es">Yo que tú, yo no iría.</span></div>
<p><b>Stolperfalle:</b> Verwechsle <span class="es">hablaría</span> (ich würde sprechen) nicht mit dem Imperfecto <span class="es">hablaba</span> (ich sprach). Bei -er/-ir hilft der Infinitiv: <span class="es">comía</span> (ich aß) – <span class="es">comería</span> (ich würde essen).</p>
`,
  items: [
    { type: 'mc', q: '¿___ (tú) ayudarme con estas maletas, por favor?', choices: ['Podrías', 'Poderías', 'Pudrías'], correct: 0, explain: 'Höfliche Bitte im Condicional. poder hat denselben Stamm wie im Futuro: podr- + ías.' },
    { type: 'mc', q: 'Yo que tú, no le ___ nada a nadie.', choices: ['diría', 'deciría', 'dije', 'diré'], correct: 0, explain: 'Nach yo que tú (an deiner Stelle) steht das Condicional. decir hat den Stamm dir-: diría.' },
    { type: 'mc', q: 'Ana me dijo que ___ a las ocho, pero ya son las nueve y no ha llegado.', choices: ['vendrá', 'vino', 'vendría'], correct: 2, explain: 'Zukunft von früher aus gesehen: dijo que + Condicional. «Vendré a las ocho» → dijo que vendría.' },
    { type: 'mc', q: '«Ich hätte gern einen Kaffee.» Wie sagst du das höflich?', choices: ['Me gustaría tomar un café, por favor.', 'Tendría con gusto un café, por favor.', 'Habría un café, por favor.'], correct: 0, explain: '«Ich hätte gern» ist ein Wunsch: me gustaría. Mit tener oder haber übersetzt man das nicht.' },
    { type: 'mc', q: '¿Qué ___ (vosotros) en mi situación?', choices: ['haceríais', 'haríais', 'hacíais', 'harías'], correct: 1, explain: 'hacer hat den Stamm har-. Für vosotros: haríais. (hacíais wäre Imperfecto, harías ist tú.)' },
    { type: 'mc', q: '(Nosotros) ___ encantados a tu boda, pero ese día trabajamos.', choices: ['Iríamos', 'Iremos', 'Fuimos'], correct: 0, explain: 'Wir würden gern kommen, aber es geht nicht: Vorstellung, also Condicional. ir + íamos = iríamos.' },
    { type: 'pairs', q: 'Ordne der deutschen Form die spanische zu (yo).', pairs: [['ich hätte', 'tendría'], ['ich wäre', 'sería'], ['ich könnte', 'podría'], ['ich würde machen', 'haría'], ['ich wüsste', 'sabría']], explain: 'Das Condicional ist immer ein Wort. Die Stämme tendr-, podr-, har-, sabr- kennst du vom Futuro.' },
    { type: 'bucket', q: 'Wozu dient das Condicional in diesem Satz?', buckets: ['Höfliche Bitte', 'Rat', 'Wunsch'], entries: [['¿Podría abrir la ventana?', 0], ['¿Te importaría esperar un momento?', 0], ['Yo que tú, iría al médico.', 1], ['Deberías dormir más.', 1], ['Me encantaría vivir en la costa.', 2], ['Nos gustaría conocer a tu familia.', 2]], explain: 'Bitte: ¿Podría…? ¿Te importaría…? Rat: Yo que tú…, Deberías… Wunsch: Me gustaría, Me encantaría.' },
    { type: 'fill', q: 'Me ___ mucho visitar Argentina algún día. (gustar)', answer: 'gustaría', explain: 'Wunsch: me gustaría + Infinitiv. gustar steht in der 3. Person Singular.' },
    { type: 'fill', q: '¿Qué ___ (tú) con un millón de euros? (hacer)', answer: 'harías', explain: 'Vorstellung: Condicional. hacer hat den Stamm har-: harías.' },
    { type: 'fill', q: 'Los niños prometieron que ___ la habitación antes de cenar. (ordenar)', answer: 'ordenarían', explain: 'Ein Versprechen von früher: prometieron que + Condicional. ordenar + ían.' },
    { type: 'fill', q: 'Yo en tu lugar no ___ tanto dinero en ropa. (gastar)', answer: 'gastaría', explain: 'Rat mit yo en tu lugar (an deiner Stelle) + Condicional.' },
    { type: 'fill', q: 'Con este tiempo yo no ___ de casa. (salir)', answer: 'saldría', explain: 'Vorstellung: Ich würde nicht rausgehen. salir hat den Stamm saldr-.' },
    { type: 'fill', q: 'Sabía que tarde o temprano (tú) me ___ la verdad. (decir)', answer: 'dirías', explain: 'Zukunft von früher aus gesehen: Condicional. decir → dir- + ías.' },
    { type: 'cloze', q: '—Buenas tardes. ¿Qué {1} (desear, ustedes) tomar?\n—A mí me {2} (gustar) probar el pescado. ¿Y nos {3} (poder, usted) traer un poco más de pan?', answer: ['desearían', 'gustaría', 'podría'], explain: 'Im Restaurant ist das Condicional die höfliche Form: desearían, me gustaría, ¿podría…?' },
    { type: 'cloze', q: '—No sé qué hacer con mi piso: es muy caro.\n—Yo que tú, {1} (buscar) otro más barato. O {2} (tú, poder) compartirlo con alguien. En cualquier caso, {3} (tú, deber) hablar con el dueño.', answer: ['buscaría', 'podrías', 'deberías'], explain: 'Ratschläge: yo que tú + Condicional, podrías (du könntest), deberías (du solltest).' },
    { type: 'cloze', q: 'Con más tiempo libre, {1} (yo, viajar) mucho más, {2} (yo, hacer) deporte todos los días y {3} (yo, tener) un perro.', answer: ['viajaría', 'haría', 'tendría'], explain: 'Vorstellung (ich habe die Zeit nicht): Condicional. Stämme: har-, tendr-.' },
    { type: 'sort', q: 'Ich würde gern in Spanien leben.', words: ['me', 'gustaría', 'vivir', 'en', 'España'], answer: 'Me gustaría vivir en España', explain: '«Ich würde gern» = me gustaría + Infinitiv.' },
    { type: 'sort', q: 'Er sagte, dass er früh kommen würde.', words: ['dijo', 'que', 'vendría', 'temprano'], answer: 'Dijo que vendría temprano', explain: '«kommen würde» ist ein einziges Wort: vendría (Stamm vendr-).' },
    { type: 'error', q: 'Yo que tú, poniría la mesa en el salón.', bad: 'poniría', answer: 'pondría', explain: 'poner hat im Condicional denselben Stamm wie im Futuro: pondr- + ía.' },
    { type: 'error', q: 'Nos dijeron que el tren llegará con retraso, y así fue.', bad: 'llegará', answer: 'llegaría', explain: 'Die Zukunft liegt von heute aus schon in der Vergangenheit (y así fue): dijeron que llegaría.' },
    { type: 'error', q: '¿Poderías hablar un poco más despacio, por favor?', bad: 'Poderías', answer: 'Podrías', explain: 'poder verliert das e: podr- + ías = podrías.' },
    { type: 'transform', instr: 'Mach die Bitte höflicher: Setze das Verb ins Condicional.', q: '¿Puedes cerrar la puerta?', answer: '¿Podrías cerrar la puerta?', explain: 'puedes → podrías. Das Condicional macht die Bitte weicher, wie «könntest du».' },
    { type: 'transform', instr: 'Gib wieder, was Luis gestern gesagt hat. Beginne mit «Luis dijo que».', q: '«Llamaré mañana».', answer: 'Luis dijo que llamaría mañana|Luis dijo que llamaría al día siguiente|Luis dijo que llamaría hoy', explain: 'Aus dem Futuro (llamaré) wird nach dijo que das Condicional: llamaría.' },
    { type: 'transform', instr: 'Mach daraus einen Rat mit «Yo que tú» + Condicional.', q: 'Tienes que estudiar más.', answer: 'Yo que tú, estudiaría más', explain: 'Yo que tú (an deiner Stelle) + Condicional in der yo-Form: estudiaría.' },
    { type: 'translate', q: 'Könnten Sie mir bitte helfen?', answer: '¿Podría ayudarme, por favor?|¿Me podría ayudar, por favor?|¿Podría usted ayudarme, por favor?|¿Usted podría ayudarme, por favor?|Por favor, ¿podría ayudarme?|Por favor, ¿me podría ayudar?|¿Podrían ayudarme, por favor?|¿Me podrían ayudar, por favor?|¿Me podría usted ayudar, por favor?', explain: 'Höfliche Bitte an usted: podría (3. Person). Das Pronomen me steht vor podría oder am Infinitiv.' },
    { type: 'translate', q: 'An deiner Stelle würde ich das Auto verkaufen.', answer: 'Yo que tú, vendería el coche|Yo en tu lugar vendería el coche|En tu lugar, vendería el coche|En tu lugar, yo vendería el coche|Yo que tú, vendería el auto|Yo en tu lugar vendería el auto|En tu lugar, vendería el auto|Yo que tú, yo vendería el coche', explain: '«An deiner Stelle» = yo que tú / yo en tu lugar. «würde verkaufen» ist ein Wort: vendería.' },
    { type: 'translate', q: 'Wir hätten gern mehr Zeit.', answer: 'Nos gustaría tener más tiempo|Nos encantaría tener más tiempo|Querríamos tener más tiempo|Quisiéramos tener más tiempo|A nosotros nos gustaría tener más tiempo', explain: '«Wir hätten gern» ist ein Wunsch: nos gustaría + Infinitiv (tener).' },
    { type: 'translate', q: 'Er versprach, dass er mich anrufen würde.', answer: 'Prometió que me llamaría|Él prometió que me llamaría|Me prometió que me llamaría|Él me prometió que me llamaría|Prometió que me iba a llamar', explain: 'Zukunft von früher aus gesehen: prometió que + Condicional (llamaría).' },
  ],
},
{
  id: 'b1_pluscuamperfecto',
  name: 'Pretérito pluscuamperfecto',
  de: 'Die Vorvergangenheit: había + Partizip',
  desc: 'Was vorher schon passiert war: Cuando llegué, ya se había ido',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du erzählst etwas in der Vergangenheit und willst sagen, was <b>davor</b> schon passiert war. Dafür gibt es das Pluscuamperfecto, die «Vergangenheit der Vergangenheit». Es entspricht dem deutschen «hatte gemacht» und «war gegangen».</p>
<div class="ex">Cuando llegué a la estación, el tren ya <b>había salido</b>. — Als ich am Bahnhof ankam, war der Zug schon abgefahren.</div>
<p>Zuerst fuhr der Zug ab (Vorvergangenheit), dann kam ich an (Indefinido).</p>
<h3>1. Bildung: Imperfecto von haber + Partizip</h3>
<table>
<thead><tr><th>Person</th><th>haber</th><th>Partizip</th></tr></thead>
<tbody>
<tr><td>yo</td><td>había</td><td rowspan="6">hablado<br>comido<br>vivido</td></tr>
<tr><td>tú</td><td>habías</td></tr>
<tr><td>él/ella/usted</td><td>había</td></tr>
<tr><td>nosotros</td><td>habíamos</td></tr>
<tr><td>vosotros</td><td>habíais</td></tr>
<tr><td>ellos/ustedes</td><td>habían</td></tr>
</tbody>
</table>
<p>Das Partizip kennst du vom Perfecto: <b>-ado</b> (hablar → hablado) und <b>-ido</b> (comer → comido). Auch die unregelmäßigen bleiben gleich: <span class="es">hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto, muerto</span>.</p>
<ul>
<li>Das Partizip ist <b>unveränderlich</b>: <span class="es">Ana había llegado</span> (nicht <span class="es">llegada</span>).</li>
<li>Zwischen <span class="es">había</span> und Partizip steht nichts. Pronomen und <span class="es">no</span> stehen davor: <span class="es">No lo había visto. · Se había ido.</span></li>
</ul>
<h3>2. Gebrauch</h3>
<ul>
<li><b>Vorgeschichte</b> zu einem Ereignis: <span class="es">No pude entrar porque había perdido las llaves.</span></li>
<li>Mit <b>ya</b> (schon): <span class="es">Cuando llamaste, ya había cenado.</span></li>
<li>Mit <b>todavía no</b> (noch nicht): <span class="es">A las diez todavía no había llegado nadie.</span></li>
<li>Mit <b>nunca (antes)</b> (noch nie zuvor): <span class="es">Nunca había visto algo así.</span></li>
<li>In der Wiedergabe: «He perdido el móvil». → <span class="es">Dijo que había perdido el móvil.</span></li>
</ul>
<h3>3. Zusammenspiel mit dem Indefinido</h3>
<div class="ex">Cuando llegué, Ana <b>se fue</b>. — Ich kam, dann ging Ana. (nacheinander)<br>Cuando llegué, Ana ya <b>se había ido</b>. — Ana war schon weg, bevor ich kam.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen wählst du zwischen «hatte» und «war»: «ich hatte gegessen», aber «ich war gegangen». Im Spanischen gibt es nur <b>haber</b>: <span class="es">había comido, había ido</span>. Sag also nie <span class="es">era ido</span> oder <span class="es">estaba llegado</span>! Auch die Wortstellung ist anders: «Ich hatte ihn <b>schon</b> gesehen» → <span class="es"><b>Ya</b> lo había visto</span>. Das <span class="es">ya</span> steht vor dem ganzen Verb, nicht in der Mitte.</div>
<div class="tip"><b>Tipp:</b> Frag dich: Was passierte zuerst? Das Frühere bekommt <span class="es">había</span> + Partizip. Im Alltag sagen Deutsche oft nur «Ich habe schon gegessen, als er kam». Im Spanischen brauchst du hier klar das Pluscuamperfecto.</div>
`,
  items: [
    { type: 'mc', q: 'Cuando llegamos al cine, la película ya ___.', choices: ['había empezado', 'ha empezado', 'era empezada', 'había empezada'], correct: 0, explain: 'Der Film hatte vor unserer Ankunft begonnen: había + Partizip. Das Partizip bleibt unverändert auf -o.' },
    { type: 'mc', q: 'Ayer estaba muy cansada porque la noche anterior no ___ bien.', choices: ['había dormido', 'he dormido', 'era dormido'], correct: 0, explain: 'Die Nacht davor liegt vor «ayer»: Vorvergangenheit mit había dormido.' },
    { type: 'mc', q: '«Als ich ankam, war er schon gegangen.»', choices: ['Cuando llegué, ya se estaba ido.', 'Cuando llegué, ya se era ido.', 'Cuando llegué, ya se había ido.'], correct: 2, explain: 'Deutsch «war gegangen», spanisch immer mit haber: se había ido.' },
    { type: 'mc', q: '«Cuando llegué a casa, mi marido ya había cenado.» Was passierte zuerst?', choices: ['Mein Mann aß zu Abend.', 'Ich kam nach Hause.', 'Beides passierte gleichzeitig.'], correct: 0, explain: 'Das Pluscuamperfecto (había cenado) zeigt, was vor dem anderen Ereignis (llegué) schon abgeschlossen war.' },
    { type: 'mc', q: 'Cuando volví, alguien ___ la ventana.', choices: ['había abrido', 'había abierta', 'había abierto', 'ha abrido'], correct: 2, explain: 'abrir hat das unregelmäßige Partizip abierto. Nach haber bleibt es unverändert.' },
    { type: 'mc', q: 'Te llamé a las diez, pero ya ___.', choices: ['te habías ido', 'habías te ido', 'habías ido te'], correct: 0, explain: 'Das Pronomen steht vor había. Zwischen haber und Partizip steht nichts.' },
    { type: 'pairs', q: 'Ordne dem Infinitiv das Partizip zu.', pairs: [['hacer', 'hecho'], ['decir', 'dicho'], ['poner', 'puesto'], ['romper', 'roto'], ['volver', 'vuelto']], explain: 'Diese Partizipien sind unregelmäßig. Sie gelten für Perfecto und Pluscuamperfecto.' },
    { type: 'bucket', q: 'Welche Form von haber gehört in die Lücke?', buckets: ['Presente: he, has, ha …', 'Imperfecto: había, habías …'], entries: [['Hoy ___ desayunado muy tarde.', 0], ['Ayer no cené porque ya ___ comido mucho.', 1], ['Esta semana ___ ido dos veces al gimnasio.', 0], ['En 2010 yo todavía no ___ terminado la carrera.', 1], ['¿___ estado alguna vez en Cuba?', 0], ['Cuando nací, mis abuelos ya ___ muerto.', 1]], explain: 'Bezug zu heute (hoy, esta semana, alguna vez): Perfecto mit he/has/ha. Vor einem Zeitpunkt in der Vergangenheit: Pluscuamperfecto mit había.' },
    { type: 'fill', q: 'Cuando llegué a la estación, el tren ya ___. (salir)', answer: 'había salido', explain: 'Der Zug fuhr vor meiner Ankunft ab: había + salido.' },
    { type: 'fill', q: 'Me dijeron que (ellos) no ___ nada raro aquella noche. (ver)', answer: 'habían visto', explain: 'Wiedergabe von etwas, das vorher passiert war: habían + visto (unregelmäßiges Partizip).' },
    { type: 'fill', q: 'Antes de mudarnos a Valencia, nunca ___ cerca del mar. (nosotros, vivir)', answer: 'habíamos vivido', explain: 'nunca (antes) bis zu einem Zeitpunkt in der Vergangenheit: Pluscuamperfecto.' },
    { type: 'fill', q: '¿Ya ___ (vosotros) la noticia cuando os llamé? (oír)', answer: 'habíais oído', explain: 'Vor meinem Anruf: habíais + oído. Das Partizip von oír trägt einen Akzent.' },
    { type: 'fill', q: 'El profesor estaba enfadado porque nadie ___ los deberes. (hacer)', answer: 'había hecho', explain: 'Die Vorgeschichte zum Ärger: había + hecho. nadie verlangt die 3. Person Singular.' },
    { type: 'fill', q: 'Cuando te conocí, todavía no ___ los treinta años. (tú, cumplir)', answer: 'habías cumplido', explain: 'todavía no bis zu einem Zeitpunkt in der Vergangenheit: habías + cumplido.' },
    { type: 'cloze', q: 'Ayer llegué tarde al aeropuerto. Cuando {1} (yo, llegar), el avión ya {2} (salir). Además, me di cuenta de que {3} (yo, olvidar) el pasaporte en casa.', answer: ['llegué', 'había salido', 'había olvidado'], explain: 'Das Ereignis steht im Indefinido (llegué). Was davor schon passiert war, steht im Pluscuamperfecto.' },
    { type: 'cloze', q: '—¿Por qué no fuiste al cine con ellos el sábado?\n—Porque ya {1} (yo, ver) esa película y, además, le {2} (yo, prometer) a mi madre cenar con ella.', answer: ['había visto', 'había prometido'], explain: 'Beide Gründe lagen vor dem Samstag: Pluscuamperfecto. ver hat das Partizip visto.' },
    { type: 'cloze', q: 'Cuando volvimos de vacaciones, la casa estaba fatal: alguien {1} (romper) una ventana, {2} (ellos, abrir) todos los armarios y el gato {3} (escaparse).', answer: ['había roto', 'habían abierto', 'se había escapado'], explain: 'Alles war vor der Rückkehr passiert. Unregelmäßige Partizipien: roto, abierto. Das Pronomen se steht vor había.' },
    { type: 'sort', q: 'Als ich ankam, war sie schon gegangen.', words: ['cuando', 'llegué', 'ya', 'se había', 'ido'], answer: 'Cuando llegué ya se había ido|Ya se había ido cuando llegué', explain: 'ya steht vor dem ganzen Verb: ya se había ido.' },
    { type: 'sort', q: 'Ich hatte noch nie so etwas gesehen.', words: ['nunca', 'había', 'visto', 'algo así'], answer: 'Nunca había visto algo así', explain: 'nunca steht vor había. Zwischen había und visto steht nichts.' },
    { type: 'error', q: 'Cuando llegué, mis amigos ya eran salido.', bad: 'eran', answer: 'habían', explain: 'Deutsch «waren gegangen», aber im Spanischen ist das Hilfsverb immer haber: habían salido.' },
    { type: 'error', q: 'Marta no fue a la fiesta porque no la habían invitada.', bad: 'invitada', answer: 'invitado', explain: 'Nach haber ist das Partizip unveränderlich: habían invitado, auch wenn es um eine Frau geht.' },
    { type: 'error', q: 'El niño lloraba porque había rompido su juguete favorito.', bad: 'rompido', answer: 'roto', explain: 'romper hat das unregelmäßige Partizip roto.' },
    { type: 'transform', instr: 'Verbinde zu einem Satz: «Cuando llegué, … ya …». Was zuerst passierte, steht im Pluscuamperfecto.', q: 'Primero terminó la clase. Después llegué yo.', answer: 'Cuando llegué, la clase ya había terminado|Cuando llegué, ya había terminado la clase|Cuando yo llegué, la clase ya había terminado|Cuando yo llegué, ya había terminado la clase|Cuando llegué yo, la clase ya había terminado|Cuando llegué yo, ya había terminado la clase', explain: 'Der Unterricht endete zuerst: había terminado. Meine Ankunft bleibt im Indefinido.' },
    { type: 'transform', instr: 'Gib wieder, was Carlos gestern gesagt hat. Beginne mit «Carlos me dijo que».', q: '«He perdido el móvil».', answer: 'Carlos me dijo que había perdido el móvil', explain: 'Aus dem Perfecto (he perdido) wird nach dijo que das Pluscuamperfecto: había perdido.' },
    { type: 'transform', instr: 'Verbinde mit «porque» + Pluscuamperfecto. Beginne mit «Aprobé el examen».', q: 'Estudié mucho. Por eso aprobé el examen.', answer: 'Aprobé el examen porque había estudiado mucho', explain: 'Das Lernen lag vor der Prüfung: había estudiado.' },
    { type: 'translate', q: 'Ich hatte den Film schon gesehen.', answer: 'Ya había visto la película|Yo ya había visto la película|Había visto ya la película|Había visto la película ya|Ya había visto la peli', explain: '«hatte gesehen» = había visto. ya steht vor dem ganzen Verb.' },
    { type: 'translate', q: 'Als wir ankamen, hatten sie schon gegessen.', answer: 'Cuando llegamos, ya habían comido|Cuando llegamos, ellos ya habían comido|Ya habían comido cuando llegamos|Ellos ya habían comido cuando llegamos|Cuando llegamos, ya habían cenado|Cuando llegamos, ellas ya habían comido|Cuando nosotros llegamos, ellos ya habían comido', explain: 'Ankunft im Indefinido (llegamos), das Frühere im Pluscuamperfecto (habían comido).' },
    { type: 'translate', q: 'Ich war noch nie in Spanien gewesen.', answer: 'Nunca había estado en España|No había estado nunca en España|Yo nunca había estado en España|Nunca antes había estado en España|Yo no había estado nunca en España|Todavía no había estado nunca en España|Jamás había estado en España', explain: 'Deutsch «war gewesen», spanisch mit haber: había estado. nunca steht vor había.' },
    { type: 'translate', q: 'Er sagte, dass er die Schlüssel verloren hatte.', answer: 'Dijo que había perdido las llaves|Él dijo que había perdido las llaves', explain: 'Wiedergabe von etwas Früherem: dijo que + Pluscuamperfecto.' },
  ],
},
{
  id: 'b1_pasados',
  name: 'Los cuatro pasados en el relato',
  de: 'Die vier Vergangenheitszeiten beim Erzählen',
  desc: 'Ereignis, Hintergrund, Vorgeschichte — und supe ≠ sabía',
  area: 'tiempos',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Eine gute Erzählung braucht alle vier Vergangenheitszeiten. Jede hat ihre eigene Aufgabe. Wenn du sie mischst wie ein Muttersprachler, wird aus einer Liste von Sätzen eine <b>Geschichte</b>.</p>
<h3>1. Wer macht was?</h3>
<table>
<thead><tr><th>Zeit</th><th>Aufgabe</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>Indefinido</b></td><td>Ereignisse, die Kette der Handlung: Was passierte dann?</td><td>Entré, la vi y la saludé.</td></tr>
<tr><td><b>Imperfecto</b></td><td>Hintergrund: Wie war es? Was lief gerade? Was war üblich?</td><td>Llovía y no había nadie.</td></tr>
<tr><td><b>Pluscuamperfecto</b></td><td>Vorgeschichte: Was war vorher schon passiert?</td><td>Ya había cerrado la tienda.</td></tr>
<tr><td><b>Perfecto</b></td><td>Bezug zu jetzt: hoy, esta semana, alguna vez, ya, todavía no</td><td>Hoy he visto a Ana.</td></tr>
</tbody>
</table>
<div class="ex"><b>Eran</b> las once y <b>hacía</b> frío. <b>Salí</b> del bar y <b>busqué</b> el coche. Entonces <b>vi</b> que alguien <b>había roto</b> la ventanilla.<br>Es war elf und es war kalt (Hintergrund). Ich ging aus der Bar und suchte das Auto (Kette). Da sah ich, dass jemand das Fenster eingeschlagen hatte (Vorgeschichte).</div>
<h3>2. Gleiches Verb, andere Bedeutung</h3>
<p>Bei einigen Zustandsverben ändert die Zeit die Bedeutung. Das Imperfecto beschreibt den <b>Zustand</b>, das Indefinido den <b>Moment</b>, in dem etwas beginnt oder gelingt.</p>
<table>
<thead><tr><th>Verb</th><th>Imperfecto</th><th>Indefinido</th></tr></thead>
<tbody>
<tr><td>saber</td><td>sabía — ich wusste</td><td>supe — ich erfuhr</td></tr>
<tr><td>conocer</td><td>conocía — ich kannte</td><td>conocí — ich lernte kennen</td></tr>
<tr><td>querer</td><td>quería — ich wollte</td><td>quise — ich versuchte · no quise — ich weigerte mich</td></tr>
<tr><td>poder</td><td>podía — ich war in der Lage</td><td>pude — ich schaffte es · no pude — es gelang mir nicht</td></tr>
<tr><td>tener</td><td>tenía — ich hatte</td><td>tuve — ich bekam</td></tr>
<tr><td>haber</td><td>había — es gab (Beschreibung)</td><td>hubo — es ereignete sich</td></tr>
</tbody>
</table>
<div class="ex">Había mucha gente en la plaza. — Auf dem Platz waren viele Leute.<br>Hubo un accidente en la plaza. — Auf dem Platz passierte ein Unfall.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen ist es fast egal, ob du «ich wusste» oder «ich habe gewusst» sagst. Die Zeit ändert nur den Stil. Im Spanischen ändert sie die <b>Aussage</b>: «Ich lernte sie 2015 kennen» und «Ich kannte sie schon» sind beide <span class="es">conocer</span>, aber <span class="es">conocí</span> und <span class="es">conocía</span>. Auch «es gab» musst du trennen: Beschreibung (<span class="es">había</span>) oder Ereignis (<span class="es">hubo</span>)?</div>
<div class="tip"><b>Tipp:</b> Stell dir einen Film vor. Das Imperfecto ist das Bühnenbild, das Indefinido ist die Handlung, das Pluscuamperfecto ist die Rückblende. Das Perfecto gehört nicht in den Film: Es spricht über heute.</div>
`,
  items: [
    { type: 'mc', q: 'Ayer ___ a Marta en una fiesta. Es muy simpática.', choices: ['conocí', 'conocía', 'he conocido'], correct: 0, explain: 'Kennenlernen ist ein Moment: Indefinido. conocí = ich lernte kennen. (conocía = ich kannte schon.)' },
    { type: 'mc', q: 'Yo no ___ que estabas enfermo. ¿Por qué no me llamaste?', choices: ['supe', 'sabía', 'he sabido'], correct: 1, explain: 'Zustand: Ich wusste es (die ganze Zeit) nicht → sabía. supe hieße: ich erfuhr.' },
    { type: 'mc', q: 'Anoche ___ un accidente en la autopista: chocaron tres coches.', choices: ['había', 'hubo', 'ha habido'], correct: 1, explain: 'Ein Ereignis, das passierte (anoche): hubo. había würde nur beschreiben, was da war.' },
    { type: 'mc', q: 'Esta mañana ___ tres cafés y todavía tengo sueño.', choices: ['he tomado', 'tomaba', 'había tomado'], correct: 0, explain: 'esta mañana gehört noch zu heute und das Ergebnis zählt jetzt: Perfecto.' },
    { type: 'mc', q: 'El examen era muy difícil, pero al final ___ aprobarlo.', choices: ['podía', 'pude', 'había podido'], correct: 1, explain: 'al final + Erfolg in einem Moment: pude = ich schaffte es. podía beschreibt nur die Fähigkeit.' },
    { type: 'mc', q: 'Cuando llegamos al restaurante, ___ mucha gente esperando en la puerta.', choices: ['hubo', 'ha habido', 'había'], correct: 2, explain: 'Beschreibung der Lage bei unserer Ankunft: Hintergrund, also había.' },
    { type: 'pairs', q: 'Was bedeutet die Form?', pairs: [['supe', 'ich erfuhr'], ['sabía', 'ich wusste'], ['conocí', 'ich lernte kennen'], ['conocía', 'ich kannte'], ['no quise', 'ich weigerte mich']], explain: 'Indefinido = der Moment (erfahren, kennenlernen, sich weigern). Imperfecto = der Zustand (wissen, kennen).' },
    { type: 'bucket', q: 'Welche Aufgabe hat der Satz in einer Erzählung?', buckets: ['Ereignis', 'Hintergrund', 'Vorgeschichte'], entries: [['De repente sonó el teléfono.', 0], ['Llovía y hacía frío.', 1], ['Ya había cerrado la tienda.', 2], ['Entró y se sentó.', 0], ['La calle estaba vacía.', 1], ['Nadie me había avisado.', 2]], explain: 'Ereignisse stehen im Indefinido, der Hintergrund im Imperfecto, die Vorgeschichte im Pluscuamperfecto.' },
    { type: 'fill', q: 'Ayer por fin ___ la verdad: me la contó mi hermana. (yo, saber)', answer: 'supe', explain: 'Der Moment, in dem ich es erfuhr: Indefinido von saber, supe.' },
    { type: 'fill', q: 'De joven, mi abuelo ___ correr diez kilómetros sin cansarse. (poder)', answer: 'podía', explain: 'Eine Fähigkeit über lange Zeit (de joven): Imperfecto, podía.' },
    { type: 'fill', q: 'Hoy ___ muy temprano y ya estoy cansado. (yo, levantarse)', answer: 'me he levantado', explain: 'hoy + Folge für jetzt: Perfecto. Das Pronomen me steht vor he.' },
    { type: 'fill', q: 'Cuando llegué a casa anoche, mis hijos ya ___. (acostarse)', answer: 'se habían acostado', explain: 'Vor meiner Ankunft schon passiert: Pluscuamperfecto. se steht vor habían.' },
    { type: 'fill', q: 'En 2018 mi hermana ___ su primer hijo. (tener)', answer: 'tuvo', explain: 'Ein Ereignis mit Datum: Indefinido. tuvo un hijo = sie bekam ein Kind.' },
    { type: 'cloze', q: 'Ayer {1} (yo, salir) de casa a las ocho. {2} (hacer) mucho frío y no {3} (haber) nadie en la calle.', answer: ['salí', 'Hacía', 'había'], explain: 'Ereignis: salí. Beschreibung von Wetter und Straße: Imperfecto (hacía, había).' },
    { type: 'cloze', q: 'Cuando {1} (nosotros, llegar) al teatro, la obra ya {2} (empezar). Por suerte, un empleado nos {3} (dejar) entrar.', answer: ['llegamos', 'había empezado', 'dejó'], explain: 'Ereignisse: llegamos, dejó. Was davor schon passiert war: había empezado.' },
    { type: 'cloze', q: 'De pequeña, Lucía {1} (tener) miedo al agua. Un día su tío la {2} (llevar) a la piscina y en dos semanas {3} (ella, aprender) a nadar.', answer: ['tenía', 'llevó', 'aprendió'], explain: 'Zustand in der Kindheit: tenía. Dann die Ereignisse: llevó, aprendió (un día, en dos semanas).' },
    { type: 'cloze', q: 'El sábado {1} (yo, conocer) a los padres de mi novia. Yo ya {2} (saber) que eran muy simpáticos, porque ella me {3} (hablar) mucho de ellos.', answer: ['conocí', 'sabía', 'había hablado'], explain: 'conocí = ich lernte kennen (Moment). sabía = ich wusste (Zustand). Das Erzählen davor: había hablado.' },
    { type: 'cloze', q: '—¿{1} (tú, estar) alguna vez en Sevilla?\n—Sí, {2} (yo, estar) allí en 2019. {3} (ser) un viaje precioso.', answer: ['Has estado', 'estuve', 'Fue'], explain: 'alguna vez (bis heute): Perfecto. Mit Datum en 2019: Indefinido. Die Reise als Ganzes bewerten: fue.' },
    { type: 'sort', q: 'Als ich klein war, wohnten wir in einem Dorf.', words: ['cuando', 'era', 'pequeño', 'vivíamos', 'en un pueblo'], answer: 'Cuando era pequeño vivíamos en un pueblo|Vivíamos en un pueblo cuando era pequeño', explain: 'Zwei Zustände ohne Anfang und Ende: beide im Imperfecto.' },
    { type: 'sort', q: 'Ich wusste nicht, dass du schon gegessen hattest.', words: ['no', 'sabía', 'que', 'ya', 'habías', 'comido'], answer: 'No sabía que ya habías comido|No sabía que habías comido ya', explain: 'Zustand: no sabía. Was davor passiert war: habías comido.' },
    { type: 'error', q: 'Ayer conocía a mi nuevo jefe: me pareció muy amable.', bad: 'conocía', answer: 'conocí', explain: 'Gestern lernte ich ihn kennen (Moment): conocí. conocía hieße: ich kannte ihn schon.' },
    { type: 'error', q: 'Cuando era niña, fui al colegio en autobús todos los días.', bad: 'fui', answer: 'iba', explain: 'Gewohnheit in der Kindheit (todos los días): Imperfecto, iba.' },
    { type: 'error', q: 'Estaba duchándome cuando de repente sonaba el teléfono.', bad: 'sonaba', answer: 'sonó', explain: 'de repente leitet ein Ereignis ein, das die laufende Handlung unterbricht: Indefinido, sonó.' },
    { type: 'transform', instr: 'Erzähle den Satz in der Vergangenheit (Hintergrund + Ereignis).', q: 'Son las diez y llueve cuando salgo de casa.', answer: 'Eran las diez y llovía cuando salí de casa', explain: 'Uhrzeit und Wetter sind Hintergrund: eran, llovía. Das Ereignis: salí.' },
    { type: 'transform', instr: 'Erzähle dasselbe über «ayer» statt «hoy».', q: 'Hoy he comido con Ana y hemos hablado de ti.', answer: 'Ayer comí con Ana y hablamos de ti', explain: 'hoy → Perfecto, ayer → Indefinido: comí, hablamos.' },
    { type: 'transform', instr: 'Verbinde zu einem Satz. Beginne mit «No pude pagar porque»; die Vorgeschichte steht im Pluscuamperfecto.', q: 'Olvidé la cartera en casa. No pude pagar.', answer: 'No pude pagar porque había olvidado la cartera en casa|No pude pagar porque me había olvidado la cartera en casa', explain: 'Das Vergessen lag vor dem Bezahlen: había olvidado. no pude = es gelang mir nicht.' },
    { type: 'translate', q: 'Ich wusste es nicht. Ich habe es gestern erfahren.', hint: 'beide Male mit saber', answer: 'No lo sabía. Lo supe ayer|No lo sabía. Ayer lo supe|Yo no lo sabía. Lo supe ayer|Yo no lo sabía. Ayer lo supe', explain: 'wissen (Zustand) = sabía. erfahren (Moment) = supe. Dasselbe Verb, andere Zeit, andere Bedeutung.' },
    { type: 'translate', q: 'Wir haben uns 2015 kennengelernt.', answer: 'Nos conocimos en 2015|Nosotros nos conocimos en 2015|En 2015 nos conocimos|Nos conocimos en el 2015|Nos conocimos en el año 2015', explain: 'kennenlernen = conocer im Indefinido. Mit Jahreszahl steht das Indefinido, nicht das Perfecto.' },
    { type: 'translate', q: 'Es war kalt und es regnete, als wir ankamen.', answer: 'Hacía frío y llovía cuando llegamos|Cuando llegamos, hacía frío y llovía|Hacía frío y estaba lloviendo cuando llegamos|Cuando llegamos, hacía frío y estaba lloviendo', explain: 'Wetter als Hintergrund: Imperfecto (hacía, llovía). Die Ankunft als Ereignis: llegamos.' },
    { type: 'translate', q: 'Gestern gab es einen Unfall in meiner Straße.', answer: 'Ayer hubo un accidente en mi calle|Hubo un accidente en mi calle ayer|Ayer en mi calle hubo un accidente|Hubo un accidente ayer en mi calle', explain: 'Ein Ereignis, das passierte: hubo. había wäre nur Beschreibung.' },
  ],
},
{
  id: 'b1_subj_formas',
  name: 'Presente de subjuntivo: formas',
  de: 'Der Subjuntivo: die Formen im Präsens',
  desc: 'hable, coma, viva — tenga, sea, vaya: so baust du den Subjuntivo',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Der Subjuntivo ist ein zweiter Satz Verbformen. Du brauchst ihn vor allem in <b>Nebensätzen mit que</b>, wenn der Hauptsatz einen Wunsch, ein Gefühl oder einen Zweifel ausdrückt: <span class="es">Quiero que <b>vengas</b>.</span> Wann genau er steht, lernst du in den nächsten Themen. Hier geht es zuerst um die <b>Formen</b>. Als Auslöser benutzen wir <span class="es">quiero que, espero que, es importante que, es necesario que, es mejor que</span> und <span class="es">ojalá</span>.</p>
<h3>1. Bildung: Vokaltausch</h3>
<p>Nimm die <b>yo-Form</b> des Presente, streiche das -o und setze den «anderen» Vokal ein: Verben auf -ar bekommen <b>e</b>, Verben auf -er und -ir bekommen <b>a</b>.</p>
<table>
<thead><tr><th>Person</th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead>
<tbody>
<tr><td>yo</td><td>habl<b>e</b></td><td>com<b>a</b></td><td>viv<b>a</b></td></tr>
<tr><td>tú</td><td>habl<b>es</b></td><td>com<b>as</b></td><td>viv<b>as</b></td></tr>
<tr><td>él/ella/usted</td><td>habl<b>e</b></td><td>com<b>a</b></td><td>viv<b>a</b></td></tr>
<tr><td>nosotros</td><td>habl<b>emos</b></td><td>com<b>amos</b></td><td>viv<b>amos</b></td></tr>
<tr><td>vosotros</td><td>habl<b>éis</b></td><td>com<b>áis</b></td><td>viv<b>áis</b></td></tr>
<tr><td>ellos/ustedes</td><td>habl<b>en</b></td><td>com<b>an</b></td><td>viv<b>an</b></td></tr>
</tbody>
</table>
<h3>2. Die yo-Form entscheidet</h3>
<p>Ist die yo-Form im Presente unregelmäßig, gilt ihr Stamm für <b>alle</b> Personen:</p>
<div class="ex">tengo → <b>tenga</b>, tengas, tengamos … · hago → <b>haga</b> · digo → <b>diga</b> · salgo → <b>salga</b> · pongo → <b>ponga</b> · vengo → <b>venga</b> · conozco → <b>conozca</b> · veo → <b>vea</b></div>
<h3>3. Stammwechsel</h3>
<ul>
<li>Verben auf <b>-ar/-er</b> wechseln wie im Presente, also nicht bei nosotros/vosotros: <span class="es">piense, pienses, piense, <b>pensemos, penséis</b>, piensen · pueda … <b>podamos</b></span></li>
<li>Verben auf <b>-ir</b> wechseln auch bei nosotros/vosotros, dort aber kurz (e → i, o → u): <span class="es">pida, <b>pidamos, pidáis</b> · sienta, <b>sintamos, sintáis</b> · duerma, <b>durmamos, durmáis</b></span></li>
</ul>
<h3>4. Sechs ganz unregelmäßige Verben</h3>
<table>
<thead><tr><th>ser</th><th>estar</th><th>ir</th><th>haber</th><th>saber</th><th>dar</th></tr></thead>
<tbody>
<tr><td>sea</td><td>esté</td><td>vaya</td><td>haya</td><td>sepa</td><td>dé</td></tr>
<tr><td>seas</td><td>estés</td><td>vayas</td><td>hayas</td><td>sepas</td><td>des</td></tr>
<tr><td>seamos</td><td>estemos</td><td>vayamos</td><td>hayamos</td><td>sepamos</td><td>demos</td></tr>
</tbody>
</table>
<p>Der Subjuntivo von <span class="es">hay</span> ist <span class="es">haya</span>.</p>
<h3>5. Rechtschreibung</h3>
<p>Damit der Laut gleich bleibt, ändert sich vor e der Buchstabe: <span class="es">buscar → bus<b>qu</b>e · llegar → lle<b>gu</b>e · empezar → empie<b>c</b>e</span>. Vor a: <span class="es">coger → co<b>j</b>a</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagst du «Ich will, dass du <b>kommst</b>» mit der ganz normalen Form. Im Spanischen ist <span class="es">Quiero que vienes</span> falsch: Nach <span class="es">quiero que</span> muss <span class="es">vengas</span> stehen. Der Subjuntivo ist auch nicht der deutsche Konjunktiv («käme», «würde kommen»). Übersetze ihn einfach mit der normalen deutschen Form.</div>
<div class="tip"><b>Tipp:</b> <span class="es">yo</span> und <span class="es">él/ella</span> sind immer gleich (<span class="es">hable, coma, tenga</span>). Höfliche Befehle an usted (<span class="es">hable, venga, diga</span>) sind genau diese Formen.</div>
`,
  items: [
    { type: 'mc', q: 'Quiero que (tú) ___ más despacio.', choices: ['hablas', 'hables', 'hablarás', 'habla'], correct: 1, explain: 'Nach quiero que steht der Subjuntivo. Verben auf -ar bekommen e: hables.' },
    { type: 'mc', q: 'Es importante que (nosotros) ___ a tiempo.', choices: ['lleguemos', 'llegemos', 'llegamos', 'llegaremos'], correct: 0, explain: 'Subjuntivo von llegar. Vor e schreibt man gu, damit der Laut g bleibt: lleguemos.' },
    { type: 'mc', q: 'Espero que (vosotros) ___ bien esta noche.', choices: ['dormáis', 'duermáis', 'durmáis', 'dormís'], correct: 2, explain: 'dormir (-ir mit Stammwechsel): Bei nosotros/vosotros wird o zu u: durmamos, durmáis.' },
    { type: 'mc', q: 'Quiero que (tú) ___ la verdad.', choices: ['sabas', 'sepas', 'sabes', 'sepes'], correct: 1, explain: 'saber ist im Subjuntivo ganz unregelmäßig: sepa, sepas, sepa …' },
    { type: 'mc', q: 'Mi madre quiere que (yo) ___ las llaves.', choices: ['busque', 'busce', 'busca', 'buscue'], correct: 0, explain: 'buscar: Vor e wird c zu qu, damit der Laut k bleibt: busque.' },
    { type: 'mc', q: 'Es mejor que (nosotros) ___ otra cosa.', choices: ['pedamos', 'pedimos', 'pidamos', 'pidemos'], correct: 2, explain: 'pedir (-ir mit Stammwechsel e → i): Im Subjuntivo haben alle Personen i, auch nosotros: pidamos.' },
    { type: 'pairs', q: 'Ordne der yo-Form im Presente die yo-Form im Subjuntivo zu.', pairs: [['tengo', 'tenga'], ['hago', 'haga'], ['digo', 'diga'], ['conozco', 'conozca'], ['salgo', 'salga']], explain: 'yo-Form nehmen, -o streichen, -a anhängen. Der Stamm (teng-, hag-, dig- …) bleibt in allen Personen.' },
    { type: 'pairs', q: 'Sechs Verben sind ganz unregelmäßig. Ordne zu.', pairs: [['ser', 'sea'], ['estar', 'esté'], ['ir', 'vaya'], ['haber', 'haya'], ['saber', 'sepa']], explain: 'Diese Formen kann man nicht ableiten: sea, esté, vaya, haya, sepa (und dar: dé).' },
    { type: 'bucket', q: 'Indicativo oder Subjuntivo? Achte auf Infinitiv und Endung.', buckets: ['Presente de indicativo', 'Presente de subjuntivo'], entries: [['hablamos', 0], ['comamos', 1], ['vives', 0], ['escribas', 1], ['trabajen', 1], ['beben', 0]], explain: 'Vokaltausch: -ar-Verben haben im Subjuntivo e (trabajen), -er/-ir-Verben haben a (comamos, escribas).' },
    { type: 'fill', q: 'Quiero que me ___ la verdad. (tú, decir)', answer: 'digas', explain: 'yo digo → Stamm dig- + as: digas.' },
    { type: 'fill', q: 'Espero que mañana ___ buen tiempo. (hacer)', answer: 'haga', explain: 'yo hago → Stamm hag- + a: haga.' },
    { type: 'fill', q: 'El jefe quiere que (nosotros) ___ antes de las ocho. (empezar)', answer: 'empecemos', explain: 'empezar: Bei nosotros kein Stammwechsel (wie im Presente), und vor e wird z zu c: empecemos.' },
    { type: 'fill', q: 'Es necesario que los niños ___ temprano. (acostarse)', answer: 'se acuesten', explain: 'acostarse (o → ue) wechselt wie im Presente. -ar-Verb, also Endung -en: se acuesten.' },
    { type: 'fill', q: 'Ojalá (ellos) ___ pronto. (volver)', answer: 'vuelvan', explain: 'volver (o → ue), -er-Verb mit a: vuelvan.' },
    { type: 'fill', q: 'Es mejor que (tú) le ___ el dinero hoy. (dar)', answer: 'des', explain: 'dar ist unregelmäßig: dé, des, dé, demos, deis, den.' },
    { type: 'cloze', q: '—¿Qué quieres que {1} (yo, hacer)?\n—Quiero que {2} (tú, poner) la mesa y que {3} (tú, traer) el pan.', answer: ['haga', 'pongas', 'traigas'], explain: 'Von der yo-Form: hago → haga, pongo → pongas, traigo → traigas.' },
    { type: 'cloze', q: 'Es importante que {1} (nosotros, salir) pronto, que no {2} (nosotros, olvidar) los billetes y que {3} (nosotros, estar) en la estación a las seis.', answer: ['salgamos', 'olvidemos', 'estemos'], explain: 'salgo → salgamos. olvidar (-ar) → olvidemos. estar ist unregelmäßig: esté, estemos.' },
    { type: 'cloze', q: 'Espero que {1} (tú, sentirse) mejor, que {2} (tú, poder) descansar y que {3} (vosotros, divertirse) mucho en la fiesta.', answer: ['te sientas', 'puedas', 'os divirtáis'], explain: 'sentir: sienta, sientas. poder: pueda, puedas. divertirse (-ir): Bei vosotros wird e zu i: os divirtáis.' },
    { type: 'sort', q: 'Ich will, dass ihr mit uns kommt.', words: ['quiero', 'que', 'vengáis', 'con', 'nosotros'], answer: 'Quiero que vengáis con nosotros', explain: 'vengo → Stamm veng- + áis: vengáis.' },
    { type: 'sort', q: 'Es ist wichtig, dass du früh ins Bett gehst.', words: ['es', 'importante', 'que', 'te', 'acuestes', 'temprano'], answer: 'Es importante que te acuestes temprano', explain: 'Das Pronomen te steht vor dem Subjuntivo: te acuestes.' },
    { type: 'error', q: 'Quiero que vienes a mi fiesta el sábado.', bad: 'vienes', answer: 'vengas', explain: 'Nach quiero que steht der Subjuntivo: vengo → vengas.' },
    { type: 'error', q: 'Es importante que sabemos la verdad.', bad: 'sabemos', answer: 'sepamos', explain: 'Nach es importante que steht der Subjuntivo. saber ist unregelmäßig: sepamos.' },
    { type: 'error', q: 'Espero que el examen no es muy difícil.', bad: 'es', answer: 'sea', explain: 'Nach espero que steht der Subjuntivo. ser ist unregelmäßig: sea.' },
    { type: 'transform', instr: 'Beginne den Satz mit «Es importante que».', q: 'Dormís ocho horas.', answer: 'Es importante que durmáis ocho horas', explain: 'dormir (-ir): Bei vosotros wird o zu u: durmáis.' },
    { type: 'transform', instr: 'Beginne den Satz mit «Quiero que».', q: 'Vas al médico.', answer: 'Quiero que vayas al médico', explain: 'ir ist im Subjuntivo unregelmäßig: vaya, vayas, vaya …' },
    { type: 'transform', instr: 'Beginne den Satz mit «Espero que».', q: 'Los niños llegan pronto y están bien.', answer: 'Espero que los niños lleguen pronto y estén bien', explain: 'llegar → lleguen (gu vor e). estar → estén.' },
    { type: 'translate', q: 'Ich will, dass du kommst.', answer: 'Quiero que vengas|Yo quiero que vengas|Quiero que tú vengas', explain: 'Deutsch: normale Form «kommst». Spanisch: nach quiero que der Subjuntivo vengas.' },
    { type: 'translate', q: 'Es ist wichtig, dass wir Spanisch sprechen.', answer: 'Es importante que hablemos español|Es importante que nosotros hablemos español|Es importante que hablemos en español', explain: 'es importante que + Subjuntivo. hablar (-ar) bekommt e: hablemos.' },
    { type: 'translate', q: 'Ich hoffe, dass es dir gut geht.', answer: 'Espero que estés bien|Espero que te vaya bien|Yo espero que estés bien|Espero que te encuentres bien', explain: 'espero que + Subjuntivo. estar: estés (mit Akzent).' },
    { type: 'translate', q: 'Meine Mutter will, dass ich mehr esse.', answer: 'Mi madre quiere que coma más|Mi madre quiere que yo coma más|Mi mamá quiere que coma más|Mi mamá quiere que yo coma más', explain: 'quiere que + Subjuntivo. comer (-er) bekommt a: coma.' },
  ],
},
{
  id: 'b1_subj_deseo',
  name: 'Subjuntivo: deseo, petición y consejo',
  de: 'Subjuntivo nach Wunsch, Bitte, Rat und Verbot',
  desc: 'Quiero que vengas, ojalá llueva, ¡que te mejores!',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Immer wenn du möchtest, dass <b>jemand anderes</b> etwas tut (oder nicht tut), brauchst du den Subjuntivo: wünschen, bitten, raten, verbieten. Das ist der häufigste Gebrauch überhaupt.</p>
<h3>1. Die Regel: zwei Subjekte + que</h3>
<div class="ex"><b>Quiero</b> que <b>vengas</b>. — Ich will, dass du kommst.</div>
<p>Person 1 (yo) will etwas, Person 2 (tú) soll es tun. Die Handlung ist noch nicht Wirklichkeit, sie ist nur gewünscht. Deshalb steht nach <span class="es">que</span> der Subjuntivo.</p>
<table>
<thead><tr><th>Bedeutung</th><th>Verben + que + Subjuntivo</th></tr></thead>
<tbody>
<tr><td>Wunsch, Wille</td><td>querer, desear, esperar, preferir, necesitar</td></tr>
<tr><td>Bitte</td><td>pedir, rogar</td></tr>
<tr><td>Rat</td><td>recomendar, aconsejar</td></tr>
<tr><td>Erlaubnis, Verbot</td><td>permitir, dejar, prohibir</td></tr>
</tbody>
</table>
<div class="ex">Te <b>pido</b> que me <b>ayudes</b>. — Ich bitte dich, mir zu helfen.<br>El médico me <b>recomienda</b> que <b>duerma</b> más. — Der Arzt empfiehlt mir, mehr zu schlafen.<br>Mis padres no <b>quieren</b> que <b>salga</b>. — Meine Eltern wollen nicht, dass ich ausgehe.</div>
<h3>2. Gleiches Subjekt: Infinitiv</h3>
<p>Wenn dieselbe Person will und handelt, gibt es kein <span class="es">que</span>. Dann steht der Infinitiv.</p>
<div class="ex"><b>Quiero ir</b> al cine. — Ich will ins Kino gehen.<br>Quiero <b>que vayas</b> al cine. — Ich will, dass du ins Kino gehst.</div>
<h3>3. ojalá und que + Subjuntivo</h3>
<ul>
<li><b>Ojalá (que)</b> + Subjuntivo = hoffentlich: <span class="es">¡Ojalá no llueva!</span></li>
<li><b>Que</b> + Subjuntivo als guter Wunsch (davor denkt man sich «Espero»): <span class="es">¡Que te mejores! · ¡Que aproveche! · ¡Que tengas buen viaje! · ¡Que te diviertas! · ¡Que descanses!</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> «Ich will, dass du <b>kommst</b>», «Ich hoffe, er <b>hat</b> Zeit»: Im Deutschen steht die normale Verbform, und «dass» fällt oft weg. Im Spanischen brauchst du beides: <span class="es">que</span> und den Subjuntivo. <span class="es">Espero que tiene tiempo</span> ist falsch, richtig ist <span class="es">Espero que <b>tenga</b> tiempo</span>. Und deutsche Infinitivsätze mit «zu» werden zu <span class="es">que</span>-Sätzen, wenn eine zweite Person handelt: «Ich bitte dich, zu kommen» → <span class="es">Te pido que vengas.</span></div>
<div class="tip"><b>Tipp:</b> Zähl die Personen. Eine Person → Infinitiv (<span class="es">Espero llegar a tiempo</span>). Zwei Personen → que + Subjuntivo (<span class="es">Espero que llegues a tiempo</span>).</div>
<p><b>Stolperfalle:</b> <span class="es">Quiero que voy</span> gibt es nicht. Und nach <span class="es">ojalá</span> steht nie der Indikativ oder das Futuro: <span class="es">Ojalá venga</span>, nicht <span class="es">Ojalá vendrá</span>.</p>
`,
  items: [
    { type: 'mc', q: 'Quiero que me ___ con la mudanza.', choices: ['ayudes', 'ayudas', 'ayudar', 'ayudarás'], correct: 0, explain: 'Ich will, du sollst helfen: zwei Subjekte, also que + Subjuntivo.' },
    { type: 'mc', q: '«Ich will nach Hause gehen.»', choices: ['Quiero que voy a casa.', 'Quiero ir a casa.', 'Quiero que vaya a casa.'], correct: 1, explain: 'Dieselbe Person will und geht: Infinitiv ohne que. «Quiero que vaya» hieße: Ich will, dass er/sie geht.' },
    { type: 'mc', q: '¡Ojalá ___ sol mañana!', choices: ['hace', 'hará', 'haga', 'hacer'], correct: 2, explain: 'Nach ojalá steht immer der Subjuntivo, auch wenn es um morgen geht.' },
    { type: 'mc', q: 'Dein Freund ist krank. Was wünschst du ihm?', choices: ['¡Que te mejores!', '¡Que te mejoras!', '¡Que mejorarte!'], correct: 0, explain: 'Gute Wünsche: que + Subjuntivo. mejorarse (-ar) → te mejores.' },
    { type: 'mc', q: 'Mis padres me prohíben que ___ tan tarde a casa.', choices: ['vuelvo', 'volva', 'volveré', 'vuelva'], correct: 3, explain: 'Verbot mit prohibir que + Subjuntivo. volver (o → ue): vuelva.' },
    { type: 'mc', q: '¿Necesitas que te ___ al aeropuerto?', choices: ['lleve', 'llevo', 'llevar', 'llevaré'], correct: 0, explain: 'Du brauchst, ich soll fahren: zwei Subjekte, also necesitar que + Subjuntivo.' },
    { type: 'bucket', q: 'Ein Subjekt oder zwei? Ordne die Sätze.', buckets: ['Dieselbe Person will und handelt', 'Zwei verschiedene Personen'], entries: [['Quiero descansar.', 0], ['Quiero que descanses.', 1], ['Esperamos llegar a tiempo.', 0], ['Esperamos que lleguéis a tiempo.', 1], ['Necesito que me escuches.', 1], ['Necesito hablar contigo.', 0]], explain: 'Ein Subjekt: Infinitiv. Zwei Subjekte: que + Subjuntivo.' },
    { type: 'pairs', q: 'Welcher Wunsch passt zu welcher Situation?', pairs: [['Vor dem Essen', '¡Que aproveche!'], ['Vor einer Reise', '¡Que tengas buen viaje!'], ['Jemand ist krank', '¡Que te mejores!'], ['Vor einer Party', '¡Que te diviertas!'], ['Vor dem Schlafengehen', '¡Que descanses!']], explain: 'Gute Wünsche bildet man mit que + Subjuntivo. Davor denkt man sich «Espero».' },
    { type: 'fill', q: 'Mi madre quiere que (yo) ___ la habitación antes de salir. (ordenar)', answer: 'ordene', explain: 'Meine Mutter will, ich soll aufräumen: querer que + Subjuntivo. ordenar → ordene.' },
    { type: 'fill', q: 'Esperamos que (vosotros) ___ un buen viaje. (tener)', answer: 'tengáis', explain: 'esperar que + Subjuntivo. tengo → tengáis.' },
    { type: 'fill', q: 'El profesor nos pide que ___ los móviles. (apagar)', answer: 'apaguemos', explain: 'Bitte: pedir que + Subjuntivo. apagar schreibt vor e gu: apaguemos.' },
    { type: 'fill', q: 'Ojalá no ___ mucha gente en la playa. (haber)', answer: 'haya', explain: 'ojalá + Subjuntivo. Der Subjuntivo von hay ist haya.' },
    { type: 'fill', q: 'No quiero ___ tarde a la reunión; por eso salgo ya. (yo, llegar)', answer: 'llegar', explain: 'Ich will nicht, und ich komme: ein Subjekt. Deshalb Infinitiv ohne que.' },
    { type: 'fill', q: 'La ley prohíbe que los menores ___ alcohol. (comprar)', answer: 'compren', explain: 'Verbot: prohibir que + Subjuntivo. comprar → compren.' },
    { type: 'cloze', q: '—Mamá, quiero {1} (salir) esta noche.\n—Vale, pero quiero que {2} (tú, volver) antes de las doce y que me {3} (tú, llamar) desde la fiesta.', answer: ['salir', 'vuelvas', 'llames'], explain: 'quiero salir: ein Subjekt, Infinitiv. quiero que vuelvas / llames: zwei Subjekte, Subjuntivo.' },
    { type: 'cloze', q: '—Doctor, ¿qué me recomienda?\n—Le recomiendo que {1} (usted, descansar) unos días, que {2} (usted, beber) mucha agua y que no {3} (usted, ir) a trabajar.', answer: ['descanse', 'beba', 'vaya'], explain: 'Rat: recomendar que + Subjuntivo. descansar → descanse, beber → beba, ir → vaya.' },
    { type: 'cloze', q: '—Mañana tengo el examen de conducir.\n—¡Ojalá {1} (tú, aprobar)! Espero que no {2} (tú, ponerse) nervioso. ¡Que {3} (tú, tener) mucha suerte!', answer: ['apruebes', 'te pongas', 'tengas'], explain: 'ojalá, espero que und que als Wunsch verlangen alle den Subjuntivo. aprobar (o → ue): apruebes.' },
    { type: 'sort', q: 'Ich will nicht, dass ihr euch Sorgen macht.', words: ['no', 'quiero', 'que', 'os', 'preocupéis'], answer: 'No quiero que os preocupéis', explain: 'no quiero que + Subjuntivo. Das Pronomen os steht vor dem Verb.' },
    { type: 'sort', q: 'Ich empfehle dir, dieses Buch zu lesen.', words: ['te', 'recomiendo', 'que', 'leas', 'este libro'], answer: 'Te recomiendo que leas este libro', explain: 'Deutsch: Infinitiv mit «zu». Spanisch: recomendar que + Subjuntivo.' },
    { type: 'error', q: 'Quiero que mi hermano viene conmigo al concierto.', bad: 'viene', answer: 'venga', explain: 'Ich will, mein Bruder soll kommen: zwei Subjekte, also Subjuntivo venga.' },
    { type: 'error', q: 'Espero que tienes un buen día.', bad: 'tienes', answer: 'tengas', explain: 'esperar que + Subjuntivo: tengas. Im Deutschen steht hier die normale Form.' },
    { type: 'error', q: 'Ojalá puedo ir contigo a la playa.', bad: 'puedo', answer: 'pueda', explain: 'Nach ojalá steht immer der Subjuntivo: pueda.' },
    { type: 'transform', instr: 'Jetzt soll «tú» zum Arzt gehen, nicht du selbst.', q: 'Quiero ir al médico.', answer: 'Quiero que vayas al médico|Quiero que tú vayas al médico|Yo quiero que vayas al médico|Yo quiero que tú vayas al médico', explain: 'Zwei Subjekte: Aus dem Infinitiv wird que + Subjuntivo (vayas).' },
    { type: 'transform', instr: 'Forme den Befehl um. Beginne mit «Te pido que».', q: 'Cierra la ventana, por favor.', answer: 'Te pido que cierres la ventana, por favor|Te pido que cierres la ventana|Te pido, por favor, que cierres la ventana', explain: 'pedir que + Subjuntivo. cerrar (e → ie), -ar-Verb: cierres.' },
    { type: 'transform', instr: 'Drücke den Wunsch mit «Ojalá» aus.', q: 'Quiero tener suerte en el examen.', answer: 'Ojalá tenga suerte en el examen|Ojalá que tenga suerte en el examen|Ojalá yo tenga suerte en el examen', explain: 'ojalá (que) + Subjuntivo: tenga. Nach ojalá gibt es keinen Infinitiv.' },
    { type: 'translate', q: 'Ich will, dass du mir die Wahrheit sagst.', answer: 'Quiero que me digas la verdad|Yo quiero que me digas la verdad|Quiero que tú me digas la verdad', explain: 'Zwei Subjekte: quiero que + Subjuntivo (digas). me steht vor dem Verb.' },
    { type: 'translate', q: 'Wir hoffen, dass ihr bald kommt.', answer: 'Esperamos que vengáis pronto|Esperamos que vengan pronto|Nosotros esperamos que vengáis pronto|Esperamos que lleguéis pronto|Esperamos que lleguen pronto', explain: 'esperar que + Subjuntivo: vengáis.' },
    { type: 'translate', q: 'Hoffentlich regnet es morgen nicht.', answer: 'Ojalá no llueva mañana|Ojalá mañana no llueva|Ojalá que no llueva mañana|Ojalá que mañana no llueva|Espero que no llueva mañana|Espero que mañana no llueva', explain: 'hoffentlich = ojalá + Subjuntivo. llover (o → ue): llueva.' },
    { type: 'translate', q: 'Ich will heute nicht kochen.', answer: 'Hoy no quiero cocinar|No quiero cocinar hoy|Yo no quiero cocinar hoy|Hoy yo no quiero cocinar|Yo hoy no quiero cocinar', explain: 'Dieselbe Person will und kocht: Infinitiv ohne que.' },
  ],
},
{
  id: 'b1_subj_emocion',
  name: 'Subjuntivo: sentimientos y valoraciones',
  de: 'Subjuntivo nach Gefühl und Wertung',
  desc: 'Me alegra que estés aquí · Es una pena que … · aber: Es verdad que + Indikativ',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du willst sagen, wie du etwas <b>findest</b>: Es freut dich, es stört dich, es ist schade, wichtig oder seltsam. Im Spanischen steht nach solchen Kommentaren der Subjuntivo. Die Tatsache selbst ist bekannt. Neu ist deine <b>Reaktion</b> darauf.</p>
<h3>1. Gefühle + que + Subjuntivo</h3>
<p>Diese Verben funktionieren wie <span class="es">gustar</span>: Das Verb steht in der 3. Person Singular, die Person als Pronomen davor.</p>
<table>
<thead><tr><th>Ausdruck</th><th>Bedeutung</th></tr></thead>
<tbody>
<tr><td>me gusta / me encanta que</td><td>es gefällt mir / ich liebe es, dass</td></tr>
<tr><td>me alegra que · me alegro de que</td><td>es freut mich, dass</td></tr>
<tr><td>me molesta que</td><td>es stört mich, dass</td></tr>
<tr><td>me sorprende que</td><td>es überrascht mich, dass</td></tr>
<tr><td>me preocupa que</td><td>es macht mir Sorgen, dass</td></tr>
<tr><td>me da miedo / pena que</td><td>es macht mir Angst / tut mir leid, dass</td></tr>
<tr><td>siento que</td><td>es tut mir leid, dass</td></tr>
</tbody>
</table>
<div class="ex">Me alegra que <b>estés</b> aquí. — Es freut mich, dass du da bist.<br>A Luis le molesta que <b>fumemos</b>. — Es stört Luis, dass wir rauchen.</div>
<h3>2. Wertungen: es + Adjektiv + que + Subjuntivo</h3>
<p><span class="es">es importante, es necesario, es mejor, es normal, es lógico, es raro, es increíble, es bueno, es malo, es una pena, es una lástima, está bien, está mal</span> + <span class="es">que</span> + Subjuntivo.</p>
<div class="ex">Es normal que <b>tengas</b> miedo. — Es ist normal, dass du Angst hast.<br>Es una pena que no <b>puedas</b> venir. — Schade, dass du nicht kommen kannst.</div>
<h3>3. Aber: Gewissheit + Indikativ</h3>
<p>Wenn du nicht wertest, sondern nur sagst, dass etwas <b>wahr</b> ist, steht der Indikativ: <span class="es">es verdad, es cierto, es obvio, es evidente, está claro</span> + <span class="es">que</span> + Indikativ.</p>
<div class="ex">Es verdad que <b>es</b> caro. — Es stimmt, dass es teuer ist.<br>Es raro que <b>sea</b> tan caro. — Es ist seltsam, dass es so teuer ist.</div>
<h3>4. Gleiches Subjekt oder allgemein: Infinitiv</h3>
<div class="ex">Me gusta <b>bailar</b>. — Ich tanze gern. (ich mag, ich tanze)<br>Me gusta que <b>bailes</b>. — Es gefällt mir, dass du tanzt.<br>Es importante <b>dormir</b> bien. — Es ist wichtig, gut zu schlafen. (allgemein, für alle)<br>Me alegro de <b>verte</b>. — Ich freue mich, dich zu sehen.</div>
<div class="de"><b>Anders als im Deutschen:</b> «Es freut mich, dass du da <b>bist</b>» — im Deutschen steht die ganz normale Form, es ist ja eine Tatsache. Deutsche Lerner sagen deshalb gern <span class="es">Me alegra que estás aquí</span>. Das ist falsch: Nach Gefühl und Wertung steht der Subjuntivo, auch wenn die Sache wahr ist. Und «schade, dass» ist im Spanischen ein ganzer Ausdruck: <span class="es">es una pena que</span> + Subjuntivo.</div>
<div class="tip"><b>Tipp:</b> Frag dich: Sage ich nur, <b>dass</b> es so ist (Indikativ)? Oder sage ich, <b>wie ich es finde</b> (Subjuntivo)?</div>
<p><b>Stolperfalle:</b> Das Gefühlsverb bleibt im Singular, egal wer im Nebensatz handelt: <span class="es">Me gusta que vengáis</span> (nicht <span class="es">me gustáis que</span>).</p>
`,
  items: [
    { type: 'mc', q: 'Me alegra que ___ aquí con nosotros.', choices: ['estás', 'estés', 'estar', 'estarás'], correct: 1, explain: 'Gefühl (me alegra que) + Subjuntivo, auch wenn es eine Tatsache ist: estés.' },
    { type: 'mc', q: 'Es verdad que Madrid ___ una ciudad muy cara.', choices: ['es', 'sea', 'ser'], correct: 0, explain: 'es verdad que stellt nur fest, dass etwas wahr ist: Indikativ.' },
    { type: 'mc', q: 'Es una pena que no ___ venir a la cena.', choices: ['podéis', 'poder', 'podréis', 'podáis'], correct: 3, explain: 'Wertung (es una pena que) + Subjuntivo: podáis.' },
    { type: 'mc', q: '«Ich freue mich, hier zu sein.»', choices: ['Me alegro de estar aquí.', 'Me alegro de que estoy aquí.', 'Me alegro de que esté aquí.'], correct: 0, explain: 'Ich freue mich und ich bin hier: ein Subjekt, also Infinitiv. «de que esté» würde von einer anderen Person sprechen.' },
    { type: 'mc', q: 'Está claro que el plan no ___.', choices: ['funcione', 'funciona', 'funcionar'], correct: 1, explain: 'está claro que drückt Gewissheit aus: Indikativ.' },
    { type: 'mc', q: 'A mis vecinos les molesta que ___ música por la noche.', choices: ['pongamos', 'ponemos', 'poner', 'pondremos'], correct: 0, explain: 'Gefühl (les molesta que) + Subjuntivo. pongo → pongamos.' },
    { type: 'bucket', q: 'Welcher Modus folgt auf den Ausdruck?', buckets: ['+ Indicativo', '+ Subjuntivo'], entries: [['Es verdad que …', 0], ['Es una pena que …', 1], ['Está claro que …', 0], ['Es raro que …', 1], ['Es obvio que …', 0], ['Es mejor que …', 1]], explain: 'Gewissheit (verdad, claro, obvio): Indikativ. Wertung (pena, raro, mejor): Subjuntivo.' },
    { type: 'bucket', q: 'Was drückt der Ausdruck aus?', buckets: ['Gefühl', 'Wertung', 'Gewissheit'], entries: [['Me da pena que …', 0], ['Es lógico que …', 1], ['Es cierto que …', 2], ['Nos encanta que …', 0], ['Está mal que …', 1], ['Es evidente que …', 2]], explain: 'Nach Gefühl und Wertung steht der Subjuntivo. Nur nach Gewissheit (es cierto, es evidente) steht der Indikativ.' },
    { type: 'fill', q: 'Me encanta que me ___ flores. (tú, regalar)', answer: 'regales', explain: 'Gefühl (me encanta que) + Subjuntivo. regalar (-ar) → regales.' },
    { type: 'fill', q: 'Es raro que Ana no ___ el teléfono; siempre contesta. (coger)', answer: 'coja', explain: 'Wertung (es raro que) + Subjuntivo. coger schreibt vor a ein j: coja.' },
    { type: 'fill', q: 'Es obvio que (tú) ___ razón. (tener)', answer: 'tienes', explain: 'es obvio que drückt Gewissheit aus: Indikativ, tienes.' },
    { type: 'fill', q: 'Me da miedo que los niños ___ solos a casa. (volver)', answer: 'vuelvan', explain: 'Gefühl (me da miedo que) + Subjuntivo. volver (o → ue): vuelvan.' },
    { type: 'fill', q: 'Siento mucho que (vosotros) no ___ quedaros más tiempo. (poder)', answer: 'podáis', explain: 'siento que (es tut mir leid, dass) + Subjuntivo. Bei vosotros kein Stammwechsel: podáis.' },
    { type: 'fill', q: 'En general, es importante ___ bien antes de un examen. (dormir)', answer: 'dormir', explain: 'Allgemeine Aussage ohne bestimmte Person: es importante + Infinitiv, ohne que.' },
    { type: 'cloze', q: '—Me alegro mucho de que {1} (vosotros, venir) a mi boda en mayo.\n—¡Y a nosotros nos encanta {2} (poder) ir! Pero es una pena que tus abuelos no {3} (estar) ese día.', answer: ['vengáis', 'poder', 'estén'], explain: 'Zwei Subjekte: me alegro de que vengáis, es una pena que no estén. Ein Subjekt: nos encanta poder.' },
    { type: 'cloze', q: 'Es verdad que mi barrio {1} (ser) ruidoso, pero me gusta que {2} (haber) tantos bares y me encanta {3} (vivir) cerca del centro.', answer: ['es', 'haya', 'vivir'], explain: 'es verdad que + Indikativ. me gusta que + Subjuntivo (haya). Ich mag und ich wohne: Infinitiv.' },
    { type: 'cloze', q: '—A mi jefe le molesta que {1} (yo, llegar) cinco minutos tarde.\n—Es normal que le {2} (molestar), ¿no? Está claro que la puntualidad {3} (ser) importante para él.', answer: ['llegue', 'moleste', 'es'], explain: 'le molesta que und es normal que + Subjuntivo. está claro que + Indikativ.' },
    { type: 'sort', q: 'Es freut mich, dass du da bist.', words: ['me', 'alegra', 'que', 'estés', 'aquí'], answer: 'Me alegra que estés aquí', explain: 'me alegra que + Subjuntivo von estar: estés.' },
    { type: 'sort', q: 'Schade, dass ihr nicht kommen könnt.', words: ['es', 'una pena', 'que', 'no', 'podáis', 'venir'], answer: 'Es una pena que no podáis venir', explain: '«schade, dass» = es una pena que + Subjuntivo.' },
    { type: 'error', q: 'Me gusta que mis amigos me visitan los fines de semana.', bad: 'visitan', answer: 'visiten', explain: 'me gusta que + Subjuntivo: visiten. Im Deutschen steht hier die normale Form.' },
    { type: 'error', q: 'Es verdad que Pablo sea muy simpático.', bad: 'sea', answer: 'es', explain: 'es verdad que stellt eine Tatsache fest: Indikativ, es.' },
    { type: 'error', q: 'Es una lástima que no tienes tiempo para venir.', bad: 'tienes', answer: 'tengas', explain: 'es una lástima que ist eine Wertung: Subjuntivo, tengas.' },
    { type: 'transform', instr: 'Beginne mit «Me molesta que».', q: 'Mi vecino hace ruido por la noche.', answer: 'Me molesta que mi vecino haga ruido por la noche', explain: 'Gefühl + que + Subjuntivo: hago → haga.' },
    { type: 'transform', instr: 'Ersetze «Es verdad que» durch «Es raro que» und passe das Verb an.', q: 'Es verdad que Luis no viene a clase.', answer: 'Es raro que Luis no venga a clase', explain: 'es verdad que + Indikativ, aber es raro que (Wertung) + Subjuntivo: venga.' },
    { type: 'transform', instr: 'Jetzt ist «tú» hier, nicht du selbst.', q: 'Me alegro de estar aquí.', answer: 'Me alegro de que estés aquí|Me alegro de que tú estés aquí', explain: 'Zwei Subjekte: Aus de + Infinitiv wird de que + Subjuntivo.' },
    { type: 'translate', q: 'Es freut mich, dass es dir gut geht.', answer: 'Me alegra que estés bien|Me alegro de que estés bien|Me alegra que te vaya bien|Me alegro de que te vaya bien|Me alegro que estés bien', explain: 'me alegra que / me alegro de que + Subjuntivo: estés.' },
    { type: 'translate', q: 'Es ist wichtig, dass du viel Wasser trinkst.', answer: 'Es importante que bebas mucha agua|Es importante que tomes mucha agua|Es importante que tú bebas mucha agua', explain: 'es importante que + Subjuntivo. beber (-er) → bebas.' },
    { type: 'translate', q: 'Es stimmt, dass Spanisch schwierig ist.', answer: 'Es verdad que el español es difícil|Es cierto que el español es difícil', explain: 'es verdad que + Indikativ. Die Sprache steht mit Artikel: el español.' },
    { type: 'translate', q: 'Es gefällt mir nicht, dass du so viel arbeitest.', answer: 'No me gusta que trabajes tanto|A mí no me gusta que trabajes tanto|No me gusta que tú trabajes tanto', explain: 'no me gusta que + Subjuntivo: trabajes. «so viel» beim Verb = tanto.' },
  ],
},
{
  id: 'b1_subj_opinion',
  name: 'Opinión: ¿indicativo o subjuntivo?',
  de: 'Meinung: Indikativ oder Subjuntivo?',
  desc: 'Creo que es … · No creo que sea … — das «no» entscheidet',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Beim Diskutieren sagst du ständig, was du glaubst und was nicht. Im Spanischen hängt der Modus davon ab, ob du die Aussage <b>als wahr hinstellst</b> oder <b>anzweifelst</b>.</p>
<h3>1. Die Grundregel</h3>
<table>
<thead><tr><th>bejaht → Indikativ</th><th>verneint → Subjuntivo</th></tr></thead>
<tbody>
<tr><td>Creo que <b>tiene</b> razón.</td><td>No creo que <b>tenga</b> razón.</td></tr>
<tr><td>Pienso que <b>es</b> fácil.</td><td>No pienso que <b>sea</b> fácil.</td></tr>
<tr><td>Me parece que <b>está</b> bien.</td><td>No me parece que <b>esté</b> bien.</td></tr>
<tr><td>Es verdad que <b>trabaja</b> mucho.</td><td>No es verdad que <b>trabaje</b> mucho.</td></tr>
<tr><td>Estoy seguro de que <b>viene</b>.</td><td>No estoy seguro de que <b>venga</b>.</td></tr>
</tbody>
</table>
<p>Genauso: <span class="es">opino que, supongo que, es cierto que, está claro que, es evidente que</span> + Indikativ. Mit <span class="es">no</span> davor + Subjuntivo.</p>
<p>Die Logik: Mit <span class="es">creo que</span> sagst du, dass etwas für dich stimmt. Mit <span class="es">no creo que</span> nimmst du das zurück. Der Subjuntivo zeigt: Das stelle ich nicht als Tatsache hin.</p>
<h3>2. Wo steht das «no»?</h3>
<p>Nur das <span class="es">no</span> <b>vor dem Meinungsverb</b> löst den Subjuntivo aus. Steht <span class="es">no</span> im Nebensatz, bleibt der Indikativ.</p>
<div class="ex"><b>No creo</b> que <b>venga</b>. — Ich glaube nicht, dass er kommt.<br>Creo que <b>no viene</b>. — Ich glaube, er kommt nicht.</div>
<h3>3. Fragen</h3>
<p>In Fragen nach der Meinung steht der Indikativ: <span class="es">¿Crees que <b>es</b> buena idea? · ¿No crees que <b>es</b> demasiado caro?</span></p>
<h3>4. me parece que und me parece bien que</h3>
<ul>
<li><span class="es">Me parece que</span> = ich finde, ich glaube → Meinung → Indikativ: <span class="es">Me parece que tienes razón.</span></li>
<li><span class="es">Me parece</span> + Adjektiv/Adverb + <span class="es">que</span> = Wertung → Subjuntivo: <span class="es">Me parece bien que vengas. · Me parece raro que no llame.</span></li>
</ul>
<h3>5. dudar</h3>
<p><span class="es">Dudar</span> (bezweifeln) verhält sich wie eine verneinte Meinung: <span class="es">Dudo que <b>sea</b> verdad.</span> Der Zweifel steckt schon im Verb, deshalb steht der Subjuntivo auch ohne <span class="es">no</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> «Ich glaube, dass er kommt» und «Ich glaube nicht, dass er kommt»: Im Deutschen ändert sich am Verb nichts. Im Spanischen wechselt der Modus: <span class="es">viene</span> → <span class="es">venga</span>. Der typische Fehler ist <span class="es">No creo que viene</span>. Der umgekehrte Fehler passiert auch oft: Weil <span class="es">creo que</span> «unsicher» klingt, setzen Lerner den Subjuntivo. Aber <span class="es">Creo que venga</span> ist falsch. Bejahte Meinung = Indikativ.</div>
<div class="tip"><b>Tipp:</b> Schau nur auf den Anfang des Satzes. Steht dort <span class="es">no</span> vor <span class="es">creo, pienso, me parece, es verdad, estoy seguro</span>? Dann Subjuntivo. Sonst Indikativ.</div>
`,
  items: [
    { type: 'mc', q: 'No creo que el tren ___ a tiempo.', choices: ['llega', 'llegue', 'llegará'], correct: 1, explain: 'Verneinte Meinung: no creo que + Subjuntivo. llegar → llegue.' },
    { type: 'mc', q: 'Creo que no ___ a llover esta tarde.', choices: ['va', 'vaya', 'ir'], correct: 0, explain: 'Das no steht im Nebensatz, nicht vor creo. Die Meinung ist bejaht: Indikativ.' },
    { type: 'mc', q: '¿Crees que el examen ___ difícil?', choices: ['sea', 'será', 'ser'], correct: 1, explain: 'In Fragen mit ¿Crees que …? steht der Indikativ, hier das Futuro: será.' },
    { type: 'mc', q: 'No es verdad que Carlos ___ mal de ti.', choices: ['hable', 'habla', 'hablará'], correct: 0, explain: 'no es verdad que + Subjuntivo: Du stellst die Aussage als nicht wahr hin.' },
    { type: 'mc', q: 'Me parece que ___ equivocado.', choices: ['estés', 'estás', 'seas'], correct: 1, explain: 'me parece que (ohne Adjektiv) ist eine bejahte Meinung: Indikativ.' },
    { type: 'mc', q: 'Me parece bien que ___ tu opinión.', choices: ['dices', 'dirás', 'digas'], correct: 2, explain: 'me parece bien que ist eine Wertung, keine Meinung über wahr oder falsch: Subjuntivo.' },
    { type: 'bucket', q: 'Welcher Modus folgt?', buckets: ['+ Indicativo', '+ Subjuntivo'], entries: [['Creo que …', 0], ['No creo que …', 1], ['Me parece que …', 0], ['No me parece que …', 1], ['Estoy seguro de que …', 0], ['No estoy seguro de que …', 1]], explain: 'Bejaht: Indikativ. Mit no vor dem Meinungsverb: Subjuntivo.' },
    { type: 'pairs', q: 'Ordne jeder Meinung ihre Verneinung zu.', pairs: [['Creo que viene.', 'No creo que venga.'], ['Es verdad que lo sabe.', 'No es verdad que lo sepa.'], ['Pienso que es fácil.', 'No pienso que sea fácil.'], ['Me parece que tiene tiempo.', 'No me parece que tenga tiempo.']], explain: 'Mit no vor dem Meinungsverb wechselt der Nebensatz in den Subjuntivo: viene → venga, sabe → sepa.' },
    { type: 'fill', q: 'No creo que Juan ___ la respuesta. (saber)', answer: 'sepa', explain: 'no creo que + Subjuntivo. saber ist unregelmäßig: sepa.' },
    { type: 'fill', q: 'No me parece que (vosotros) ___ razón en esto. (tener)', answer: 'tengáis', explain: 'no me parece que + Subjuntivo: tengáis.' },
    { type: 'fill', q: 'Estoy seguro de que Pedro ___ en casa ahora mismo. (estar)', answer: 'está|estará', explain: 'estoy seguro de que drückt Gewissheit aus: Indikativ.' },
    { type: 'fill', q: 'No estoy segura de que la tienda ___ abierta los domingos. (estar)', answer: 'esté', explain: 'no estoy segura de que + Subjuntivo: esté.' },
    { type: 'fill', q: 'No es cierto que los españoles ___ la siesta todos los días. (dormir)', answer: 'duerman', explain: 'no es cierto que + Subjuntivo. dormir (o → ue): duerman.' },
    { type: 'fill', q: 'Pienso que este restaurante ___ demasiado caro para nosotros. (ser)', answer: 'es', explain: 'Bejahte Meinung: pienso que + Indikativ.' },
    { type: 'cloze', q: '—Ana no ha venido a clase. ¿Crees que {1} (estar) enferma?\n—No, no creo que {2} (estar) enferma. Me parece que {3} (tener) una entrevista de trabajo hoy.', answer: ['está|estará', 'esté', 'tiene'], explain: 'Frage mit ¿Crees que …? und me parece que: Indikativ. no creo que: Subjuntivo.' },
    { type: 'cloze', q: '—Yo pienso que el fútbol {1} (ser) aburrido.\n—Pues yo no pienso que {2} (ser) aburrido. Lo que pasa es que no creo que tú {3} (entender) las reglas.', answer: ['es', 'sea', 'entiendas'], explain: 'pienso que + Indikativ. no pienso que und no creo que + Subjuntivo.' },
    { type: 'cloze', q: 'Es verdad que el piso {1} (tener) mucha luz, pero no es verdad que {2} (ser) barato. Y no estoy seguro de que los vecinos {3} (ser) tranquilos.', answer: ['tiene', 'sea', 'sean'], explain: 'es verdad que + Indikativ. no es verdad que und no estoy seguro de que + Subjuntivo.' },
    { type: 'sort', q: 'Ich glaube nicht, dass er heute kommt.', words: ['no', 'creo', 'que', 'venga', 'hoy'], answer: 'No creo que venga hoy|No creo que hoy venga|Hoy no creo que venga', explain: 'no steht vor creo, deshalb folgt der Subjuntivo venga.' },
    { type: 'sort', q: 'Ich glaube, sie sind nicht zu Hause.', words: ['creo', 'que', 'no', 'están', 'en casa'], answer: 'Creo que no están en casa', explain: 'están ist Indikativ, also muss die Meinung bejaht sein: Das no gehört in den Nebensatz.' },
    { type: 'error', q: 'No creo que Pedro tiene tiempo esta semana.', bad: 'tiene', answer: 'tenga', explain: 'no creo que + Subjuntivo: tenga. Im Deutschen ändert sich das Verb nicht, im Spanischen schon.' },
    { type: 'error', q: 'Creo que mi hermano esté en la biblioteca.', bad: 'esté', answer: 'está', explain: 'Bejahte Meinung: creo que + Indikativ, está.' },
    { type: 'error', q: 'No es verdad que los gatos son antipáticos.', bad: 'son', answer: 'sean', explain: 'no es verdad que + Subjuntivo: sean.' },
    { type: 'transform', instr: 'Verneine die Meinung: Beginne mit «No creo que».', q: 'Creo que Luis dice la verdad.', answer: 'No creo que Luis diga la verdad', explain: 'creo que + Indikativ (dice) wird zu no creo que + Subjuntivo (diga).' },
    { type: 'transform', instr: 'Mach aus der verneinten Meinung eine bejahte: Beginne mit «Pienso que».', q: 'No pienso que sea una buena idea.', answer: 'Pienso que es una buena idea', explain: 'Ohne no ist die Meinung bejaht: Indikativ, es.' },
    { type: 'transform', instr: 'Beginne mit «No estoy seguro de que».', q: 'Estoy seguro de que el museo abre los lunes.', answer: 'No estoy seguro de que el museo abra los lunes', explain: 'no estoy seguro de que + Subjuntivo. abrir (-ir) bekommt a: abra.' },
    { type: 'translate', q: 'Ich glaube, dass du recht hast.', answer: 'Creo que tienes razón|Yo creo que tienes razón|Pienso que tienes razón|Creo que tú tienes razón|Yo pienso que tienes razón', explain: 'Bejahte Meinung: creo que + Indikativ. recht haben = tener razón.' },
    { type: 'translate', q: 'Ich glaube nicht, dass es morgen regnet.', answer: 'No creo que llueva mañana|No creo que mañana llueva|Yo no creo que llueva mañana|No creo que vaya a llover mañana|No creo que mañana vaya a llover|No pienso que llueva mañana', explain: 'no creo que + Subjuntivo: llueva.' },
    { type: 'translate', q: 'Ich glaube, er kommt nicht.', answer: 'Creo que no viene|Creo que no vendrá|Creo que no va a venir|Yo creo que no viene|Yo creo que no vendrá|Yo creo que no va a venir|Creo que él no viene|Creo que él no vendrá|Pienso que no viene|Pienso que no vendrá', explain: 'Das «nicht» steht im Nebensatz. Die Meinung ist bejaht: creo que + Indikativ. que darf nicht fehlen.' },
    { type: 'translate', q: 'Es stimmt nicht, dass ich immer zu spät komme.', answer: 'No es verdad que siempre llegue tarde|No es verdad que llegue siempre tarde|No es cierto que siempre llegue tarde|No es cierto que llegue siempre tarde|No es verdad que yo siempre llegue tarde|No es verdad que yo llegue siempre tarde|No es verdad que siempre llegue demasiado tarde|No es verdad que siempre venga tarde', explain: 'no es verdad que + Subjuntivo: llegue (gu vor e).' },
  ],
},
{
  id: 'b1_subj_probabilidad',
  name: 'Suposición y probabilidad',
  de: 'Vermutung und Wahrscheinlichkeit',
  desc: 'a lo mejor viene · quizás venga · puede que venga · estará en casa',
  area: 'modo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Im Deutschen reicht ein Wort: «vielleicht». Das Spanische hat ein ganzes Sortiment, und jeder Ausdruck hat seinen eigenen Modus. Das musst du pro Ausdruck lernen. Es lohnt sich, denn Muttersprachler benutzen alle davon jeden Tag.</p>
<h3>1. Welcher Ausdruck, welcher Modus?</h3>
<table>
<thead><tr><th>Ausdruck</th><th>Modus</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>a lo mejor</b> (vielleicht)</td><td rowspan="3">immer Indikativ</td><td>A lo mejor <b>viene</b> mañana.</td></tr>
<tr><td><b>seguramente</b> (wahrscheinlich)</td><td>Seguramente <b>está</b> en casa.</td></tr>
<tr><td><b>igual</b> (vielleicht, umgangssprachlich)</td><td>Igual <b>llegamos</b> tarde.</td></tr>
<tr><td><b>quizá(s), tal vez</b> (vielleicht)</td><td rowspan="2">beides möglich</td><td>Quizás <b>viene / venga</b> mañana.</td></tr>
<tr><td><b>probablemente</b> (wahrscheinlich)</td><td>Probablemente <b>llega / llegue</b> tarde.</td></tr>
<tr><td><b>puede (ser) que</b> (es kann sein, dass)</td><td rowspan="2">immer Subjuntivo</td><td>Puede que <b>venga</b> mañana.</td></tr>
<tr><td><b>es posible / es probable que</b></td><td>Es posible que <b>llueva</b>.</td></tr>
</tbody>
</table>
<ul>
<li>Bei <span class="es">quizás</span> und <span class="es">tal vez</span> klingt der Subjuntivo etwas unsicherer als der Indikativ. Beides ist richtig.</li>
<li><span class="es">Puede que</span> ist unveränderlich: <span class="es">Puede que vengan</span> (nie <span class="es">pueden que</span>).</li>
<li>Alle Ausdrücke mit <b>que</b> in dieser Liste verlangen den Subjuntivo.</li>
<li>Steht <span class="es">quizás</span> oder <span class="es">tal vez</span> erst <b>nach</b> dem Verb, bleibt es beim Indikativ: <span class="es">Viene mañana, quizás.</span></li>
<li>Es geht auch um die Vergangenheit: <span class="es">A lo mejor <b>perdió</b> el tren.</span> (Vielleicht hat er den Zug verpasst.)</li>
</ul>
<h3>2. Vermutung ohne Extra-Wort: das Futuro</h3>
<p>Du kennst es schon: Das Futuro kann eine Vermutung über <b>jetzt</b> ausdrücken.</p>
<div class="ex">—¿Dónde está Carmen? —No sé, <b>estará</b> en el trabajo. — Sie wird wohl bei der Arbeit sein.<br>¿Cuántos años <b>tendrá</b>? — Wie alt mag er wohl sein?</div>
<h3>3. Von sicher bis unsicher</h3>
<div class="ex">Está en casa. (ich weiß es)<br>Seguramente está en casa. · Estará en casa. (ich nehme es stark an)<br>A lo mejor está en casa. · Quizás esté en casa. (vielleicht)<br>Puede que esté en casa. (kann sein, kann auch nicht sein)</div>
<div class="de"><b>Anders als im Deutschen:</b> Achtung, falscher Freund! <span class="es">Seguramente</span> heißt <b>nicht</b> «sicher», sondern «wahrscheinlich, vermutlich». Wenn du wirklich sicher bist, sag <span class="es">seguro que</span> oder <span class="es">estoy seguro de que</span>. Außerdem: Im Deutschen ändert «vielleicht» nichts am Verb. Im Spanischen entscheidet der Ausdruck über den Modus: <span class="es">A lo mejor <b>viene</b></span>, aber <span class="es">Puede que <b>venga</b></span>.</div>
<div class="tip"><b>Tipp:</b> Wenn du unsicher bist, nimm <span class="es">a lo mejor</span> + Indikativ. Das ist im gesprochenen Spanisch sehr häufig und immer richtig.</div>
`,
  items: [
    { type: 'mc', q: 'A lo mejor ___ a verte el domingo.', choices: ['vamos', 'vayamos', 'ir'], correct: 0, explain: 'a lo mejor steht immer mit Indikativ, auch wenn es «vielleicht» bedeutet.' },
    { type: 'mc', q: 'Puede que Laura ___ enfadada conmigo.', choices: ['está', 'estará', 'esté'], correct: 2, explain: 'puede que + Subjuntivo: esté.' },
    { type: 'mc', q: 'Es posible que mañana ___.', choices: ['nieve', 'nieva', 'nevará'], correct: 0, explain: 'es posible que + Subjuntivo, auch wenn es um morgen geht. nevar (e → ie): nieve.' },
    { type: 'mc', q: 'Was bedeutet «Seguramente viene mañana»?', choices: ['Er kommt ganz sicher morgen.', 'Er kommt wahrscheinlich morgen.', 'Er kommt auf keinen Fall morgen.'], correct: 1, tag: 'lexico', explain: 'seguramente ist ein falscher Freund: Es heißt «wahrscheinlich», nicht «sicher».' },
    { type: 'mc', q: 'Nach welchem Ausdruck sind Indikativ und Subjuntivo beide richtig?', choices: ['a lo mejor', 'puede que', 'quizás'], correct: 2, explain: 'quizás (wie tal vez) erlaubt beide Modi. a lo mejor: nur Indikativ. puede que: nur Subjuntivo.' },
    { type: 'mc', q: '—¿Por qué no ha venido Raúl?\n—No sé, ___ enfermo.', choices: ['estará', 'esté', 'estar'], correct: 0, explain: 'Vermutung über jetzt ohne Extra-Wort: Futuro. Der Subjuntivo braucht einen Auslöser wie puede que.' },
    { type: 'bucket', q: 'Welcher Modus folgt auf den Ausdruck?', buckets: ['nur Indicativo', 'nur Subjuntivo', 'beides möglich'], entries: [['a lo mejor', 0], ['puede que', 1], ['tal vez', 2], ['es probable que', 1], ['seguramente', 0], ['quizás', 2]], explain: 'a lo mejor, seguramente: Indikativ. puede que, es probable que: Subjuntivo. quizás, tal vez: beides.' },
    { type: 'bucket', q: 'Weiß der Sprecher es oder vermutet er nur?', buckets: ['Er weiß es', 'Er vermutet es'], entries: [['Son las tres.', 0], ['Serán las tres.', 1], ['Tendrá veinte años.', 1], ['Está en una reunión.', 0], ['Quizás esté en una reunión.', 1], ['Vive en Bilbao.', 0]], explain: 'Presente = Tatsache. Futuro (serán, tendrá) oder quizás + Subjuntivo = Vermutung.' },
    { type: 'fill', q: 'Puede que (nosotros) ___ tarde; hay mucho tráfico. (llegar)', answer: 'lleguemos', explain: 'puede que + Subjuntivo. llegar schreibt vor e gu: lleguemos.' },
    { type: 'fill', q: 'A lo mejor Marta no ___ tu número de teléfono. (tener)', answer: 'tiene', explain: 'a lo mejor + Indikativ: tiene.' },
    { type: 'fill', q: 'Es probable que el vuelo ___ con retraso. (salir)', answer: 'salga', explain: 'es probable que + Subjuntivo. salgo → salga.' },
    { type: 'fill', q: 'Es posible que (ellos) no ___ nada todavía. (saber)', answer: 'sepan', explain: 'es posible que + Subjuntivo. saber ist unregelmäßig: sepan.' },
    { type: 'fill', q: 'Quizás mañana (nosotros) ___ más tiempo para hablar. (tener)', answer: 'tengamos|tenemos|tendremos', explain: 'Nach quizás sind Subjuntivo (tengamos) und Indikativ (tenemos, tendremos) richtig. Der Subjuntivo klingt etwas unsicherer.' },
    { type: 'fill', q: '—¿Cuántos años tiene tu profesor?\n—No lo sé exactamente, ___ unos cincuenta. (tener)', answer: 'tendrá', explain: 'Vermutung über jetzt: Futuro. tendrá unos cincuenta = er wird wohl etwa fünfzig sein.' },
    { type: 'cloze', q: '—Pablo no contesta al teléfono.\n—A lo mejor {1} (estar) en clase. O puede que no {2} (oír) el móvil.\n—También es posible que {3} (tener) el móvil sin batería.', answer: ['está', 'oiga', 'tenga'], explain: 'a lo mejor + Indikativ. puede que und es posible que + Subjuntivo (oigo → oiga, tengo → tenga).' },
    { type: 'cloze', q: '—¿Vais a venir el sábado?\n—Yo, seguro. Pero es probable que Ana {1} (tener) que trabajar, y puede que mis padres {2} (venir) a visitarnos. A lo mejor {3} (nosotros, llegar) un poco más tarde.', answer: ['tenga', 'vengan', 'llegamos'], explain: 'es probable que und puede que + Subjuntivo. a lo mejor + Indikativ.' },
    { type: 'cloze', q: '—¿De quién es este paraguas?\n—Ni idea. Es posible que {1} (ser) de Luis; igual lo {2} (él, olvidar) aquí ayer.', answer: ['sea', 'olvidó'], explain: 'es posible que + Subjuntivo. igual (umgangssprachlich «vielleicht») + Indikativ, hier Indefinido wegen ayer.' },
    { type: 'sort', q: 'Vielleicht kommen wir morgen.', words: ['a lo mejor', 'venimos', 'mañana'], answer: 'A lo mejor venimos mañana|A lo mejor mañana venimos|Mañana a lo mejor venimos', explain: 'a lo mejor + Indikativ: venimos.' },
    { type: 'sort', q: 'Es kann sein, dass er es nicht weiß.', words: ['puede', 'que', 'no', 'lo', 'sepa'], answer: 'Puede que no lo sepa', explain: 'puede que + Subjuntivo. no und lo stehen vor dem Verb.' },
    { type: 'error', q: 'A lo mejor vayamos al cine esta noche.', bad: 'vayamos', answer: 'vamos', explain: 'a lo mejor steht nie mit Subjuntivo: vamos.' },
    { type: 'error', q: 'Es posible que Juan está en una reunión.', bad: 'está', answer: 'esté', explain: 'es posible que + Subjuntivo: esté.' },
    { type: 'error', q: 'Pueden que mis padres vengan en Navidad.', bad: 'Pueden', answer: 'Puede', explain: 'puede que ist unveränderlich. Es richtet sich nicht nach dem Subjekt des Nebensatzes.' },
    { type: 'transform', instr: 'Ersetze «A lo mejor» durch «Puede que» und passe das Verb an.', q: 'A lo mejor Carmen está cansada.', answer: 'Puede que Carmen esté cansada', explain: 'a lo mejor + Indikativ (está), puede que + Subjuntivo (esté).' },
    { type: 'transform', instr: 'Ersetze «Es posible que» durch «A lo mejor» und passe das Verb an.', q: 'Es posible que tengan hambre.', answer: 'A lo mejor tienen hambre', explain: 'a lo mejor verlangt den Indikativ: tienen.' },
    { type: 'transform', instr: 'Drücke die Vermutung nur mit dem Futuro aus (ohne «probablemente»).', q: 'Probablemente son las diez.', answer: 'Serán las diez', explain: 'Das Futuro allein drückt die Vermutung aus: Serán las diez = Es wird wohl zehn Uhr sein.' },
    { type: 'translate', q: 'Vielleicht hat er keine Zeit. (mit «a lo mejor»)', answer: 'A lo mejor no tiene tiempo|A lo mejor él no tiene tiempo', explain: 'a lo mejor + Indikativ: tiene.' },
    { type: 'translate', q: 'Es kann sein, dass es morgen regnet.', answer: 'Puede que llueva mañana|Puede que mañana llueva|Puede ser que llueva mañana|Puede ser que mañana llueva|Es posible que llueva mañana|Es posible que mañana llueva', explain: '«es kann sein, dass» = puede (ser) que + Subjuntivo: llueva.' },
    { type: 'translate', q: 'Es ist wahrscheinlich, dass sie spät kommen.', answer: 'Es probable que lleguen tarde|Es probable que vengan tarde|Es probable que ellos lleguen tarde|Es probable que ellas lleguen tarde', explain: 'es probable que + Subjuntivo: lleguen.' },
    { type: 'translate', q: 'Sie wird wohl im Büro sein. (Ana; Vermutung mit dem Futuro)', answer: 'Estará en la oficina|Estará en el despacho|Ella estará en la oficina|Ana estará en la oficina', explain: 'Vermutung über jetzt: Futuro von estar. «wohl» wird nicht übersetzt.' },
  ],
},
]);
