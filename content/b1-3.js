/* B1 — Teil 3: Verben der Veränderung, Verbgefüge II, se-Passiv, ser/estar mit Bedeutungswechsel, por/para, Verben mit Präposition, Verwechslungspaare, Konnektoren. */
AK.add('B1', [
{
  id: 'b1_verbos_cambio',
  name: 'Verbos de cambio',
  de: '«werden» auf Spanisch',
  desc: 'ponerse, volverse, hacerse, quedarse, convertirse en',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Im Deutschen reicht ein einziges Wort: <b>werden</b>. Du wirst rot, wirst Ärztin, wirst verrückt, wirst arbeitslos. Im Spanischen gibt es dieses eine Wort nicht. Du musst jedes Mal überlegen: <b>Was für eine Veränderung ist das?</b> Kurz oder dauerhaft? Gewollt oder einfach passiert?</p>
<h3>Die sechs wichtigsten Verben</h3>
<table>
<thead><tr><th>Verb</th><th>Art der Veränderung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>ponerse</b> + Adjektiv</td><td>plötzlich und vorübergehend: Stimmung, Aussehen, Gesundheit</td><td>Se puso rojo. Me pongo nerviosa.</td></tr>
<tr><td><b>volverse</b> + Adjektiv</td><td>der Charakter ändert sich, meist auf Dauer und ungewollt</td><td>Se ha vuelto muy egoísta. Se volvió loco.</td></tr>
<tr><td><b>hacerse</b> + Substantiv/Adjektiv</td><td>Beruf, Religion, Überzeugung; eigenes Zutun oder allmählich</td><td>Se hizo médica. Se hizo vegetariano.</td></tr>
<tr><td><b>quedarse</b> + Adjektiv/Partizip</td><td>Zustand als Ergebnis eines Ereignisses, oft ein Verlust</td><td>Se quedó solo. Se quedó sin trabajo.</td></tr>
<tr><td><b>convertirse en</b> + Substantiv</td><td>Verwandlung in etwas ganz anderes</td><td>El pueblo se convirtió en una ciudad.</td></tr>
<tr><td><b>llegar a ser</b></td><td>am Ende eines langen Weges, mit Mühe</td><td>Llegó a ser directora.</td></tr>
</tbody>
</table>
<h3>Typische Verbindungen zum Merken</h3>
<ul>
<li><span class="es">ponerse</span>: nervioso, rojo, triste, contento, furioso, enfermo, pálido, de mal humor</li>
<li><span class="es">volverse</span>: loco, egoísta, desconfiado, antipático, insoportable</li>
<li><span class="es">hacerse</span>: médico, abogada, budista, vegetariano, socio, amigos — und: <span class="es">hacerse mayor</span> (älter werden), <span class="es">se hace tarde</span> (es wird spät), <span class="es">se hace de noche</span> (es wird Nacht)</li>
<li><span class="es">quedarse</span>: solo, viudo, calvo, ciego, sordo, embarazada, dormido, callado, sin dinero, sin trabajo</li>
</ul>
<div class="ex">Cuando vio el precio, <b>se puso</b> pálido. — Als er den Preis sah, wurde er blass.<br>Desde que es jefe, <b>se ha vuelto</b> insoportable. — Seit er Chef ist, ist er unerträglich geworden.<br>Mi vecina <b>se ha quedado</b> embarazada. — Meine Nachbarin ist schwanger geworden.</div>
<h3>Oft gibt es ein eigenes Verb</h3>
<p>Viele Veränderungen drückt das Spanische mit einem einzigen Verb aus. Das klingt meistens am natürlichsten:</p>
<ul>
<li><span class="es">enfadarse</span> (wütend werden), <span class="es">enfermar</span> (krank werden), <span class="es">cansarse</span> (müde werden)</li>
<li><span class="es">adelgazar</span> (dünner werden), <span class="es">engordar</span> (dicker werden), <span class="es">envejecer</span> (alt werden)</li>
<li><span class="es">mejorar</span> (besser werden), <span class="es">empeorar</span> (schlechter werden)</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> «werden» hat im Deutschen noch zwei andere Aufgaben, und für beide brauchst du im Spanischen <b>kein</b> Verb der Veränderung. Zukunft: «Ich werde dich anrufen» heißt <span class="es">Te llamaré</span> oder <span class="es">Te voy a llamar</span>. Passiv: «Hier wird ein Haus gebaut» heißt <span class="es">Aquí se construye una casa</span>. Auch diese Sätze gehen anders: «Was willst du werden?» — <span class="es">¿Qué quieres ser?</span> «Ich werde dreißig.» — <span class="es">Cumplo treinta años.</span></div>
<div class="tip"><b>Tipp:</b> Stell dir zwei Fragen. Geht es wieder vorbei? Dann <span class="es">ponerse</span>. Hat jemand etwas verloren oder ist das Ergebnis ein neuer Zustand nach einem Ereignis? Dann <span class="es">quedarse</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Cuando el profesor le hizo la pregunta, Pablo ___ rojo.', choices: ['se puso', 'se hizo', 'se volvió', 'se convirtió'], correct: 0, explain: 'Rot werden passiert plötzlich und geht wieder vorbei: ponerse + Adjektiv.' },
    { type: 'mc', q: 'Después de estudiar seis años en la universidad, mi prima ___ médica.', choices: ['se puso', 'se quedó', 'se hizo', 'se volvió'], correct: 2, explain: 'Einen Beruf erreicht man durch eigenes Zutun: hacerse + Beruf.' },
    { type: 'mc', q: 'Desde que ganó la lotería, Andrés ___ muy egoísta. Ya no es el mismo de antes.', choices: ['se ha quedado', 'se ha vuelto', 'se ha convertido en'], correct: 1, explain: 'Der Charakter hat sich dauerhaft verändert: volverse + Adjektiv. Nach convertirse en steht ein Substantiv.' },
    { type: 'mc', q: 'Mi abuelo ___ viudo hace diez años.', choices: ['se puso', 'se hizo', 'se convirtió', 'se quedó'], correct: 3, explain: 'Witwer wird man durch ein Ereignis, und es ist ein Verlust: quedarse viudo.' },
    { type: 'mc', q: 'Con los años, aquel pueblo pequeño ___ una ciudad importante.', choices: ['se convirtió en', 'se puso', 'se quedó', 'se hizo en'], correct: 0, explain: 'Verwandlung in etwas anderes, mit Substantiv: convertirse en. hacerse steht ohne en.' },
    { type: 'mc', q: 'Wie sagst du: «Ich werde dich morgen anrufen»?', choices: ['Me hago llamarte mañana', 'Te llamaré mañana', 'Me pongo llamarte mañana'], correct: 1, explain: 'Hier ist «werden» nur das deutsche Futur. Im Spanischen nimmst du das Futuro (llamaré) oder ir a + Infinitiv.' },
    { type: 'mc', q: 'De mayor, mi hijo quiere ___ bombero.', choices: ['ponerse', 'volverse', 'ser', 'quedarse'], correct: 2, explain: '«Was willst du werden?» heißt ¿Qué quieres ser? Nach querer steht für den Berufswunsch einfach ser.' },
    { type: 'bucket', q: 'Welches Verb passt: ponerse oder quedarse?', buckets: ['ponerse', 'quedarse'], entries: [['nervioso', 0], ['sin trabajo', 1], ['embarazada', 1], ['pálido', 0], ['viudo', 1], ['de mal humor', 0]], explain: 'ponerse: kurze Veränderung von Stimmung oder Aussehen. quedarse: neuer Zustand als Ergebnis eines Ereignisses, oft ein Verlust.' },
    { type: 'pairs', q: 'Viele Veränderungen haben ein eigenes Verb. Ordne zu.', pairs: [['ponerse enfermo', 'enfermar'], ['ponerse furioso', 'enfadarse'], ['hacerse viejo', 'envejecer'], ['perder peso', 'adelgazar'], ['ponerse mejor', 'mejorar']], explain: 'Ein einzelnes Verb klingt oft am natürlichsten: enfermar, enfadarse, envejecer, adelgazar, mejorar.' },
    { type: 'fill', q: 'Siempre que tiene un examen, mi hermana ___ muy nerviosa. (ponerse)', answer: 'se pone', explain: 'ponerse im Präsens, 3. Person: se pone. Nervös werden ist eine kurze Veränderung.' },
    { type: 'fill', q: 'Tras el accidente, el pobre hombre ___ ciego. (quedarse)', answer: 'se quedó', explain: 'quedarse ciego: Zustand als Folge eines Ereignisses. Indefinido, 3. Person: se quedó.' },
    { type: 'fill', q: 'Empezó de camarero y, después de muchos años de trabajo, ___ a ser director del hotel.', answer: 'llegó|ha llegado', explain: 'llegar a ser: etwas am Ende eines langen Weges werden.' },
    { type: 'fill', q: 'Mis vecinos ___ vegetarianos el año pasado, después de ver un documental. (hacerse)', answer: 'se hicieron', explain: 'Eine Überzeugung nimmt man bewusst an: hacerse vegetariano. Indefinido, 3. Person Plural: se hicieron.' },
    { type: 'fill', q: 'Si comes tantos dulces, vas a ___. (dick werden: ein einziges Verb)', answer: 'engordar', explain: 'Für «dick werden» gibt es ein eigenes Verb: engordar. Das Gegenteil ist adelgazar.' },
    { type: 'fill', q: 'Vámonos a casa, que ___ tarde y mañana trabajo. (hacerse)', answer: 'se hace|se está haciendo|se ha hecho', explain: 'Feste Wendung: se hace tarde — es wird spät.' },
    { type: 'cloze', q: '—¿Qué le pasa a Carmen? Está muy seria.\n—Es que {1} (ponerse) triste cuando le hablé de su perro. Desde que murió, la pobre {2} (quedarse) muy sola.', answer: ['se puso|se ha puesto', 'se ha quedado|se quedó'], explain: 'ponerse triste: plötzliche Stimmung. quedarse solo: Zustand nach einem Verlust.' },
    { type: 'cloze', q: 'Ergänze mit ponerse, volverse oder quedarse in der passenden Form.\nMi tío era un hombre alegre, pero el año pasado perdió su empresa y {1} sin dinero. Poco a poco {2} muy desconfiado. Por suerte, cuando ve a sus nietos, todavía {3} contento.', answer: ['se quedó', 'se volvió|se ha vuelto|se fue volviendo', 'se pone'], explain: 'quedarse sin dinero (Verlust), volverse desconfiado (Charakter ändert sich), ponerse contento (Stimmung für den Moment).' },
    { type: 'cloze', q: '—¿Sabes algo de Julia?\n—Sí, {1} (hacerse) abogada y ahora trabaja en Bilbao.\n—¡Qué bien! ¿Y su hermano?\n—Uf, {2} (quedarse) sin trabajo el mes pasado y últimamente {3} (volverse) bastante antipático.', answer: ['se hizo|se ha hecho', 'se quedó', 'se ha vuelto|se volvió'], explain: 'hacerse + Beruf, quedarse sin trabajo, volverse + Charakter. Mit últimamente passt das Perfecto am besten.' },
    { type: 'sort', q: 'Meine Schwester ist Lehrerin geworden.', words: ['mi hermana', 'se', 'ha hecho', 'profesora'], answer: 'Mi hermana se ha hecho profesora|Se ha hecho profesora mi hermana', explain: 'hacerse + Beruf. Das Pronomen se steht vor dem konjugierten Verb ha.' },
    { type: 'sort', q: 'Er wurde wütend, als er die Rechnung sah.', words: ['se puso', 'furioso', 'cuando', 'vio', 'la factura'], answer: 'Se puso furioso cuando vio la factura|Cuando vio la factura se puso furioso', explain: 'ponerse furioso: plötzliche Reaktion, deshalb Indefinido.' },
    { type: 'error', q: 'Cuando vio la nota del examen, Marta se hizo muy contenta.', bad: 'hizo', answer: 'puso', explain: 'Eine Stimmung für den Moment steht mit ponerse: se puso contenta.' },
    { type: 'error', q: 'Mi tío se puso sin trabajo el año pasado.', bad: 'puso', answer: 'quedó', explain: 'Etwas verlieren und dann ohne es dastehen: quedarse sin trabajo.' },
    { type: 'error', q: 'Con los años, el pequeño taller se convirtió a una gran empresa.', bad: 'a', answer: 'en', explain: 'convertirse steht immer mit en: convertirse en algo.' },
    { type: 'transform', instr: 'Sag dasselbe mit einem einzigen Verb statt ponerse + Adjektiv.', q: 'Mi abuela se puso enferma en invierno.', answer: 'Mi abuela enfermó en invierno|Mi abuela se enfermó en invierno|En invierno mi abuela enfermó|En invierno enfermó mi abuela|En invierno mi abuela se enfermó', explain: 'ponerse enfermo = enfermar. In Spanien meist ohne se, in Lateinamerika oft enfermarse.' },
    { type: 'transform', instr: 'Sag dasselbe mit quedarse + calvo.', q: 'Luis perdió todo el pelo a los treinta años.', answer: 'Luis se quedó calvo a los treinta años|A los treinta años Luis se quedó calvo|A los treinta años se quedó calvo Luis|Se quedó calvo a los treinta años', explain: 'quedarse calvo: neuer Zustand als Ergebnis eines Verlusts.' },
    { type: 'transform', instr: 'Setze den Satz ins Indefinido. Beginne mit Ayer.', q: 'Mi hermana se pone muy nerviosa antes del examen.', answer: 'Ayer mi hermana se puso muy nerviosa antes del examen', explain: 'ponerse ist im Indefinido stark: se puso.' },
    { type: 'translate', q: 'Ich werde rot, wenn ich vor Leuten spreche.', hint: 'vor Leuten = en público', answer: 'Me pongo rojo cuando hablo en público|Me pongo roja cuando hablo en público|Me pongo colorado cuando hablo en público|Me pongo colorada cuando hablo en público|Cuando hablo en público me pongo rojo|Cuando hablo en público me pongo roja|Cuando hablo en público me pongo colorado|Cuando hablo en público me pongo colorada|Me pongo rojo al hablar en público|Me pongo roja al hablar en público', explain: 'Rot werden ist kurz und geht vorbei: ponerse rojo.' },
    { type: 'translate', q: 'Sie ist verrückt geworden.', answer: 'Se ha vuelto loca|Ella se ha vuelto loca|Se volvió loca|Ella se volvió loca', explain: 'volverse loco: Das Wesen der Person hat sich verändert.' },
    { type: 'translate', q: 'Meine Nachbarin ist schwanger geworden.', answer: 'Mi vecina se ha quedado embarazada|Mi vecina se quedó embarazada|Mi vecina ha quedado embarazada|Mi vecina quedó embarazada', explain: 'Feste Verbindung: quedarse embarazada. Nicht mit ponerse oder hacerse.' },
    { type: 'translate', q: 'Mein Bruder will Arzt werden.', answer: 'Mi hermano quiere ser médico|Mi hermano quiere hacerse médico|Mi hermano se quiere hacer médico', explain: 'Für den Berufswunsch reicht ser: quiere ser médico. hacerse médico geht auch.' },
  ],
},
{
  id: 'b1_perifrasis',
  name: 'Perífrasis verbales II',
  de: 'Verbgefüge II',
  desc: 'llevar + gerundio, seguir, dejar de, volver a, soler …',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Ein Verbgefüge ist ein konjugiertes Verb plus Infinitiv oder Gerundio. Zusammen sagen beide etwas Neues: seit wann, immer noch, wieder, gleich, nicht mehr. Aus A2 kennst du schon <span class="es">ir a, estar + gerundio, acabar de, tener que, empezar a</span>. Hier kommen die Gefüge dazu, mit denen dein Spanisch richtig natürlich klingt. Wo das Deutsche ein kleines Wort nimmt (seit, noch, wieder, fast), nimmt das Spanische gern ein Verb.</p>
<h3>1. Dauer: seit wann und immer noch</h3>
<table>
<thead><tr><th>Gefüge</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>llevar</b> + Zeit + Gerundio</td><td>seit … etwas tun</td><td>Llevo dos años estudiando español.</td></tr>
<tr><td><b>llevar</b> + Zeit + <b>sin</b> + Infinitiv</td><td>seit … etwas nicht mehr tun</td><td>Llevo un mes sin fumar.</td></tr>
<tr><td><b>seguir / continuar</b> + Gerundio</td><td>immer noch, weiter</td><td>Sigue viviendo en Vigo.</td></tr>
<tr><td><b>seguir sin</b> + Infinitiv</td><td>immer noch nicht</td><td>Sigo sin entenderlo.</td></tr>
</tbody>
</table>
<h3>2. Anfang, Ende, Wiederholung</h3>
<table>
<thead><tr><th>Gefüge</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>estar a punto de</b> + Infinitiv</td><td>kurz davor sein</td><td>Estoy a punto de salir.</td></tr>
<tr><td><b>ponerse a</b> + Infinitiv</td><td>anfangen, sich daranmachen</td><td>Se puso a llover. Me puse a estudiar.</td></tr>
<tr><td><b>echarse a</b> + Infinitiv</td><td>plötzlich losbrechen (reír, llorar, correr)</td><td>Se echó a llorar.</td></tr>
<tr><td><b>dejar de</b> + Infinitiv</td><td>aufhören</td><td>He dejado de fumar.</td></tr>
<tr><td><b>acabar de</b> + Infinitiv</td><td>gerade eben getan haben</td><td>Acabo de llegar.</td></tr>
<tr><td><b>volver a</b> + Infinitiv</td><td>wieder, noch einmal</td><td>Volvió a llamar.</td></tr>
</tbody>
</table>
<h3>3. Gewohnheit, Pflicht, Vermutung</h3>
<ul>
<li><b>soler</b> + Infinitiv: normalerweise etwas tun. Nur im Präsens und Imperfecto: <span class="es">Suelo cenar tarde. Solíamos ir al pueblo.</span></li>
<li><b>tener que</b> + Infinitiv: müssen, weil es nötig ist. <span class="es">Tengo que trabajar mañana.</span></li>
<li><b>deber</b> + Infinitiv: sollen, eine Pflicht oder ein Rat. <span class="es">Debes decirle la verdad.</span></li>
<li><b>deber de</b> + Infinitiv: eine Vermutung. <span class="es">Deben de ser las once.</span> — Es ist wohl elf.</li>
</ul>
<p>Ein Ausblick: <span class="es">ir</span> + Gerundio heißt «nach und nach» (<span class="es">Voy entendiendo</span> — Langsam verstehe ich es). <span class="es">acabar</span> + Gerundio heißt «am Ende doch» (<span class="es">Acabó aceptando</span>). Verwechsle das nicht mit <span class="es">acabar de</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> «Ich lerne seit zwei Jahren Spanisch.» Für «seit» + Zeitraum hast du zwei gute Wege: <span class="es">Llevo dos años estudiando español</span> oder <span class="es">Estudio español desde hace dos años</span>. Falsch ist <span class="es">desde dos años</span>: <span class="es">desde</span> allein steht nur vor einem Zeitpunkt (<span class="es">desde 2020, desde el lunes</span>). Und wie im Deutschen bleibt das Verb im Präsens, weil die Sache noch andauert.</div>
<div class="tip"><b>Tipp:</b> Pronomen hängen am Infinitiv oder Gerundio oder stehen vor dem ersten Verb: <span class="es">Llevo una hora esperándote</span> = <span class="es">Te llevo esperando una hora</span>. Nie dazwischen.</div>
`,
  items: [
    { type: 'mc', q: '___ tres horas esperando el autobús y todavía no ha llegado.', choices: ['Llevo', 'Estoy', 'Suelo', 'Tengo'], correct: 0, explain: 'Zeitraum + Gerundio: llevar + Zeit + Gerundio bedeutet «seit … etwas tun».' },
    { type: 'mc', q: 'Aunque tiene ochenta años, mi abuelo ___ trabajando en su huerto todos los días.', choices: ['lleva', 'sigue', 'suele', 'deja'], correct: 1, explain: 'seguir + Gerundio: immer noch etwas tun. soler und dejar de brauchen den Infinitiv, llevar braucht eine Zeitangabe.' },
    { type: 'mc', q: 'Was bedeutet: «Deben de ser las once»?', choices: ['Um elf Uhr müssen sie da sein.', 'Es ist schon nach elf.', 'Es ist wahrscheinlich elf Uhr.'], correct: 2, explain: 'deber de + Infinitiv drückt eine Vermutung aus. Die Pflicht steht ohne de: deben ser puntuales.' },
    { type: 'mc', q: 'Cuando oyó el chiste, toda la clase ___ a reír.', choices: ['se dejó', 'se llevó', 'se acabó', 'se echó'], correct: 3, explain: 'echarse a + Infinitiv: plötzlich losbrechen. Typisch mit reír, llorar und correr.' },
    { type: 'mc', q: 'El médico me ha dicho que ___ de fumar.', choices: ['deje', 'vuelva', 'siga', 'suela'], correct: 0, explain: 'dejar de + Infinitiv: aufhören. volver braucht a, seguir das Gerundio.' },
    { type: 'mc', q: 'No encuentro las llaves. Llevo media hora ___.', choices: ['buscarlas', 'buscándolas', 'buscadas', 'a buscarlas'], correct: 1, explain: 'Nach llevar + Zeit steht das Gerundio. Das Pronomen hängt daran: buscándolas.' },
    { type: 'mc', q: 'De niños, mis hermanos y yo ___ pasar el verano en el pueblo de mis abuelos.', choices: ['solimos', 'dejábamos', 'solíamos', 'llevábamos'], correct: 2, explain: 'soler gibt es nur im Präsens und Imperfecto. Gewohnheit in der Vergangenheit: solíamos + Infinitiv.' },
    { type: 'bucket', q: 'Was folgt: Infinitiv oder Gerundio?', buckets: ['+ Infinitivo', '+ Gerundio'], entries: [['dejar de …', 0], ['seguir …', 1], ['volver a …', 0], ['llevar dos años …', 1], ['estar a punto de …', 0], ['continuar …', 1]], explain: 'Nach einer Präposition (de, a) steht immer der Infinitiv. seguir, continuar und llevar + Zeit stehen mit dem Gerundio.' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['Acabo de comer', 'Ich habe gerade gegessen'], ['Vuelvo a comer', 'Ich esse noch einmal'], ['Dejo de comer', 'Ich höre auf zu essen'], ['Me pongo a comer', 'Ich fange an zu essen'], ['Suelo comer', 'Ich esse normalerweise']], explain: 'acabar de: gerade getan. volver a: wieder. dejar de: aufhören. ponerse a: anfangen. soler: gewöhnlich tun.' },
    { type: 'fill', q: 'Llevamos dos años ___ en este barrio y nos encanta. (vivir)', answer: 'viviendo', explain: 'llevar + Zeit + Gerundio: Wir wohnen seit zwei Jahren hier.' },
    { type: 'fill', q: 'Mi padre lleva tres meses sin ___: lo dejó en enero. (fumar)', answer: 'fumar', explain: 'Nach der Präposition sin steht der Infinitiv: llevar + Zeit + sin + Infinitiv.' },
    { type: 'fill', q: 'En cuanto llegó a casa, Elena ___ a preparar la cena. (ponerse)', answer: 'se puso', explain: 'ponerse a + Infinitiv: sich an etwas machen. Indefinido: se puso.' },
    { type: 'fill', q: 'Los domingos (nosotros) ___ comer en casa de mis suegros; es casi una tradición. (soler)', answer: 'solemos', explain: 'soler + Infinitiv für Gewohnheiten. In der nosotros-Form bleibt der Stamm: solemos.' },
    { type: 'fill', q: 'Suspendí el examen, así que en junio tendré que volver ___ hacerlo.', answer: 'a', explain: 'volver a + Infinitiv: etwas noch einmal tun.' },
    { type: 'cloze', q: '—¿Todavía trabajas en el banco?\n—Sí, {1} (seguir) trabajando allí. Ya {2} (llevar) diez años en la misma oficina.\n—¿Y no piensas cambiar?\n—A veces lo pienso, pero {3} (soler) olvidarlo pronto.', answer: ['sigo', 'llevo', 'suelo'], explain: 'seguir + Gerundio (immer noch), llevar + Zeit (seit), soler + Infinitiv (normalerweise). seguir: e wird zu i, soler: o wird zu ue.' },
    { type: 'cloze', q: 'Anoche estaba a punto de {1} (acostarse) cuando me llamó Raúl. Me contó que había dejado de {2} (salir) con Laura y se echó a {3} (llorar).', answer: ['acostarme', 'salir', 'llorar'], explain: 'Nach de und a steht der Infinitiv. Das Reflexivpronomen passt sich an: yo, also acostarme.' },
    { type: 'cloze', q: '—¿Quieres un café?\n—No, gracias, {1} de tomar uno ahora mismo.\n—¿Y un cigarrillo?\n—Tampoco: {2} de fumar el año pasado y no quiero {3} a empezar.', answer: ['acabo', 'dejé', 'volver'], explain: 'acabar de: gerade getan (Präsens!). dejar de: aufhören. volver a: wieder anfangen.' },
    { type: 'sort', q: 'Ich lerne seit einem Jahr Spanisch.', words: ['llevo', 'un año', 'estudiando', 'español'], answer: 'Llevo un año estudiando español|Llevo estudiando español un año', explain: 'llevar + Zeit + Gerundio. Kein desde, kein estar.' },
    { type: 'sort', q: 'Plötzlich fing es an zu regnen.', words: ['de repente', 'se puso', 'a', 'llover'], answer: 'De repente se puso a llover|Se puso a llover de repente', explain: 'ponerse a + Infinitiv: Etwas beginnt plötzlich.' },
    { type: 'error', q: 'Llevo tres años estudio en esta universidad.', bad: 'estudio', answer: 'estudiando', explain: 'Nach llevar + Zeit steht das Gerundio: Llevo tres años estudiando.' },
    { type: 'error', q: 'Mi hermano dejó a fumar el año pasado.', bad: 'a', answer: 'de', explain: 'Aufhören heißt dejar de + Infinitiv.' },
    { type: 'error', q: 'Trabajo en esta empresa desde cinco años.', bad: 'desde', answer: 'desde hace', explain: 'Vor einem Zeitraum steht desde hace. desde allein steht nur vor einem Zeitpunkt: desde 2020.' },
    { type: 'transform', instr: 'Sag dasselbe mit llevar + Gerundio.', q: 'Vivo en Madrid desde hace cinco años.', answer: 'Llevo cinco años viviendo en Madrid|Llevo viviendo en Madrid cinco años|Yo llevo cinco años viviendo en Madrid', explain: 'desde hace + Zeitraum = llevar + Zeitraum + Gerundio.' },
    { type: 'transform', instr: 'Sag dasselbe mit volver a + Infinitiv.', q: 'Ayer vi otra vez esa película.', answer: 'Ayer volví a ver esa película|Volví a ver esa película ayer|Ayer yo volví a ver esa película', explain: 'otra vez = volver a + Infinitiv. Indefinido: volví.' },
    { type: 'transform', instr: 'Sag dasselbe mit soler + Infinitiv.', q: 'Normalmente ceno a las nueve.', answer: 'Suelo cenar a las nueve|Yo suelo cenar a las nueve|Normalmente suelo cenar a las nueve', explain: 'soler ersetzt normalmente. Danach steht der Infinitiv: suelo cenar.' },
    { type: 'transform', instr: 'Sag dasselbe mit seguir sin + Infinitiv.', q: 'Todavía no sé la respuesta.', answer: 'Sigo sin saber la respuesta|Yo sigo sin saber la respuesta', explain: 'seguir sin + Infinitiv: immer noch nicht.' },
    { type: 'translate', q: 'Ich warte seit zwanzig Minuten auf dich.', answer: 'Llevo veinte minutos esperándote|Te llevo esperando veinte minutos|Llevo esperándote veinte minutos|Te llevo veinte minutos esperando|Te espero desde hace veinte minutos|Te estoy esperando desde hace veinte minutos|Estoy esperándote desde hace veinte minutos|Hace veinte minutos que te espero|Hace veinte minutos que te estoy esperando', explain: '«seit» + Zeitraum: llevar + Zeit + Gerundio oder desde hace. Nie desde allein.' },
    { type: 'translate', q: 'Hör auf zu schreien!', answer: '¡Deja de gritar!|¡Dejad de gritar!|¡Deje de gritar!|¡Dejen de gritar!', explain: 'dejar de + Infinitiv im Imperativ: deja de gritar.' },
    { type: 'translate', q: 'Wir waren kurz davor, das Haus zu verkaufen.', answer: 'Estábamos a punto de vender la casa|Estuvimos a punto de vender la casa|Nosotros estábamos a punto de vender la casa', explain: 'estar a punto de + Infinitiv: kurz davor sein.' },
    { type: 'translate', q: 'Er arbeitet immer noch in derselben Firma.', answer: 'Sigue trabajando en la misma empresa|Él sigue trabajando en la misma empresa|Continúa trabajando en la misma empresa|Todavía trabaja en la misma empresa|Aún trabaja en la misma empresa|Todavía sigue trabajando en la misma empresa|Sigue trabajando en la misma compañía', explain: '«immer noch» + Verb: seguir + Gerundio. todavía + Präsens geht auch.' },
  ],
},
{
  id: 'b1_se_pasiva',
  name: 'Pasiva refleja y se impersonal',
  de: 'Passiv und «man» mit se',
  desc: 'se venden pisos, se vive bien, se me ha caído',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Oft ist egal oder unbekannt, <b>wer</b> etwas tut. Im Deutschen sagst du dann «man» oder nimmst das Passiv mit «werden»: «Hier spricht man Spanisch», «Hier wird Spanisch gesprochen». Im Spanischen erledigt das fast immer ein kleines Wort: <b>se</b>.</p>
<h3>1. Passiv mit se: Das Verb richtet sich nach der Sache</h3>
<p>Bauplan: <b>se + Verb in der 3. Person + Sache</b>. Ist die Sache im Plural, steht auch das Verb im Plural.</p>
<div class="ex"><b>Se vende</b> piso. — Wohnung zu verkaufen.<br><b>Se venden</b> pisos. — Wohnungen zu verkaufen.<br>La iglesia <b>se construyó</b> en 1900. — Die Kirche wurde 1900 gebaut.<br><b>Se han encontrado</b> unas llaves. — Es wurden Schlüssel gefunden.</div>
<h3>2. Unpersönliches se: «man»</h3>
<p>Gibt es keine Sache, nach der sich das Verb richten kann, bleibt es in der <b>3. Person Singular</b>:</p>
<ul>
<li>ohne Ergänzung: <span class="es">Aquí se vive bien. En España se cena tarde.</span></li>
<li>mit Infinitiv oder Nebensatz: <span class="es">No se puede fumar. Se dice que va a nevar.</span></li>
<li>bei Personen mit <span class="es">a</span>: <span class="es">Se busca a los testigos.</span> (nicht <span class="es">se buscan a</span>)</li>
</ul>
<h3>3. Andere Wege, «man» zu sagen</h3>
<ul>
<li><b>3. Person Plural</b> ohne Subjekt: <span class="es">Dicen que va a llover. Me han robado el móvil. Llaman a la puerta.</span></li>
<li><b>uno / una</b>: <span class="es">Uno nunca sabe.</span> Das brauchst du vor allem bei reflexiven Verben, denn zweimal se geht nicht: <span class="es">Uno se levanta temprano.</span></li>
</ul>
<h3>4. Ungewolltes se: Es ist mir passiert</h3>
<p>Wenn etwas ohne Absicht passiert, sagt das Spanische: <b>se + me/te/le/nos/os/les + Verb</b>. Das Verb richtet sich wieder nach der Sache.</p>
<div class="ex"><b>Se me ha caído</b> el vaso. — Mir ist das Glas heruntergefallen.<br><b>Se me olvidaron</b> las llaves. — Ich habe die Schlüssel vergessen.<br><b>Se nos ha roto</b> la tele. — Uns ist der Fernseher kaputtgegangen.</div>
<h3>5. Ausblick: Passiv mit ser</h3>
<p>Das Passiv mit <span class="es">ser</span> + Partizip gibt es auch, vor allem in Zeitungen und wenn der Täter genannt wird: <span class="es">El museo <b>fue diseñado por</b> un arquitecto famoso.</span> Im Gespräch hörst du es selten. Mit <span class="es">se</span> nennst du den Täter nicht.</p>
<div class="de"><b>Anders als im Deutschen:</b> Übersetze das werden-Passiv nicht Wort für Wort. «Hier wird Spanisch gesprochen» heißt <span class="es">Aquí se habla español</span>, nicht <span class="es">Aquí es hablado español</span>. Und «man» ist kein eigenes Wort: nicht <span class="es">hombre</span>, sondern <span class="es">se</span>. Achte außerdem auf den Plural: Deutsch «man verkauft Wohnungen» bleibt im Singular, Spanisch sagt <span class="es">se vende<b>n</b> pisos</span>.</div>
<div class="tip"><b>Tipp:</b> Reihenfolge der Pronomen: <span class="es">se</span> steht immer zuerst. <span class="es">Se me ha caído</span>, nie <span class="es">me se ha caído</span>.</div>
`,
  items: [
    { type: 'mc', q: 'En esta tienda ___ libros de segunda mano.', choices: ['se vende', 'se venden', 'se vendemos', 'es vendido'], correct: 1, explain: 'Passiv mit se: Das Verb richtet sich nach der Sache. libros ist Plural, also se venden.' },
    { type: 'mc', q: 'En España ___ bastante tarde.', choices: ['se cena', 'se cenan', 'es cenado', 'cenan se'], correct: 0, explain: 'Unpersönliches se ohne Sache: Das Verb steht in der 3. Person Singular.' },
    { type: 'mc', q: 'La policía informa: ___ a dos testigos del accidente.', choices: ['se buscan', 'se buscamos', 'se busca', 'son buscando'], correct: 2, explain: 'Bei Personen mit a bleibt das Verb im Singular: se busca a dos testigos.' },
    { type: 'mc', q: '¡Ay, no! ___ las llaves en casa.', choices: ['Se me ha olvidado', 'Me se han olvidado', 'Se han olvidado me', 'Se me han olvidado'], correct: 3, explain: 'Ungewolltes se: se + me + Verb. Das Verb richtet sich nach las llaves (Plural). se steht immer zuerst.' },
    { type: 'mc', q: 'Wie sagst du am natürlichsten: «Hier wird Spanisch gesprochen»?', choices: ['Aquí es hablado español', 'Aquí se habla español', 'Aquí hombre habla español'], correct: 1, explain: 'Das deutsche werden-Passiv ohne Täter wird im Spanischen fast immer mit se ausgedrückt.' },
    { type: 'mc', q: '___ que mañana va a nevar en toda la región.', choices: ['Dicen', 'Se dicen', 'Es dicho', 'Uno dicen'], correct: 0, explain: '3. Person Plural ohne Subjekt bedeutet «man»: Dicen que … Möglich wäre auch Se dice que … im Singular.' },
    { type: 'mc', q: 'Con este trabajo, ___ muy temprano todos los días.', choices: ['se se levanta', 'se levantan uno', 'uno se levanta'], correct: 2, explain: 'levantarse hat schon ein se. Zweimal se geht nicht, deshalb nimmst du uno.' },
    { type: 'mc', q: 'El «Guernica» ___ por Picasso en 1937.', choices: ['se pintó', 'fue pintado', 'pintaron', 'fue pintando'], correct: 1, explain: 'Wird der Täter mit por genannt, brauchst du das Passiv mit ser + Partizip. Mit se nennt man den Täter nicht.' },
    { type: 'bucket', q: 'Ein Schild im Fenster: Singular oder Plural?', buckets: ['Se vende …', 'Se venden …'], entries: [['piso céntrico', 0], ['coches usados', 1], ['esta casa', 0], ['muebles antiguos', 1], ['una bicicleta', 0], ['entradas', 1]], explain: 'Das Verb richtet sich nach der Sache: eine Sache, dann se vende; mehrere, dann se venden.' },
    { type: 'pairs', q: 'Ohne Absicht passiert. Ordne zu.', pairs: [['Se me ha caído el vaso', 'Mir ist das Glas heruntergefallen'], ['Se me ha roto el vaso', 'Mir ist das Glas kaputtgegangen'], ['Se me ha olvidado el vaso', 'Ich habe das Glas vergessen'], ['Se me ha perdido el vaso', 'Ich habe das Glas verloren'], ['Se me ha acabado el café', 'Mir ist der Kaffee ausgegangen']], explain: 'se + me + Verb: Etwas passiert mir, ohne dass ich es will. caerse, romperse, olvidarse, perderse, acabarse.' },
    { type: 'fill', q: 'En este restaurante ___ unas paellas buenísimas. (hacer, mit se)', answer: 'se hacen', explain: 'unas paellas ist Plural, also se hacen.' },
    { type: 'fill', q: 'Esta iglesia ___ en el siglo XV. (construir, mit se)', answer: 'se construyó', explain: 'Passiv mit se im Indefinido. la iglesia ist Singular: se construyó (mit y).' },
    { type: 'fill', q: '¿Cómo ___ «Feierabend» en español? (decir, mit se)', answer: 'se dice', explain: 'Feste Frage mit unpersönlichem se: ¿Cómo se dice …?' },
    { type: 'fill', q: 'Perdona el retraso: ___ me ha estropeado el coche.', answer: 'se', explain: 'Ungewolltes se: se me ha estropeado — mir ist das Auto kaputtgegangen.' },
    { type: 'fill', q: 'Ayer se nos ___ dos platos mientras fregábamos. (romper)', answer: 'rompieron', explain: 'Das Verb richtet sich nach dos platos (Plural). Ayer verlangt das Indefinido: se nos rompieron.' },
    { type: 'cloze', q: 'Ergänze mit se + Verb.\n—Perdone, ¿{1} (poder) pagar con tarjeta?\n—Lo siento, aquí solo {2} (aceptar) dinero en efectivo.\n—¿Y a qué hora {3} (cerrar)?\n—A las ocho.', answer: ['se puede', 'se acepta', 'se cierra'], explain: 'Unpersönlich: se puede + Infinitiv. dinero ist Singular: se acepta. se cierra: man schließt.' },
    { type: 'cloze', q: 'Ayer fue un día horrible. Primero, a mí se {1} cayó el móvil al suelo. Después, a mi hermano se {2} olvidaron las entradas del concierto. Y al final, a los dos se {3} escapó el último autobús.', answer: ['me', 'le', 'nos'], explain: 'Das Pronomen zeigt, wem es passiert ist: a mí – me, a mi hermano – le, a los dos (wir) – nos.' },
    { type: 'cloze', q: 'Ergänze mit se + Verb.\nLa Sagrada Familia {1} (empezar) a construir en 1882. Todavía hoy {2} (seguir) trabajando en ella, y cada año {3} (vender) millones de entradas.', answer: ['se empezó', 'se sigue', 'se venden'], explain: 'se empezó (Singular, Indefinido), se sigue trabajando (unpersönlich, Singular), se venden entradas (Plural).' },
    { type: 'sort', q: 'In diesem Dorf lebt man sehr gut.', words: ['en este pueblo', 'se', 'vive', 'muy bien'], answer: 'En este pueblo se vive muy bien|Se vive muy bien en este pueblo', explain: 'Unpersönliches se steht direkt vor dem Verb in der 3. Person Singular.' },
    { type: 'sort', q: 'Mir ist der Geldbeutel verloren gegangen.', words: ['se', 'me', 'ha perdido', 'la cartera'], answer: 'Se me ha perdido la cartera|La cartera se me ha perdido', explain: 'Reihenfolge: se + me + Verb. se steht immer zuerst.' },
    { type: 'error', q: 'En esta calle se alquila dos pisos.', bad: 'alquila', answer: 'alquilan', explain: 'dos pisos ist Plural, also muss auch das Verb im Plural stehen: se alquilan.' },
    { type: 'error', q: 'En Alemania hombre cena muy pronto.', bad: 'hombre', answer: 'se', explain: 'Das deutsche «man» ist im Spanischen se: En Alemania se cena muy pronto.' },
    { type: 'error', q: 'Se me ha olvidado los deberes en casa.', bad: 'ha', answer: 'han', explain: 'Das Verb richtet sich nach los deberes (Plural): se me han olvidado.' },
    { type: 'transform', instr: 'Forme in einen Satz mit se um (ohne «la gente»).', q: 'La gente bebe mucho café en esta oficina.', answer: 'Se bebe mucho café en esta oficina|En esta oficina se bebe mucho café', explain: 'Unpersönlich mit se: mucho café ist Singular, also se bebe.' },
    { type: 'transform', instr: 'Sag dasselbe mit se.', q: 'Venden pisos nuevos en este barrio.', answer: 'Se venden pisos nuevos en este barrio|En este barrio se venden pisos nuevos', explain: 'pisos ist Plural, deshalb bleibt das Verb im Plural: se venden.' },
    { type: 'transform', instr: 'Sag, dass es ohne Absicht passiert ist: se + me + Verb.', q: 'He roto las gafas.', answer: 'Se me han roto las gafas|Las gafas se me han roto', explain: 'Ungewolltes se: Das Verb richtet sich jetzt nach las gafas (Plural): se me han roto.' },
    { type: 'translate', q: 'Wie schreibt man deinen Nachnamen?', answer: '¿Cómo se escribe tu apellido?', explain: '«man» + Verb: se + 3. Person Singular.' },
    { type: 'translate', q: 'Hier darf man nicht parken.', answer: 'Aquí no se puede aparcar|No se puede aparcar aquí|Aquí no se puede estacionar|No se puede estacionar aquí|Aquí no se permite aparcar|No se permite aparcar aquí|Aquí está prohibido aparcar|Está prohibido aparcar aquí', explain: '«man darf nicht» heißt no se puede + Infinitiv.' },
    { type: 'translate', q: 'In Spanien werden viele Sprachen gesprochen.', answer: 'En España se hablan muchas lenguas|En España se hablan muchos idiomas|Se hablan muchas lenguas en España|Se hablan muchos idiomas en España', explain: 'werden-Passiv ohne Täter: se + Verb. muchas lenguas ist Plural, also se hablan.' },
    { type: 'translate', q: 'Mir ist das Handy heruntergefallen.', answer: 'Se me ha caído el móvil|Se me cayó el móvil|Se me ha caído el celular|Se me cayó el celular|El móvil se me ha caído|El móvil se me cayó|Se me ha caído el teléfono|Se me cayó el teléfono', explain: 'Ungewollt: se + me + Verb. Nicht «he caído el móvil».' },
  ],
},
{
  id: 'b1_ser_estar_cambio',
  name: 'Ser y estar: adjetivos que cambian de significado',
  de: 'ser/estar: Adjektive mit zwei Bedeutungen',
  desc: 'ser listo oder estar listo — das Verb ändert den Sinn',
  area: 'ser-estar',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du kennst die Grundregel: <span class="es">ser</span> sagt, <b>wie etwas ist</b> (Eigenschaft), <span class="es">estar</span> sagt, <b>wie es gerade ist</b> (Zustand). Bei manchen Adjektiven führt das zu zwei ganz verschiedenen Bedeutungen. <span class="es">Es listo</span> ist ein Kompliment, <span class="es">está listo</span> heißt nur, dass er fertig ist. Wer hier das falsche Verb nimmt, sagt etwas anderes, als er meint.</p>
<h3>Die wichtigsten Adjektive</h3>
<table>
<thead><tr><th>Adjektiv</th><th>mit ser</th><th>mit estar</th></tr></thead>
<tbody>
<tr><td>listo</td><td>klug</td><td>fertig, bereit</td></tr>
<tr><td>rico</td><td>reich</td><td>lecker</td></tr>
<tr><td>malo</td><td>böse; schlecht (Qualität)</td><td>krank; verdorben</td></tr>
<tr><td>bueno</td><td>gut (Charakter, Qualität)</td><td>lecker; wieder gesund</td></tr>
<tr><td>aburrido</td><td>langweilig</td><td>gelangweilt</td></tr>
<tr><td>cansado</td><td>anstrengend</td><td>müde</td></tr>
<tr><td>verde</td><td>grün</td><td>unreif</td></tr>
<tr><td>vivo</td><td>lebhaft, schlau</td><td>am Leben</td></tr>
<tr><td>atento</td><td>höflich, zuvorkommend</td><td>aufmerksam (gerade jetzt)</td></tr>
<tr><td>orgulloso</td><td>eingebildet, stolz als Charakterzug</td><td>stolz auf etwas</td></tr>
<tr><td>seguro</td><td>sicher, ungefährlich</td><td>sich sicher sein</td></tr>
<tr><td>abierto</td><td>offen, aufgeschlossen</td><td>geöffnet</td></tr>
<tr><td>callado</td><td>schweigsam</td><td>gerade still</td></tr>
<tr><td>despierto</td><td>aufgeweckt</td><td>wach</td></tr>
<tr><td>negro</td><td>schwarz</td><td>stinksauer (Umgangssprache)</td></tr>
</tbody>
</table>
<div class="ex">Este trabajo <b>es</b> muy cansado. — Diese Arbeit ist sehr anstrengend.<br>Hoy <b>estoy</b> muy cansado. — Heute bin ich sehr müde.<br>El barrio <b>es</b> seguro. — Das Viertel ist sicher.<br>¿<b>Estás</b> segura? — Bist du sicher?</div>
<h3>Ein erster Blick: ser oder estar + Partizip</h3>
<ul>
<li><span class="es">estar</span> + Partizip zeigt das <b>Ergebnis</b>, den Zustand danach: <span class="es">La ventana está rota. La tienda está cerrada. La cena está hecha.</span></li>
<li><span class="es">ser</span> + Partizip beschreibt eine <b>Eigenschaft</b> oder einen <b>Vorgang</b>: <span class="es">Es muy conocido.</span> (Er ist sehr bekannt.) <span class="es">El puente fue construido en 1920.</span></li>
</ul>
<h3>Ereignisse finden mit ser statt</h3>
<p>Für den Ort nimmst du normalerweise <span class="es">estar</span>: <span class="es">El estadio está en el centro.</span> Aber wenn etwas <b>stattfindet</b> (Fest, Konzert, Sitzung, Unterricht), brauchst du <span class="es">ser</span>:</p>
<div class="ex">La fiesta <b>es</b> en mi casa. — Die Party ist bei mir.<br>La reunión <b>es</b> en la sala dos. — Die Besprechung findet in Raum zwei statt.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen gibt es nur «sein», und oft ein zweites Wort für die andere Bedeutung: langweilig / gelangweilt, klug / fertig. Im Spanischen bleibt das Adjektiv gleich, nur das Verb wechselt. Typische Fehler: «Ich bin gelangweilt» heißt <span class="es">Estoy aburrido</span>. Mit <span class="es">Soy aburrido</span> sagst du «Ich bin ein Langweiler». Und «Die Suppe ist gut» heißt <span class="es">La sopa está buena</span> oder <span class="es">está rica</span>, wenn du sie gerade isst.</div>
<div class="tip"><b>Tipp:</b> Frag dich: Kann ich «gerade» oder «im Moment» dazusagen? Dann <span class="es">estar</span>. Passt «von Natur aus» oder «grundsätzlich»? Dann <span class="es">ser</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Esta película ___ muy aburrida. No te la recomiendo.', choices: ['es', 'está', 'hay', 'tiene'], correct: 0, explain: 'Der Film ist langweilig, das ist seine Eigenschaft: ser aburrido. estar aburrido hieße gelangweilt.' },
    { type: 'mc', q: '¿Ya ___ listos? El taxi nos espera abajo.', choices: ['sois', 'estáis', 'sed', 'habéis'], correct: 1, explain: 'Fertig, bereit: estar listo. ser listo bedeutet klug sein.' },
    { type: 'mc', q: 'Mmm, ¡qué rica ___ esta tortilla! ¿La has hecho tú?', choices: ['es', 'tiene', 'está', 'hay'], correct: 2, explain: 'Lecker: estar rico. ser rico bedeutet reich sein.' },
    { type: 'mc', q: 'La boda de mi prima ___ en un hotel de Málaga.', choices: ['está', 'hay', 'se queda', 'es'], correct: 3, explain: 'Ein Ereignis findet statt: ser. estar steht nur für den Ort von Dingen und Personen.' },
    { type: 'mc', q: 'Estos plátanos todavía ___ verdes. Mejor los comemos el viernes.', choices: ['son', 'están', 'hay', 'tienen'], correct: 1, explain: 'Unreif: estar verde. ser verde wäre die Farbe als feste Eigenschaft.' },
    { type: 'mc', q: 'Was bedeutet: «Julia es muy despierta»?', choices: ['Julia ist sehr aufgeweckt.', 'Julia ist schon lange wach.', 'Julia wacht früh auf.'], correct: 0, explain: 'ser despierto: aufgeweckt, klug. estar despierto: wach sein.' },
    { type: 'mc', q: 'Hoy no voy a clase: ___ malo, tengo fiebre.', choices: ['soy', 'tengo', 'estoy', 'hago'], correct: 2, explain: 'Krank sein: estar malo. ser malo bedeutet böse oder schlecht sein.' },
    { type: 'bucket', q: 'ser oder estar? Achte auf die Bedeutung.', buckets: ['ser', 'estar'], entries: [['listo (klug)', 0], ['listo (fertig)', 1], ['rico (lecker)', 1], ['rico (reich)', 0], ['cansado (müde)', 1], ['cansado (anstrengend)', 0]], explain: 'Eigenschaft mit ser: klug, reich, anstrengend. Zustand mit estar: fertig, lecker, müde.' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['Es vivo', 'Er ist lebhaft und schlau'], ['Está vivo', 'Er ist am Leben'], ['Es callado', 'Er redet grundsätzlich wenig'], ['Está callado', 'Er sagt gerade nichts'], ['Está negro', 'Er ist stinksauer']], explain: 'ser beschreibt den Charakter (vivo, callado), estar den Zustand im Moment.' },
    { type: 'fill', q: 'He dormido cuatro horas y ___ muy cansada.', answer: 'estoy', explain: 'Müde sein ist ein Zustand: estar cansado.' },
    { type: 'fill', q: 'Mi tío tiene tres casas y un barco: ___ muy rico.', answer: 'es', explain: 'Reich sein: ser rico. estar rico sagt man über Essen.' },
    { type: 'fill', q: '—¿___ segura de que la reunión es mañana?\n—Sí, segurísima, lo he mirado en la agenda.', answer: 'Estás', explain: 'Sich sicher sein: estar seguro de algo.' },
    { type: 'fill', q: 'No tengas miedo: este barrio ___ muy seguro, nunca pasa nada.', answer: 'es', explain: 'Ungefährlich als Eigenschaft: ser seguro.' },
    { type: 'fill', q: 'Niños, ___ atentos, que ahora viene lo más importante. (Imperativ, vosotros)', answer: 'estad', explain: 'Jetzt aufpassen: estar atento. Imperativ für vosotros: estad. ser atento hieße höflich sein.' },
    { type: 'fill', q: 'Trabajar de noche ___ muy cansado; por eso lo he dejado.', answer: 'es', explain: 'Die Arbeit ist anstrengend, das ist ihre Eigenschaft: ser cansado.' },
    { type: 'cloze', q: '—¿Qué tal la conferencia de ayer?\n—Uf, {1} aburridísima. Todos {2} aburridos y mirando el móvil.\n—¿Y dónde {3}?\n—En el salón de actos de la universidad.', answer: ['fue|era', 'estábamos|estaban', 'fue|era'], explain: 'Der Vortrag war langweilig: ser. Die Leute waren gelangweilt: estar. Ort eines Ereignisses: ser.' },
    { type: 'cloze', q: 'Mi abuela tiene noventa años, pero {1} muy viva: lo entiende todo. El año pasado tuvo un accidente grave y los médicos dicen que {2} viva de milagro. Hoy la tienda de la esquina {3} abierta, así que vamos juntas a comprar.', answer: ['es', 'está', 'está'], explain: 'ser vivo: lebhaft, schlau. estar vivo: am Leben sein. estar abierto: geöffnet sein.' },
    { type: 'cloze', q: '—¿Has probado el pescado?\n—Sí, pero creo que {1} malo: huele raro.\n—Pues yo no lo como, que la semana pasada {2} mala tres días.\n—Tranquila, el pan y el queso {3} buenísimos, pruébalos.', answer: ['está', 'estuve', 'están|son'], explain: 'estar malo: verdorben (Essen) oder krank (Person). Was du gerade probierst und lecker findest: está bueno.' },
    { type: 'sort', q: 'Das Konzert findet im Stadion statt.', words: ['el concierto', 'es', 'en', 'el estadio'], answer: 'El concierto es en el estadio', explain: 'Ereignisse finden mit ser statt, auch wenn ein Ort folgt.' },
    { type: 'sort', q: 'Meine Eltern sind sehr stolz auf mich.', words: ['mis padres', 'están', 'muy orgullosos', 'de mí'], answer: 'Mis padres están muy orgullosos de mí', explain: 'Stolz auf jemanden: estar orgulloso de. ser orgulloso bedeutet eingebildet sein.' },
    { type: 'error', q: 'Cuando llegué a casa, la puerta era abierta.', bad: 'era', answer: 'estaba', explain: 'Geöffnet ist ein Zustand, das Ergebnis einer Handlung: estar abierto.' },
    { type: 'error', q: 'Me voy a dormir porque esta clase está aburridísima.', bad: 'está', answer: 'es', explain: 'Der Unterricht ist langweilig, das ist seine Eigenschaft: ser aburrido.' },
    { type: 'error', q: 'No comas esa manzana, que todavía es verde.', bad: 'es', answer: 'está', explain: 'Unreif ist ein Zustand, der sich ändert: estar verde.' },
    { type: 'transform', instr: 'Sag dasselbe mit ser oder estar + listo.', q: 'Mi hija es muy inteligente.', answer: 'Mi hija es muy lista', explain: 'Klug: ser listo. Das Adjektiv passt sich an: lista.' },
    { type: 'transform', instr: 'Beschreibe das Ergebnis mit estar + Partizip.', q: 'Alguien ha roto la ventana.', answer: 'La ventana está rota', explain: 'estar + Partizip zeigt den Zustand danach. Das Partizip passt sich an: rota.' },
    { type: 'transform', instr: 'Sag dasselbe mit ser oder estar + aburrido.', q: 'Me aburro mucho en esta fiesta.', answer: 'Estoy muy aburrido en esta fiesta|Estoy muy aburrida en esta fiesta|En esta fiesta estoy muy aburrido|En esta fiesta estoy muy aburrida', explain: 'Gelangweilt sein: estar aburrido. Mit ser würdest du sagen, dass du selbst langweilig bist.' },
    { type: 'translate', q: 'Die Suppe ist sehr lecker.', answer: 'La sopa está muy rica|La sopa está muy buena|La sopa está riquísima|La sopa está buenísima|La sopa está deliciosa', explain: 'Lecker beim Essen: estar rico oder estar bueno.' },
    { type: 'translate', q: 'Die Party ist bei mir zu Hause.', answer: 'La fiesta es en mi casa', explain: 'Eine Party findet statt, deshalb ser, obwohl ein Ort folgt.' },
    { type: 'translate', q: 'Bist du schon fertig?', answer: '¿Ya estás listo?|¿Ya estás lista?|¿Estás listo ya?|¿Estás lista ya?|¿Estás ya listo?|¿Estás ya lista?|¿Ya has terminado?|¿Has terminado ya?', explain: 'Fertig sein: estar listo. ¿Eres listo? würde fragen, ob jemand klug ist.' },
    { type: 'translate', q: 'Mein Chef ist ein sehr offener Mensch.', answer: 'Mi jefe es una persona muy abierta|Mi jefe es muy abierto|Mi jefe es un hombre muy abierto', explain: 'Aufgeschlossen als Charakterzug: ser abierto. estar abierto sagt man von Geschäften und Türen.' },
  ],
},
{
  id: 'b1_por_para',
  name: 'Por y para: todos los usos',
  de: 'por und para: alle Gebrauchsweisen',
  desc: 'Grund oder Ziel? für, wegen, durch, um … zu',
  area: 'preposiciones',
  article: `
<h3>Wofür brauchst du das?</h3>
<p><span class="es">por</span> und <span class="es">para</span> gehören zu den häufigsten Wörtern überhaupt, und beide werden oft mit «für» übersetzt. Ein Bild hilft: <b>para</b> schaut nach vorn, auf ein <b>Ziel</b>. <b>por</b> schaut zurück oder zur Seite: auf den <b>Grund</b>, den <b>Weg</b>, das <b>Mittel</b>.</p>
<h3>para: das Ziel</h3>
<table>
<thead><tr><th>Gebrauch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Zweck (um … zu)</td><td>Estudio para aprobar.</td></tr>
<tr><td>Empfänger</td><td>Este regalo es para ti.</td></tr>
<tr><td>Zielort</td><td>Salgo para Sevilla.</td></tr>
<tr><td>Frist (bis)</td><td>Lo necesito para el lunes.</td></tr>
<tr><td>Meinung</td><td>Para mí, es demasiado caro.</td></tr>
<tr><td>Vergleich (dafür, dass)</td><td>Para su edad, está muy bien.</td></tr>
<tr><td>Arbeitgeber</td><td>Trabaja para una empresa suiza.</td></tr>
</tbody>
</table>
<h3>por: Grund, Weg, Mittel</h3>
<table>
<thead><tr><th>Gebrauch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Grund (wegen)</td><td>Llegué tarde por el tráfico.</td></tr>
<tr><td>Dank und Entschuldigung</td><td>Gracias por venir. Perdón por el retraso.</td></tr>
<tr><td>Weg (durch, über, entlang)</td><td>Paseamos por el parque.</td></tr>
<tr><td>Mittel</td><td>Te llamo por teléfono.</td></tr>
<tr><td>Tausch und Preis</td><td>Lo compré por diez euros.</td></tr>
<tr><td>Dauer</td><td>Se quedó por dos semanas.</td></tr>
<tr><td>«pro»</td><td>Dos veces por semana.</td></tr>
<tr><td>Tageszeit</td><td>por la mañana, por la noche</td></tr>
<tr><td>Täter im Passiv</td><td>Fue escrito por Cervantes.</td></tr>
</tbody>
</table>
<h3>estar para und estar por</h3>
<ul>
<li><span class="es">estar para</span> + Infinitiv: gleich passiert es. <span class="es">El tren está para salir.</span> Auch: <span class="es">No estoy para bromas.</span> — Mir ist nicht nach Scherzen.</li>
<li><span class="es">estar por</span> + Infinitiv: Es ist noch zu tun. <span class="es">La cama está por hacer.</span> — Das Bett ist noch nicht gemacht.</li>
</ul>
<h3>Ein Wort, zwei Sätze</h3>
<div class="ex">Lo hago <b>por</b> ti. — Ich tue es deinetwegen, dir zuliebe.<br>Lo hago <b>para</b> ti. — Ich mache es für dich, du bekommst es.<br>Voy <b>por</b> el parque. — Ich gehe durch den Park.<br>Voy <b>para</b> el parque. — Ich gehe in Richtung Park.</div>
<h3>Feste Wendungen</h3>
<p><span class="es">por cierto</span> (übrigens), <span class="es">por fin</span> (endlich), <span class="es">por lo menos</span> (wenigstens), <span class="es">por supuesto</span> (selbstverständlich), <span class="es">por si acaso</span> (für alle Fälle), <span class="es">por eso</span> (deshalb) — <span class="es">para siempre</span> (für immer), <span class="es">para nada</span> (überhaupt nicht).</p>
<div class="de"><b>Anders als im Deutschen:</b> «für» ist nicht automatisch <span class="es">para</span>. «Danke für die Hilfe» heißt <span class="es">Gracias <b>por</b> la ayuda</span>, denn die Hilfe ist der Grund für den Dank. «Für zehn Euro» heißt <span class="es"><b>por</b> diez euros</span> (Tausch). Dagegen ist «für dich», «für morgen», «für mich ist das …» immer <span class="es">para</span>. «Wegen» ist immer <span class="es">por</span>, «um … zu» immer <span class="es">para</span> + Infinitiv.</div>
<div class="tip"><b>Tipp:</b> Mach die Probe. Kannst du «wegen» oder «im Tausch gegen» sagen? Dann <span class="es">por</span>. Kannst du «bestimmt für» oder «mit dem Ziel» sagen? Dann <span class="es">para</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Gracias ___ tu ayuda, de verdad.', choices: ['por', 'para', 'de', 'a'], correct: 0, explain: 'Der Grund für den Dank steht mit por: gracias por algo.' },
    { type: 'mc', q: 'Este regalo es ___ mi madre: mañana es su cumpleaños.', choices: ['por', 'para', 'a', 'de'], correct: 1, explain: 'Der Empfänger steht mit para.' },
    { type: 'mc', q: 'Tengo que terminar el informe ___ el lunes.', choices: ['por', 'en', 'para', 'a'], correct: 2, explain: 'Eine Frist (bis spätestens) steht mit para.' },
    { type: 'mc', q: 'Compré estos zapatos ___ treinta euros en las rebajas.', choices: ['para', 'con', 'a', 'por'], correct: 3, explain: 'Preis und Tausch stehen mit por: Geld gegen Ware.' },
    { type: 'mc', q: '___ ser tan joven, toca el piano muy bien.', choices: ['Para', 'Por', 'De', 'En'], correct: 0, explain: 'Vergleich mit dem, was man erwartet («dafür, dass …»): para.' },
    { type: 'mc', q: 'Esta novela fue escrita ___ una autora chilena.', choices: ['para', 'por', 'de', 'con'], correct: 1, explain: 'Im Passiv steht der Täter mit por.' },
    { type: 'mc', q: 'Was bedeutet: «El tren está para salir»?', choices: ['Der Zug ist schon abgefahren.', 'Der Zug fällt heute aus.', 'Der Zug fährt gleich ab.'], correct: 2, explain: 'estar para + Infinitiv: Etwas passiert gleich.' },
    { type: 'bucket', q: 'Feste Wendungen: por oder para?', buckets: ['por', 'para'], entries: [['___ fin', 0], ['___ siempre', 1], ['___ supuesto', 0], ['no me gusta ___ nada', 1], ['___ si acaso', 0], ['___ lo menos', 0]], explain: 'por fin, por supuesto, por si acaso, por lo menos — aber para siempre und para nada.' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['por cierto', 'übrigens'], ['por fin', 'endlich'], ['por lo menos', 'wenigstens'], ['por si acaso', 'für alle Fälle'], ['por supuesto', 'selbstverständlich']], explain: 'Diese Wendungen stehen immer mit por. Am besten als Ganzes lernen.' },
    { type: 'fill', q: 'Mañana salgo de Madrid ___ Barcelona a las ocho. (por / para)', answer: 'para', explain: 'Der Zielort steht mit para: salir para.' },
    { type: 'fill', q: 'Cerraron el aeropuerto ___ la niebla. (por / para)', answer: 'por', explain: 'Der Grund (wegen) steht mit por.' },
    { type: 'fill', q: 'Estudio español ___ poder hablar con la familia de mi novio. (por / para)', answer: 'para', explain: 'Zweck: para + Infinitiv (um … zu).' },
    { type: 'fill', q: 'Nos gusta pasear ___ el parque los domingos. (por / para)', answer: 'por', explain: 'Der Weg oder Raum, durch den man sich bewegt, steht mit por.' },
    { type: 'fill', q: '___ mí, esta es la mejor playa de España. (por / para)', answer: 'Para', explain: 'Meinung: para mí — meiner Meinung nach.' },
    { type: 'fill', q: 'Voy al gimnasio tres veces ___ semana. (por / para)', answer: 'por', explain: '«pro» heißt por: tres veces por semana.' },
    { type: 'cloze', q: '—¿{1} qué llegas tan tarde?\n—{2} el tráfico. He venido {3} el centro y estaba todo parado.', answer: ['Por', 'Por', 'por'], explain: '¿Por qué? fragt nach dem Grund, die Antwort nennt ihn mit por. Der Weg durch das Zentrum: auch por.' },
    { type: 'cloze', q: 'Ergänze por oder para.\nEl año pasado viajé {1} toda Andalucía. Fui {2} mejorar mi español y al final me quedé allí tres meses. {3} mí, fue el mejor viaje de mi vida.', answer: ['por', 'para', 'Para'], explain: 'Weg durch ein Gebiet: por. Zweck: para + Infinitiv. Meinung: para mí.' },
    { type: 'cloze', q: '—¿{1} quién son estas flores?\n—Son {2} Lucía. Las he comprado {3} solo diez euros.\n—¡Qué bonitas! Y {4} cierto, ¿cuándo es la fiesta?', answer: ['Para', 'para', 'por', 'por'], explain: 'Empfänger: para. Preis: por. Feste Wendung: por cierto.' },
    { type: 'sort', q: 'Ich brauche den Bericht bis morgen.', words: ['necesito', 'el informe', 'para', 'mañana'], answer: 'Necesito el informe para mañana|Para mañana necesito el informe', explain: 'Frist: para + Zeitpunkt.' },
    { type: 'sort', q: 'Wir sind wegen des Regens zu Hause geblieben.', words: ['nos quedamos', 'en casa', 'por', 'la lluvia'], answer: 'Nos quedamos en casa por la lluvia|Por la lluvia nos quedamos en casa', explain: 'Grund: por + Substantiv.' },
    { type: 'error', q: 'Muchas gracias para el regalo, me encanta.', bad: 'para', answer: 'por', explain: 'Nach gracias steht immer por, auch wenn es im Deutschen «für» heißt.' },
    { type: 'error', q: 'He comprado un jersey por mi hermano, porque mañana es su santo.', bad: 'por', answer: 'para', explain: 'Der Bruder bekommt den Pullover, er ist der Empfänger: para.' },
    { type: 'error', q: 'Mi mujer trabaja por una empresa alemana.', bad: 'por', answer: 'para', explain: 'Für einen Arbeitgeber arbeiten: trabajar para.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit para + Infinitiv.', q: 'Ahorro dinero. Quiero comprar un coche.', answer: 'Ahorro dinero para comprar un coche|Ahorro para comprar un coche|Ahorro dinero para comprarme un coche|Ahorro dinero para poder comprar un coche', explain: 'Zweck bei gleichem Subjekt: para + Infinitiv.' },
    { type: 'transform', instr: 'Ersetze «a causa de» durch eine einzige Präposition.', q: 'No salimos a causa del frío.', answer: 'No salimos por el frío', explain: 'Grund: por. Aus del wird wieder el.' },
    { type: 'transform', instr: 'Setze ins Passiv mit ser. Beginne mit El puente.', q: 'Un arquitecto francés diseñó el puente.', answer: 'El puente fue diseñado por un arquitecto francés', explain: 'Im Passiv mit ser steht der Täter mit por.' },
    { type: 'translate', q: 'Danke für alles.', answer: 'Gracias por todo|Muchas gracias por todo', explain: 'Nach gracias steht por.' },
    { type: 'translate', q: 'Ich lerne Spanisch, um in Argentinien zu arbeiten.', answer: 'Estudio español para trabajar en Argentina|Aprendo español para trabajar en Argentina|Yo estudio español para trabajar en Argentina|Yo aprendo español para trabajar en Argentina|Estoy estudiando español para trabajar en Argentina|Estoy aprendiendo español para trabajar en Argentina', explain: '«um … zu» ist para + Infinitiv.' },
    { type: 'translate', q: 'Ich habe das Fahrrad für 200 Euro verkauft.', answer: 'He vendido la bicicleta por 200 euros|Vendí la bicicleta por 200 euros|He vendido la bici por 200 euros|Vendí la bici por 200 euros|He vendido la bicicleta por doscientos euros|Vendí la bicicleta por doscientos euros|He vendido la bici por doscientos euros|Vendí la bici por doscientos euros', explain: 'Preis und Tausch: por. «für» ist hier nicht para.' },
    { type: 'translate', q: 'Für mich ist das kein Problem.', answer: 'Para mí no es un problema|Para mí eso no es un problema|Para mí esto no es un problema|Para mí no es ningún problema|Para mí eso no es ningún problema|Para mí esto no es ningún problema|Para mí no hay problema|Eso no es un problema para mí|Esto no es un problema para mí|No es un problema para mí|No es ningún problema para mí|Eso no es ningún problema para mí|Para mí no es problema|Para mí eso no es problema', explain: 'Meinung oder Betroffener: para mí.' },
  ],
},
{
  id: 'b1_verbos_preposicion',
  name: 'Verbos con preposición',
  de: 'Verben mit fester Präposition',
  desc: 'pensar en, soñar con, depender de, enamorarse de',
  area: 'preposiciones',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Viele Verben verlangen eine bestimmte Präposition. Das kennst du aus dem Deutschen: denken <b>an</b>, träumen <b>von</b>, warten <b>auf</b>. Im Spanischen ist es genauso, nur ist es fast nie dieselbe Präposition. Deshalb lernst du diese Verben am besten immer zusammen mit ihrer Präposition, wie eine einzige Vokabel.</p>
<h3>Die wichtigsten Verben nach Präposition</h3>
<table>
<thead><tr><th>Präposition</th><th>Verben</th></tr></thead>
<tbody>
<tr><td><b>a</b></td><td>empezar a, ayudar a, atreverse a (sich trauen), aprender a</td></tr>
<tr><td><b>de</b></td><td>acordarse de (sich erinnern an), olvidarse de, enamorarse de, depender de, tratar de (versuchen), dejar de, darse cuenta de (bemerken), quejarse de (sich beschweren über), reírse de (lachen über), alegrarse de (sich freuen über)</td></tr>
<tr><td><b>en</b></td><td>pensar en, confiar en (vertrauen), fijarse en (achten auf), tardar en (lange brauchen), insistir en (bestehen auf)</td></tr>
<tr><td><b>con</b></td><td>soñar con, casarse con, contar con (rechnen mit)</td></tr>
<tr><td><b>por</b></td><td>interesarse por, preocuparse por (sich Sorgen machen um)</td></tr>
</tbody>
</table>
<h3>Was nach der Präposition kommt</h3>
<ul>
<li>ein Substantiv oder Pronomen: <span class="es">Pienso en ti. Sueño contigo. Cuento con vosotros.</span></li>
<li>ein Infinitiv: <span class="es">Trato de dormir más. Tardó dos horas en llegar.</span></li>
<li>ein Satz mit <span class="es">que</span>. Die Präposition bleibt stehen: <span class="es">Me di cuenta <b>de que</b> no tenía dinero. Me alegro <b>de que</b> estés aquí.</span></li>
</ul>
<h3>Fragen: Die Präposition steht vorn</h3>
<div class="ex">¿<b>En</b> qué piensas? — Woran denkst du?<br>¿<b>De</b> qué depende? — Wovon hängt es ab?<br>¿<b>Con</b> quién se casa Marta? — Wen heiratet Marta?</div>
<h3>Zwei Paare zum Aufpassen</h3>
<ul>
<li><span class="es">recordar algo</span> = <span class="es">acordarse <b>de</b> algo</span>: <span class="es">Recuerdo su nombre. / Me acuerdo de su nombre.</span></li>
<li><span class="es">olvidar algo</span> = <span class="es">olvidarse <b>de</b> algo</span>: <span class="es">Olvidé la cita. / Me olvidé de la cita.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Übersetze die Präposition nie wörtlich. Die häufigsten Fallen: denken <b>an</b> ist <span class="es">pensar <b>en</b></span> (nicht a). Träumen <b>von</b> ist <span class="es">soñar <b>con</b></span> (nicht de). Sich verlieben <b>in</b> ist <span class="es">enamorarse <b>de</b></span> (nicht en). Sich interessieren <b>für</b> ist <span class="es">interesarse <b>por</b></span> (nicht para). Jemanden heiraten hat im Deutschen gar keine Präposition, im Spanischen heißt es <span class="es">casarse <b>con</b> alguien</span>. Und sich erinnern <b>an</b> ist <span class="es">acordarse <b>de</b></span>.</div>
<div class="tip"><b>Tipp:</b> Schreib dir neue Verben immer mit einem kurzen Beispiel auf: nicht nur <span class="es">soñar</span>, sondern <span class="es">soñar con algo: Sueño con viajar.</span></div>
`,
  items: [
    { type: 'mc', q: 'Últimamente pienso mucho ___ mi futuro.', choices: ['en', 'a', 'de', 'con'], correct: 0, explain: 'An etwas denken: pensar en. Das deutsche «an» wird hier nicht zu a.' },
    { type: 'mc', q: 'Anoche soñé ___ mi abuela.', choices: ['de', 'con', 'en', 'a'], correct: 1, explain: 'Von etwas träumen: soñar con.' },
    { type: 'mc', q: 'Mi hermana se ha enamorado ___ un chico de Sevilla.', choices: ['en', 'con', 'de', 'a'], correct: 2, explain: 'Sich in jemanden verlieben: enamorarse de.' },
    { type: 'mc', q: '—¿Vamos a la playa mañana?\n—No sé, depende ___ tiempo.', choices: ['en el', 'al', 'por el', 'del'], correct: 3, explain: 'Von etwas abhängen: depender de. de + el wird zu del.' },
    { type: 'mc', q: 'No me atrevo ___ decirle la verdad.', choices: ['a', 'de', 'en', 'por'], correct: 0, explain: 'Sich trauen, etwas zu tun: atreverse a + Infinitiv.' },
    { type: 'mc', q: '¿___ se casó tu prima?', choices: ['A quién', 'Con quién', 'Quién', 'De quién'], correct: 1, explain: 'casarse con alguien. In der Frage steht die Präposition vor dem Fragewort.' },
    { type: 'mc', q: 'Me alegro mucho ___ que estés mejor.', choices: ['en', 'con', 'de', 'a'], correct: 2, explain: 'alegrarse de. Die Präposition bleibt auch vor que stehen: de que + Subjuntivo.' },
    { type: 'bucket', q: 'Welche Präposition verlangt das Verb?', buckets: ['de', 'en', 'con'], entries: [['acordarse ___ algo', 0], ['confiar ___ alguien', 1], ['soñar ___ algo', 2], ['quejarse ___ algo', 0], ['fijarse ___ algo', 1], ['casarse ___ alguien', 2]], explain: 'acordarse de, quejarse de — confiar en, fijarse en — soñar con, casarse con.' },
    { type: 'pairs', q: 'Ordne die deutsche Bedeutung zu.', pairs: [['fijarse en', 'achten auf'], ['tardar en', 'lange brauchen für'], ['tratar de', 'versuchen zu'], ['contar con', 'rechnen mit'], ['darse cuenta de', 'bemerken']], explain: 'Lerne das Verb immer zusammen mit seiner Präposition.' },
    { type: 'fill', q: 'No te preocupes ___ mí, estoy bien.', answer: 'por', explain: 'Sich Sorgen machen um: preocuparse por.' },
    { type: 'fill', q: 'El tren tardó dos horas ___ llegar a Valencia.', answer: 'en', explain: 'Zeit brauchen, um etwas zu tun: tardar en + Infinitiv.' },
    { type: 'fill', q: '¿Me ayudas ___ poner la mesa?', answer: 'a', explain: 'Jemandem bei etwas helfen: ayudar a + Infinitiv.' },
    { type: 'fill', q: 'Puedes contar ___ para la mudanza. (yo)', answer: 'conmigo', explain: 'contar con alguien. con + mí wird zu conmigo.' },
    { type: 'fill', q: 'No me di cuenta ___ que había perdido el móvil hasta que llegué a casa.', answer: 'de', explain: 'darse cuenta de. Vor que bleibt die Präposition stehen: de que.' },
    { type: 'fill', q: 'Marta insiste ___ pagar ella la cena.', answer: 'en', explain: 'Auf etwas bestehen: insistir en.' },
    { type: 'cloze', q: '—¿Te acuerdas {1} Jorge, mi compañero de piso?\n—Claro. ¿Qué es de él?\n—Se casa {2} una chica italiana. Se enamoró {3} ella en un viaje.', answer: ['de', 'con', 'de'], explain: 'acordarse de, casarse con, enamorarse de.' },
    { type: 'cloze', q: 'Ayer empecé {1} leer la novela que me regalaste. Trata {2} una mujer que sueña {3} ser piloto y que nunca deja {4} luchar.', answer: ['a', 'de', 'con', 'de'], explain: 'empezar a, tratar de (hier: handeln von), soñar con, dejar de.' },
    { type: 'cloze', q: '—¿{1} qué piensas?\n—{2} las vacaciones. Todo depende {3} mi jefe: todavía no me ha dado los días.\n—Pues confía {4} él, seguro que te los da.', answer: ['En', 'En', 'de', 'en'], explain: 'pensar en (auch in Frage und Antwort), depender de, confiar en.' },
    { type: 'sort', q: 'Ich habe vergessen, das Brot zu kaufen.', words: ['me he olvidado', 'de', 'comprar', 'el pan'], answer: 'Me he olvidado de comprar el pan', explain: 'olvidarse de + Infinitiv. Ohne me und de ginge auch: He olvidado comprar el pan.' },
    { type: 'sort', q: 'Wovon träumst du?', words: ['con', 'qué', 'sueñas', 'tú'], answer: '¿Con qué sueñas tú?|¿Tú con qué sueñas?', explain: 'soñar con: Die Präposition steht in der Frage ganz vorn, vor qué.' },
    { type: 'error', q: 'Pienso mucho a ti cuando estoy de viaje.', bad: 'a', answer: 'en', explain: 'An jemanden denken: pensar en alguien.' },
    { type: 'error', q: 'Anoche soñé de un viaje a Japón.', bad: 'de', answer: 'con', explain: 'Von etwas träumen: soñar con algo.' },
    { type: 'error', q: 'Mi hijo se interesa para la música clásica.', bad: 'para', answer: 'por', explain: 'Sich für etwas interessieren: interesarse por.' },
    { type: 'transform', instr: 'Sag dasselbe mit acordarse.', q: 'No recuerdo su nombre.', answer: 'No me acuerdo de su nombre|Yo no me acuerdo de su nombre', explain: 'recordar algo = acordarse de algo. Reflexivpronomen und de nicht vergessen.' },
    { type: 'transform', instr: 'Sag dasselbe mit tratar.', q: 'Intento dormir ocho horas.', answer: 'Trato de dormir ocho horas|Yo trato de dormir ocho horas', explain: 'intentar + Infinitiv = tratar de + Infinitiv.' },
    { type: 'transform', instr: 'Frage nach «el tiempo». Die Präposition steht vorn.', q: 'El plan depende del tiempo.', answer: '¿De qué depende el plan?', explain: 'depender de: In der Frage wandert de vor das Fragewort.' },
    { type: 'translate', q: 'Ich denke oft an dich.', answer: 'Pienso mucho en ti|Pienso en ti a menudo|A menudo pienso en ti|Pienso a menudo en ti|Pienso en ti muchas veces|Muchas veces pienso en ti|Pienso en ti con frecuencia|Pienso en ti muy a menudo|Pienso en ti mucho|Pienso muchas veces en ti', explain: 'pensar en alguien. Nach Präposition steht ti (ohne Akzent).' },
    { type: 'translate', q: 'Sie hat sich in ihren Nachbarn verliebt.', answer: 'Se ha enamorado de su vecino|Ella se ha enamorado de su vecino|Se enamoró de su vecino|Ella se enamoró de su vecino', explain: 'enamorarse de alguien, nicht en.' },
    { type: 'translate', q: 'Lach nicht über mich!', answer: '¡No te rías de mí!|¡No os riais de mí!|¡No os riáis de mí!|¡No se ría de mí!|¡No se rían de mí!', explain: 'reírse de alguien. Verneinter Imperativ mit Subjuntivo: no te rías.' },
    { type: 'translate', q: 'Ich freue mich, dich zu sehen.', answer: 'Me alegro de verte|Me alegro mucho de verte|Me alegra verte|Yo me alegro de verte|Me alegra mucho verte', explain: 'alegrarse de + Infinitiv, wenn das Subjekt gleich bleibt.' },
  ],
},
{
  id: 'b1_saber_conocer',
  name: 'Verbos que se confunden',
  de: 'Verwechslungspaare bei Verben',
  desc: 'saber/conocer, pedir/preguntar, llevar/traer, ir/venir …',
  area: 'lexico',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Manchmal hat das Spanische zwei Verben, wo das Deutsche eins benutzt, oder ein spanisches Verb sieht aus wie ein deutsches oder englisches Wort und bedeutet etwas anderes. Hier sind die Paare, bei denen deutsche Lerner am häufigsten danebengreifen.</p>
<h3>saber und conocer</h3>
<ul>
<li><b>saber</b>: etwas wissen (Fakten) und etwas können, weil man es gelernt hat. <span class="es">Sé dónde vive. ¿Sabes nadar?</span></li>
<li><b>conocer</b>: kennen aus eigener Erfahrung (Personen, Orte, Bücher). <span class="es">Conozco a tu hermano. No conozco Lisboa.</span></li>
<li>Im Indefinido: <span class="es">supe</span> = ich erfuhr, <span class="es">conocí</span> = ich lernte kennen.</li>
</ul>
<h3>pedir und preguntar</h3>
<ul>
<li><b>pedir</b>: um etwas bitten, etwas bestellen. <span class="es">Pidió un café. Te pido un favor.</span></li>
<li><b>preguntar</b>: nach einer Information fragen. <span class="es">Me preguntó la hora.</span> Eine Frage stellen heißt <span class="es">hacer una pregunta</span>.</li>
</ul>
<h3>llevar/traer und ir/venir</h3>
<p>Entscheidend ist, <b>wo der Sprecher ist</b>. <span class="es">venir</span> und <span class="es">traer</span> gehen <b>zum Sprecher hin</b>, <span class="es">ir</span> und <span class="es">llevar</span> von ihm weg.</p>
<div class="ex">—¿Vienes a mi fiesta? —Sí, <b>voy</b> y <b>llevo</b> una tarta. — Kommst du zu meiner Party? – Ja, ich komme und bringe eine Torte mit.<br>(Jemand ruft dich.) —¡Ya <b>voy</b>! — Ich komme schon!</div>
<h3>Weitere Paare</h3>
<table>
<thead><tr><th>Verb</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>quedar (con)</td><td>sich verabreden; übrig sein</td><td>He quedado con Ana. Quedan dos.</td></tr>
<tr><td>quedarse</td><td>bleiben</td><td>Me quedo en casa.</td></tr>
<tr><td>tocar</td><td>ein Instrument spielen; berühren</td><td>Toca el piano.</td></tr>
<tr><td>jugar a</td><td>ein Spiel, einen Sport spielen</td><td>Juega al tenis.</td></tr>
<tr><td>hacer falta</td><td>nötig sein, brauchen</td><td>Me hace falta tiempo.</td></tr>
<tr><td>faltar</td><td>fehlen, noch ausstehen</td><td>Falta sal. Faltan dos días.</td></tr>
<tr><td>darse cuenta de</td><td>bemerken, merken</td><td>Me di cuenta del error.</td></tr>
<tr><td>realizar</td><td>durchführen, verwirklichen</td><td>Realizó su sueño.</td></tr>
<tr><td>echar de menos</td><td>vermissen</td><td>Te echo de menos.</td></tr>
<tr><td>perder</td><td>verlieren; verpassen</td><td>Perdí el tren.</td></tr>
</tbody>
</table>
<div class="de"><b>Anders als im Deutschen:</b> «können» ist nicht immer <span class="es">poder</span>: Was du gelernt hast, <b>weißt</b> du im Spanischen: <span class="es">Sé conducir</span> (ich kann Auto fahren). <span class="es">No puedo conducir</span> heißt: Ich darf oder kann gerade nicht. «Kommen» ist oft <span class="es">ir</span>: Am Telefon sagst du <span class="es">Voy a tu casa</span>, nicht <span class="es">vengo</span>. «Spielen» ist bei Instrumenten <span class="es">tocar</span>. Und <span class="es">realizar</span> ist ein falscher Freund: «Ich habe realisiert, dass …» heißt <span class="es">Me di cuenta de que …</span></div>
<div class="tip"><b>Tipp:</b> Vor <span class="es">conocer</span> + Person steht <span class="es">a</span>: <span class="es">Conozco a María.</span> Nach <span class="es">saber</span> folgt oft ein Infinitiv oder ein Satz mit <span class="es">que, si, dónde, cómo</span>.</div>
`,
  items: [
    { type: 'mc', q: '¿___ dónde está la estación de autobuses?', choices: ['Sabes', 'Conoces', 'Pides', 'Realizas'], correct: 0, explain: 'Eine Information wissen: saber. Danach folgt oft ein Satz mit dónde, que, si.' },
    { type: 'mc', q: '¿___ a mi hermano? Trabaja en tu empresa.', choices: ['Sabes', 'Conoces', 'Preguntas', 'Quedas'], correct: 1, explain: 'Eine Person kennen: conocer a alguien.' },
    { type: 'mc', q: 'Voy a ___ la cuenta al camarero.', choices: ['preguntar', 'hacer', 'pedir', 'rogar'], correct: 2, explain: 'Um etwas bitten oder etwas verlangen: pedir. preguntar ist nur für Informationen.' },
    { type: 'mc', q: 'Am Telefon:\n—¿Vienes a mi casa esta tarde?\n—Sí, ___ a las cinco.', choices: ['vengo', 'traigo', 'voy'], correct: 2, explain: 'Du bewegst dich vom eigenen Standort weg, hin zum anderen: ir. venir geht nur zum Sprecher hin.' },
    { type: 'mc', q: 'Mi hija ___ el violín desde los seis años.', choices: ['juega', 'toca', 'juega al', 'pone'], correct: 1, explain: 'Ein Instrument spielen: tocar. jugar a ist für Spiele und Sport.' },
    { type: 'mc', q: 'Ayer ___ que Marta se va a vivir a Chile. ¡Qué sorpresa!', choices: ['supe', 'conocí', 'pregunté', 'realicé'], correct: 0, explain: 'saber im Indefinido bedeutet «erfahren»: supe que …' },
    { type: 'mc', q: 'He ___ con Laura a las ocho en la puerta del cine.', choices: ['conocido', 'faltado', 'encontrado', 'quedado'], correct: 3, explain: 'Sich mit jemandem verabreden: quedar con alguien.' },
    { type: 'bucket', q: 'tocar oder jugar a?', buckets: ['tocar', 'jugar a'], entries: [['la guitarra', 0], ['las cartas', 1], ['el piano', 0], ['la batería', 0], ['el ajedrez', 1], ['los videojuegos', 1]], explain: 'Instrumente: tocar. Spiele und Sport: jugar a (jugar al ajedrez, jugar a las cartas).' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['echar de menos', 'vermissen'], ['perder el tren', 'den Zug verpassen'], ['hacer falta', 'nötig sein'], ['darse cuenta', 'bemerken'], ['realizar', 'durchführen']], explain: 'realizar ist ein falscher Freund: Es heißt durchführen. «realisieren, merken» ist darse cuenta.' },
    { type: 'fill', q: 'No ___ a nadie en esta ciudad, acabo de mudarme. (saber / conocer)', answer: 'conozco', explain: 'Personen kennen: conocer. Die yo-Form ist unregelmäßig: conozco.' },
    { type: 'fill', q: 'Un turista me ___ ayer dónde estaba el museo. (pedir / preguntar)', answer: 'preguntó', explain: 'Nach einer Information fragen: preguntar.' },
    { type: 'fill', q: 'Estoy en casa, esperándote. Cuando vengas, ¿puedes ___ tu guitarra? (llevar / traer)', answer: 'traer', explain: 'Die Gitarre kommt zum Sprecher hin: traer.' },
    { type: 'fill', q: 'Mañana voy a casa de Luis y le voy a ___ un pastel. (llevar / traer)', answer: 'llevar', explain: 'Der Kuchen geht vom Sprecher weg an einen anderen Ort: llevar.' },
    { type: 'fill', q: 'Hoy estoy cansado: prefiero ___ en casa. (quedar / quedarse)', answer: 'quedarme', explain: 'Bleiben: quedarse. Das Pronomen passt sich an: (yo) quedarme.' },
    { type: 'fill', q: 'Vivo en Berlín desde hace un año y ___ mucho a mi familia. (perder / echar de menos)', answer: 'echo de menos', explain: 'Vermissen: echar de menos. perder bedeutet verlieren oder verpassen.' },
    { type: 'cloze', q: '—¿{1} (tú: saber / conocer) Granada?\n—Sí, estuve allí en 2019. ¿Por qué?\n—Porque voy en mayo y no {2} (yo: saber / conocer) qué visitar. ¿{3} (tú: saber / conocer) algún restaurante bueno?', answer: ['Conoces', 'sé', 'Conoces'], explain: 'Orte und Restaurants kennt man aus Erfahrung: conocer. Etwas wissen (qué visitar): saber.' },
    { type: 'cloze', q: 'Am Telefon:\n—Hola, mamá. ¿Puedo {1} (ir / venir) a comer a tu casa hoy?\n—Claro, hijo, {2} (ir / venir, Imperativ) cuando quieras. ¿Puedes {3} (llevar / traer) pan?\n—Vale, yo lo {4} (llevar / traer).', answer: ['ir', 'ven', 'traer', 'llevo'], explain: 'Der Sohn bewegt sich weg von seinem Ort: ir, llevar. Die Mutter ist am Ziel: venir, traer.' },
    { type: 'cloze', q: 'En el bar, Pedro {1} (pedir / preguntar) un café y le {2} (pedir / preguntar) al camarero si tenían wifi. Luego se {3} (dar / realizar) cuenta de que había olvidado la cartera en casa.', answer: ['pidió', 'preguntó', 'dio'], explain: 'Etwas bestellen: pedir (pidió). Information erfragen: preguntar. Bemerken: darse cuenta.' },
    { type: 'sort', q: 'Ich vermisse dich sehr.', words: ['te', 'echo', 'mucho', 'de menos'], answer: 'Te echo mucho de menos|Te echo de menos mucho', explain: 'echar de menos a alguien. Das Pronomen te steht vor dem Verb.' },
    { type: 'sort', q: 'Wir haben uns um neun mit Ana verabredet.', words: ['hemos quedado', 'con Ana', 'a', 'las nueve'], answer: 'Hemos quedado con Ana a las nueve|Hemos quedado a las nueve con Ana|A las nueve hemos quedado con Ana', explain: 'quedar con alguien: sich verabreden. Ohne Reflexivpronomen.' },
    { type: 'error', q: 'Mi hermano juega la guitarra en un grupo de rock.', bad: 'juega', answer: 'toca', explain: 'Ein Instrument spielt man mit tocar.' },
    { type: 'error', q: '¿Sabes a mi novia? Se llama Carla.', bad: 'Sabes', answer: 'Conoces', explain: 'Personen kennt man mit conocer.' },
    { type: 'error', q: 'Profesor, ¿puedo pedirle una pregunta?', bad: 'pedirle', answer: 'hacerle', explain: 'Eine Frage stellen: hacer una pregunta. pedir bedeutet um etwas bitten.' },
    { type: 'transform', instr: 'Sag dasselbe mit hacer falta.', q: 'Necesito más tiempo.', answer: 'Me hace falta más tiempo|A mí me hace falta más tiempo', explain: 'hacer falta funktioniert wie gustar: Me hace falta + Sache.' },
    { type: 'transform', instr: 'Sag dasselbe mit conocer.', q: 'Nunca he estado en Sevilla.', answer: 'No conozco Sevilla|Yo no conozco Sevilla|Todavía no conozco Sevilla|Aún no conozco Sevilla', explain: 'Einen Ort kennen, weil man dort war: conocer. Bei Orten steht kein a.' },
    { type: 'transform', instr: 'Sag dasselbe mit quedar.', q: 'Tengo una cita con Pablo esta tarde.', answer: 'He quedado con Pablo esta tarde|Esta tarde he quedado con Pablo|Quedo con Pablo esta tarde|Esta tarde quedo con Pablo|Yo he quedado con Pablo esta tarde', explain: 'Verabredet sein: haber quedado con alguien.' },
    { type: 'translate', q: 'Kannst du Auto fahren?', answer: '¿Sabes conducir?|¿Tú sabes conducir?|¿Sabes manejar?|¿Sabes conducir un coche?', explain: 'Etwas können, weil man es gelernt hat: saber + Infinitiv. ¿Puedes conducir? fragt, ob es jetzt gerade geht.' },
    { type: 'translate', q: 'Ich habe gemerkt, dass er lügt.', answer: 'Me he dado cuenta de que miente|Me di cuenta de que miente|Me he dado cuenta de que está mintiendo|Me di cuenta de que mentía|Me di cuenta de que estaba mintiendo|Me he dado cuenta de que él miente|He notado que miente|Noté que mentía', explain: 'Merken, realisieren: darse cuenta de que. Nicht realizar.' },
    { type: 'translate', q: 'Ich habe den Zug verpasst.', answer: 'He perdido el tren|Perdí el tren|Yo he perdido el tren', explain: 'Verpassen heißt perder: perder el tren, el avión, el autobús.' },
    { type: 'translate', q: 'Jemand ruft nach dir. Du antwortest: «Ich komme schon!»', answer: '¡Ya voy!|Voy enseguida|Ahora voy|Voy ahora mismo|Enseguida voy|Ahora mismo voy|Voy', explain: 'Du gehst zum anderen hin, also ir: ¡Ya voy! venir wäre hier falsch.' },
  ],
},
{
  id: 'b1_conectores',
  name: 'Conectores',
  de: 'Konnektoren für Text und Gespräch',
  desc: 'sin embargo, así que, como, aunque, sino …',
  area: 'conectores',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit Konnektoren verbindest du Sätze zu einem Text. Ohne sie klingt alles wie eine Liste: «Es regnete. Ich blieb zu Hause.» Mit ihnen zeigst du, wie die Gedanken zusammenhängen: Grund, Folge, Gegensatz, Ergänzung. Auf B1 solltest du mehr als <span class="es">y, pero, porque</span> können.</p>
<h3>Überblick</h3>
<table>
<thead><tr><th>Funktion</th><th>Konnektoren</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Gegensatz</td><td>pero, sin embargo (jedoch), en cambio (dagegen), mientras que (während), aunque</td><td>Es caro. Sin embargo, lo compro.</td></tr>
<tr><td>Folge</td><td>así que (also), por eso (deshalb), por (lo) tanto (folglich), entonces (dann)</td><td>Llovía, así que me quedé en casa.</td></tr>
<tr><td>Grund</td><td>porque, como (da), ya que (da ja), es que, debido a (aufgrund von)</td><td>Como llovía, me quedé en casa.</td></tr>
<tr><td>Ergänzung</td><td>además (außerdem), incluso (sogar), también / tampoco</td><td>Es barato y, además, bonito.</td></tr>
<tr><td>Ordnung</td><td>en primer lugar, por un lado … por otro (lado), por último, en resumen</td><td>En resumen, ha sido un buen año.</td></tr>
</tbody>
</table>
<h3>Worauf du achten musst</h3>
<ul>
<li><b>como</b> (Grund) steht immer am <b>Satzanfang</b>, <b>porque</b> in der Satzmitte: <span class="es">Como estaba enfermo, no fui. / No fui porque estaba enfermo.</span></li>
<li><b>es que</b> leitet im Gespräch eine Erklärung oder Entschuldigung ein: <span class="es">Perdona, es que había mucho tráfico.</span></li>
<li><b>debido a</b> steht vor einem Substantiv: <span class="es">debido a la lluvia</span>.</li>
<li><b>sin embargo</b> und <b>además</b> stehen meist am Satzanfang, danach ein Komma.</li>
<li><b>tampoco</b> ist «auch nicht»: <span class="es">Yo no fumo. — Yo tampoco.</span></li>
</ul>
<h3>pero oder sino?</h3>
<p><b>sino</b> korrigiert nach einer Verneinung: nicht A, sondern B. Folgt ein konjugiertes Verb, heißt es <b>sino que</b>. <b>pero</b> schränkt nur ein.</p>
<div class="ex">No es español, <b>sino</b> argentino. — Er ist nicht Spanier, sondern Argentinier.<br>No me llamó, <b>sino que</b> me escribió. — Er rief nicht an, sondern schrieb mir.<br>No es rico, <b>pero</b> es feliz. — Er ist nicht reich, aber glücklich.</div>
<h3>aunque: Der Modus ändert die Bedeutung</h3>
<ul>
<li><span class="es">aunque</span> + <b>Indikativ</b> = obwohl (eine Tatsache): <span class="es">Aunque llueve, salgo.</span> — Obwohl es regnet, gehe ich raus.</li>
<li><span class="es">aunque</span> + <b>Subjuntivo</b> = auch wenn, selbst wenn (ob es so kommt, ist offen oder egal): <span class="es">Aunque llueva, saldré.</span> — Auch wenn es regnen sollte, gehe ich raus.</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Drei typische Fehler. Erstens: «Da ich krank war, …» beginnt mit <span class="es">Como</span>, nicht mit <span class="es">Porque</span>. Zweitens: «auch nicht» ist <span class="es">tampoco</span>, niemals <span class="es">también no</span>. Drittens: Deutsch trennt «obwohl» und «auch wenn» durch zwei Wörter. Spanisch hat nur <span class="es">aunque</span> und trennt durch den Modus.</div>
<div class="tip"><b>Tipp:</b> «sondern» = <span class="es">sino</span>, «aber» = <span class="es">pero</span>. Die Probe im Deutschen funktioniert fast immer.</div>
`,
  items: [
    { type: 'mc', q: '___ estaba enfermo, no fue a trabajar.', choices: ['Como', 'Porque', 'Así que', 'Por eso'], correct: 0, explain: 'Der Grund am Satzanfang wird mit como eingeleitet. porque steht in der Satzmitte.' },
    { type: 'mc', q: 'Mañana iremos a la playa ___ llueva: ya hemos pagado el hotel y nos da igual el tiempo.', choices: ['sin embargo', 'aunque', 'porque', 'así que'], correct: 1, explain: 'aunque + Subjuntivo: auch wenn. Ob es regnet, ist offen und egal.' },
    { type: 'mc', q: 'Yo no como carne y mi marido ___.', choices: ['también', 'también no', 'tampoco', 'sino'], correct: 2, explain: '«auch nicht» heißt tampoco. también no gibt es nicht.' },
    { type: 'mc', q: 'El piso es pequeño. ___, tiene mucha luz y está muy bien situado.', choices: ['Por eso', 'Ya que', 'Sino', 'Sin embargo'], correct: 3, explain: 'Gegensatz zum Satz davor: sin embargo (jedoch).' },
    { type: 'mc', q: 'Aunque ayer ___ mucho frío, fuimos a la playa.', choices: ['hacía', 'haga', 'hará', 'hacer'], correct: 0, explain: 'Die Kälte gestern ist eine Tatsache: aunque + Indikativ (obwohl).' },
    { type: 'mc', q: '—¿Por qué no me has llamado?\n—Perdona, ___ me he quedado sin batería.', choices: ['así que', 'es que', 'por lo tanto', 'en cambio'], correct: 1, explain: 'es que leitet im Gespräch eine Erklärung oder Entschuldigung ein.' },
    { type: 'mc', q: 'El vuelo se canceló ___ la huelga de pilotos.', choices: ['ya que', 'como', 'debido a', 'así que'], correct: 2, explain: 'Vor einem Substantiv steht debido a. ya que und como brauchen einen ganzen Satz mit Verb.' },
    { type: 'bucket', q: 'Was drückt der Konnektor aus?', buckets: ['Grund', 'Folge', 'Gegensatz'], entries: [['ya que', 0], ['así que', 1], ['sin embargo', 2], ['por lo tanto', 1], ['debido a', 0], ['en cambio', 2]], explain: 'Grund: ya que, debido a. Folge: así que, por lo tanto. Gegensatz: sin embargo, en cambio.' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['además', 'außerdem'], ['incluso', 'sogar'], ['en resumen', 'zusammenfassend'], ['por un lado', 'einerseits'], ['en primer lugar', 'erstens']], explain: 'Mit diesen Wörtern ergänzt und ordnest du deine Gedanken.' },
    { type: 'fill', q: 'No trabaja en un banco, ___ en una escuela. (pero / sino)', answer: 'sino', explain: 'Korrektur nach einer Verneinung (nicht A, sondern B): sino.' },
    { type: 'fill', q: 'No es muy rápido, ___ trabaja muy bien. (pero / sino)', answer: 'pero', explain: 'Hier wird nichts korrigiert, nur eingeschränkt: pero (aber).' },
    { type: 'fill', q: 'No me llamó, ___ que me escribió un correo larguísimo.', answer: 'sino', explain: 'Vor einem konjugierten Verb heißt es sino que.' },
    { type: 'fill', q: 'A mí me encanta madrugar; mi hermano, en ___, se levanta siempre a las doce.', answer: 'cambio', explain: 'en cambio (dagegen) stellt zwei Dinge gegenüber.' },
    { type: 'fill', q: 'Aunque mañana ___ mal tiempo, saldremos a correr: nos da igual si llueve o no. (hacer)', answer: 'haga', explain: 'Ob das Wetter schlecht wird, ist offen und egal: aunque + Subjuntivo.' },
    { type: 'fill', q: 'Aunque ___ cansadísima, ayer Sara terminó todo el trabajo. (estar)', answer: 'estaba', explain: 'Dass sie müde war, ist eine Tatsache: aunque + Indikativ. Zustand im Hintergrund: Imperfecto.' },
    { type: 'cloze', q: '—¿Por qué no viniste a la cena?\n—{1} que tuve que trabajar hasta tarde. {2}, no me encontraba muy bien.\n—Vaya. Pues Luis {3} vino, así que éramos muy pocos.', answer: ['Es', 'Además|Encima', 'tampoco'], explain: 'es que: Entschuldigung. además: noch ein Grund dazu. tampoco: auch nicht.' },
    { type: 'cloze', q: 'En primer {1}, quiero dar las gracias a todos. Por un {2}, el proyecto ha sido difícil; por {3}, hemos aprendido mucho. En {4}, ha valido la pena.', answer: ['lugar', 'lado', 'otro|otro lado', 'resumen'], explain: 'en primer lugar (erstens), por un lado … por otro (einerseits … andererseits), en resumen (kurz gesagt).' },
    { type: 'cloze', q: '{1} no tenía paraguas, llegué mojado a la oficina. Mi jefe no se enfadó, {2} que me dejó una toalla. {3} me invitó a un café caliente.', answer: ['Como', 'sino', 'Incluso|Además|Hasta|También'], explain: 'como: Grund am Satzanfang. sino que: nicht A, sondern B mit Verb. incluso: sogar.' },
    { type: 'sort', q: 'Da es regnete, blieben wir zu Hause.', words: ['como', 'llovía', 'nos quedamos', 'en casa'], answer: 'Como llovía, nos quedamos en casa', explain: 'como mit Grund steht am Satzanfang, danach folgt der Hauptsatz.' },
    { type: 'sort', q: 'Er ist nicht mein Bruder, sondern mein Cousin.', words: ['no es', 'mi hermano', 'sino', 'mi primo'], answer: 'No es mi hermano, sino mi primo', explain: 'Nach der Verneinung korrigiert sino: nicht A, sondern B.' },
    { type: 'error', q: 'No tengo coche y mi hermana también.', bad: 'también', answer: 'tampoco', explain: 'Nach einem verneinten Satz heißt «auch nicht» tampoco.' },
    { type: 'error', q: 'No vamos en tren, pero en autobús.', bad: 'pero', answer: 'sino', explain: 'Nicht A, sondern B: sino.' },
    { type: 'error', q: 'Porque no tenía dinero, me quedé en casa todo el fin de semana.', bad: 'Porque', answer: 'Como', explain: 'Steht der Grund vorn, nimmst du como. porque verbindet in der Satzmitte.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit aunque (obwohl).', q: 'Está lloviendo. Voy a salir.', answer: 'Aunque está lloviendo, voy a salir|Voy a salir aunque está lloviendo|Aunque llueve, voy a salir|Voy a salir aunque llueve|Aunque esté lloviendo, voy a salir|Voy a salir aunque esté lloviendo', explain: 'Der Regen ist eine Tatsache: aunque + Indikativ.' },
    { type: 'transform', instr: 'Beginne den Satz mit Como.', q: 'No fui a clase porque estaba enfermo.', answer: 'Como estaba enfermo, no fui a clase|Como yo estaba enfermo, no fui a clase', explain: 'como + Grund steht vorn, der Hauptsatz folgt nach dem Komma.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit así que.', q: 'Perdí el autobús. Llegué tarde.', answer: 'Perdí el autobús, así que llegué tarde', explain: 'así que leitet die Folge ein und steht zwischen den beiden Sätzen.' },
    { type: 'translate', q: 'Ich trinke keinen Kaffee, sondern Tee.', answer: 'No bebo café, sino té|No tomo café, sino té|Yo no bebo café, sino té|Yo no tomo café, sino té', explain: '«sondern» nach Verneinung: sino.' },
    { type: 'translate', q: '«Ich spreche kein Chinesisch.» – Antworte: «Ich auch nicht.»', answer: 'Yo tampoco|Tampoco yo|Ni yo|Ni yo tampoco|Yo tampoco hablo chino', explain: '«auch nicht» ist tampoco: Yo tampoco.' },
    { type: 'translate', q: 'Obwohl er müde war, hat er mir geholfen.', answer: 'Aunque estaba cansado, me ayudó|Aunque estaba cansado, me ha ayudado|Aunque él estaba cansado, me ayudó|Me ayudó aunque estaba cansado|Me ha ayudado aunque estaba cansado|Aunque estaba cansado, él me ayudó', explain: 'Tatsache in der Vergangenheit: aunque + Indikativ (estaba).' },
    { type: 'translate', q: 'Es ist teuer, deshalb kaufe ich es nicht.', answer: 'Es caro, por eso no lo compro|Es caro, así que no lo compro|Es caro, por lo tanto no lo compro|Es caro, por tanto no lo compro|Es caro y por eso no lo compro|Es cara, por eso no la compro|Es cara, así que no la compro|Es caro, por eso yo no lo compro', explain: '«deshalb»: por eso oder así que. Nicht porque.' },
  ],
},
]);
