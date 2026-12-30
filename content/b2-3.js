/* B2 — Teil 3: Passiv, se, Verbgefüge, Imperativ mit Pronomen, infinite Formen, Präpositionen, Diskursmarker, Wortstellung und lo. */
AK.add('B2', [
{
  id: 'b2_pasiva',
  name: 'La voz pasiva y sus alternativas',
  de: 'Passiv: alle Wege',
  desc: 'fue construido, está construido, se construyó – und warum Spanier lieber aktiv sprechen',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Im Deutschen ist das Passiv überall: «Das Haus wurde 1920 gebaut», «Hier wird Spanisch gesprochen». Das Spanische hat dafür nicht eine, sondern mehrere Lösungen. Die wörtliche Übersetzung mit <span class="es">ser</span> ist im Alltag die seltenste. Auf B2 solltest du alle Wege kennen und den passenden wählen.</p>
<h3>1. Vorgangspassiv: ser + Partizip (+ por)</h3>
<p>Das Partizip richtet sich in Geschlecht und Zahl nach dem Subjekt. Wer es getan hat, steht mit <b>por</b>.</p>
<table>
<thead><tr><th>Aktiv</th><th>Passiv</th></tr></thead>
<tbody>
<tr><td>Cervantes escribió la novela.</td><td>La novela <b>fue escrita por</b> Cervantes.</td></tr>
<tr><td>La policía detuvo a los ladrones.</td><td>Los ladrones <b>fueron detenidos por</b> la policía.</td></tr>
</tbody>
</table>
<p>Diese Form findest du in Zeitungen, Geschichtsbüchern und formellen Texten. Im Gespräch klingt sie steif.</p>
<h3>2. Zustandspassiv: estar + Partizip</h3>
<p><span class="es">ser</span> beschreibt die <b>Handlung</b>, <span class="es">estar</span> das <b>Ergebnis</b> danach.</p>
<div class="ex">La puerta <b>fue abierta</b> a las ocho. — Die Tür wurde um acht geöffnet.<br>La puerta <b>está abierta</b>. — Die Tür ist offen.</div>
<h3>3. Pasiva refleja: se + Verb</h3>
<p>Das ist das normale Passiv im Alltag, wenn es um <b>Sachen</b> geht und der Handelnde unwichtig ist. Das Verb richtet sich nach der Sache: Einzahl oder Mehrzahl. Ein Handelnder mit <span class="es">por</span> wird hier nicht genannt.</p>
<div class="ex"><b>Se vende</b> piso. — Wohnung zu verkaufen.<br><b>Se venden</b> pisos. — Wohnungen zu verkaufen.<br>El museo <b>se inauguró</b> en 1990. — Das Museum wurde 1990 eröffnet.</div>
<h3>4. So sagen es Spanier im Gespräch</h3>
<ul>
<li><b>Aktivsatz mit Objekt vorn</b> und Pronomen: <span class="es">La casa <b>la</b> construyó mi abuelo.</span> (Das Haus wurde von meinem Großvater gebaut.)</li>
<li><b>3. Person Plural</b> ohne Subjekt, vor allem wenn eine Person betroffen ist: <span class="es">Me <b>han robado</b> el móvil.</span> (Mir wurde das Handy gestohlen.) <span class="es"><b>Dicen</b> que va a llover.</span> (Es wird gesagt, dass …)</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> «werden» + Partizip ist nicht automatisch <span class="es">ser</span> + Partizip. «Das Auto wurde verkauft» heißt meist <span class="es">Se vendió el coche</span>. «Von» ist im Passiv immer <span class="es">por</span>, nie <span class="es">de</span>: <span class="es">pintado <b>por</b> Goya</span>. Und Sätze wie «Mir wurde gesagt» oder «Mir wurde geholfen» kannst du gar nicht wörtlich bilden: <span class="es">Me dijeron</span>, <span class="es">Me ayudaron</span> – nie <span class="es">Fui dicho</span>.</div>
<div class="tip"><b>Tipp:</b> Vier Fragen helfen. Formeller Text mit Handelndem? <span class="es">ser … por</span>. Sache ohne Handelnden? <span class="es">se</span>. Person betroffen? 3. Person Plural. Ergebnis, Zustand? <span class="es">estar</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Esta novela ___ por una autora chilena en 1982.', choices: ['fue escrita', 'fue escrito', 'estuvo escrita', 'se escribió'], correct: 0, explain: 'Vorgang mit genanntem Handelnden (por …): ser + Partizip. Das Partizip richtet sich nach la novela: escrita. Die pasiva refleja steht ohne por.' },
    { type: 'mc', q: 'Cuando llegamos, la tienda ya ___ cerrada.', choices: ['era', 'estaba', 'fue', 'se'], correct: 1, explain: 'Hier geht es um den Zustand (der Laden war zu), nicht um die Handlung des Schließens: estar + Partizip.' },
    { type: 'mc', q: 'Schild im Fenster einer Agentur: «___ pisos en el centro.»', choices: ['Se alquila', 'Alquilan se', 'Se alquilan', 'Son alquilando'], correct: 2, explain: 'Pasiva refleja: Das Verb richtet sich nach der Sache. pisos ist Mehrzahl, also se alquilan.' },
    { type: 'mc', q: 'El puente fue diseñado ___ un ingeniero alemán.', choices: ['de', 'desde', 'con', 'por'], correct: 3, explain: 'Der Handelnde im Passiv steht immer mit por. Deutsch «von» ist hier nie de.' },
    { type: 'mc', q: 'Wie sagt man im Gespräch am natürlichsten «Das Haus wurde von meinem Großvater gebaut»?', choices: ['La casa la construyó mi abuelo.', 'La casa construyó mi abuelo.', 'La casa se construyó por mi abuelo.', 'La casa fue construido de mi abuelo.'], correct: 0, explain: 'Im Gespräch bleibt der Satz aktiv: Objekt nach vorn und mit la wieder aufnehmen. Ohne la fehlt das Pronomen, se steht nicht mit por, und im ser-Passiv hieße es construida por.' },
    { type: 'mc', q: '«La cena está servida» bedeutet:', choices: ['Das Essen wird gerade aufgetragen.', 'Das Essen steht fertig auf dem Tisch.', 'Jemand hat sich das Essen genommen.'], correct: 1, explain: 'estar + Partizip beschreibt das Ergebnis: Das Auftragen ist vorbei, das Essen steht da.' },
    { type: 'bucket', q: 'Handlung oder Ergebnis?', buckets: ['Handlung (ser)', 'Ergebnis (estar)'], entries: [['La puerta fue abierta a las ocho.', 0], ['La puerta está abierta.', 1], ['El problema ya está resuelto.', 1], ['El ladrón fue detenido anoche.', 0], ['Las entradas están agotadas.', 1], ['La ley fue aprobada ayer.', 0]], explain: 'ser + Partizip erzählt, was getan wurde. estar + Partizip beschreibt, wie etwas danach ist.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['Se habla alemán.', 'Hier wird Deutsch gesprochen.'], ['Se venden pisos.', 'Wohnungen zu verkaufen.'], ['El museo se inauguró en 1990.', 'Das Museum wurde 1990 eröffnet.'], ['El museo está abierto.', 'Das Museum ist geöffnet.'], ['Me han robado el móvil.', 'Mir wurde das Handy gestohlen.']], explain: 'Für das deutsche Passiv gibt es mehrere Wege: se + Verb bei Sachen, estar für das Ergebnis, 3. Person Plural, wenn eine Person betroffen ist.' },
    { type: 'fill', q: 'Las cartas fueron ___ por la secretaria. (escribir)', answer: 'escritas', explain: 'Im ser-Passiv richtet sich das Partizip nach dem Subjekt: las cartas ist weiblich Mehrzahl, also escritas.' },
    { type: 'fill', q: 'Los heridos fueron ___ al hospital en helicóptero. (trasladar)', answer: 'trasladados', explain: 'los heridos ist männlich Mehrzahl, das Partizip also trasladados.' },
    { type: 'fill', q: 'En España ___ cena bastante tarde, a las nueve o a las diez.', answer: 'se', explain: 'Für «man» oder ein Passiv ohne Handelnden nimmt das Spanische se + Verb in der 3. Person.' },
    { type: 'fill', q: 'En este restaurante se ___ unas paellas excelentes: tienes que probarlas. (hacer)', answer: 'hacen', explain: 'Pasiva refleja: Das Verb richtet sich nach unas paellas (Mehrzahl), also se hacen.' },
    { type: 'fill', q: 'El edificio ___ destruido por un incendio en 1985.', answer: 'fue|quedó|resultó', explain: 'Ein einmaliger Vorgang mit Ursache (por un incendio) und Datum: ser im Indefinido + Partizip.' },
    { type: 'fill', q: 'Hoy no podemos entrar: los lunes el museo ___ cerrado.', answer: 'está|permanece', explain: 'Gemeint ist der Zustand (ist geschlossen), nicht die Handlung: estar + Partizip.' },
    { type: 'cloze', q: '—¿Quién pintó este cuadro?\n—{1} pintado {2} Goya en 1814.', answer: ['Fue', 'por'], explain: 'Vorgangspassiv: ser + Partizip, der Handelnde steht mit por.' },
    { type: 'cloze', q: 'La casa {1} construida en 1920 por mi bisabuelo. Hoy {2} completamente reformada y en ella se {3} (alquilar) habitaciones a estudiantes.', answer: ['fue', 'está', 'alquilan'], explain: 'Der Bau ist eine Handlung (fue construida), der heutige Zustand steht mit estar, und für «werden vermietet» nimmt man se + Verb in der Mehrzahl.' },
    { type: 'cloze', q: 'Anoche {1} (robar, 3.ª persona del plural) un banco en el centro. Esta mañana dos personas {2} (ser) detenidas por la policía, pero el dinero todavía no se {3} (encontrar).', answer: ['robaron', 'han sido|fueron', 'ha encontrado'], explain: 'Unbekannte Täter: 3. Person Plural (robaron). Zeitungsstil mit Handelndem: han sido detenidas por. Sache ohne Handelnden: no se ha encontrado.' },
    { type: 'sort', q: 'Dieses Buch ist in vierzig Sprachen übersetzt worden.', words: ['este libro', 'se', 'ha traducido', 'a', 'cuarenta', 'idiomas'], answer: 'Este libro se ha traducido a cuarenta idiomas|Se ha traducido este libro a cuarenta idiomas', explain: 'Pasiva refleja: se steht direkt vor dem konjugierten Verb. Kein Handelnder wird genannt.' },
    { type: 'sort', q: 'Die Torte hat meine Schwester gemacht. (Betonung auf der Torte)', words: ['la tarta', 'la', 'hizo', 'mi hermana'], answer: 'La tarta la hizo mi hermana', explain: 'Statt Passiv: Das Objekt steht vorn und wird mit dem Pronomen la wieder aufgenommen. Das Subjekt rückt ans Ende.' },
    { type: 'error', q: 'La novela fue escrito por una autora mexicana.', bad: 'escrito', answer: 'escrita', explain: 'Im Passiv mit ser wird das Partizip angeglichen: la novela – escrita.' },
    { type: 'error', q: 'El Guernica fue pintado de Picasso en 1937.', bad: 'de', answer: 'por', explain: 'Deutsch «von Picasso gemalt» ist im Passiv immer por, nicht de.' },
    { type: 'error', q: 'Cuando llegué a casa, la cena ya era preparada.', bad: 'era', answer: 'estaba', explain: 'Das Essen war schon fertig: Das ist ein Ergebnis, also estar + Partizip.' },
    { type: 'transform', instr: 'Forme ins Passiv mit ser um.', q: 'Un arquitecto famoso diseñó el museo.', answer: 'El museo fue diseñado por un arquitecto famoso', explain: 'Das Objekt wird Subjekt, das Verb wird zu ser + Partizip (angeglichen), der Handelnde steht mit por.' },
    { type: 'transform', instr: 'Forme in die pasiva refleja (mit se) um. Lass den Handelnden weg.', q: 'Los vecinos construyeron las casas en 1950.', answer: 'Las casas se construyeron en 1950|Se construyeron las casas en 1950|En 1950 se construyeron las casas', explain: 'se + Verb in der 3. Person; das Verb richtet sich nach las casas, also construyeron.' },
    { type: 'transform', instr: 'Mach daraus einen Aktivsatz: Objekt nach vorn, mit Pronomen wieder aufnehmen.', q: 'El coche fue reparado por mi hermano.', answer: 'El coche lo reparó mi hermano|El coche lo ha reparado mi hermano', explain: 'So klingt es im Gespräch: El coche steht vorn, lo nimmt es wieder auf, der Handelnde steht als Subjekt am Ende.' },
    { type: 'translate', q: 'Das Buch wurde 1967 veröffentlicht.', hint: 'veröffentlichen = publicar', answer: 'El libro se publicó en 1967|El libro fue publicado en 1967|En 1967 se publicó el libro|Se publicó el libro en 1967|El libro se publicó en el año 1967|El libro fue publicado en el año 1967', explain: 'Sache ohne Handelnden: am natürlichsten mit se. Das ser-Passiv ist auch richtig, aber formeller.' },
    { type: 'translate', q: 'Hier wird kein Englisch gesprochen.', answer: 'Aquí no se habla inglés|No se habla inglés aquí|Acá no se habla inglés', explain: 'Deutsches «wird gesprochen» ohne Handelnden ist se + Verb. no steht vor se.' },
    { type: 'translate', q: 'Das Fenster ist kaputt.', answer: 'La ventana está rota', explain: 'Ein Zustand: estar + Partizip. romper hat das unregelmäßige Partizip roto, hier angeglichen: rota.' },
    { type: 'translate', q: 'Mir wurde das Fahrrad gestohlen.', hint: 'stehlen = robar', answer: 'Me han robado la bicicleta|Me robaron la bicicleta|Me han robado la bici|Me robaron la bici|A mí me han robado la bicicleta|A mí me robaron la bicicleta', explain: 'Ist eine Person betroffen, nimmt das Spanische die 3. Person Plural ohne Subjekt. Ein Passiv wie «Fui robado la bicicleta» gibt es nicht.' },
    { type: 'translate', q: 'Diese Brücke wurde von den Römern gebaut.', hint: 'Brücke = el puente', answer: 'Este puente fue construido por los romanos|Este puente lo construyeron los romanos|Los romanos construyeron este puente|Este puente lo construyeron los romanos|Este puente fue edificado por los romanos', explain: 'Mit genanntem Handelnden: ser + Partizip + por. Im Gespräch auch aktiv: Este puente lo construyeron los romanos.' },
  ],
},
{
  id: 'b2_valores_se',
  name: 'Los valores de se',
  de: 'Die vielen Gesichter von se',
  desc: 'se lava, se lo dio, se vive bien, se me cayó, se comió – ein Wort, sieben Aufgaben',
  area: 'pronombres',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Kaum ein Wort ist im Spanischen so fleißig wie <span class="es">se</span>. Es kann «sich» heißen, «man», «ihm» – oder es zeigt, dass etwas aus Versehen passiert ist. Wenn du erkennst, welches <span class="es">se</span> vor dir steht, verstehst du Texte genauer und klingst selbst viel natürlicher.</p>
<h3>Die Übersicht</h3>
<table>
<thead><tr><th>Aufgabe</th><th>Beispiel</th><th>Deutsch</th></tr></thead>
<tbody>
<tr><td>reflexiv</td><td>Ana <b>se</b> lava.</td><td>Ana wäscht sich.</td></tr>
<tr><td>gegenseitig</td><td>Ana y Luis <b>se</b> quieren.</td><td>… lieben sich (einander).</td></tr>
<tr><td>Ersatz für le/les</td><td><b>Se</b> lo dio.</td><td>Er gab es ihm/ihr/ihnen.</td></tr>
<tr><td>unpersönlich</td><td>Aquí <b>se</b> vive bien.</td><td>Hier lebt man gut.</td></tr>
<tr><td>Passiv</td><td><b>Se</b> venden pisos.</td><td>Wohnungen werden verkauft.</td></tr>
<tr><td>ungewollt</td><td><b>Se</b> me cayó el vaso.</td><td>Mir ist das Glas heruntergefallen.</td></tr>
<tr><td>verstärkend</td><td><b>Se</b> comió toda la pizza.</td><td>Er hat die ganze Pizza aufgegessen.</td></tr>
</tbody>
</table>
<p>Bei «gegenseitig» kannst du zur Klarheit <span class="es">el uno al otro</span> ergänzen: <span class="es">Se ayudan el uno al otro.</span></p>
<h3>Ungewollt: se + me/te/le/nos/os/les + Verb</h3>
<p>Mit dieser Bauform sagst du, dass etwas <b>ohne Absicht</b> passiert ist. Die Sache ist das Subjekt, deshalb richtet sich das Verb nach ihr. Die betroffene Person steht als Pronomen dazwischen.</p>
<div class="ex">Se <b>me</b> olvidó la cartera. — Ich habe das Portemonnaie vergessen.<br>Se <b>nos</b> olvidaron las llaves. — Wir haben die Schlüssel vergessen.<br>A Juan se <b>le</b> rompió el móvil. — Juan ist das Handy kaputtgegangen.</div>
<h3>Verstärkend: etwas ganz und gar tun</h3>
<p>Bei Verben wie <span class="es">comer, beber, leer, saber</span> betont <span class="es">se</span>, dass eine bestimmte Menge <b>vollständig</b> erledigt wird: <span class="es">Me leí el libro en un día. Se sabe la lección de memoria.</span> Das geht nur mit einer genauen Menge: <span class="es">Se bebió <b>dos</b> cafés</span>, aber <span class="es">Bebe café</span>.</p>
<h3>Mit se ändert sich die Bedeutung</h3>
<table>
<thead><tr><th>ohne se</th><th>mit se</th></tr></thead>
<tbody>
<tr><td>ir – (irgendwohin) gehen</td><td>irse – weggehen</td></tr>
<tr><td>dormir – schlafen</td><td>dormirse – einschlafen</td></tr>
<tr><td>quedar – sich verabreden</td><td>quedarse – bleiben</td></tr>
<tr><td>acordar – vereinbaren</td><td>acordarse de – sich erinnern an</td></tr>
<tr><td>parecer – scheinen</td><td>parecerse a – ähneln</td></tr>
</tbody>
</table>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen bist du das Subjekt: «Ich habe die Schlüssel vergessen», «Ich habe das Glas fallen lassen». Im Spanischen ist bei einem Versehen die Sache das Subjekt: <span class="es">Se me olvidaron las llaves.</span> Achte deshalb auf die Mehrzahl beim Verb. Und zwei Pronomen mit l hintereinander gibt es nicht: «Ich gebe es ihm» ist <span class="es"><b>Se</b> lo doy</span>, nie <span class="es">Le lo doy</span>.</div>
<div class="tip"><b>Tipp:</b> Die Reihenfolge ist fest: <span class="es">se</span> steht immer ganz vorn, dann <span class="es">me/te/le/nos/os/les</span>, dann das Verb.</div>
`,
  items: [
    { type: 'mc', q: 'Se me ___ las llaves en casa y ahora no puedo entrar.', choices: ['olvidaron', 'olvidó', 'olvidé', 'olvidamos'], correct: 0, explain: 'Bei einem Versehen ist die Sache das Subjekt: las llaves ist Mehrzahl, also olvidaron.' },
    { type: 'mc', q: 'Welche Aufgabe hat se in «El libro se lo di ayer a Marta»?', choices: ['Es heißt «sich».', 'Es ersetzt le.', 'Es heißt «man».', 'Es zeigt ein Versehen.'], correct: 1, explain: 'Vor lo/la/los/las wird le oder les zu se: le + lo = se lo. Gemeint ist Marta.' },
    { type: 'mc', q: 'La película era tan aburrida que ___ a los diez minutos.', choices: ['dormí', 'durmí', 'me dormí', 'me dormía'], correct: 2, explain: 'dormirse heißt einschlafen. Ein einmaliger Moment in der Vergangenheit steht im Indefinido: me dormí.' },
    { type: 'mc', q: 'Ana y Luis ___ mucho: se llaman todos los días.', choices: ['quieren', 'se quiere', 'les quieren', 'se quieren'], correct: 3, explain: 'Gegenseitig: se + Verb in der Mehrzahl, se quieren = sie lieben einander.' },
    { type: 'mc', q: '¡Qué hambre tenía Pablo! ___ toda la pizza él solo.', choices: ['Se comió', 'Comió se', 'Le comió', 'Se comieron'], correct: 0, explain: 'comerse betont, dass eine bestimmte Menge ganz aufgegessen wird. Pablo ist Einzahl: se comió.' },
    { type: 'mc', q: 'A mi abuela ___ rompieron las gafas ayer.', choices: ['le se', 'se le', 'se la', 'se les'], correct: 1, explain: 'Versehen: se steht zuerst, dann das Pronomen der betroffenen Person. A mi abuela ist eine Person, also le.' },
    { type: 'mc', q: '—¿Ya ___? —Sí, lo siento, mañana madrugo. ¡Adiós!', choices: ['vas', 'te ves', 'te vas', 'ir'], correct: 2, explain: 'irse heißt weggehen, ohne dass ein Ziel genannt wird. ir braucht ein Ziel: vas a casa.' },
    { type: 'bucket', q: 'Welches se ist das?', buckets: ['sich / einander', 'man / Passiv', 'Versehen'], entries: [['Se ducha por la mañana.', 0], ['Se venden coches usados.', 1], ['Se me ha roto el móvil.', 2], ['En este pueblo se vive bien.', 1], ['Se escriben cada semana.', 0], ['Se nos acabó la leche.', 2]], explain: 'Reflexiv und gegenseitig: Das Subjekt handelt an sich oder aneinander. Unpersönlich und Passiv: kein Handelnder. Versehen: se + me/nos/le … + Verb.' },
    { type: 'pairs', q: 'Mit oder ohne se? Ordne die Bedeutung zu.', pairs: [['quedar con alguien', 'sich verabreden'], ['quedarse en casa', 'zu Hause bleiben'], ['acordar algo', 'etwas vereinbaren'], ['acordarse de algo', 'sich an etwas erinnern'], ['parecerse a alguien', 'jemandem ähneln']], explain: 'Einige Verben ändern mit dem Pronomen ihre Bedeutung: quedar/quedarse, acordar/acordarse, parecer/parecerse.' },
    { type: 'fill', q: 'Perdona, se ___ olvidó tu cumpleaños. Lo siento muchísimo.', answer: 'me|nos', explain: 'Der Sprecher entschuldigt sich selbst: se + me + Verb. Wörtlich: Dein Geburtstag ist mir entfallen.' },
    { type: 'fill', q: '—¿Dónde está tu diccionario? —___ lo presté a Carmen la semana pasada.', answer: 'Se', explain: 'le + lo gibt es nicht. Vor lo wird le zu se: Se lo presté.' },
    { type: 'fill', q: 'Niños, ¿otra vez se ___ han perdido los guantes?', answer: 'os', explain: 'Angesprochen sind die Kinder (vosotros). Das Pronomen der betroffenen Personen ist os: se os han perdido.' },
    { type: 'fill', q: 'Mi hermana ___ parece mucho a mi madre: tienen la misma sonrisa.', answer: 'se', explain: 'ähneln heißt parecerse a. Ohne se würde parecer «scheinen» bedeuten.' },
    { type: 'fill', q: 'Ayer se me ___ dos vasos al suelo. (caer)', answer: 'cayeron', explain: 'Das Subjekt ist dos vasos (Mehrzahl), das Verb steht deshalb in der 3. Person Plural: cayeron.' },
    { type: 'fill', q: '¿Te acuerdas ___ Marta, la chica de Valencia?', answer: 'de', explain: 'acordarse braucht die Präposition de: acordarse de alguien.' },
    { type: 'cloze', q: '—¿Por qué llegas tan tarde?\n—Es que {1} me {2} (estropear) el coche en la autopista.', answer: ['se', 'ha estropeado|estropeó'], explain: 'Ein ungewolltes Ereignis: se + me + Verb. Das Subjekt ist el coche, also 3. Person Singular.' },
    { type: 'cloze', q: 'El domingo {1} (quedar, yo) con Lucía para ir al cine, pero ella {2} (quedarse) en casa porque estaba enferma. Al final {3} (irse, yo) al cine solo.', answer: ['quedé', 'se quedó', 'me fui'], explain: 'quedar con = sich verabreden, quedarse = bleiben, irse = losgehen, weggehen.' },
    { type: 'cloze', q: '—¿Le diste las fotos a tu madre?\n—Sí, {1} {2} di ayer. Y ella {3} las enseñó enseguida a mis tías.', answer: ['se', 'las', 'se'], explain: 'le + las wird zu se las. Auch les (a mis tías) wird vor las zu se: se las enseñó.' },
    { type: 'sort', q: 'Uns ist der Wein ausgegangen.', words: ['se', 'nos', 'ha acabado', 'el vino'], answer: 'Se nos ha acabado el vino|El vino se nos ha acabado', explain: 'Reihenfolge: se, dann das Pronomen der Person (nos), dann das Verb.' },
    { type: 'sort', q: 'Sie hat das ganze Buch in einer Nacht durchgelesen.', words: ['se', 'leyó', 'todo el libro', 'en', 'una noche'], answer: 'Se leyó todo el libro en una noche|En una noche se leyó todo el libro', explain: 'leerse betont, dass das ganze Buch gelesen wurde. se steht vor dem konjugierten Verb.' },
    { type: 'error', q: 'Se me ha caído los papeles al suelo.', bad: 'ha', answer: 'han', explain: 'Das Subjekt ist los papeles (Mehrzahl). Das Verb muss deshalb han caído heißen.' },
    { type: 'error', q: 'Le lo dije ayer, pero no me escuchó.', bad: 'Le', answer: 'Se', explain: 'Vor lo, la, los, las wird le zu se: Se lo dije.' },
    { type: 'error', q: 'A Carlos se lo perdió el pasaporte en el aeropuerto.', bad: 'lo', answer: 'le', explain: 'Die betroffene Person steht als indirektes Pronomen: a Carlos – le. Das Subjekt ist el pasaporte.' },
    { type: 'transform', instr: 'Sag es als Versehen: se + Pronomen + Verb.', q: 'He roto el jarrón.', answer: 'Se me ha roto el jarrón|El jarrón se me ha roto', explain: 'Bei einem Versehen wird die Sache zum Subjekt (el jarrón), die Person steht als Pronomen (me).' },
    { type: 'transform', instr: 'Ersetze «el regalo» und «a mis padres» durch Pronomen.', q: 'Di el regalo a mis padres.', answer: 'Se lo di', explain: 'a mis padres = les, el regalo = lo. Vor lo wird les zu se: Se lo di.' },
    { type: 'transform', instr: 'Sag es als Versehen: se + Pronomen + Verb.', q: 'Olvidamos las entradas en casa.', answer: 'Se nos olvidaron las entradas en casa|Las entradas se nos olvidaron en casa', explain: 'las entradas wird zum Subjekt, das Verb steht in der Mehrzahl: se nos olvidaron.' },
    { type: 'translate', q: 'Mir ist das Handy heruntergefallen.', answer: 'Se me ha caído el móvil|Se me cayó el móvil|El móvil se me ha caído|El móvil se me cayó|Se me ha caído el celular|Se me cayó el celular|Se me ha caído el teléfono|Se me cayó el teléfono', explain: 'Ungewollt: se + me + Verb. Das Handy ist das Subjekt, deshalb 3. Person Singular.' },
    { type: 'translate', q: 'Wir sehen uns jeden Sonntag.', answer: 'Nos vemos todos los domingos|Nos vemos cada domingo|Todos los domingos nos vemos|Cada domingo nos vemos|Nosotros nos vemos todos los domingos|Nosotras nos vemos todos los domingos', explain: 'Gegenseitig in der wir-Form: nos + Verb. In der 3. Person wäre es se ven.' },
    { type: 'translate', q: 'Ich gehe jetzt (weg).', answer: 'Me voy|Me voy ya|Ya me voy|Me voy ahora|Ahora me voy|Yo me voy|Yo ya me voy|Me marcho|Me marcho ya|Ya me marcho', explain: 'Weggehen ohne Ziel ist irse: me voy. Nur voy wäre unvollständig, denn ir braucht ein Ziel.' },
    { type: 'translate', q: 'Er hat die ganze Tortilla aufgegessen.', answer: 'Se ha comido toda la tortilla|Se comió toda la tortilla|Se ha comido la tortilla entera|Se comió la tortilla entera|Él se ha comido toda la tortilla|Él se comió toda la tortilla|Se ha comido entera la tortilla|Se comió entera la tortilla', explain: 'Das deutsche «auf-» in aufessen ist im Spanischen das se in comerse: eine bestimmte Menge ganz essen.' },
  ],
},
{
  id: 'b2_perifrasis',
  name: 'Perífrasis de gerundio y participio',
  de: 'Verbgefüge für Fortgeschrittene',
  desc: 'voy entendiendo, acabó aceptando, llegó a ser, tengo hechos – feine Nuancen mit zwei Verben',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du kennst schon <span class="es">estar + Gerundio</span>, <span class="es">seguir + Gerundio</span> oder <span class="es">volver a + Infinitiv</span>. Auf B2 kommen Verbgefüge dazu, die feine Unterschiede ausdrücken: «nach und nach», «am Ende doch», «so weit kommen», «schon fertig haben». Das Deutsche braucht dafür Adverbien, das Spanische ein zweites Verb.</p>
<h3>1. Mit Gerundio: Verlauf</h3>
<table>
<thead><tr><th>Gefüge</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>ir + Gerundio</td><td>nach und nach</td><td>Poco a poco <b>voy entendiendo</b> el problema.</td></tr>
<tr><td>venir + Gerundio</td><td>schon seit einiger Zeit (bis jetzt)</td><td>Te lo <b>vengo diciendo</b> desde hace meses.</td></tr>
<tr><td>andar + Gerundio</td><td>ständig, ohne klares Ziel (oft kritisch)</td><td>Siempre <b>anda quejándose</b>.</td></tr>
<tr><td>acabar / terminar + Gerundio</td><td>am Ende doch, schließlich</td><td><b>Acabó aceptando</b> la oferta.</td></tr>
</tbody>
</table>
<h3>2. Mit Infinitiv: Beginn, Grenze, Ziel</h3>
<ul>
<li><b>llegar a</b> + Infinitiv – es so weit bringen, sogar: <span class="es">Llegó a ser ministra.</span></li>
<li><b>echar(se) a</b> + Infinitiv – plötzlich anfangen: <span class="es">Se echó a reír. Echó a correr.</span></li>
<li><b>no dejar de</b> + Infinitiv – nicht aufhören: <span class="es">No deja de llover.</span></li>
<li><b>estar para</b> + Infinitiv – kurz davor sein: <span class="es">El tren está para salir.</span></li>
<li><b>estar por</b> + Infinitiv – noch nicht gemacht sein: <span class="es">La cama está por hacer.</span></li>
<li><b>venir a</b> + Infinitiv – ungefähr: <span class="es">Viene a costar unos cien euros.</span></li>
</ul>
<h3>3. Mit Partizip: Ergebnis</h3>
<p>Hier wird das Partizip <b>angeglichen</b> wie ein Adjektiv – anders als nach <span class="es">haber</span>.</p>
<table>
<thead><tr><th>Gefüge</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>tener + Partizip</td><td>schon fertig haben</td><td>Ya <b>tengo hechos</b> los deberes.</td></tr>
<tr><td>llevar + Partizip</td><td>bis jetzt geschafft haben</td><td><b>Llevo leídas</b> cien páginas.</td></tr>
<tr><td>dejar + Partizip</td><td>in einem Zustand hinterlassen</td><td><b>Dejó cerradas</b> las ventanas.</td></tr>
<tr><td>quedar + Partizip</td><td>als Ergebnis sein</td><td>El asunto <b>quedó resuelto</b>.</td></tr>
<tr><td>dar por + Partizip</td><td>als … betrachten, für … erklären</td><td><b>Doy por terminada</b> la reunión.</td></tr>
</tbody>
</table>
<div class="de"><b>Anders als im Deutschen:</b> Wo du im Deutschen ein Adverb setzt («allmählich», «schließlich», «sogar», «gleich»), steckt die Bedeutung im Spanischen im Verb. «Er hat schließlich zugestimmt» ist <span class="es">Acabó aceptando</span>; «Ich verstehe es allmählich» ist <span class="es">Voy entendiéndolo</span>. Und Vorsicht bei «Ich habe die Briefe geschrieben»: <span class="es">He escrit<b>o</b> las cartas</span> (unverändert), aber <span class="es">Tengo escrit<b>as</b> las cartas</span> (angeglichen).</div>
<div class="tip"><b>Tipp:</b> Pronomen stehen wie immer vor dem konjugierten Verb oder hinten am Gerundio/Infinitiv: <span class="es">Me voy acostumbrando</span> oder <span class="es">Voy acostumbrándome</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Con los años ___ entendiendo mejor a mis padres.', choices: ['voy', 'llego', 'tengo', 'dejo'], correct: 0, explain: 'ir + Gerundio beschreibt eine Entwicklung nach und nach. llegar und dejar stehen mit Präposition + Infinitiv, tener mit Partizip.' },
    { type: 'mc', q: 'Te lo ___ diciendo desde hace meses: tienes que descansar más.', choices: ['llego', 'vengo', 'acabo', 'echo'], correct: 1, explain: 'venir + Gerundio: etwas dauert von einem Punkt in der Vergangenheit bis jetzt an.' },
    { type: 'mc', q: 'Después de muchos años de trabajo, ___ a ser directora de la empresa.', choices: ['echó', 'anduvo', 'llegó', 'dejó'], correct: 2, explain: 'llegar a + Infinitiv: es nach einem langen Weg so weit bringen.' },
    { type: 'mc', q: 'Ya ___ escritas veinte páginas del trabajo; me faltan diez.', choices: ['he', 'estoy', 'voy', 'tengo'], correct: 3, explain: 'tener + angeglichenes Partizip (escritas) betont das fertige Ergebnis. Nach haber bliebe das Partizip unverändert: he escrito.' },
    { type: 'mc', q: '¡Corre! El tren está ___ salir.', choices: ['para', 'a', 'de', 'en'], correct: 0, explain: 'estar para + Infinitiv: Etwas steht kurz bevor.' },
    { type: 'mc', q: 'Son las doce y las camas todavía están ___ hacer.', choices: ['a', 'por', 'de', 'en'], correct: 1, explain: 'estar por + Infinitiv: Etwas ist noch nicht erledigt. Die Betten sind noch nicht gemacht.' },
    { type: 'mc', q: 'Cuando oyó el chiste, ___ a reír.', choices: ['se dejó', 'se llegó', 'se echó', 'se anduvo'], correct: 2, explain: 'echarse a + Infinitiv: plötzlich anfangen, vor allem bei reír und llorar.' },
    { type: 'bucket', q: 'Was drückt das Verbgefüge aus?', buckets: ['Verlauf', 'fertiges Ergebnis'], entries: [['Voy entendiendo el problema.', 0], ['Tengo preparada la cena.', 1], ['Anda buscando piso.', 0], ['Dejó cerradas las ventanas.', 1], ['Viene quejándose desde enero.', 0], ['El asunto quedó resuelto.', 1]], explain: 'Gefüge mit Gerundio zeigen etwas im Verlauf. Gefüge mit Partizip zeigen das Ergebnis.' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['ir + gerundio', 'nach und nach'], ['acabar + gerundio', 'am Ende doch'], ['llegar a + infinitivo', 'es so weit bringen'], ['estar para + infinitivo', 'kurz davor sein'], ['no dejar de + infinitivo', 'nicht aufhören']], explain: 'Jedes Gefüge ersetzt ein deutsches Adverb: allmählich, schließlich, sogar, gleich, ständig.' },
    { type: 'fill', q: 'Mi abuelo tiene noventa años, pero no deja ___ trabajar en el huerto.', answer: 'de', explain: 'no dejar de + Infinitiv: nicht aufhören, etwas zu tun.' },
    { type: 'fill', q: 'Llevo ___ treinta páginas de la novela. (leer)', answer: 'leídas', explain: 'llevar + Partizip: Das Partizip richtet sich nach dem Objekt, treinta páginas ist weiblich Mehrzahl.' },
    { type: 'fill', q: 'Con el tiempo, los niños van ___ a compartir. (aprender)', answer: 'aprendiendo', explain: 'ir + Gerundio: eine allmähliche Entwicklung.' },
    { type: 'fill', q: 'No encontraron hotel y terminaron ___ en el coche. (dormir)', answer: 'durmiendo', explain: 'terminar + Gerundio: am Ende doch etwas tun. Das Gerundio von dormir ist durmiendo.' },
    { type: 'fill', q: 'A las seis el director dio por ___ la reunión. (terminar)', answer: 'terminada', explain: 'dar por + Partizip: etwas für beendet erklären. Das Partizip richtet sich nach la reunión.' },
    { type: 'cloze', q: '—¿Ya has hecho las maletas?\n—Casi. {1} (tener, yo) hechas dos, pero la tercera todavía está {2} hacer.', answer: ['Tengo', 'por|sin'], explain: 'tener + Partizip für das, was schon fertig ist; estar por + Infinitiv für das, was noch fehlt.' },
    { type: 'cloze', q: 'Al principio no entendía nada, pero poco a poco {1} (ir, yo) {2} (mejorar) y al final {3} (llegar, yo) a hablar español con fluidez.', answer: ['fui|iba', 'mejorando', 'llegué'], explain: 'ir + Gerundio für die allmähliche Entwicklung, llegar a + Infinitiv für das erreichte Ziel.' },
    { type: 'cloze', q: '—¿Sigues buscando trabajo?\n—Sí, {1} (venir, yo) buscando desde marzo. Pero no {2} (dejar, yo) de enviar currículums: seguro que tarde o temprano {3} (acabar, yo, futuro) encontrando algo.', answer: ['vengo', 'dejo', 'acabaré'], explain: 'venir + Gerundio: seit März bis jetzt. no dejar de: nicht aufhören. acabar + Gerundio: am Ende doch.' },
    { type: 'sort', q: 'Ich habe die Hausaufgaben schon fertig.', words: ['ya', 'tengo', 'hechos', 'los deberes'], answer: 'Ya tengo hechos los deberes|Ya tengo los deberes hechos|Tengo ya hechos los deberes|Tengo hechos ya los deberes|Tengo hechos los deberes ya|Tengo ya los deberes hechos|Tengo los deberes ya hechos', explain: 'tener + Partizip: Das Partizip richtet sich nach los deberes, also hechos.' },
    { type: 'sort', q: 'Als sie das Foto sah, fing sie plötzlich an zu weinen.', words: ['al ver', 'la foto', 'se echó', 'a', 'llorar'], answer: 'Al ver la foto se echó a llorar|Se echó a llorar al ver la foto', explain: 'echarse a + Infinitiv: Zwischen echó und dem Infinitiv steht immer a.' },
    { type: 'error', q: 'Tengo escrito tres cartas para mis clientes.', bad: 'escrito', answer: 'escritas', explain: 'Nach tener wird das Partizip an das Objekt angeglichen: tres cartas – escritas.' },
    { type: 'error', q: 'Poco a poco voy entender la gramática española.', bad: 'entender', answer: 'entendiendo', explain: 'Für «nach und nach» steht ir + Gerundio: voy entendiendo.' },
    { type: 'error', q: 'Mi hijo no deja a llorar desde esta mañana.', bad: 'a', answer: 'de', explain: 'Das Gefüge heißt no dejar de + Infinitiv.' },
    { type: 'transform', instr: 'Sag dasselbe mit llegar a + Infinitiv.', q: 'Al final consiguió ser presidente.', answer: 'Al final llegó a ser presidente|Llegó a ser presidente|Llegó a ser presidente al final', explain: 'llegar a + Infinitiv drückt aus, dass man ein Ziel nach einem langen Weg erreicht.' },
    { type: 'transform', instr: 'Sag dasselbe mit tener + Partizip.', q: 'Ya he preparado las maletas.', answer: 'Ya tengo preparadas las maletas|Ya tengo las maletas preparadas|Tengo preparadas las maletas|Tengo las maletas preparadas|Tengo ya preparadas las maletas|Tengo ya las maletas preparadas', explain: 'Nach tener wird das Partizip angeglichen: las maletas – preparadas.' },
    { type: 'transform', instr: 'Sag dasselbe mit acabar + Gerundio (ohne al final).', q: 'Al final aceptaron la oferta.', answer: 'Acabaron aceptando la oferta|Al final acabaron aceptando la oferta', explain: 'acabar + Gerundio heißt «am Ende doch». al final ist dann nicht mehr nötig.' },
    { type: 'transform', instr: 'Sag dasselbe mit estar para + Infinitiv.', q: 'El concierto va a empezar ahora mismo.', answer: 'El concierto está para empezar', explain: 'estar para + Infinitiv: Etwas steht unmittelbar bevor.' },
    { type: 'translate', q: 'Ich gewöhne mich nach und nach an die Hitze.', hint: 'sich gewöhnen an = acostumbrarse a', answer: 'Me voy acostumbrando al calor|Voy acostumbrándome al calor|Poco a poco me voy acostumbrando al calor|Poco a poco voy acostumbrándome al calor|Me voy acostumbrando poco a poco al calor|Me voy acostumbrando al calor poco a poco|Voy acostumbrándome poco a poco al calor|Poco a poco me acostumbro al calor|Me acostumbro poco a poco al calor|Me estoy acostumbrando poco a poco al calor|Poco a poco me estoy acostumbrando al calor', explain: '«Nach und nach» steckt in ir + Gerundio. Das Pronomen steht vor voy oder hinten am Gerundio.' },
    { type: 'translate', q: 'Am Ende hat er das Auto doch gekauft.', answer: 'Acabó comprando el coche|Terminó comprando el coche|Al final acabó comprando el coche|Al final terminó comprando el coche|Ha acabado comprando el coche|Ha terminado comprando el coche|Acabó comprándose el coche|Terminó comprándose el coche|Al final compró el coche|Al final se compró el coche|Al final sí compró el coche|Acabó por comprar el coche', explain: '«Am Ende doch» ist acabar oder terminar + Gerundio.' },
    { type: 'translate', q: 'Sie hört nicht auf zu reden.', answer: 'No deja de hablar|Ella no deja de hablar|No para de hablar|Ella no para de hablar', explain: 'no dejar de + Infinitiv. Nach de steht der Infinitiv, kein Gerundio.' },
    { type: 'translate', q: 'Ich habe schon zwei Kapitel geschrieben.', hint: 'Kapitel = el capítulo', answer: 'Ya tengo escritos dos capítulos|Ya llevo escritos dos capítulos|Ya he escrito dos capítulos|Tengo escritos dos capítulos|Llevo escritos dos capítulos|He escrito dos capítulos|He escrito ya dos capítulos|Ya tengo dos capítulos escritos|Ya llevo dos capítulos escritos|Tengo ya escritos dos capítulos|Llevo ya escritos dos capítulos|Tengo dos capítulos escritos|Llevo dos capítulos escritos', explain: 'Für das Zwischenergebnis passt tener oder llevar + Partizip. Das Partizip wird angeglichen: capítulos – escritos. Mit haber bleibt es unverändert: he escrito.' },
  ],
},
{
  id: 'b2_imperativo_pronombres',
  name: 'El imperativo con pronombres',
  de: 'Imperativ mit Pronomen: alle Fälle',
  desc: 'dímelo, no me lo digas, sentémonos, sentaos, que pase',
  area: 'pronombres',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>«Gib es mir!», «Sag es ihm nicht!», «Setzen wir uns!» – Aufforderungen kommen fast nie ohne Pronomen aus. Die Formen des Imperativs kennst du. Jetzt geht es darum, wo die Pronomen stehen, wann ein Akzent nötig ist und welche Buchstaben wegfallen.</p>
<h3>1. Die Grundregel</h3>
<table>
<thead><tr><th></th><th>bejaht: angehängt, ein Wort</th><th>verneint: davor, getrennt</th></tr></thead>
<tbody>
<tr><td>tú</td><td><b>Dímelo.</b></td><td>No <b>me lo</b> digas.</td></tr>
<tr><td>usted</td><td><b>Dígamelo.</b></td><td>No <b>me lo</b> diga.</td></tr>
<tr><td>vosotros</td><td><b>Decídmelo.</b></td><td>No <b>me lo</b> digáis.</td></tr>
<tr><td>ustedes</td><td><b>Díganmelo.</b></td><td>No <b>me lo</b> digan.</td></tr>
</tbody>
</table>
<p>Die Reihenfolge ist immer gleich: erst die Person (<span class="es">me, te, se, nos, os</span>), dann die Sache (<span class="es">lo, la, los, las</span>). Aus <span class="es">le/les + lo</span> wird <b>se lo</b>: <span class="es">Cómpraselo. No se lo compres.</span></p>
<h3>2. Der Akzent</h3>
<p>Die Betonung bleibt dort, wo sie ohne Pronomen war. Weil das Wort länger wird, musst du sie oft mit einem Akzent markieren:</p>
<div class="ex">compra → c<b>ó</b>mpralo → c<b>ó</b>mpraselo<br>di → dime (ohne Akzent) → d<b>í</b>melo<br>sienten → si<b>é</b>ntense</div>
<h3>3. nosotros und vosotros: Buchstaben fallen weg</h3>
<ul>
<li>Vor <span class="es">nos</span> verliert die wir-Form ihr <b>-s</b>: sentemos + nos = <span class="es"><b>sentémonos</b></span>; vamos + nos = <span class="es"><b>vámonos</b></span>.</li>
<li>Auch vor <span class="es">se</span> bleibt nur ein s: digamos + se + lo = <span class="es"><b>digámoselo</b></span>.</li>
<li>Vor <span class="es">os</span> verliert die ihr-Form ihr <b>-d</b>: sentad + os = <span class="es"><b>sentaos</b></span>; vestid + os = <span class="es"><b>vestíos</b></span>. Einzige Ausnahme: <span class="es"><b>idos</b></span> (von <span class="es">irse</span>; heute ist auch <span class="es">iros</span> anerkannt).</li>
<li>Vor anderen Pronomen bleibt das d: <span class="es">decí<b>d</b>melo, compra<b>d</b>lo</span>.</li>
</ul>
<h3>4. Indirekte Aufforderung: Que + Subjuntivo</h3>
<p>Soll eine <b>dritte Person</b> etwas tun, oder wiederholst du eine Bitte, nimmst du <span class="es">que</span> + Subjuntivo. Die Pronomen stehen dann vor dem Verb.</p>
<div class="ex">—El señor Ruiz está fuera. —<b>Que pase.</b> — Er soll hereinkommen.<br><b>Que lo haga</b> él. — Soll er es doch machen.<br>¡<b>Que te calles</b>! — Du sollst still sein!</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen stehen die Pronomen immer hinter dem Verb, bejaht wie verneint: «Sag es mir!» – «Sag es mir nicht!». Im Spanischen springen sie bei der Verneinung nach vorn: <span class="es">Dímelo</span> – <span class="es">No me lo digas</span>. Auch die Reihenfolge ist umgekehrt: Deutsch «es mir», Spanisch <span class="es">me lo</span>. Und «Er soll kommen» braucht kein Wort für «sollen»: <span class="es">Que venga.</span></div>
<div class="tip"><b>Tipp:</b> In der Umgangssprache hörst du oft <span class="es">sentaros, callaros</span> statt <span class="es">sentaos, callaos</span>. Schreib in Prüfungen die Form ohne r.</div>
`,
  items: [
    { type: 'mc', q: 'Ese libro es de tu hermana. ___ ahora mismo. (tú)', choices: ['Dáselo', 'Se lo da', 'Dálose', 'Dalelo'], correct: 0, explain: 'Bejaht werden die Pronomen angehängt: erst die Person, dann die Sache. le + lo wird zu se lo: dáselo.' },
    { type: 'mc', q: 'Es un secreto: no ___ a nadie.', choices: ['díselo', 'se lo digas', 'lo se digas', 'digas se lo'], correct: 1, explain: 'Verneint stehen die Pronomen vor dem Verb, und das Verb steht im Subjuntivo: no se lo digas.' },
    { type: 'mc', q: 'Estamos cansados. ___ un rato en este banco. (nosotros)', choices: ['Sentémosnos', 'Nos sentemos', 'Sentémonos', 'Sentamos nos'], correct: 2, explain: 'Vor nos fällt das -s der wir-Form weg: sentemos + nos = sentémonos.' },
    { type: 'mc', q: 'Niños, ___ ya, que mañana hay colegio. (acostarse, vosotros)', choices: ['acostados', 'os acostad', 'acuéstense', 'acostaos'], correct: 3, explain: 'Vor os fällt das -d der ihr-Form weg: acostad + os = acostaos.' },
    { type: 'mc', q: 'Señores pasajeros, ___, por favor: el avión va a despegar.', choices: ['siéntense', 'siéntensen', 'se sienten', 'sentaos'], correct: 0, explain: 'Die höfliche Anrede an mehrere Personen ist ustedes: sienten + se = siéntense, mit Akzent.' },
    { type: 'mc', q: '—El señor García está esperando fuera. —Muy bien, que ___.', choices: ['pasa', 'pase', 'pasar', 'pasará'], correct: 1, explain: 'Aufforderung an eine dritte Person: que + Subjuntivo. Que pase = Er soll hereinkommen.' },
    { type: 'bucket', q: 'Wer wird angesprochen?', buckets: ['tú', 'usted', 'vosotros'], entries: [['Dímelo.', 0], ['Dígamelo.', 1], ['Decídmelo.', 2], ['Siéntate.', 0], ['Siéntese.', 1], ['Sentaos.', 2]], explain: 'tú: di, sienta + te. usted: Subjuntivo-Form diga, siente + se. vosotros: decid, sentad (vor os ohne d).' },
    { type: 'pairs', q: 'Ordne der bejahten Aufforderung die verneinte zu.', pairs: [['Dímelo.', 'No me lo digas.'], ['Cómpraselo.', 'No se lo compres.'], ['Póntelo.', 'No te lo pongas.'], ['Hazlo.', 'No lo hagas.'], ['Vete.', 'No te vayas.']], explain: 'Bejaht hängen die Pronomen am Verb. Verneint stehen sie davor, und das Verb wechselt in den Subjuntivo.' },
    { type: 'fill', q: 'No llego a la sal. ___, por favor. (pasar, tú + me + la)', answer: 'Pásamela', explain: 'Bejaht: Verb + me + la in einem Wort. Die Betonung bleibt auf pa-, deshalb der Akzent: pásamela.' },
    { type: 'fill', q: 'Ese abrigo está sucio. No te lo ___ hoy. (poner, tú)', answer: 'pongas', explain: 'Der verneinte Imperativ ist der Subjuntivo: no te lo pongas. Die Pronomen stehen davor.' },
    { type: 'fill', q: 'Chicos, ___ de aquí ahora mismo. (irse, vosotros)', answer: 'idos|iros', explain: 'irse ist die Ausnahme: Das d bleibt (idos). Die RAE erkennt heute auch iros an.' },
    { type: 'fill', q: '¡___, que perdemos el tren! (irse, nosotros)', answer: 'Vámonos', explain: 'vamos + nos: Das -s fällt weg, die Betonung bleibt auf va-, also vámonos.' },
    { type: 'fill', q: 'Si Marta necesita el coche, ___ sin problema. (prestar, tú + se + lo)', answer: 'préstaselo', explain: 'le + lo wird zu se lo, alles wird angehängt: presta + se + lo = préstaselo, mit Akzent.' },
    { type: 'fill', q: 'Ana tiene que saber la verdad: ___ ya. (decir, nosotros + se + lo)', answer: 'digámoselo', explain: 'digamos + se + lo: Zwei s treffen aufeinander, es bleibt nur eines – digámoselo.' },
    { type: 'cloze', q: '—Mamá, ¿puedo abrir el regalo?\n—Sí, {1} (abrir, tú + lo). Pero no {2} (romper, tú + lo), que es frágil.', answer: ['ábrelo', 'lo rompas'], explain: 'Bejaht angehängt: ábrelo. Verneint davor und mit Subjuntivo: no lo rompas.' },
    { type: 'cloze', q: '—¿Les enviamos hoy la factura a los clientes?\n—No, no {1} {2} enviéis todavía. {3} (enviar, vosotros + se + la) el lunes.', answer: ['se', 'la', 'Enviádsela'], explain: 'les + la wird zu se la. Verneint steht es vor dem Verb, bejaht hängt es an: enviad + se + la = enviádsela. Das d fällt nur vor os weg.' },
    { type: 'cloze', q: '—Doctor, ¿me tomo las pastillas por la mañana?\n—Sí, {1} (tomarse, usted + las) con el desayuno. Y no {2} (preocuparse, usted): no es nada grave.', answer: ['tómeselas', 'se preocupe'], explain: 'usted bejaht: tome + se + las = tómeselas. Verneint steht se vor dem Verb: no se preocupe.' },
    { type: 'sort', q: 'Sag es mir jetzt nicht.', words: ['no', 'me', 'lo', 'digas', 'ahora'], answer: 'No me lo digas ahora|Ahora no me lo digas', explain: 'Verneint: no + Person (me) + Sache (lo) + Verb im Subjuntivo.' },
    { type: 'sort', q: 'Soll er es doch machen!', words: ['que', 'lo', 'haga', 'él'], answer: 'Que lo haga él|Que él lo haga', explain: 'Aufforderung an eine dritte Person: que + Subjuntivo, das Pronomen lo steht vor dem Verb.' },
    { type: 'error', q: 'Sentémosnos aquí, que hay sombra.', bad: 'Sentémosnos', answer: 'Sentémonos', explain: 'Vor nos verliert die wir-Form ihr -s: sentémonos.' },
    { type: 'error', q: 'Niños, lavados las manos antes de comer.', bad: 'lavados', answer: 'lavaos', explain: 'lavad + os: Das d fällt weg, also lavaos. lavados wäre das Partizip.' },
    { type: 'error', q: 'Este libro es de Juan: devuélvelelo mañana.', bad: 'devuélvelelo', answer: 'devuélveselo', explain: 'le + lo gibt es nicht. Aus le wird se: devuélveselo.' },
    { type: 'transform', instr: 'Verneine die Aufforderung.', q: 'Cuéntaselo a tus padres.', answer: 'No se lo cuentes a tus padres', explain: 'Verneint stehen die Pronomen vor dem Verb, das Verb steht im Subjuntivo: no se lo cuentes.' },
    { type: 'transform', instr: 'Mach daraus eine bejahte Aufforderung.', q: 'No os sentéis aquí.', answer: 'Sentaos aquí', explain: 'Bejaht: sentad + os, dabei fällt das d weg: sentaos.' },
    { type: 'transform', instr: 'Ersetze «el helado» und «a los niños» durch Pronomen.', q: 'Compra el helado a los niños.', answer: 'Cómpraselo', explain: 'a los niños = les, el helado = lo. les + lo wird zu se lo, angehängt und mit Akzent: cómpraselo.' },
    { type: 'transform', instr: 'Setze beide Aufforderungen in die usted-Form.', q: 'Dímelo y siéntate.', answer: 'Dígamelo y siéntese', explain: 'usted nimmt die Subjuntivo-Form: diga, siente. Die Pronomen werden angehängt; te wird zu se.' },
    { type: 'translate', q: 'Gib es mir! (das Buch; du)', answer: 'Dámelo', explain: 'da + me + lo. Deutsch «es mir», Spanisch erst die Person, dann die Sache: me lo.' },
    { type: 'translate', q: 'Sagt es ihr nicht! (ihr)', answer: 'No se lo digáis|No se lo digáis a ella|A ella no se lo digáis', explain: 'Verneint stehen die Pronomen vor dem Verb. le + lo wird zu se lo; vosotros im Subjuntivo: digáis.' },
    { type: 'translate', q: 'Setzen Sie sich bitte. (eine Person)', answer: 'Siéntese, por favor|Por favor, siéntese|Siéntese usted, por favor|Tome asiento, por favor|Por favor, tome asiento', explain: 'usted bejaht: siente + se = siéntese, mit Akzent auf der betonten Silbe.' },
    { type: 'translate', q: 'Er soll hereinkommen!', answer: 'Que pase|Que entre|Que pase él|Que entre él|Que él pase|Que él entre', explain: 'Für «er soll …» braucht das Spanische kein eigenes Verb: que + Subjuntivo.' },
  ],
},
{
  id: 'b2_formas_no_personales',
  name: 'Infinitivo, gerundio y participio',
  de: 'Infinitiv, Gerundio und Partizip im Satz',
  desc: 'al llegar, de haberlo sabido, habiendo terminado, terminada la reunión',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Infinitiv, Gerundio und Partizip haben keine Person. Gerade deshalb sind sie praktisch: Mit ihnen kannst du ganze Nebensätze <b>verkürzen</b>. Statt <span class="es">Cuando llegué a casa …</span> sagst du <span class="es">Al llegar a casa …</span> Das klingt flüssig und ist in geschriebenen Texten sehr häufig.</p>
<h3>1. Präposition + Infinitiv</h3>
<table>
<thead><tr><th>Form</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>al + Infinitiv</td><td>als, sobald, beim</td><td><b>Al salir</b>, vi a Marta.</td></tr>
<tr><td>de + Infinitiv</td><td>falls, wenn</td><td><b>De haberlo sabido</b>, no habría venido.</td></tr>
<tr><td>por + Infinitiv</td><td>weil</td><td>Le multaron <b>por aparcar</b> mal.</td></tr>
<tr><td>sin + Infinitiv</td><td>ohne zu</td><td>Se fue <b>sin decir</b> nada.</td></tr>
<tr><td>con + Infinitiv</td><td>dadurch, dass</td><td><b>Con gritar</b> no arreglas nada.</td></tr>
</tbody>
</table>
<p>Nach einer Präposition steht im Spanischen <b>immer der Infinitiv</b>, nie das Gerundio: <span class="es">antes de salir, después de comer</span>.</p>
<h3>2. Infinitivo compuesto: haber + Partizip</h3>
<p>Er zeigt, dass etwas <b>vorher</b> passiert ist. Pronomen hängen an <span class="es">haber</span>.</p>
<div class="ex">Gracias por <b>haber venido</b>. — Danke, dass du gekommen bist.<br>Siento no <b>haberte llamado</b>. — Es tut mir leid, dass ich dich nicht angerufen habe.</div>
<p>Der Infinitiv kann auch ein Substantiv sein, oft mit <span class="es">el</span>: <span class="es"><b>Fumar</b> perjudica la salud. <b>El comer</b> bien es importante.</span></p>
<h3>3. Gerundio: wie, während, wenn</h3>
<ul>
<li>Art und Weise: <span class="es">Aprendí español <b>hablando</b> con la gente.</span></li>
<li>Gleichzeitig: <span class="es">Cocina <b>escuchando</b> la radio.</span></li>
<li>Bedingung: <span class="es"><b>Estudiando</b> más, aprobarás.</span></li>
<li>Vorher abgeschlossen (formell): <span class="es"><b>Habiendo terminado</b> el trabajo, se fue.</span></li>
</ul>
<h3>4. Partizip-Konstruktion</h3>
<p>In geschriebenen Texten steht das Partizip gern am Satzanfang, <b>vor</b> seinem Substantiv und daran angeglichen. Oft mit <span class="es">una vez</span>.</p>
<div class="ex"><b>Terminada la reunión</b>, todos se fueron. — Als die Sitzung beendet war, …<br><b>Una vez hechas las maletas</b>, llamamos un taxi. — Sobald die Koffer gepackt waren, …</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Gerundio ist kein Adjektiv. Ein deutsches Partizip I («ein Buch <b>enthaltend</b> …», «eine Deutsch <b>sprechende</b> Sekretärin») darfst du nicht mit dem Gerundio wiedergeben. Richtig ist ein Relativsatz: <span class="es">una caja <b>que contiene</b> libros</span>, nicht <span class="es">una caja conteniendo libros</span>. Und wo das Deutsche einen Nebensatz mit «dass» braucht («Danke, dass du gekommen bist»), reicht im Spanischen bei gleichem Subjekt der Infinitiv: <span class="es">Gracias por venir</span>.</div>
<div class="tip"><b>Tipp:</b> Als Subjekt eines Satzes steht der Infinitiv, nie das Gerundio: <span class="es"><b>Nadar</b> es sano.</span> (Schwimmen ist gesund.)</div>
`,
  items: [
    { type: 'mc', q: 'Muchas gracias por ___ ayer a la fiesta.', choices: ['haber venido', 'venido', 'habiendo venido', 'viniendo'], correct: 0, explain: 'Nach einer Präposition steht der Infinitiv. Weil das Kommen schon vorbei ist, passt der Infinitivo compuesto: haber venido.' },
    { type: 'mc', q: '___ llegar a casa, me di cuenta de que no tenía las llaves.', choices: ['En', 'Al', 'De', 'Con'], correct: 1, explain: 'al + Infinitiv heißt «als» oder «beim»: Al llegar = Als ich ankam.' },
    { type: 'mc', q: '___ haberlo sabido, no habría venido.', choices: ['Al', 'Por', 'De', 'Sin'], correct: 2, explain: 'de + Infinitiv ersetzt einen si-Satz: De haberlo sabido = Si lo hubiera sabido.' },
    { type: 'mc', q: 'Welcher Satz ist richtig?', choices: ['Recibí una caja conteniendo libros.', 'Recibí una caja contenido libros.', 'Recibí una caja que contenía libros.'], correct: 2, explain: 'Das Gerundio kann kein Substantiv beschreiben wie ein Adjektiv. Dafür braucht man einen Relativsatz: que contenía.' },
    { type: 'mc', q: '___ la reunión, todos se fueron a casa.', choices: ['Terminada', 'Terminado', 'Terminando', 'Terminar'], correct: 0, explain: 'Partizip-Konstruktion: Das Partizip steht vor dem Substantiv und richtet sich danach, la reunión – terminada.' },
    { type: 'mc', q: 'Me pusieron una multa ___ aparcar en la acera.', choices: ['para', 'por', 'de', 'en'], correct: 1, explain: 'por + Infinitiv gibt den Grund an: weil ich auf dem Gehweg geparkt habe.' },
    { type: 'bucket', q: 'Ist das Gerundio richtig verwendet?', buckets: ['richtig', 'falsch'], entries: [['Entró cantando.', 0], ['Una ley regulando los precios.', 1], ['Estudiando más, aprobarás.', 0], ['Busco un piso teniendo terraza.', 1], ['Me duché escuchando la radio.', 0], ['Un hombre llevando gafas preguntó por ti.', 1]], explain: 'Richtig ist das Gerundio für Art und Weise, Gleichzeitigkeit und Bedingung. Falsch ist es als Adjektiv zu einem Substantiv; dort steht ein Relativsatz: una ley que regula, un piso que tenga, un hombre que llevaba.' },
    { type: 'pairs', q: 'Was bedeutet die Verkürzung?', pairs: [['al + infinitivo', 'als / sobald'], ['de + infinitivo', 'falls'], ['por + infinitivo', 'weil'], ['sin + infinitivo', 'ohne zu'], ['después de + infinitivo', 'nachdem']], explain: 'Mit Präposition + Infinitiv ersetzt du Nebensätze mit cuando, si, porque, sin que und después de que.' },
    { type: 'fill', q: 'Después de ___ cenado, salimos a dar un paseo.', answer: 'haber', explain: 'Nach después de steht der Infinitiv. Mit Partizip dahinter ist es der Infinitivo compuesto: haber cenado.' },
    { type: 'fill', q: 'Al ___ del trabajo, siempre paso por la panadería. (salir)', answer: 'salir', explain: 'Nach al steht der Infinitiv, auch wenn im Deutschen ein Nebensatz steht: wenn ich von der Arbeit komme.' },
    { type: 'fill', q: '___ terminado el trabajo, el equipo se fue de vacaciones. (haber)', answer: 'Habiendo', explain: 'Gerundio compuesto: habiendo + Partizip für etwas, das vorher abgeschlossen wurde.' },
    { type: 'fill', q: 'Una vez ___ las maletas, llamamos un taxi. (hacer)', answer: 'hechas', explain: 'Partizip-Konstruktion: Das Partizip richtet sich nach las maletas, also hechas.' },
    { type: 'fill', q: 'El ___ bien es muy importante para la salud. (comer)', answer: 'comer', explain: 'Der Infinitiv kann als Substantiv stehen, auch mit dem Artikel el.' },
    { type: 'fill', q: 'Siento no ___ llamado antes: he estado muy ocupado. (haber + te)', answer: 'haberte', explain: 'Im Infinitivo compuesto hängt das Pronomen an haber: haberte llamado.' },
    { type: 'cloze', q: '{1} salir del cine, empezó a llover. {2} haber cogido el paraguas, no nos habríamos mojado.', answer: ['Al', 'De'], explain: 'al + Infinitiv: als wir herauskamen. de + Infinitivo compuesto: wenn wir … mitgenommen hätten.' },
    { type: 'cloze', q: '—Perdona por no {1} ido a tu cumpleaños el sábado.\n—No pasa nada. Gracias por {2} (llamar + me) hoy.', answer: ['haber', 'llamarme|haberme llamado'], explain: 'Nach por steht der Infinitiv. Für Vergangenes: haber + Partizip. Das Pronomen hängt am Infinitiv.' },
    { type: 'cloze', q: '{1} (terminar) las clases, los estudiantes salieron al patio. Algunos se quedaron en el aula {2} (charlar) y otros se fueron sin {3} (despedirse).', answer: ['Terminadas', 'charlando', 'despedirse'], explain: 'Partizip angeglichen an las clases; Gerundio für das, was gleichzeitig geschieht; nach sin der Infinitiv.' },
    { type: 'sort', q: 'Nach dem Essen haben wir Kaffee getrunken.', words: ['después de', 'haber', 'comido', 'tomamos', 'café'], answer: 'Después de haber comido tomamos café|Tomamos café después de haber comido', explain: 'después de + haber + Partizip: Die erste Handlung ist abgeschlossen, bevor die zweite beginnt.' },
    { type: 'sort', q: 'Als ich das Fenster öffnete, sah ich den Schnee.', words: ['al', 'abrir', 'la ventana', 'vi', 'la nieve'], answer: 'Al abrir la ventana vi la nieve|Vi la nieve al abrir la ventana', explain: 'al + Infinitiv ersetzt den Nebensatz mit cuando.' },
    { type: 'error', q: 'Después de comiendo, fuimos a dar un paseo.', bad: 'comiendo', answer: 'comer', explain: 'Nach einer Präposition steht immer der Infinitiv, nie das Gerundio: después de comer.' },
    { type: 'error', q: 'Terminado la clase, los alumnos salieron corriendo.', bad: 'Terminado', answer: 'Terminada', explain: 'In der Partizip-Konstruktion richtet sich das Partizip nach dem Substantiv: la clase – terminada.' },
    { type: 'error', q: 'Gracias por haber venir a mi boda.', bad: 'venir', answer: 'venido', explain: 'Der Infinitivo compuesto ist haber + Partizip: haber venido.' },
    { type: 'transform', instr: 'Verkürze den Nebensatz mit al + Infinitiv.', q: 'Cuando entré en casa, olí a quemado.', answer: 'Al entrar en casa, olí a quemado|Olí a quemado al entrar en casa', explain: 'Bei gleichem Subjekt kann cuando + Verb durch al + Infinitiv ersetzt werden.' },
    { type: 'transform', instr: 'Ersetze den si-Satz durch de + Infinitiv.', q: 'Si lo hubiera sabido, te habría llamado.', answer: 'De haberlo sabido, te habría llamado|De haberlo sabido, te hubiera llamado|Te habría llamado de haberlo sabido', explain: 'de + Infinitivo compuesto ersetzt den irrealen si-Satz. Das Pronomen lo hängt an haber.' },
    { type: 'transform', instr: 'Ersetze das falsche Gerundio durch einen Relativsatz.', q: 'Busco un libro explicando bien la gramática.', answer: 'Busco un libro que explique bien la gramática|Busco un libro que explica bien la gramática', explain: 'Ein Substantiv wird durch einen Relativsatz beschrieben. Weil das Buch noch gesucht wird, passt der Subjuntivo: que explique.' },
    { type: 'transform', instr: 'Verkürze den Nebensatz mit einer Partizip-Konstruktion.', q: 'Cuando terminó la cena, salimos a pasear.', answer: 'Terminada la cena, salimos a pasear|Una vez terminada la cena, salimos a pasear', explain: 'Das Partizip steht vorn und richtet sich nach la cena: terminada.' },
    { type: 'translate', q: 'Danke, dass du gekommen bist.', answer: 'Gracias por haber venido|Gracias por venir|Muchas gracias por haber venido|Muchas gracias por venir', explain: 'Kein dass-Satz: Nach gracias por steht der Infinitiv. haber venido betont, dass es schon geschehen ist.' },
    { type: 'translate', q: 'Als ich nach Hause kam, war niemand da.', answer: 'Al llegar a casa, no había nadie|Cuando llegué a casa, no había nadie|Al llegar a casa, no estaba nadie|Cuando llegué a casa, no estaba nadie|Al volver a casa, no había nadie|Cuando volví a casa, no había nadie|Al llegar yo a casa, no había nadie|Al llegar a casa, allí no había nadie|Cuando llegué a casa, allí no había nadie', explain: 'al + Infinitiv ist die kurze Form für cuando + Verb.' },
    { type: 'translate', q: 'Er ging, ohne etwas zu sagen.', answer: 'Se fue sin decir nada|Se marchó sin decir nada|Él se fue sin decir nada|Él se marchó sin decir nada|Salió sin decir nada|Se ha ido sin decir nada', explain: '«ohne zu» ist sin + Infinitiv. Nach sin steht nada, nicht algo.' },
    { type: 'translate', q: 'Rauchen ist hier verboten.', answer: 'Fumar está prohibido aquí|Aquí está prohibido fumar|Está prohibido fumar aquí|Fumar aquí está prohibido|Aquí se prohíbe fumar|Se prohíbe fumar aquí|Aquí no se puede fumar|Prohibido fumar aquí', explain: 'Als Subjekt steht der Infinitiv (fumar), nicht das Gerundio.' },
  ],
},
{
  id: 'b2_preposiciones',
  name: 'Preposiciones: nivel avanzado',
  de: 'Präpositionen für Fortgeschrittene',
  desc: 'consistir en, carecer de, optar por, a pesar de, ante, tras – und wann de que steht',
  area: 'preposiciones',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die Grundbedeutungen von <span class="es">a, de, en, por, para</span> kennst du. Auf B2 geht es um das, was man nicht ableiten kann: Welche Präposition verlangt ein bestimmtes Verb oder Adjektiv? Dazu kommen Gefüge aus mehreren Wörtern und einige Präpositionen der Schriftsprache.</p>
<h3>1. Feste Präpositionen – oft anders als im Deutschen</h3>
<table>
<thead><tr><th>Spanisch</th><th>Deutsch</th></tr></thead>
<tbody>
<tr><td>consistir <b>en</b></td><td>bestehen aus / in</td></tr>
<tr><td>influir <b>en</b></td><td>beeinflussen</td></tr>
<tr><td>convertirse <b>en</b></td><td>werden zu</td></tr>
<tr><td>carecer <b>de</b></td><td>etwas nicht haben</td></tr>
<tr><td>presumir <b>de</b></td><td>angeben mit</td></tr>
<tr><td>optar <b>por</b></td><td>sich entscheiden für</td></tr>
<tr><td>aspirar <b>a</b>, renunciar <b>a</b></td><td>streben nach, verzichten auf</td></tr>
<tr><td>soñar <b>con</b></td><td>träumen von</td></tr>
</tbody>
</table>
<p>Adjektive: <span class="es">capaz <b>de</b>, harto <b>de</b>, responsable <b>de</b>, aficionado <b>a</b>, interesado <b>en</b></span>.</p>
<h3>2. Ort und Bewegung</h3>
<p>Bewegung zu einem Ziel: <b>a</b>. Ort, an dem etwas ist oder in den man hineingeht: <b>en</b>.</p>
<div class="ex">Llegamos <b>a</b> Madrid a las diez. — Wir kamen um zehn in Madrid an.<br>Entramos <b>en</b> el museo. — Wir gingen ins Museum hinein.<br>Estamos sentados <b>a</b> la mesa. — Wir sitzen am Tisch.</div>
<h3>3. Gefüge aus mehreren Wörtern</h3>
<ul>
<li>Grund und Gegengrund: <span class="es"><b>a causa de</b> la lluvia, <b>a pesar de</b> la lluvia</span></li>
<li>Thema: <span class="es"><b>en cuanto a</b>, <b>respecto a</b>, <b>con respecto a</b></span> (was … betrifft)</li>
<li>Meinung: <span class="es"><b>de acuerdo con</b>, <b>a favor de</b>, <b>en contra de</b></span></li>
<li>Weg und Ersatz: <span class="es"><b>a través de</b></span> (durch, über), <span class="es"><b>en lugar de</b></span> (anstatt)</li>
</ul>
<h3>4. Präpositionen der Schriftsprache</h3>
<p><span class="es"><b>ante</b></span> (vor, angesichts), <span class="es"><b>bajo</b></span> (unter), <span class="es"><b>tras</b></span> (nach, hinter), <span class="es"><b>hacia</b></span> (in Richtung, gegen), <span class="es"><b>mediante</b></span> (mittels), <span class="es"><b>según</b></span> (laut), <span class="es"><b>salvo</b></span> (außer).</p>
<div class="ex"><b>Tras</b> la reunión, habló <b>ante</b> la prensa. — Nach der Sitzung sprach er vor der Presse.</div>
<h3>5. que oder de que?</h3>
<p>Die Präposition bleibt, wenn statt eines Substantivs ein Satz mit <span class="es">que</span> folgt: <span class="es">Me alegro <b>de</b> tu visita → Me alegro <b>de que</b> vengas. Estoy seguro <b>de que</b> …, Me acuerdo <b>de que</b> …, Me di cuenta <b>de que</b> …</span> Verben ohne Präposition bekommen aber kein <span class="es">de</span>: <span class="es">Creo <b>que</b> …, Pienso <b>que</b> …, Dijo <b>que</b> …</span></p>
<div class="tip"><b>Tipp:</b> Mach die Probe mit <span class="es">eso</span>: <span class="es">Estoy seguro <b>de eso</b></span> → de que. <span class="es">Creo <b>eso</b></span> → nur que.</div>
<div class="de"><b>Anders als im Deutschen:</b> Übersetze Präpositionen nie wörtlich. «Bestehen <b>aus</b>» ist <span class="es">consistir <b>en</b></span>, «träumen <b>von</b>» ist <span class="es">soñar <b>con</b></span>, «ankommen <b>in</b>» ist <span class="es">llegar <b>a</b></span>, «interessiert <b>an</b>» ist <span class="es">interesado <b>en</b></span>. Lerne das Verb immer zusammen mit seiner Präposition.</div>
`,
  items: [
    { type: 'mc', q: 'Me niego ___ pagar esa multa: yo no había aparcado allí.', choices: ['a', 'de', 'en', 'por'], correct: 0, explain: 'negarse verlangt a: negarse a + Infinitiv = sich weigern, etwas zu tun.' },
    { type: 'mc', q: 'Este pueblo carece ___ servicios básicos: no hay médico ni farmacia.', choices: ['en', 'de', 'a', 'por'], correct: 1, explain: 'carecer verlangt immer de: carecer de algo = etwas nicht haben.' },
    { type: 'mc', q: 'Al final optamos ___ el piso más barato.', choices: ['para', 'a', 'por', 'en'], correct: 2, explain: 'optar por = sich für etwas entscheiden. Deutsch «für» ist hier por, nicht para.' },
    { type: 'mc', q: 'Estoy harta ___ repetir siempre lo mismo.', choices: ['con', 'por', 'a', 'de'], correct: 3, explain: 'harto de + Infinitiv oder Substantiv: etwas satt haben.' },
    { type: 'mc', q: 'Me di cuenta ___ había perdido la cartera.', choices: ['en que', 'de que', 'a que', 'por que'], correct: 1, explain: 'darse cuenta de algo: Die Präposition de bleibt auch vor que erhalten.' },
    { type: 'mc', q: 'Creo ___ tienes razón.', choices: ['de que', 'en que', 'que', 'a que'], correct: 2, explain: 'creer hat hier keine Präposition (creo eso), also nur que. «Creo de que» ist ein häufiger Fehler.' },
    { type: 'mc', q: 'El acusado tuvo que declarar ___ el juez.', choices: ['bajo', 'tras', 'mediante', 'ante'], correct: 3, explain: 'ante = vor einer Person oder Instanz (vor dem Richter). bajo = unter, tras = nach/hinter, mediante = mittels.' },
    { type: 'bucket', q: 'Welche Präposition verlangt das Verb?', buckets: ['a', 'de', 'en'], entries: [['renunciar ___ un puesto', 0], ['presumir ___ rico', 1], ['influir ___ la decisión', 2], ['aspirar ___ un premio', 0], ['carecer ___ sentido', 1], ['convertirse ___ un problema', 2]], explain: 'renunciar a, aspirar a – presumir de, carecer de – influir en, convertirse en.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['a pesar de', 'trotz'], ['a través de', 'durch / über'], ['en lugar de', 'anstatt'], ['en cuanto a', 'was … betrifft'], ['a causa de', 'wegen']], explain: 'Diese Gefüge sind fest: Die Präpositionen darin kannst du nicht austauschen.' },
    { type: 'fill', q: 'Mi hermana es muy aficionada ___ la fotografía.', answer: 'a', explain: 'aficionado a algo = begeistert von etwas.' },
    { type: 'fill', q: 'Con los años, el pequeño taller se convirtió ___ una gran empresa.', answer: 'en', explain: 'convertirse en = zu etwas werden.' },
    { type: 'fill', q: 'Estamos muy interesados ___ su oferta. ¿Podría enviarnos más información?', answer: 'en|por', explain: 'interesado en (auch: por) algo. Deutsch «an» wird nicht mit a übersetzt.' },
    { type: 'fill', q: 'Renunció ___ su trabajo para viajar por el mundo.', answer: 'a', explain: 'renunciar a algo = auf etwas verzichten, etwas aufgeben.' },
    { type: 'fill', q: 'Me alegro ___ que estés mejor.', answer: 'de', explain: 'alegrarse de algo: Die Präposition bleibt vor que stehen – me alegro de que.' },
    { type: 'fill', q: 'La mayoría votó ___ favor de la propuesta; solo tres personas votaron en contra.', answer: 'a', explain: 'a favor de = für, en contra de = gegen.' },
    { type: 'cloze', q: 'El clima influye mucho {1} el carácter de la gente. {2} mi abuela, los del norte somos más serios.', answer: ['en|sobre', 'Según|Para'], explain: 'influir en algo. según = laut, nach Meinung von.' },
    { type: 'cloze', q: '—¿Estás de acuerdo {1} la nueva directora?\n—En parte. Respecto {2} los horarios, sí; pero estoy en contra {3} trabajar los sábados.', answer: ['con', 'a', 'de'], explain: 'de acuerdo con alguien, respecto a algo, en contra de algo.' },
    { type: 'cloze', q: 'Las entradas se compran {1} través de la página web del museo. Abre todos los días, {2} los lunes, que está cerrado.', answer: ['a', 'salvo|excepto|menos'], explain: 'a través de = über, durch. salvo (oder excepto, menos) = außer.' },
    { type: 'sort', q: 'Ich freue mich, dass du gekommen bist.', words: ['me alegro', 'de', 'que', 'hayas', 'venido'], answer: 'Me alegro de que hayas venido', explain: 'alegrarse de + que + Subjuntivo. Das de darf nicht fehlen.' },
    { type: 'sort', q: 'Trotz des Regens sind wir zu Fuß gegangen.', words: ['a pesar de', 'la lluvia', 'fuimos', 'a pie'], answer: 'A pesar de la lluvia fuimos a pie|Fuimos a pie a pesar de la lluvia', explain: 'a pesar de + Substantiv. Zu Fuß heißt a pie.' },
    { type: 'error', q: 'El curso consiste de diez clases y un examen final.', bad: 'de', answer: 'en', explain: '«Bestehen aus» ist consistir en, nicht de.' },
    { type: 'error', q: 'Mi hijo sueña de ser futbolista profesional.', bad: 'de', answer: 'con', explain: '«Träumen von» ist soñar con.' },
    { type: 'error', q: 'Llegamos en Sevilla a medianoche, muy cansados.', bad: 'en', answer: 'a', explain: 'llegar ist ein Verb der Bewegung zu einem Ziel: llegar a. Deutsch «ankommen in» führt hier in die Irre.' },
    { type: 'transform', instr: 'Ersetze aunque durch a pesar de + Infinitiv.', q: 'Aunque está enfermo, ha venido a trabajar.', answer: 'A pesar de estar enfermo, ha venido a trabajar|Ha venido a trabajar a pesar de estar enfermo', explain: 'Bei gleichem Subjekt steht nach a pesar de der Infinitiv.' },
    { type: 'transform', instr: 'Ersetze den porque-Satz durch a causa de + Substantiv.', q: 'No salimos porque había tormenta.', answer: 'No salimos a causa de la tormenta|A causa de la tormenta, no salimos', explain: 'a causa de + Substantiv nennt den Grund, ohne Verb.' },
    { type: 'transform', instr: 'Beginne den Satz mit Estoy seguro …', q: 'Seguro que vendrán mañana.', answer: 'Estoy seguro de que vendrán mañana|Estoy segura de que vendrán mañana|Estoy seguro de que mañana vendrán|Estoy segura de que mañana vendrán', explain: 'estar seguro de algo: Vor que bleibt das de – estoy seguro de que.' },
    { type: 'translate', q: 'Ich träume davon, in Spanien zu leben.', answer: 'Sueño con vivir en España|Yo sueño con vivir en España', explain: 'soñar con + Infinitiv. Das deutsche «davon» wird nicht extra übersetzt.' },
    { type: 'translate', q: 'Die Prüfung besteht aus drei Teilen.', answer: 'El examen consiste en tres partes|El examen consta de tres partes|El examen se compone de tres partes|El examen tiene tres partes|La prueba consiste en tres partes|La prueba consta de tres partes|La prueba se compone de tres partes', explain: 'consistir en (nicht de). Mit de stehen dagegen constar de und componerse de.' },
    { type: 'translate', q: 'Was das Wetter betrifft, hatten wir Glück.', answer: 'En cuanto al tiempo, tuvimos suerte|Respecto al tiempo, tuvimos suerte|Con respecto al tiempo, tuvimos suerte|En cuanto al tiempo, hemos tenido suerte|Respecto al tiempo, hemos tenido suerte|Con respecto al tiempo, hemos tenido suerte|En cuanto al clima, tuvimos suerte|Respecto al clima, tuvimos suerte|En lo que respecta al tiempo, tuvimos suerte|Por lo que respecta al tiempo, tuvimos suerte', explain: '«Was … betrifft» ist en cuanto a oder (con) respecto a. a + el wird zu al.' },
    { type: 'translate', q: 'Anstatt zu lernen, ist er ins Kino gegangen.', answer: 'En lugar de estudiar, fue al cine|En vez de estudiar, fue al cine|En lugar de estudiar, se fue al cine|En vez de estudiar, se fue al cine|En lugar de estudiar, ha ido al cine|En vez de estudiar, ha ido al cine|En lugar de estudiar, se ha ido al cine|En vez de estudiar, se ha ido al cine|Fue al cine en lugar de estudiar|Fue al cine en vez de estudiar|Se fue al cine en lugar de estudiar|Se fue al cine en vez de estudiar', explain: 'en lugar de (oder en vez de) + Infinitiv = anstatt zu.' },
  ],
},
{
  id: 'b2_marcadores',
  name: 'Marcadores del discurso',
  de: 'Diskursmarker in Text und Gespräch',
  desc: 'es decir, de hecho, por cierto, sin embargo, por lo tanto, o sea, es que',
  area: 'conectores',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Diskursmarker sind kleine Wörter und Wendungen, die deinem Zuhörer zeigen, <b>wie es weitergeht</b>: Kommt ein Gegensatz? Eine Folge? Ein neues Thema? Ohne sie klingen Texte wie eine Liste einzelner Sätze. Mit ihnen wirkt dein Spanisch geordnet – und im Gespräch gewinnst du Zeit zum Nachdenken.</p>
<h3>1. Die wichtigsten Marker nach Aufgabe</h3>
<table>
<thead><tr><th>Aufgabe</th><th>Marker</th></tr></thead>
<tbody>
<tr><td>anders sagen, erklären</td><td>es decir, o sea, en otras palabras, mejor dicho (besser gesagt)</td></tr>
<tr><td>bekräftigen</td><td>de hecho (tatsächlich, sogar), en efecto, en realidad (eigentlich), desde luego (natürlich)</td></tr>
<tr><td>Thema einführen oder wechseln</td><td>en cuanto a, respecto a, por cierto (übrigens), a propósito</td></tr>
<tr><td>gliedern</td><td>en primer lugar, por un lado … por otro, por último</td></tr>
<tr><td>abschließen</td><td>en resumen, en definitiva</td></tr>
<tr><td>Gegensatz</td><td>sin embargo, no obstante, ahora bien, con todo, en cambio, por el contrario</td></tr>
<tr><td>Folge</td><td>por lo tanto, por consiguiente, así pues, de ahí que (+ Subjuntivo)</td></tr>
</tbody>
</table>
<div class="ex">Es vegetariano, <b>es decir</b>, no come carne. — Er ist Vegetarier, das heißt, er isst kein Fleisch.<br>Parece serio; <b>en realidad</b>, es muy divertido. — Er wirkt ernst; eigentlich ist er sehr lustig.<br>Había huelga; <b>de ahí que</b> llegáramos tarde. — Es war Streik; daher kamen wir zu spät.</div>
<h3>2. Feine Unterschiede beim Gegensatz</h3>
<ul>
<li><span class="es"><b>sin embargo / no obstante</b></span>: jedoch, trotzdem. Das Zweite schränkt das Erste ein.</li>
<li><span class="es"><b>en cambio</b></span>: dagegen, hingegen. Zwei Dinge werden verglichen: <span class="es">Yo madrugo; mi hermano, en cambio, se levanta tarde.</span></li>
<li><span class="es"><b>ahora bien</b></span>: allerdings. Leitet einen Einwand ein.</li>
</ul>
<h3>3. Gesprochen oder geschrieben?</h3>
<p>Im Gespräch hörst du ständig <span class="es"><b>pues, bueno, vamos, o sea, a ver</b></span> und <span class="es"><b>es que</b></span> (leitet eine Erklärung oder Entschuldigung ein: <span class="es">Es que no tengo tiempo.</span>). In einem formellen Text passen sie nicht. Dort schreibst du <span class="es">no obstante, por consiguiente, así pues, en definitiva</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Deutsche Marker stehen oft mitten im Satz und ohne Komma: «Er ist <b>jedoch</b> nicht gekommen.» Spanische Marker stehen meist am Satzanfang oder als Einschub und werden <b>durch Kommas abgetrennt</b>: <span class="es">Sin embargo, no vino.</span> / <span class="es">No vino, sin embargo.</span> Vorsicht auch bei wörtlichen Übersetzungen: «in der Tat» ist <span class="es"><b>de</b> hecho</span> (nicht <span class="es">en hecho</span>), «eigentlich» ist meist <span class="es">en realidad</span>, und «übrigens» ist <span class="es">por cierto</span>.</div>
<div class="tip"><b>Tipp:</b> Nach <span class="es">sin embargo</span>, <span class="es">por lo tanto</span> oder <span class="es">por eso</span> steht der Indikativ. Nur <span class="es">de ahí que</span> verlangt den Subjuntivo.</div>
`,
  items: [
    { type: 'mc', q: 'Es vegetariano, ___, no come carne ni pescado.', choices: ['es decir', 'sin embargo', 'por cierto', 'en cambio'], correct: 0, explain: 'es decir erklärt das vorher Gesagte mit anderen Worten: das heißt.' },
    { type: 'mc', q: 'Parece antipático; ___, es una persona muy amable.', choices: ['por lo tanto', 'en realidad', 'es decir', 'por último'], correct: 1, explain: 'en realidad stellt dem ersten Eindruck die Wirklichkeit gegenüber: eigentlich, in Wirklichkeit.' },
    { type: 'mc', q: 'Mañana tengo médico a las nueve. ___, ¿sabes algo de Laura?', choices: ['Por lo tanto', 'En cambio', 'Por cierto', 'Es decir'], correct: 2, explain: 'por cierto führt ein neues Thema ein, das einem gerade einfällt: übrigens.' },
    { type: 'mc', q: 'A mi hermano le encanta el fútbol; yo, ___, prefiero el baloncesto.', choices: ['por lo tanto', 'es decir', 'de hecho', 'en cambio'], correct: 3, explain: 'en cambio vergleicht zwei verschiedene Dinge: dagegen, hingegen.' },
    { type: 'mc', q: 'No ha estudiado nada en todo el curso; ___, ha suspendido.', choices: ['por consiguiente', 'no obstante', 'por cierto', 'mejor dicho'], correct: 0, explain: 'por consiguiente nennt die Folge: folglich.' },
    { type: 'mc', q: 'El piso es bonito y está bien situado. ___, es demasiado caro para nosotros.', choices: ['Por lo tanto', 'Ahora bien', 'Es decir', 'En efecto'], correct: 1, explain: 'ahora bien leitet einen Einwand ein: allerdings.' },
    { type: 'mc', q: 'Welcher Marker passt in einen formellen Bericht, aber kaum in ein lockeres Gespräch?', choices: ['o sea', 'pues', 'no obstante', 'vamos'], correct: 2, explain: 'no obstante gehört zur Schriftsprache. o sea, pues und vamos sind typisch für das Gespräch.' },
    { type: 'bucket', q: 'Was leistet der Marker?', buckets: ['Gegensatz', 'Folge', 'anders sagen'], entries: [['sin embargo', 0], ['por lo tanto', 1], ['o sea', 2], ['no obstante', 0], ['así pues', 1], ['en otras palabras', 2]], explain: 'Gegensatz: sin embargo, no obstante. Folge: por lo tanto, así pues. Umformulierung: o sea, en otras palabras.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['es decir', 'das heißt'], ['de hecho', 'tatsächlich'], ['por cierto', 'übrigens'], ['sin embargo', 'jedoch'], ['en resumen', 'kurz gesagt']], explain: 'Diese fünf Marker brauchst du in fast jedem längeren Text.' },
    { type: 'fill', q: 'Por un lado, el piso es céntrico; por ___, es muy ruidoso.', answer: 'otro|otro lado|otra parte', explain: 'Das Paar heißt por un lado … por otro (lado): einerseits … andererseits.' },
    { type: 'fill', q: 'No me gusta nada el pescado; de ___, no lo como nunca.', answer: 'hecho', explain: 'de hecho bekräftigt und verstärkt das Gesagte: tatsächlich, sogar.' },
    { type: 'fill', q: 'En primer ___, quiero dar las gracias a todos por venir.', answer: 'lugar', explain: 'en primer lugar = erstens, zunächst. So beginnt eine Aufzählung.' },
    { type: 'fill', q: 'Llega el lunes; mejor ___, el martes por la mañana.', answer: 'dicho', explain: 'mejor dicho korrigiert das vorher Gesagte: besser gesagt.' },
    { type: 'fill', q: 'En ___ a tu pregunta, todavía no tengo una respuesta.', answer: 'cuanto', explain: 'en cuanto a führt ein Thema ein: was … betrifft.' },
    { type: 'fill', q: 'Primero hablaré de la historia, después de la economía y, por ___, de la cultura.', answer: 'último', explain: 'por último schließt eine Aufzählung ab: zuletzt, schließlich.' },
    { type: 'cloze', q: '—¿Vienes al cine esta noche?\n—No puedo. {1} que tengo un examen mañana.\n—Vaya. {2} sea, que no te veo hasta el sábado.', answer: ['Es', 'O'], explain: 'es que leitet eine Erklärung oder Entschuldigung ein. o sea fasst zusammen, was daraus folgt: also, das heißt.' },
    { type: 'cloze', q: 'El plan tiene ventajas. Por un {1}, es barato; por {2}, es rápido. Ahora {3}, también tiene riesgos.', answer: ['lado', 'otro', 'bien'], explain: 'por un lado … por otro gliedert. ahora bien leitet den Einwand ein.' },
    { type: 'cloze', q: 'Mi jefa habla cinco idiomas, es {1}, es políglota. Yo, en {2}, solo hablo dos. Por lo {3}, a las reuniones internacionales siempre va ella.', answer: ['decir', 'cambio', 'tanto'], explain: 'es decir erklärt, en cambio stellt gegenüber, por lo tanto nennt die Folge.' },
    { type: 'sort', q: 'Übrigens, hast du Marta angerufen?', words: ['por cierto', 'has llamado', 'a', 'Marta'], answer: 'Por cierto, ¿has llamado a Marta?|¿Has llamado a Marta, por cierto?', explain: 'por cierto steht meist am Anfang und wird mit einem Komma abgetrennt.' },
    { type: 'sort', q: 'Er ist jedoch nicht gekommen.', words: ['sin embargo', 'no', 'ha', 'venido'], answer: 'Sin embargo, no ha venido|No ha venido, sin embargo', explain: 'sin embargo steht am Satzanfang oder am Ende, nicht wie «jedoch» mitten zwischen Hilfsverb und Partizip.' },
    { type: 'error', q: 'No tengo hambre; en hecho, acabo de comer.', bad: 'en', answer: 'de', explain: '«In der Tat» heißt de hecho, nicht en hecho.' },
    { type: 'error', q: 'Había mucho tráfico; de ahí que llegamos tarde.', bad: 'llegamos', answer: 'llegáramos|llegásemos', tag: 'modo', explain: 'de ahí que verlangt den Subjuntivo. In der Vergangenheit: llegáramos oder llegásemos.' },
    { type: 'error', q: 'A mi hermana le gusta el mar; yo, por cambio, prefiero la montaña.', bad: 'por', answer: 'en', explain: 'Der Marker heißt en cambio = dagegen, hingegen.' },
    { type: 'transform', instr: 'Verbinde die beiden Sätze mit sin embargo.', q: 'Estudió mucho. No aprobó.', answer: 'Estudió mucho; sin embargo, no aprobó|Estudió mucho y, sin embargo, no aprobó|Estudió mucho; no aprobó, sin embargo|Estudió mucho, pero, sin embargo, no aprobó', explain: 'sin embargo steht nach einem Punkt oder Semikolon und wird mit Komma abgetrennt.' },
    { type: 'transform', instr: 'Ersetze por eso durch de ahí que. Achte auf den Modus.', q: 'Estaba enfermo; por eso no vino.', answer: 'Estaba enfermo; de ahí que no viniera|Estaba enfermo; de ahí que no viniese', tag: 'modo', explain: 'Nach de ahí que steht der Subjuntivo, hier in der Vergangenheit: viniera oder viniese.' },
    { type: 'transform', instr: 'Ersetze pero durch no obstante (formeller).', q: 'El precio es alto, pero la calidad es excelente.', answer: 'El precio es alto; no obstante, la calidad es excelente|El precio es alto; la calidad, no obstante, es excelente|El precio es alto; la calidad es excelente, no obstante', explain: 'no obstante ist die formelle Entsprechung von pero. Es wird durch Kommas abgetrennt.' },
    { type: 'translate', q: 'Das heißt, wir haben kein Geld.', answer: 'Es decir, no tenemos dinero|O sea, no tenemos dinero|Es decir, que no tenemos dinero|O sea, que no tenemos dinero|Esto es, no tenemos dinero|Es decir, nosotros no tenemos dinero', explain: '«Das heißt» als Marker ist es decir oder, lockerer, o sea.' },
    { type: 'translate', q: 'Eigentlich habe ich keine Lust.', answer: 'En realidad, no tengo ganas|La verdad es que no tengo ganas|En realidad, no me apetece|La verdad es que no me apetece|La verdad, no tengo ganas|Realmente no tengo ganas|En realidad, yo no tengo ganas', explain: '«Eigentlich» ist hier en realidad oder la verdad es que.' },
    { type: 'translate', q: 'Ich hingegen bleibe zu Hause.', answer: 'Yo, en cambio, me quedo en casa|En cambio, yo me quedo en casa|Yo me quedo en casa, en cambio|Yo, por el contrario, me quedo en casa|Por el contrario, yo me quedo en casa|Yo, sin embargo, me quedo en casa|En cambio, me quedo en casa', explain: '«Hingegen» beim Vergleich zweier Personen ist en cambio. Der Marker steht als Einschub zwischen Kommas.' },
    { type: 'translate', q: 'Kurz gesagt: Die Reise war ein Erfolg.', hint: 'Erfolg = el éxito', answer: 'En resumen, el viaje fue un éxito|En definitiva, el viaje fue un éxito|En resumen, el viaje ha sido un éxito|En definitiva, el viaje ha sido un éxito|En pocas palabras, el viaje fue un éxito|En pocas palabras, el viaje ha sido un éxito|Resumiendo, el viaje fue un éxito|Resumiendo, el viaje ha sido un éxito|En fin, el viaje fue un éxito|En suma, el viaje fue un éxito', explain: 'Zum Abschluss fasst en resumen oder en definitiva alles zusammen.' },
  ],
},
{
  id: 'b2_orden_lo',
  name: 'Orden de palabras, énfasis y lo neutro',
  de: 'Wortstellung, Hervorhebung und das neutrale lo',
  desc: 'A María la vi ayer · Fue Juan quien llamó · lo bueno, lo de ayer, lo difícil que es',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die spanische Wortstellung ist freier als die deutsche – aber nicht beliebig. Mit ihr steuerst du, <b>was wichtig ist</b>. Dazu kommt das kleine Wort <span class="es">lo</span>, mit dem du über «das Gute», «die Sache von gestern» oder «wie schwer es ist» sprichst.</p>
<h3>1. Objekt nach vorn: immer mit Pronomen</h3>
<p>Steht das Objekt vor dem Verb, weil es das Thema ist, musst du es mit <span class="es">lo, la, los, las</span> (oder <span class="es">le, les</span>) <b>wieder aufnehmen</b>.</p>
<div class="ex">A María <b>la</b> vi ayer. — Maria habe ich gestern gesehen.<br>Eso no <b>lo</b> sabía. — Das wusste ich nicht.<br>A mis padres <b>les</b> regalé un viaje. — Meinen Eltern habe ich eine Reise geschenkt.</div>
<h3>2. Subjekt nach dem Verb</h3>
<p>Neue Information steht gern am Satzende. Deshalb folgt das Subjekt oft dem Verb: <span class="es">Ha llamado <b>tu madre</b>. Me gusta <b>este barrio</b>. No sé qué quiere <b>Pedro</b>.</span></p>
<h3>3. Hervorheben mit ser</h3>
<table>
<thead><tr><th>Betont wird</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>eine Person</td><td><b>Fue</b> Juan <b>quien</b> llamó. / Fue Juan <b>el que</b> llamó.</td></tr>
<tr><td>eine Sache oder Handlung</td><td><b>Lo que</b> quiero <b>es</b> descansar.</td></tr>
<tr><td>ein Ort</td><td><b>Es</b> aquí <b>donde</b> nos conocimos.</td></tr>
<tr><td>eine Zeit</td><td><b>Fue</b> en 2010 <b>cuando</b> nos casamos.</td></tr>
</tbody>
</table>
<h3>4. Das neutrale lo</h3>
<ul>
<li><b>lo + Adjektiv</b> = das …e: <span class="es">lo bueno, lo mejor, lo importante</span></li>
<li><b>lo + Adjektiv/Adverb + que</b> = wie (sehr): <span class="es">No sabes lo difícil que es. ¡Lo bien que canta!</span> Das Adjektiv wird angeglichen: <span class="es">lo car<b>as</b> que son</span>.</li>
<li><b>lo de</b> = die Sache mit: <span class="es">lo de ayer, lo de Marta</span></li>
<li><b>lo que</b> = das, was: <span class="es">Lo que dices es verdad.</span></li>
<li>Feste Wendungen: <span class="es">a lo mejor</span> (vielleicht), <span class="es">por lo visto</span> (anscheinend), <span class="es">por lo menos</span> (wenigstens)</li>
</ul>
<h3>5. Artikel statt Possessiv</h3>
<p>Bei Körperteilen und Kleidung steht der <b>Artikel</b>. Wem etwas gehört, zeigt das Pronomen: <span class="es"><b>Me</b> duele <b>la</b> cabeza. <b>Se</b> quitó <b>el</b> abrigo. <b>Me</b> lavo <b>las</b> manos.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen stellst du das Objekt einfach nach vorn: «Maria habe ich gestern gesehen.» Im Spanischen fehlt dann etwas: <span class="es">A María vi ayer</span> ist falsch, es muss <span class="es">A María <b>la</b> vi ayer</span> heißen. Und «mein Kopf tut weh» oder «er zog seinen Mantel aus» wird nicht mit <span class="es">mi</span> oder <span class="es">su</span> übersetzt, sondern mit Artikel und Pronomen: <span class="es">Me duele la cabeza.</span> Für «das Gute» gibt es kein Substantiv wie im Deutschen, sondern <span class="es">lo bueno</span> – nie <span class="es">el bueno</span> (das wäre «der Gute»).</div>
<div class="tip"><b>Tipp:</b> Nach <span class="es">a lo mejor</span> steht der Indikativ: <span class="es">A lo mejor viene mañana.</span></div>
`,
  items: [
    { type: 'mc', q: 'A María ___ vi ayer en el mercado.', choices: ['la', 'lo', 'se', 'ella'], correct: 0, explain: 'Das Objekt A María steht vorn und muss mit dem passenden Pronomen wieder aufgenommen werden: la.' },
    { type: 'mc', q: 'Fue Juan ___ llamó anoche, no Pedro.', choices: ['cual', 'quien', 'cuyo', 'lo que'], correct: 1, explain: 'Hervorhebung einer Person: ser + Person + quien (oder el que) + Verb.' },
    { type: 'mc', q: '___ quiero es descansar un poco.', choices: ['Que', 'El que', 'Lo que', 'Lo cual'], correct: 2, explain: 'lo que = das, was. Damit hebt man eine Sache oder Handlung hervor: Lo que quiero es …' },
    { type: 'mc', q: 'No te imaginas ___ difícil que es este examen.', choices: ['el', 'la', 'tan', 'lo'], correct: 3, explain: 'lo + Adjektiv + que drückt aus, wie sehr etwas zutrifft: wie schwer diese Prüfung ist.' },
    { type: 'mc', q: '¿Te has enterado de ___ de Marta? Ha dejado el trabajo.', choices: ['lo', 'el', 'le', 'ello'], correct: 0, explain: 'lo de + Name = die Sache mit … Das neutrale lo steht für etwas, das man nicht genauer benennt.' },
    { type: 'mc', q: 'Es en este bar ___ nos conocimos.', choices: ['cuando', 'donde', 'quien', 'lo que'], correct: 1, explain: 'Wird ein Ort hervorgehoben, folgt donde: Es en este bar donde …' },
    { type: 'bucket', q: 'Richtig oder falsch?', buckets: ['richtig', 'falsch'], entries: [['A mi padre lo vi ayer.', 0], ['A mi padre vi ayer.', 1], ['Me lavo las manos.', 0], ['Me lavo mis manos.', 1], ['Lo importante es participar.', 0], ['El importante es participar.', 1]], explain: 'Ein vorangestelltes Objekt braucht ein Pronomen; bei Körperteilen steht der Artikel; «das Wichtige» ist lo importante.' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['a lo mejor', 'vielleicht'], ['por lo visto', 'anscheinend'], ['por lo menos', 'wenigstens'], ['lo de ayer', 'die Sache von gestern'], ['lo mejor', 'das Beste']], explain: 'Das neutrale lo steckt in vielen festen Wendungen.' },
    { type: 'fill', q: 'A mis padres ___ llamo todos los domingos.', answer: 'los|les', explain: 'Das vorangestellte Objekt a mis padres wird mit los wieder aufgenommen. Für Personen ist in Spanien auch les üblich.' },
    { type: 'fill', q: '___ bueno de este trabajo es el horario.', answer: 'Lo', explain: 'lo + Adjektiv = das Gute. el bueno würde «der Gute» (eine Person) bedeuten.' },
    { type: 'fill', q: 'No sabes ___ bien que canta tu hija.', answer: 'lo', explain: 'lo + Adverb + que: wie gut deine Tochter singt.' },
    { type: 'fill', q: 'Hacía calor en el tren y Pedro se quitó ___ chaqueta.', answer: 'la', explain: 'Bei Kleidung steht der Artikel. Wem die Jacke gehört, zeigt schon se.' },
    { type: 'fill', q: 'Fueron mis abuelos ___ me enseñaron a nadar.', answer: 'quienes|los que', explain: 'Hervorhebung von Personen in der Mehrzahl: quienes oder los que.' },
    { type: 'fill', q: 'Por lo ___, ya no viven aquí: en el buzón hay otro nombre.', answer: 'visto', explain: 'por lo visto = anscheinend, wie man sieht.' },
    { type: 'cloze', q: '—¿Has visto a Ana y a Luis?\n—A Ana {1} he visto en la cafetería, pero a Luis no {2} he visto en todo el día.', answer: ['la', 'lo|le'], explain: 'Beide Objekte stehen vorn und werden wieder aufgenommen: Ana – la, Luis – lo (in Spanien auch le).' },
    { type: 'cloze', q: '{1} mejor del viaje fue la comida. {2} que menos me gustó fue el hotel: no te imaginas lo sucio {3} estaba.', answer: ['Lo', 'Lo', 'que'], explain: 'lo mejor = das Beste; lo que = das, was; lo + Adjektiv + que = wie (schmutzig).' },
    { type: 'cloze', q: '—¿Qué te pasa?\n—Me duelen {1} pies y tengo {2} manos heladas. {3} lo menos, ya estamos en casa.', answer: ['los', 'las', 'Por'], explain: 'Bei Körperteilen steht der Artikel, nicht mis. por lo menos = wenigstens.' },
    { type: 'sort', q: 'Dieses Auto hat mein Bruder gekauft.', words: ['este coche', 'lo', 'compró', 'mi hermano'], answer: 'Este coche lo compró mi hermano', explain: 'Objekt vorn, Pronomen lo vor dem Verb, das Subjekt als neue Information am Ende.' },
    { type: 'sort', q: 'Was ich brauche, ist ein Kaffee.', words: ['lo que', 'necesito', 'es', 'un café'], answer: 'Lo que necesito es un café|Un café es lo que necesito', explain: 'Lo que + Verb + es + das Hervorgehobene.' },
    { type: 'error', q: 'A tu hermana le vi ayer en el cine.', bad: 'le', answer: 'la', explain: 'ver hat ein direktes Objekt. Für eine Frau ist das Pronomen la; le ist hier nicht korrekt.' },
    { type: 'error', q: 'Me duele mi espalda desde ayer.', bad: 'mi', answer: 'la', explain: 'Bei Körperteilen steht der Artikel. Das Pronomen me zeigt schon, wessen Rücken es ist.' },
    { type: 'error', q: 'Fue en 2010 donde nos casamos.', bad: 'donde', answer: 'cuando', explain: 'Wird eine Zeitangabe hervorgehoben, folgt cuando, nicht donde.' },
    { type: 'transform', instr: 'Stelle das Objekt an den Satzanfang.', q: 'Vi a María ayer.', answer: 'A María la vi ayer|A María ayer la vi', explain: 'Vorangestelltes Objekt + Wiederaufnahme mit la.' },
    { type: 'transform', instr: 'Hebe das Subjekt hervor: Fue … quien …', q: 'Pedro rompió la ventana.', answer: 'Fue Pedro quien rompió la ventana|Fue Pedro el que rompió la ventana', explain: 'ser steht in derselben Zeit wie das Verb (fue – rompió), dann die Person, dann quien.' },
    { type: 'transform', instr: 'Beginne mit Lo que …', q: 'Me molesta el ruido.', answer: 'Lo que me molesta es el ruido', explain: 'Lo que + Verb + es + das Hervorgehobene: Was mich stört, ist der Lärm.' },
    { type: 'transform', instr: 'Forme um. Beginne mit No sabes lo …', q: '¡Qué cara es esta ciudad!', answer: 'No sabes lo cara que es esta ciudad', explain: 'lo + Adjektiv + que. Das Adjektiv bleibt angeglichen: cara (zu la ciudad).' },
    { type: 'translate', q: 'Das Beste ist das Wetter.', answer: 'Lo mejor es el tiempo|Lo mejor es el clima', explain: '«Das Beste» ist lo mejor – mit dem neutralen lo, nicht mit el.' },
    { type: 'translate', q: 'Meinen Bruder habe ich gestern gesehen. (Beginne mit dem Objekt.)', answer: 'A mi hermano lo vi ayer|A mi hermano le vi ayer|A mi hermano lo vi yo ayer|A mi hermano ayer lo vi', explain: 'Steht das Objekt vorn, wird es mit lo wieder aufgenommen (in Spanien für Männer auch le).' },
    { type: 'translate', q: 'Er hat sich das Bein gebrochen.', answer: 'Se ha roto la pierna|Se rompió la pierna|Él se ha roto la pierna|Él se rompió la pierna|Se ha roto una pierna|Se rompió una pierna', explain: 'Körperteil mit Artikel (la pierna); se zeigt, wessen Bein es ist. Nicht: su pierna.' },
    { type: 'translate', q: 'Die Sache von gestern tut mir leid.', answer: 'Siento lo de ayer|Siento mucho lo de ayer|Lamento lo de ayer|Lo de ayer lo siento|Lo siento por lo de ayer|Perdona por lo de ayer|Perdón por lo de ayer', explain: 'lo de + Zeitangabe = die Sache von … Ein Substantiv für «Sache» brauchst du nicht.' },
  ],
},
]);
