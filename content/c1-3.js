/* C1 — Teil 3: Verbgefüge, Gerundio und Partizip, ser/estar-Feinheiten, Adjektivstellung, Artikel, Präpositionen, Hervorhebung, formelles Register. */
AK.add('C1', [
{
  id: 'c1_perifrasis_avanzadas',
  name: 'Perífrasis: repertorio avanzado',
  de: 'Verbgefüge: das fortgeschrittene Repertoire',
  desc: 'llevo escritas, doy por hecho, viene a costar, rompió a llorar',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Ein Verbgefüge (spanisch: <span class="es">perífrasis verbal</span>) besteht aus zwei Verben, die zusammen eine Bedeutung haben. Das erste Verb verliert dabei seinen wörtlichen Sinn: Bei <span class="es">Rompió a llorar</span> zerbricht niemand etwas. Die einfachen Gefüge (<span class="es">ir a, estar + gerundio, seguir + gerundio</span>) kennst du schon. Hier kommen die, mit denen dein Spanisch genauer und natürlicher klingt.</p>
<h3>Mit Partizip: Ergebnis und Zwischenstand</h3>
<table>
<thead><tr><th>Gefüge</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>tener + Partizip</td><td>fertig haben</td><td>Tengo <b>escritas</b> diez páginas.</td></tr>
<tr><td>llevar + Partizip</td><td>Zwischenstand: bis jetzt</td><td>Llevo <b>leídos</b> tres capítulos.</td></tr>
<tr><td>dejar + Partizip</td><td>in einem Zustand hinterlassen</td><td>Dejé <b>cerradas</b> las ventanas.</td></tr>
<tr><td>dar por + Partizip</td><td>als … ansehen, für … erklären</td><td>Doy por <b>terminada</b> la reunión.</td></tr>
<tr><td>ir + Partizip</td><td>in einem Zustand sein, herumlaufen</td><td>Siempre va <b>vestida</b> de negro.</td></tr>
</tbody>
</table>
<p>Wichtig: Das Partizip ist hier wie ein Adjektiv. Es <b>gleicht sich an</b>: bei <span class="es">tener, llevar, dejar, dar por</span> an das Objekt, bei <span class="es">ir</span> an das Subjekt.</p>
<h3>Mit Infinitiv</h3>
<ul>
<li><span class="es">echar a correr / andar</span>, <span class="es">echarse a reír / llorar</span>, <span class="es">romper a llorar / reír / llover</span>: etwas beginnt <b>plötzlich</b>.</li>
<li><span class="es">venir a</span> + Infinitiv: <b>ungefähr</b>. <span class="es">Viene a costar unos mil euros.</span></li>
<li><span class="es">llegar a</span> + Infinitiv: <b>sogar</b>, so weit kommen. <span class="es">Llegó a insultarme.</span></li>
<li><span class="es">no alcanzar a</span> + Infinitiv: etwas nicht schaffen. <span class="es">No alcanzo a entenderlo.</span></li>
<li><span class="es">acabar por</span> + Infinitiv: <b>schließlich doch</b>. <span class="es">Acabó por aceptar.</span></li>
<li><span class="es">haber de</span> + Infinitiv: müssen, sollen (gehoben, geschrieben). <span class="es">Hemos de reconocerlo.</span></li>
<li><span class="es">estar al</span> + Infinitiv: steht <b>kurz bevor</b>. <span class="es">El tren está al llegar.</span></li>
<li><span class="es">volver a</span> + Infinitiv: <b>wieder</b>. <span class="es">Volvió a llamar.</span></li>
<li><span class="es">dejar de</span> + Infinitiv: aufhören. Aber <span class="es">no dejar de</span> heißt oft <b>unbedingt</b> oder <b>immerhin</b>: <span class="es">No dejes de llamarme.</span> <span class="es">No deja de ser curioso.</span></li>
</ul>
<h3>Mit Gerundio</h3>
<ul>
<li><span class="es">andar</span> + Gerundio: ständig, mal hier, mal da (oft leicht kritisch). <span class="es">Anda diciendo tonterías.</span></li>
<li><span class="es">venir</span> + Gerundio: schon seit einiger Zeit bis jetzt. <span class="es">Vengo diciéndolo desde hace años.</span></li>
<li><span class="es">acabar</span> + Gerundio = <span class="es">acabar por</span> + Infinitiv. <span class="es">Acabó aceptando.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche löst das alles mit kleinen Wörtern: plötzlich, schließlich, ungefähr, wieder, sogar, schon, gleich. Deutsche Lerner übersetzen diese Wörter einzeln (<span class="es">de repente, finalmente, otra vez</span>). Das ist richtig, klingt aber eintönig. Zweiter Fehler: Nach <span class="es">tener</span> bleibt das Partizip unverändert wie bei <span class="es">haber</span>. Falsch: <span class="es">Tengo escrito las cartas.</span> Richtig: <span class="es">Tengo escritas las cartas.</span></div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">acabar de</span> + Infinitiv = gerade eben getan haben. <span class="es">acabar por</span> + Infinitiv = am Ende doch tun.</li>
<li><span class="es">llevar</span> + Gerundio nennt die Dauer (<span class="es">Llevo dos horas leyendo</span>), <span class="es">llevar</span> + Partizip die Menge bis jetzt (<span class="es">Llevo leídas cien páginas</span>).</li>
<li>Diese Gefüge sind fest: Man sagt <span class="es">romper a llorar</span>, aber nicht <span class="es">romper a trabajar</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Lerne jedes Gefüge mit seinem deutschen Signalwort: <span class="es">volver a</span> = wieder, <span class="es">llegar a</span> = sogar, <span class="es">venir a</span> = ungefähr, <span class="es">acabar por</span> = schließlich.</div>
`,
  items: [
    { type: 'mc', q: 'Al ver al perro, el niño ___ a correr.', choices: ['echó', 'rompió', 'dejó', 'acabó'], correct: 0, explain: 'Plötzlicher Beginn einer Bewegung: echar a correr. Romper a steht nur mit llorar, reír, llover und wenigen anderen Verben.' },
    { type: 'mc', q: 'No sé el precio exacto, pero un piso así ___ a costar unos mil euros al mes.', choices: ['vuelve', 'viene', 'echa', 'rompe'], correct: 1, explain: 'Venir a + Infinitiv drückt eine ungefähre Angabe aus: Es kostet so um die tausend Euro.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Llevo corregidos veinte exámenes.»', choices: ['Ich korrigiere seit zwanzig Stunden Prüfungen.', 'Bis jetzt habe ich zwanzig Prüfungen korrigiert, es fehlen noch welche.', 'Ich habe gerade eben zwanzig Prüfungen korrigiert.', 'Ich muss noch zwanzig Prüfungen korrigieren.'], correct: 1, explain: 'Llevar + Partizip nennt den Zwischenstand: so viel ist bis jetzt geschafft, die Arbeit geht noch weiter.' },
    { type: 'mc', q: 'Tras cinco horas de debate, la presidenta dio por ___ la sesión.', choices: ['terminado', 'terminar', 'terminada', 'terminando'], correct: 2, explain: 'Dar por + Partizip: Das Partizip gleicht sich an das Objekt an. La sesión ist feminin Singular, also terminada.' },
    { type: 'mc', q: 'Yo no quería ir, pero tanto insistió que ___ convenciéndome.', choices: ['rompió', 'acabó', 'llegó', 'dio'], correct: 1, explain: 'Acabar + Gerundio heißt: am Ende doch. Es bedeutet dasselbe wie acabar por + Infinitiv.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Si vas a Bilbao, no dejes de visitar el Guggenheim.»', choices: ['Hör nicht auf, das Guggenheim zu besuchen.', 'Besuch das Guggenheim lieber nicht.', 'Besuch unbedingt das Guggenheim.', 'Du darfst das Guggenheim nicht verlassen.'], correct: 2, explain: 'No dejar de + Infinitiv ist in Ratschlägen eine Verstärkung: Tu es auf jeden Fall, lass es nicht aus.' },
    { type: 'bucket', q: 'Was drückt das Verbgefüge aus?', buckets: ['plötzlicher Beginn', 'am Ende doch', 'ungefähr'], entries: [['Rompió a llorar', 0], ['Se echaron a reír', 0], ['Acabó por aceptar', 1], ['Acabaron discutiendo', 1], ['Viene a ser lo mismo', 2], ['Viene a ganar dos mil euros', 2]], explain: 'Romper a und echarse a zeigen einen plötzlichen Beginn. Acabar por + Infinitiv und acabar + Gerundio nennen das Ende einer Entwicklung. Venir a + Infinitiv ist eine ungefähre Angabe.' },
    { type: 'pairs', q: 'Ordne das deutsche Signalwort zu.', pairs: [['volver a + infinitivo', 'wieder'], ['llegar a + infinitivo', 'sogar'], ['estar al + infinitivo', 'gleich, kurz bevor'], ['andar + gerundio', 'ständig, mal hier, mal da'], ['haber de + infinitivo', 'müssen (gehoben)']], explain: 'Was das Deutsche mit einem kleinen Wort sagt, steckt im Spanischen oft im ersten Verb des Gefüges.' },
    { type: 'fill', q: 'Ya tengo ___ (hacer) las maletas; podemos salir cuando quieras.', answer: 'hechas', explain: 'Tener + Partizip: Das Partizip gleicht sich an das Objekt an. Las maletas ist feminin Plural, also hechas.' },
    { type: 'fill', q: 'De las cincuenta invitaciones, de momento llevamos ___ (enviar) treinta.', answer: 'enviadas', explain: 'Llevar + Partizip nennt den Zwischenstand. Das Partizip richtet sich nach invitaciones: enviadas.' },
    { type: 'fill', q: 'Se enfadó tanto que llegó ___ insultar a su propio jefe.', answer: 'a', explain: 'Llegar a + Infinitiv: Er ging sogar so weit, seinen Chef zu beleidigen.' },
    { type: 'fill', q: 'Lleva meses diciendo que no, pero ya verás: acabará ___ aceptar la oferta.', answer: 'por', explain: 'Acabar por + Infinitiv = schließlich doch tun. Acabar de + Infinitiv hieße: gerade eben getan haben.' },
    { type: 'fill', q: 'El director de la orquesta siempre va ___ (vestir) de negro.', answer: 'vestido', explain: 'Ir + Partizip beschreibt einen Zustand. Das Partizip richtet sich nach dem Subjekt: el director, also vestido.' },
    { type: 'fill', q: 'Antes de irme dejé ___ (preparar) la cena; solo tenéis que calentarla.', answer: 'preparada', explain: 'Dejar + Partizip: etwas in einem Zustand hinterlassen. La cena ist feminin, also preparada.' },
    { type: 'fill', q: 'Los vecinos vienen ___ (quejarse) del ruido desde hace meses, y el Ayuntamiento no hace nada.', answer: 'quejándose', explain: 'Venir + Gerundio: Etwas dauert schon eine Weile an und reicht bis jetzt. Das Pronomen wird an das Gerundio angehängt, mit Akzent.' },
    { type: 'cloze', q: '—¿Cómo va el informe?\n—Bien: de momento {1} (llevar, yo) escritas veinte páginas y ya tengo {2} (revisar) las diez primeras.\n—Perfecto. No {3} (dejar, tú) de enviármelo en cuanto lo termines.', answer: ['llevo', 'revisadas', 'dejes'], explain: 'Llevar + Partizip nennt den Zwischenstand. Nach tener gleicht sich das Partizip an (las diez primeras páginas). No dejes de + Infinitiv = tu es unbedingt.' },
    { type: 'cloze', q: 'El niño se cayó en el parque y se {1} a llorar. Su madre lo abrazó, y al poco rato {2} de llorar y volvió {3} jugar como si nada.', answer: ['echó|puso', 'dejó|paró', 'a'], explain: 'Echarse a llorar = plötzlich anfangen zu weinen. Dejar de + Infinitiv = aufhören. Volver a + Infinitiv = wieder tun.' },
    { type: 'cloze', q: 'Mi abuelo anda siempre {1} (protestar) por todo. Al principio discutíamos con él, pero con los años hemos acabado {2} darle la razón, porque no alcanzamos {3} entender por qué se enfada tanto.', answer: ['protestando', 'por', 'a'], explain: 'Andar + Gerundio: ständig etwas tun. Acabar por + Infinitiv: am Ende doch. No alcanzar a + Infinitiv: etwas nicht schaffen.' },
    { type: 'sort', q: 'Ich erkläre die Sitzung für beendet.', words: ['Doy', 'por', 'terminada', 'la reunión'], answer: 'Doy por terminada la reunión|Doy la reunión por terminada', explain: 'Dar por + Partizip. Das Partizip steht direkt nach por und gleicht sich an la reunión an.' },
    { type: 'sort', q: 'Der Chef muss den Vertrag vor Montag unterschreiben. (gehoben)', words: ['El jefe', 'ha', 'de', 'firmar', 'el contrato', 'antes del lunes'], answer: 'El jefe ha de firmar el contrato antes del lunes|Antes del lunes el jefe ha de firmar el contrato|El jefe ha de firmar antes del lunes el contrato|Antes del lunes ha de firmar el jefe el contrato|Antes del lunes ha de firmar el contrato el jefe', explain: 'Haber de + Infinitiv ist eine gehobene Form für müssen. Zwischen ha, de und dem Infinitiv steht nichts.' },
    { type: 'error', q: 'Tengo escrito las cartas desde ayer; solo falta enviarlas.', bad: 'escrito', answer: 'escritas', explain: 'Nach tener gleicht sich das Partizip an das Objekt an: las cartas, also escritas. Nur nach haber bleibt es unverändert.' },
    { type: 'error', q: 'Al enterarse de la noticia, mi hermana se echó en llorar.', bad: 'en', answer: 'a', explain: 'Das Gefüge heißt echarse a + Infinitiv. Die Präposition ist fest.' },
    { type: 'error', q: 'La empresa viene perdido clientes desde hace dos años.', bad: 'perdido', answer: 'perdiendo', explain: 'Eine Entwicklung, die schon länger andauert, steht mit venir + Gerundio: viene perdiendo.' },
    { type: 'transform', instr: 'Sag dasselbe mit volver a + Infinitiv.', q: 'El año pasado leí la novela otra vez.', answer: 'El año pasado volví a leer la novela|Volví a leer la novela el año pasado|El año pasado volví a leerla|El año pasado la volví a leer', explain: 'Volver a + Infinitiv ersetzt otra vez oder de nuevo. Volver wird konjugiert: volví.' },
    { type: 'transform', instr: 'Sag dasselbe mit acabar por + Infinitiv.', q: 'Al final vendieron la casa.', answer: 'Acabaron por vender la casa|Al final acabaron por vender la casa', explain: 'Acabar por + Infinitiv drückt aus, dass etwas am Ende doch geschieht. Acabar übernimmt Zeit und Person: acabaron.' },
    { type: 'transform', instr: 'Sag dasselbe mit tener + Partizip.', q: 'Ya he reservado las entradas.', answer: 'Ya tengo reservadas las entradas|Tengo reservadas las entradas|Ya tengo las entradas reservadas|Tengo las entradas reservadas|Tengo ya reservadas las entradas|Ya las tengo reservadas', explain: 'Tener + Partizip betont das fertige Ergebnis. Das Partizip gleicht sich an las entradas an: reservadas.' },
    { type: 'translate', q: 'Als sie das Foto sah, brach sie in Tränen aus.', hint: 'Benutze romper a + Infinitiv.', answer: 'Al ver la foto, rompió a llorar|Cuando vio la foto, rompió a llorar|Rompió a llorar al ver la foto|Rompió a llorar cuando vio la foto|Al ver la foto rompió a llorar', explain: 'In Tränen ausbrechen = romper a llorar. Das Gefüge zeigt den plötzlichen Beginn.' },
    { type: 'translate', q: 'Ich habe schon vier Kapitel fertig geschrieben.', hint: 'Benutze tener + Partizip.', answer: 'Ya tengo escritos cuatro capítulos|Tengo escritos cuatro capítulos|Ya tengo cuatro capítulos escritos|Tengo ya escritos cuatro capítulos|Tengo cuatro capítulos escritos|Tengo ya cuatro capítulos escritos', explain: 'Tener + Partizip = etwas fertig haben. Das Partizip gleicht sich an capítulos an: escritos.' },
    { type: 'translate', q: 'Das kommt ungefähr auf dasselbe heraus.', hint: 'Benutze venir a + Infinitiv.', answer: 'Viene a ser lo mismo|Eso viene a ser lo mismo|Esto viene a ser lo mismo', explain: 'Venir a ser lo mismo ist eine feste Wendung: Es ist mehr oder weniger dasselbe.' },
    { type: 'translate', q: 'Ruf mich unbedingt an, wenn du ankommst.', hint: 'Benutze no dejar de + Infinitiv.', answer: 'No dejes de llamarme cuando llegues|No dejes de llamarme en cuanto llegues|Cuando llegues, no dejes de llamarme', explain: 'No dejes de + Infinitiv verstärkt eine Aufforderung. Nach cuando mit Zukunftsbezug steht der Subjuntivo: llegues.' },
  ],
},
{
  id: 'c1_gerundio_participio',
  name: 'Gerundio y participio: construcciones abreviadas',
  de: 'Gerundio und Partizip als Satzverkürzer',
  desc: 'Terminada la cena, aun sabiéndolo, de haberlo sabido, al llegar',
  area: 'verbo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Gutes geschriebenes Spanisch hängt nicht einen Nebensatz an den anderen. Es <b>verkürzt</b>: mit dem Gerundio, mit dem Partizip oder mit Präposition + Infinitiv. So klingen Berichte, Zeitungstexte und Erzählungen. Du musst diese Formen sicher verstehen und die wichtigsten selbst benutzen.</p>
<h3>Das Gerundio: fünf Bedeutungen</h3>
<table>
<thead><tr><th>Bedeutung</th><th>Beispiel</th><th>ausführlich</th></tr></thead>
<tbody>
<tr><td>Art und Weise</td><td>Entró <b>cantando</b>.</td><td>(wie?)</td></tr>
<tr><td>Zeit</td><td><b>Paseando</b> por el centro, vi a Ana.</td><td>mientras paseaba</td></tr>
<tr><td>Grund</td><td><b>Sabiendo</b> que no vendrías, no te esperé.</td><td>como sabía</td></tr>
<tr><td>Bedingung</td><td><b>Saliendo</b> ahora, llegarás a tiempo.</td><td>si sales</td></tr>
<tr><td>Einräumung</td><td><b>Aun sabiéndolo</b>, no dijo nada.</td><td>aunque lo sabía</td></tr>
</tbody>
</table>
<p>Das Gerundio compuesto (<span class="es">habiendo</span> + Partizip) zeigt: Das ist <b>vorher</b> passiert. <span class="es">Habiendo terminado el trabajo, se fue a casa.</span></p>
<h3>Was die Norm ablehnt</h3>
<ul>
<li><b>Gerundio für etwas, das später passiert:</b> <span class="es">Se cayó, rompiéndose la pierna.</span> Besser: <span class="es">Se cayó y se rompió la pierna.</span> Das Gerundio passt nur für Gleichzeitiges oder Früheres.</li>
<li><b>Gerundio als Adjektiv beim Substantiv:</b> <span class="es">una caja conteniendo libros</span>. Richtig: <span class="es">una caja que contiene libros</span>.</li>
</ul>
<p>Beides liest du oft, auch in der Presse. In gepflegter Schriftsprache gilt es trotzdem als Fehler. Erlaubt ist das Gerundio beim Objekt nach Verben wie <span class="es">ver, oír, encontrar</span>: <span class="es">Vi a tu hermano cruzando la calle.</span></p>
<h3>Das Partizip am Satzanfang</h3>
<p>Die absolute Partizipkonstruktion ersetzt einen Satz mit „nachdem" oder „sobald". Das Partizip steht <b>vorn</b> und gleicht sich an sein Substantiv an:</p>
<div class="ex"><b>Terminada</b> la cena, todos se fueron. — Nachdem das Essen beendet war, gingen alle.<br><b>Dicho</b> esto, se marchó. — Nachdem er das gesagt hatte, ging er.<br><b>Una vez firmados</b> los contratos, no se podrá cambiar nada. — Sobald die Verträge unterschrieben sind …</div>
<h3>Präposition + Infinitiv</h3>
<ul>
<li><span class="es">al</span> + Infinitiv = als, beim: <span class="es">Al salir, vi a Luis.</span></li>
<li><span class="es">de</span> + Infinitiv = wenn, falls: <span class="es">De haberlo sabido, habría venido.</span> (= si lo hubiera sabido)</li>
<li><span class="es">con</span> + Infinitiv = dadurch, dass: <span class="es">Con gritar no arreglas nada.</span></li>
<li><span class="es">por</span> + Infinitiv = weil: <span class="es">Lo multaron por haber aparcado mal.</span></li>
<li><span class="es">tras</span> + Infinitiv = nachdem: <span class="es">Tras leer la carta, salió.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Deutsche Lerner übertragen ihre Nebensatzketten Wort für Wort: <span class="es">Cuando había terminado la reunión, y porque sabía que…</span> Das ist nicht falsch, aber schwerfällig. Umgekehrt lockt das deutsche Partizip I: „die spielenden Kinder", „ein Brief enthaltend …". Das spanische Gerundio kann das <b>nicht</b>. Falsch: <span class="es">los niños jugando en el parque son mis sobrinos</span>. Richtig: <span class="es">los niños que juegan en el parque</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nach <span class="es">habiendo</span> bleibt das Partizip unverändert: <span class="es">habiendo terminado la reunión</span>. Ohne <span class="es">habiendo</span> gleicht es sich an: <span class="es">terminada la reunión</span>.</li>
<li>Pronomen hängen am Gerundio und am Infinitiv: <span class="es">sabiéndolo, habiéndolo visto, de haberlo sabido</span>.</li>
<li>Ein eigenes Subjekt steht <b>hinter</b> der Verbform: <span class="es">Estando yo presente, no se atrevió.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Prüfe jedes Gerundio mit zwei Fragen. Passiert es gleichzeitig oder vorher? Beschreibt es das Verb und nicht ein Substantiv? Zweimal ja: Das Gerundio ist in Ordnung.</div>
`,
  items: [
    { type: 'mc', q: 'Welcher Satz ist in gepflegter Schriftsprache normgerecht?', choices: ['Recibí un paquete conteniendo libros antiguos.', 'Recibí un paquete que contenía libros antiguos.', 'Recibí un paquete contenido libros antiguos.'], correct: 1, explain: 'Das Gerundio kann ein Substantiv nicht wie ein Adjektiv näher bestimmen. Dafür steht ein Relativsatz: que contenía.' },
    { type: 'mc', q: '___ la reunión, todos se fueron a comer.', choices: ['Terminado', 'Terminadas', 'Terminada', 'Terminar'], correct: 2, explain: 'In der absoluten Partizipkonstruktion gleicht sich das Partizip an sein Substantiv an: la reunión, also terminada.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Aun sabiéndolo, no dijo nada.»', choices: ['Weil er es wusste, sagte er nichts.', 'Obwohl er es wusste, sagte er nichts.', 'Sobald er es wusste, sagte er nichts.', 'Falls er es wusste, sagte er nichts.'], correct: 1, explain: 'Aun + Gerundio drückt eine Einräumung aus. Es entspricht aunque lo sabía.' },
    { type: 'mc', q: 'De ___ que venías, habría preparado algo de cenar.', choices: ['sabiendo', 'haber sabido', 'sabido', 'haya sabido'], correct: 1, explain: 'De + Infinitivo compuesto ersetzt einen unwirklichen si-Satz der Vergangenheit: de haber sabido = si hubiera sabido.' },
    { type: 'mc', q: 'Ein Journalist schreibt über einen Raub. Welche Fassung entspricht der Norm?', choices: ['El ladrón huyó, siendo detenido dos horas después.', 'El ladrón huyó, habiendo sido detenido dos horas después.', 'El ladrón huyó y fue detenido dos horas después.'], correct: 2, explain: 'Die Festnahme passiert später als die Flucht. Für Späteres lehnt die Norm das Gerundio ab. Richtig ist y + konjugiertes Verb.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Con llorar no vas a arreglar nada.»', choices: ['Ohne zu weinen wirst du nichts lösen.', 'Dadurch, dass du weinst, löst du nichts.', 'Nach dem Weinen wirst du nichts lösen.'], correct: 1, explain: 'Con + Infinitiv nennt das Mittel: mit Weinen, dadurch, dass du weinst.' },
    { type: 'bucket', q: 'Was drückt das Gerundio aus?', buckets: ['Art und Weise', 'Grund', 'Bedingung'], entries: [['Aprendió español viendo series', 0], ['Salió de la sala dando un portazo', 0], ['Siendo ya tan tarde, mejor lo dejamos para mañana', 1], ['No teniendo noticias suyas, llamé a la policía', 1], ['Yendo en metro, llegarás antes', 2], ['Estudiando un poco cada día, aprobarás sin problemas', 2]], explain: 'Art und Weise antwortet auf die Frage wie. Beim Grund kannst du como … einsetzen, bei der Bedingung si … Bedingungen erkennst du oft am Futur im Hauptsatz.' },
    { type: 'bucket', q: 'Ist das Gerundio hier normgerecht?', buckets: ['normgerecht', 'in gepflegter Sprache vermeiden'], entries: [['Entró en casa silbando', 0], ['Busco una secretaria hablando inglés', 1], ['Se cayó de la moto, muriendo al día siguiente', 1], ['Habiendo cenado, nos fuimos a dormir', 0], ['Aprobaron una ley regulando los alquileres', 1], ['Vi a tu hermano cruzando la calle', 0]], explain: 'Abgelehnt wird das Gerundio als Adjektiv beim Substantiv (secretaria hablando, ley regulando) und für Späteres (muriendo al día siguiente). Nach ver ist es beim Objekt erlaubt.' },
    { type: 'fill', q: '___ (terminar) la guerra, miles de familias regresaron a sus casas.', answer: 'Terminada', explain: 'Absolute Partizipkonstruktion: Das Partizip steht vorn und gleicht sich an la guerra an.' },
    { type: 'fill', q: 'Una vez ___ (firmar) los contratos, ya no se podrá cambiar nada.', answer: 'firmados', explain: 'Una vez + Partizip = sobald. Das Partizip richtet sich nach los contratos: firmados.' },
    { type: 'fill', q: 'Aun ___ (saber) que era peligroso, decidió cruzar el río a nado.', answer: 'sabiendo', explain: 'Aun + Gerundio = obwohl. Die Form entspricht aunque sabía.' },
    { type: 'fill', q: 'Lo multaron ___ haber aparcado en la acera.', answer: 'por', explain: 'Por + Infinitiv nennt den Grund. Der Infinitivo compuesto zeigt, dass das Parken vorher geschah.' },
    { type: 'fill', q: '___ (decir) esto, el ministro se levantó y abandonó la sala.', answer: 'Dicho', explain: 'Dicho esto ist eine feste absolute Partizipkonstruktion: nachdem er das gesagt hatte. Decir hat ein unregelmäßiges Partizip.' },
    { type: 'fill', q: 'De ___ (tener, yo) más tiempo, te acompañaría con mucho gusto, pero hoy es imposible.', answer: 'tener', explain: 'De + Infinitiv ersetzt den si-Satz: de tener = si tuviera. Der Infinitiv bleibt unverändert.' },
    { type: 'cloze', q: '{1} (concluir) las negociaciones, los dos presidentes comparecieron ante la prensa. {2} ser preguntados por el acuerdo, evitaron dar detalles. Tras {3} (responder) a tres preguntas, abandonaron la sala.', answer: ['Concluidas', 'Al', 'responder|haber respondido'], explain: 'Das Partizip gleicht sich an las negociaciones an. Al + Infinitiv = als, bei. Nach tras steht der Infinitiv.' },
    { type: 'cloze', q: '—¿Cómo conseguiste el trabajo?\n—Pues {1} (insistir) mucho: llamé cada semana.\n—¿Y no te cansaste?\n—Claro, pero, {2} (saber) que era mi única oportunidad, no podía rendirme. De no {3} (insistir), hoy seguiría en el paro.', answer: ['insistiendo', 'sabiendo', 'haber insistido'], explain: 'Gerundio der Art und Weise (wie? insistiendo) und des Grundes (sabiendo = como sabía). De no haber insistido = si no hubiera insistido.' },
    { type: 'cloze', q: 'Una vez {1} (aprobar) la ley, el Gobierno empezó a aplicarla. Habiendo {2} (recibir) muchas críticas, decidió cambiar dos artículos, pero ni aun {3} (ceder) en eso logró convencer a la oposición.', answer: ['aprobada', 'recibido', 'cediendo'], explain: 'Ohne habiendo gleicht sich das Partizip an (la ley: aprobada). Nach habiendo bleibt es unverändert (recibido). Ni aun + Gerundio = nicht einmal, obwohl.' },
    { type: 'sort', q: 'Nachdem das gesagt ist, gehen wir zum nächsten Punkt der Tagesordnung über.', words: ['Dicho esto', 'pasemos', 'al', 'siguiente', 'punto', 'del orden del día'], answer: 'Dicho esto, pasemos al siguiente punto del orden del día', explain: 'Dicho esto steht am Satzanfang. Die Wendung ist typisch für Besprechungen und Reden.' },
    { type: 'sort', q: 'Sobald der Kurs beendet ist, bekommst du ein Zertifikat.', words: ['Una vez', 'terminado', 'el curso', 'recibirás', 'un certificado'], answer: 'Una vez terminado el curso, recibirás un certificado|Recibirás un certificado una vez terminado el curso', explain: 'Nach una vez steht zuerst das Partizip, dann das Substantiv: una vez terminado el curso.' },
    { type: 'error', q: 'Terminado las clases, los alumnos se fueron directamente a la playa.', bad: 'Terminado', answer: 'Terminadas', explain: 'Das Partizip gleicht sich an las clases an: terminadas. Unverändert bleibt es nur nach haber.' },
    { type: 'error', q: 'Al llegando a casa, me encontré la puerta abierta.', bad: 'llegando', answer: 'llegar', explain: 'Nach al steht immer der Infinitiv: al llegar = als ich ankam.' },
    { type: 'error', q: 'De haberlo sabiendo, no habría aceptado la invitación.', bad: 'sabiendo', answer: 'sabido', explain: 'Der Infinitivo compuesto besteht aus haber + Partizip: de haberlo sabido.' },
    { type: 'error', q: 'Habiendo terminada la reunión, nos fuimos todos a tomar algo.', bad: 'terminada', answer: 'terminado', explain: 'Nach habiendo bleibt das Partizip unverändert, wie in allen zusammengesetzten Zeiten mit haber.' },
    { type: 'transform', instr: 'Verkürze den Nebensatz: Beginne mit dem Partizip (absolute Partizipkonstruktion).', q: 'Cuando terminó la cena, todos se fueron a casa.', answer: 'Terminada la cena, todos se fueron a casa|Una vez terminada la cena, todos se fueron a casa', explain: 'Das Partizip steht vorn und gleicht sich an la cena an. Das konjugierte Verb und cuando fallen weg.' },
    { type: 'transform', instr: 'Verkürze den si-Satz mit de + Infinitiv.', q: 'Si lo hubiera sabido, no habría venido.', answer: 'De haberlo sabido, no habría venido|De haberlo sabido, no hubiera venido|De haberlo sabido yo, no habría venido', explain: 'Si + Pluscuamperfecto de subjuntivo wird zu de + haber + Partizip. Das Pronomen hängt an haber.' },
    { type: 'transform', instr: 'Ersetze den Nebensatz durch aun + Gerundio.', q: 'Aunque sabía la verdad, no dijo nada.', answer: 'Aun sabiendo la verdad, no dijo nada', explain: 'Aun + Gerundio ersetzt den Satz mit aunque. Hier ist aun ohne Akzent, weil es incluso bedeutet.' },
    { type: 'translate', q: 'Nachdem er den Brief gelesen hatte, verließ er das Zimmer.', hint: 'Benutze tras + Infinitiv.', answer: 'Tras leer la carta, salió de la habitación|Tras haber leído la carta, salió de la habitación|Tras leer la carta, abandonó la habitación|Tras haber leído la carta, abandonó la habitación|Tras leer la carta, salió del cuarto|Tras haber leído la carta, salió del cuarto|Tras leer la carta, se fue de la habitación', explain: 'Tras + Infinitiv = nachdem, bei gleichem Subjekt. Der einfache Infinitiv genügt, der Infinitivo compuesto ist auch möglich.' },
    { type: 'translate', q: 'Die im Park spielenden Kinder sind meine Neffen.', answer: 'Los niños que juegan en el parque son mis sobrinos|Los niños que están jugando en el parque son mis sobrinos', explain: 'Das deutsche Partizip I (spielend) vor dem Substantiv wird zum Relativsatz. Ein Gerundio als Adjektiv gibt es im Spanischen nicht.' },
    { type: 'translate', q: 'Wenn ich das gewusst hätte, hätte ich dich angerufen.', hint: 'Benutze de + Infinitiv.', answer: 'De haberlo sabido, te habría llamado|De haberlo sabido, te hubiera llamado|De haber sabido eso, te habría llamado|De haberlo sabido yo, te habría llamado', explain: 'De haberlo sabido ersetzt si lo hubiera sabido. Im Hauptsatz steht das Condicional compuesto.' },
    { type: 'translate', q: 'Als ich nach Hause kam, merkte ich, dass die Tür offen war.', hint: 'Benutze al + Infinitiv.', answer: 'Al llegar a casa, me di cuenta de que la puerta estaba abierta|Al volver a casa, me di cuenta de que la puerta estaba abierta|Al llegar a casa, noté que la puerta estaba abierta|Al llegar a casa, vi que la puerta estaba abierta|Al llegar a casa, advertí que la puerta estaba abierta', explain: 'Al + Infinitiv ersetzt den Satz mit cuando. Achte auf darse cuenta de que: Das de bleibt.' },
  ],
},
{
  id: 'c1_ser_estar_avanzado',
  name: 'Ser y estar: matices y expresiones fijas',
  de: 'ser und estar: Feinheiten und feste Wendungen',
  desc: 'ser listo / estar listo, estar de camarero, es de esperar, está que muerde',
  area: 'ser-estar',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die Grundregeln kennst du: <span class="es">ser</span> ordnet ein (was etwas ist), <span class="es">estar</span> beschreibt Zustand und Lage. Auf C1 geht es um die Stellen, an denen diese Regel nicht mehr reicht: Adjektive, die mit <span class="es">ser</span> und <span class="es">estar</span> etwas <b>anderes bedeuten</b>, und feste Wendungen.</p>
<h3>Adjektive mit zwei Bedeutungen</h3>
<table>
<thead><tr><th>Adjektiv</th><th>mit ser</th><th>mit estar</th></tr></thead>
<tbody>
<tr><td>listo</td><td>klug</td><td>fertig, bereit</td></tr>
<tr><td>rico</td><td>reich</td><td>lecker</td></tr>
<tr><td>bueno</td><td>gut, brav</td><td>lecker; wieder gesund</td></tr>
<tr><td>malo</td><td>schlecht, böse</td><td>krank; verdorben</td></tr>
<tr><td>verde</td><td>grün</td><td>unreif; unerfahren</td></tr>
<tr><td>negro</td><td>schwarz</td><td>wütend (umgangssprachlich)</td></tr>
<tr><td>vivo</td><td>lebhaft, schlau</td><td>am Leben</td></tr>
<tr><td>despierto</td><td>aufgeweckt</td><td>wach</td></tr>
<tr><td>atento</td><td>zuvorkommend</td><td>aufmerksam (im Moment)</td></tr>
<tr><td>molesto</td><td>lästig</td><td>verärgert</td></tr>
<tr><td>orgulloso</td><td>hochmütig</td><td>stolz (auf etwas)</td></tr>
<tr><td>interesado</td><td>eigennützig</td><td>interessiert</td></tr>
<tr><td>considerado</td><td>rücksichtsvoll</td><td>angesehen, gelten als</td></tr>
<tr><td>delicado</td><td>empfindlich; heikel</td><td>gesundheitlich angeschlagen</td></tr>
<tr><td>grave</td><td>ernst (Sache)</td><td>schwer krank</td></tr>
<tr><td>violento</td><td>gewalttätig</td><td>sich unwohl fühlen, peinlich berührt</td></tr>
<tr><td>fresco</td><td>frech; frisch</td><td>kühl; <span class="es">¡Estás fresco!</span> = Da täuschst du dich!</td></tr>
<tr><td>católico</td><td>katholisch</td><td><span class="es">no estar muy católico</span> = sich nicht wohl fühlen</td></tr>
</tbody>
</table>
<h3>Feste Wendungen mit estar</h3>
<ul>
<li><span class="es">estar de</span> + Substantiv: vorübergehende Tätigkeit oder Lage. <span class="es">Está de camarero</span> (er arbeitet im Moment als Kellner), <span class="es">estar de vacaciones, de viaje, de moda, de buen humor</span>.</li>
<li><span class="es">estar por</span> + Infinitiv: noch nicht getan. <span class="es">La cama está por hacer.</span></li>
<li><span class="es">estar para</span> + Infinitiv: kurz davor sein; <span class="es">no estar para</span> = nicht in der Stimmung sein. <span class="es">No estoy para bromas.</span></li>
<li><span class="es">estar hecho un / hecha una</span> + Substantiv: geworden sein zu. <span class="es">Está hecho un lío</span> (völlig durcheinander). <span class="es">Estaba hecha una furia.</span></li>
<li><span class="es">estar que</span> + Verb (umgangssprachlich): so sehr, dass. <span class="es">Está que muerde.</span> <span class="es">Estoy que me caigo de sueño.</span></li>
</ul>
<h3>Feste Wendungen mit ser</h3>
<ul>
<li><span class="es">ser de</span> + Infinitiv: man kann, man muss. <span class="es">Es de esperar que mejore.</span> <span class="es">Es de agradecer.</span></li>
<li><span class="es">ser para</span> + Infinitiv: Grund genug sein. <span class="es">Es para volverse loco.</span> <span class="es">No es para tanto.</span></li>
<li>Ort eines <b>Ereignisses</b>: <span class="es">La reunión es en la sala 3.</span> (= findet statt). Aber: <span class="es">La sala 3 está en el segundo piso.</span></li>
</ul>
<h3>Vorgang, Ergebnis und der persönliche Eindruck</h3>
<p><span class="es">ser</span> + Partizip ist ein Vorgang (<span class="es">La puerta fue cerrada a las diez</span>), <span class="es">estar</span> + Partizip das Ergebnis (<span class="es">La puerta está cerrada</span>). Und: Mit <span class="es">estar</span> zeigst du, dass du etwas <b>jetzt so wahrnimmst</b>, oft mit Überraschung: <span class="es">¡Qué guapa estás!</span> <span class="es">Está muy alto para su edad.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche hat nur „sein". Drei typische Fehler: „Die Besprechung ist im Raum 3" wird zu <span class="es">está</span>, weil es ein Ort ist. Richtig ist <span class="es">es</span>, denn eine Besprechung ist ein Ereignis. „Er ist sehr interessiert" wird zu <span class="es">es muy interesado</span>. Das heißt aber: Er denkt nur an seinen Vorteil. Und „Du bist aber groß geworden!" wird zu <span class="es">eres muy alto</span>. Natürlich ist: <span class="es">¡Qué alto estás!</span></div>
<div class="tip"><b>Tipp:</b> Lerne die Paare als Mini-Sätze: <span class="es">Es lista y ya está lista.</span> <span class="es">Es rico, y la paella está rica.</span> <span class="es">Es un chico despierto, pero a las seis no está despierto.</span></div>
`,
  items: [
    { type: 'mc', q: 'La conferencia ___ en el salón de actos, que ___ en la segunda planta.', choices: ['es / está', 'está / está', 'es / es', 'está / es'], correct: 0, explain: 'Ein Ereignis findet statt: ser. Ein Raum befindet sich irgendwo: estar.' },
    { type: 'mc', q: 'No le pidas favores a Julián: ___ muy interesado y solo ayuda si gana algo.', choices: ['está', 'es', 'ha estado'], correct: 1, explain: 'Ser interesado heißt eigennützig sein, also eine Charaktereigenschaft. Estar interesado en algo heißt, sich für etwas zu interessieren.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «Hoy no estoy muy católico; creo que me voy a casa.»', choices: ['Heute bin ich nicht sehr gläubig.', 'Heute fühle ich mich nicht ganz wohl.', 'Heute bin ich nicht bei der Sache.'], correct: 1, explain: 'No estar muy católico ist eine umgangssprachliche Wendung für: sich körperlich nicht wohl fühlen.' },
    { type: 'mc', q: 'Es licenciado en Historia, pero este verano ___ en un bar de la playa.', choices: ['es de camarero', 'está camarero', 'está de camarero', 'es camarero de'], correct: 2, explain: 'Estar de + Beruf: eine vorübergehende Tätigkeit, die nicht der eigentliche Beruf ist.' },
    { type: 'mc', q: 'Was bedeutet der Satz? «¡Estás fresco si crees que te voy a prestar el coche otra vez!»', choices: ['Du bist ganz schön frech.', 'Dir ist wohl kalt.', 'Da täuschst du dich gewaltig.'], correct: 2, explain: 'Estar fresco (mit si …) heißt: sich etwas Falsches erhoffen. Frech sein wäre ser un fresco.' },
    { type: 'mc', q: 'Después de la discusión, Marta salió del despacho dando un portazo: ___ una furia.', choices: ['estaba hecha', 'era hecha', 'estaba hecho', 'estaba de'], correct: 0, explain: 'Estar hecho un / hecha una + Substantiv. Hecho gleicht sich an die Person an: Marta, also hecha.' },
    { type: 'mc', q: 'Todos discutían a gritos y yo, que acababa de llegar, ___ muy violento, sin saber dónde mirar.', choices: ['era', 'estaba', 'había sido'], correct: 1, explain: 'Estar violento heißt: sich in einer Situation unwohl fühlen. Ser violento heißt gewalttätig sein.' },
    { type: 'bucket', q: 'ser oder estar? Entscheide nach der Bedeutung.', buckets: ['ser', 'estar'], entries: [['La fruta ___ verde: no la comas todavía', 1], ['Ese político ___ tan orgulloso que nunca pide perdón', 0], ['El abuelo ___ delicado desde la operación', 1], ['El herido ___ grave, pero fuera de peligro', 1], ['La situación económica del país ___ grave', 0], ['Tu hija ___ muy despierta: lo entiende todo a la primera', 0]], explain: 'Estar verde = unreif, estar delicado = angeschlagen, estar grave = schwer krank. Ser orgulloso = hochmütig, ser grave = ernst (Sache), ser despierto = aufgeweckt.' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['estar negro', 'wütend sein'], ['estar verde', 'unreif oder unerfahren sein'], ['ser vivo', 'schlau, gerissen sein'], ['estar vivo', 'am Leben sein'], ['ser molesto', 'lästig sein']], explain: 'Mit ser nennst du eine Eigenschaft, mit estar einen Zustand. Bei diesen Adjektiven ändert sich dadurch die Bedeutung.' },
    { type: 'fill', q: 'Come un poco más de paella, que hoy me ha salido bien y ___ riquísima.', answer: 'está', explain: 'Estar rico = lecker schmecken. Ser rico hieße reich sein.' },
    { type: 'fill', q: 'Son las doce y la cama todavía ___ por hacer.', answer: 'está', explain: 'Estar por + Infinitiv: Etwas ist noch nicht getan.' },
    { type: 'fill', q: 'No me hables ahora de dinero, que hoy no ___ (yo) para bromas.', answer: 'estoy', explain: 'No estar para + Substantiv oder Infinitiv: nicht in der Stimmung sein.' },
    { type: 'fill', q: 'Te ha mentido tres veces en una semana: la verdad, ___ para enfadarse.', answer: 'es', explain: 'Ser para + Infinitiv: Das ist Grund genug, um … Vergleiche: No es para tanto.' },
    { type: 'fill', q: '¡Cuánto has crecido, Hugo! ___ (tú) altísimo para tener solo doce años.', answer: 'Estás', explain: 'Mit estar zeigt der Sprecher seinen Eindruck im Vergleich zu früher oder zur Erwartung: Du bist aber groß geworden.' },
    { type: 'fill', q: 'Desde que perdimos el contrato, el jefe ___ que muerde: mejor no entres en su despacho.', answer: 'está', explain: 'Estar que + Verb (umgangssprachlich): in einem so starken Zustand sein, dass … Hier: Er ist stinksauer.' },
    { type: 'cloze', q: '—¿Qué le pasa a Luis? Lo veo rarísimo.\n—{1} negro. Su nuevo jefe {2} muy molesto: le llama a todas horas, incluso los domingos, y él ya {3} harto.', answer: ['Está', 'es', 'está'], explain: 'Estar negro = wütend sein. Ser molesto = lästig sein (Eigenschaft des Chefs). Estar harto = es satt haben (Zustand).' },
    { type: 'cloze', q: 'Mi sobrina {1} muy lista: con cinco años ya lee sola. Ayer, cuando fui a buscarla, todavía no {2} lista, porque no encontraba los zapatos. Su madre dice que {3} de agradecer que yo la lleve al colegio.', answer: ['es', 'estaba', 'es'], explain: 'Ser lista = klug sein, estar lista = fertig sein. Ser de + Infinitiv: Es de agradecer = dafür muss man dankbar sein.' },
    { type: 'cloze', q: 'La boda {1} mañana en una finca que {2} a diez kilómetros de Toledo. Dicen que la novia {3} hecha un manojo de nervios.', answer: ['es|será', 'está', 'está'], explain: 'Ein Ereignis findet statt: ser. Die Lage eines Ortes: estar. Estar hecho un manojo de nervios = ein Nervenbündel sein.' },
    { type: 'sort', q: 'Ich falle um vor Müdigkeit.', words: ['Estoy', 'que', 'me', 'caigo', 'de', 'sueño'], answer: 'Estoy que me caigo de sueño', explain: 'Estar que + Verb: so müde, dass ich umfalle. Das Verb nach que steht im Indikativ.' },
    { type: 'sort', q: 'Es ist anzunehmen, dass sie es schon wissen.', words: ['Es', 'de', 'suponer', 'que', 'ya', 'lo', 'saben'], answer: 'Es de suponer que ya lo saben|Es de suponer que lo saben ya', explain: 'Ser de + Infinitiv: Es de suponer que … = man kann annehmen, dass … Danach steht der Indikativ.' },
    { type: 'error', q: 'La reunión de mañana está en la sala de juntas del tercer piso.', bad: 'está', answer: 'es|será', explain: 'Eine Besprechung ist ein Ereignis. Für den Ort, an dem etwas stattfindet, steht ser.' },
    { type: 'error', q: 'Mi primo es de vacaciones en Cádiz hasta el día quince.', bad: 'es', answer: 'está', explain: 'Estar de vacaciones: estar de + Substantiv für eine vorübergehende Lage.' },
    { type: 'error', q: 'El pobre niño es hecho un lío con los deberes de matemáticas.', bad: 'es', answer: 'está', explain: 'Die Wendung heißt estar hecho un lío = völlig durcheinander sein.' },
    { type: 'transform', instr: 'Sag dasselbe mit estar de + Substantiv.', q: 'Este verano trabaja temporalmente como socorrista.', answer: 'Este verano está de socorrista|Está de socorrista este verano', explain: 'Estar de + Beruf drückt schon aus, dass die Tätigkeit vorübergehend ist. Temporalmente und como fallen weg.' },
    { type: 'transform', instr: 'Sag dasselbe mit estar por + Infinitiv. Beginne mit «La fecha …».', q: 'Todavía no hemos decidido la fecha.', answer: 'La fecha está por decidir|La fecha todavía está por decidir|La fecha está todavía por decidir|La fecha aún está por decidir|La fecha está aún por decidir', explain: 'Estar por + Infinitiv: Etwas ist noch zu tun. Der Infinitiv bleibt aktiv, obwohl der Sinn passiv ist.' },
    { type: 'transform', instr: 'Sag dasselbe mit ser de + Infinitiv.', q: 'Se espera que los precios bajen pronto.', answer: 'Es de esperar que los precios bajen pronto|Es de esperar que bajen pronto los precios|Es de esperar que pronto bajen los precios', explain: 'Es de esperar que + Subjuntivo: Man kann erwarten, dass … Der Subjuntivo bleibt wie nach esperar.' },
    { type: 'translate', q: 'Die Besprechung ist im dritten Stock.', answer: 'La reunión es en el tercer piso|La reunión es en la tercera planta|La reunión es en el tercero|La reunión será en el tercer piso|La reunión será en la tercera planta', explain: 'Eine Besprechung findet statt, sie befindet sich nicht. Deshalb ser, obwohl ein Ort folgt.' },
    { type: 'translate', q: 'Wie hübsch du heute bist! (zu einer Freundin)', answer: '¡Qué guapa estás hoy!|Qué guapa estás|Qué guapa estás tú hoy|Qué bonita estás hoy|Qué linda estás hoy|Qué guapa que estás hoy|Hoy estás muy guapa|Hoy estás guapísima|Qué guapa vas hoy', explain: 'Der Sprecher beschreibt seinen Eindruck von heute: estar. Eres guapa wäre eine allgemeine Aussage über die Person.' },
    { type: 'translate', q: 'Er ist sehr stolz auf seine Tochter.', answer: 'Está muy orgulloso de su hija|Él está muy orgulloso de su hija', explain: 'Stolz auf etwas sein = estar orgulloso de. Ser orgulloso heißt hochmütig sein.' },
    { type: 'translate', q: 'Der Verletzte ist in ernstem Zustand, aber er ist am Leben.', answer: 'El herido está grave, pero está vivo|El herido está grave, pero sigue vivo|El herido está grave, pero vive|El herido está muy grave, pero está vivo|El herido está grave, pero sigue con vida|El herido está en estado grave, pero está vivo|El herido está grave, pero con vida', explain: 'Estar grave = schwer krank oder verletzt sein. Estar vivo = am Leben sein. Ser vivo hieße schlau sein.' },
  ],
},
{
  id: 'c1_adjetivo_posicion',
  name: 'La posición del adjetivo',
  de: 'Adjektiv vor oder nach dem Substantiv?',
  desc: 'un viejo amigo / un amigo viejo, gran / grande, política económica',
  area: 'sustantivo-adjetivo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Im Deutschen steht das Adjektiv immer vor dem Substantiv. Im Spanischen hast du die Wahl, und die Wahl <b>bedeutet etwas</b>. <span class="es">Un amigo viejo</span> ist alt an Jahren, <span class="es">un viejo amigo</span> ist ein Freund seit vielen Jahren.</p>
<h3>Die Grundregel</h3>
<ul>
<li><b>Nachgestellt</b> (der Normalfall): Das Adjektiv <b>unterscheidet</b>. <span class="es">la casa blanca</span> = die weiße, nicht die anderen.</li>
<li><b>Vorangestellt:</b> Das Adjektiv <b>wertet oder schmückt</b>. Es nennt etwas, das ohnehin dazugehört oder das der Sprecher so empfindet: <span class="es">la blanca nieve, un magnífico concierto, mi querido amigo</span>.</li>
</ul>
<h3>Adjektive, die ihre Bedeutung wechseln</h3>
<table>
<thead><tr><th>Adjektiv</th><th>vor dem Substantiv</th><th>nach dem Substantiv</th></tr></thead>
<tbody>
<tr><td>pobre</td><td>bedauernswert</td><td>arm (ohne Geld)</td></tr>
<tr><td>viejo</td><td>langjährig</td><td>alt an Jahren</td></tr>
<tr><td>gran / grande</td><td>großartig, bedeutend</td><td>groß (Maß)</td></tr>
<tr><td>nuevo</td><td>neu = ein anderer</td><td>neu = gerade hergestellt</td></tr>
<tr><td>antiguo</td><td>ehemalig</td><td>alt, antik</td></tr>
<tr><td>cierto</td><td>ein gewisser</td><td>sicher, wahr</td></tr>
<tr><td>único</td><td>einzig</td><td>einzigartig</td></tr>
<tr><td>simple</td><td>bloß, nur ein</td><td>einfach; einfältig</td></tr>
<tr><td>puro</td><td>nichts als</td><td>rein, sauber</td></tr>
<tr><td>propio</td><td>eigen</td><td>typisch; geeignet</td></tr>
<tr><td>mismo</td><td>derselbe</td><td>selbst</td></tr>
<tr><td>medio</td><td>halb</td><td>durchschnittlich</td></tr>
<tr><td>raro</td><td>selten (<span class="es">raras veces</span>)</td><td>seltsam</td></tr>
<tr><td>alto</td><td>hochrangig (<span class="es">un alto cargo</span>)</td><td>groß gewachsen, hoch</td></tr>
<tr><td>triste</td><td>armselig, kümmerlich</td><td>traurig</td></tr>
<tr><td>verdadero</td><td>regelrecht, echt</td><td>wahr</td></tr>
<tr><td>dichoso</td><td>verflixt</td><td>glücklich</td></tr>
<tr><td>menudo</td><td><span class="es">¡Menudo lío!</span> = Was für ein …!</td><td>klein, zierlich</td></tr>
</tbody>
</table>
<h3>Kurzformen vor dem Substantiv</h3>
<ul>
<li>Vor maskulinem Singular: <span class="es">buen, mal, primer, tercer, algún, ningún</span>. Im Femininum bleibt die volle Form: <span class="es">la primera vez, una buena idea</span>.</li>
<li><span class="es">gran</span> vor jedem Singular: <span class="es">un gran hombre, una gran mujer</span>.</li>
<li><span class="es">cualquier</span> vor jedem Singular: <span class="es">cualquier día, cualquier persona</span>. Nachgestellt: <span class="es">un día cualquiera</span>.</li>
<li><span class="es">San</span> vor Männernamen: <span class="es">San Juan</span>. Ausnahmen: <span class="es">Santo Tomás, Santo Tomé, Santo Toribio, Santo Domingo</span>.</li>
</ul>
<h3>Was nie vorn steht</h3>
<p><b>Beziehungsadjektive</b> sagen, zu welchem Bereich etwas gehört: <span class="es">política económica, energía solar, problema técnico</span>. Sie stehen immer direkt hinter dem Substantiv. Dasselbe gilt für Nationalität, Farbe und Form im wörtlichen Sinn (<span class="es">un coche alemán, una mesa redonda</span>) und für Partizipien (<span class="es">una puerta cerrada</span>).</p>
<h3>Mehrere Adjektive</h3>
<p>Das Beziehungsadjektiv bleibt am Substantiv, die Wertung kommt danach oder davor: <span class="es">un problema técnico grave</span> oder <span class="es">un grave problema técnico</span>. Zwei gleichartige Adjektive verbindest du mit <span class="es">y</span>: <span class="es">un chico alto y simpático</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Deutsche Lerner stellen zu viel nach vorn: <span class="es">la económica política</span>, <span class="es">el alemán coche</span>. Das geht nie. Denk auch an deutsche Zusammensetzungen: Wirtschaftspolitik, Sonnenenergie, Außenpolitik. Im Spanischen ist das Substantiv + Beziehungsadjektiv: <span class="es">política económica, energía solar, política exterior</span>. Und „ein alter Freund" ist im Deutschen doppeldeutig. Im Spanischen musst du dich entscheiden.</div>
<div class="tip"><b>Tipp:</b> Im Zweifel stell das Adjektiv nach. Das ist fast nie falsch. Vorn klingt es schnell literarisch oder ändert die Bedeutung.</div>
`,
  items: [
    { type: 'mc', q: 'Was bedeutet «un antiguo alumno»?', choices: ['ein sehr alter Schüler', 'ein ehemaliger Schüler', 'ein altmodischer Schüler'], correct: 1, explain: 'Vor dem Substantiv bedeutet antiguo ehemalig. Nachgestellt heißt es alt oder antik: un mueble antiguo.' },
    { type: 'mc', q: 'No te preocupes, no ha pasado nada grave: fue un ___.', choices: ['malentendido simple', 'simple malentendido', 'simplemente malentendido'], correct: 1, explain: 'Simple vor dem Substantiv heißt bloß, nur ein. Nachgestellt hieße es einfach oder einfältig.' },
    { type: 'mc', q: 'El Gobierno ha anunciado cambios importantes en la ___.', choices: ['económica política', 'política de económica', 'política económica'], correct: 2, explain: 'Económica ist ein Beziehungsadjektiv: Es sagt, um welchen Bereich es geht. Solche Adjektive stehen immer hinter dem Substantiv.' },
    { type: 'mc', q: '¡___ susto me has dado! Creía que no había nadie en casa.', choices: ['Menudo', 'Menudos', 'Tan', 'Cuál'], correct: 0, explain: 'Menudo vor dem Substantiv ist ein Ausruf: Was für ein Schreck! Es gleicht sich an susto an.' },
    { type: 'mc', q: 'Welche Form ist richtig?', choices: ['San Domingo', 'Santo Pedro', 'Santo Tomás', 'Santo Juan'], correct: 2, explain: 'Vor Männernamen steht San. Nur vor To- und Do- bleibt Santo: Santo Tomás, Santo Domingo.' },
    { type: 'mc', q: 'Wie sagst du: «Sie ist eine einzigartige Künstlerin»?', choices: ['Es una artista única.', 'Es una única artista.', 'Es la única artista.'], correct: 0, explain: 'Nachgestellt heißt único einzigartig. Vorangestellt heißt es einzig: la única artista = die einzige Künstlerin.' },
    { type: 'bucket', q: 'Welche Bedeutung hat das Adjektiv?', buckets: ['Maß, Alter, Geld (wörtlich)', 'andere Bedeutung (bedauernswert, großartig, ehemalig)'], entries: [['un hombre pobre', 0], ['¡pobre hombre!', 1], ['una casa grande', 0], ['una gran escritora', 1], ['una ciudad antigua', 0], ['mi antiguo jefe', 1]], explain: 'Nachgestellt behalten pobre, grande und antiguo ihre wörtliche Bedeutung. Vorangestellt heißen sie bedauernswert, großartig und ehemalig.' },
    { type: 'bucket', q: 'Ist diese Stellung möglich?', buckets: ['möglich', 'nicht möglich'], entries: [['una crisis económica', 0], ['la española cocina', 1], ['un problema técnico', 0], ['el nuclear debate', 1], ['un magnífico concierto', 0], ['una cerrada puerta', 1]], explain: 'Beziehungsadjektive (económica, técnico, nuclear), Nationalitäten und Partizipien stehen hinter dem Substantiv. Ein wertendes Adjektiv wie magnífico darf vorn stehen.' },
    { type: 'fill', q: 'Picasso fue un ___ (grande) pintor del siglo XX.', answer: 'gran', explain: 'Vor einem Substantiv im Singular wird grande zu gran. Vorangestellt bedeutet es großartig, bedeutend.' },
    { type: 'fill', q: 'Vivimos en el ___ (tercero) piso, sin ascensor.', answer: 'tercer', explain: 'Tercero verliert vor einem maskulinen Substantiv im Singular das -o: tercer piso.' },
    { type: 'fill', q: 'Puedes llamarme a ___ (cualquiera) hora, no te preocupes.', answer: 'cualquier', explain: 'Vor jedem Substantiv im Singular steht die Kurzform cualquier, auch im Femininum.' },
    { type: 'fill', q: 'Es la ___ (primero) vez que oigo algo así.', answer: 'primera', explain: 'Die Kurzform primer gibt es nur vor maskulinen Substantiven. Vez ist feminin, also primera.' },
    { type: 'fill', q: 'Elige un libro ___ (cualquiera), me da igual cuál.', answer: 'cualquiera', explain: 'Hinter dem Substantiv steht die volle Form: un libro cualquiera = irgendein Buch.' },
    { type: 'fill', q: 'No tengo ___ (ninguno) interés en volver a verlo.', answer: 'ningún', explain: 'Ninguno wird vor einem maskulinen Substantiv im Singular zu ningún.' },
    { type: 'cloze', q: 'Schreib Adjektiv und Substantiv in der richtigen Reihenfolge (und, wenn nötig, in der Kurzform).\nMi tío acaba de comprarse un {1} (coche / nuevo): es de segunda mano, pero para él es otro. El {2} (hombre / pobre) tuvo un accidente con el anterior, y eso que es un {3} (conductor / grande).', answer: ['nuevo coche', 'pobre hombre', 'gran conductor'], explain: 'Nuevo coche = ein anderes Auto, nicht fabrikneu. Pobre hombre = der Arme. Gran conductor = ein hervorragender Fahrer.' },
    { type: 'cloze', q: 'Schreib Adjektiv und Substantiv in der richtigen Reihenfolge.\nLa {1} (económica / política) del Gobierno ha recibido muchas críticas. Un {2} (alto / cargo) del ministerio reconoció que se han cometido {3} (ciertos / errores), aunque no dijo cuáles.', answer: ['política económica', 'alto cargo', 'ciertos errores'], explain: 'Das Beziehungsadjektiv económica steht hinten. Alto cargo = hoher Beamter. Ciertos errores = gewisse Fehler; errores ciertos wären sichere Fehler.' },
    { type: 'cloze', q: 'Schreib Adjektiv und Substantiv in der richtigen Reihenfolge.\n—¿Cómo fue el viaje?\n—Un {1} (desastre / verdadero): perdimos el tren y pasamos {2} (día / medio) en la estación.\n—¡{3} (menudo / plan)!', answer: ['verdadero desastre', 'medio día', 'Menudo plan'], explain: 'Verdadero vor dem Substantiv = regelrecht. Medio vor dem Substantiv = halb. Menudo vor dem Substantiv ist ein Ausruf: Was für ein …!' },
    { type: 'sort', q: 'Es war ein großer Erfolg für eine kleine Firma.', words: ['Fue', 'un', 'gran', 'éxito', 'para', 'una', 'empresa', 'pequeña'], answer: 'Fue un gran éxito para una empresa pequeña|Fue un gran éxito para una pequeña empresa', explain: 'Gran steht vor dem Substantiv und bedeutet bedeutend. Pequeña kann vor oder hinter empresa stehen.' },
    { type: 'sort', q: 'Die europäische Außenpolitik hat sich sehr verändert.', words: ['La política', 'exterior', 'europea', 'ha cambiado', 'mucho'], answer: 'La política exterior europea ha cambiado mucho', explain: 'Beide Adjektive stehen hinten. Exterior bildet mit política einen festen Begriff und steht deshalb direkt am Substantiv.' },
    { type: 'error', q: 'Es un bueno amigo de la familia desde hace muchos años.', bad: 'bueno', answer: 'buen', explain: 'Bueno wird vor einem maskulinen Substantiv im Singular zu buen.' },
    { type: 'error', q: 'Mañana es la noche de Santo Juan y habrá hogueras en la playa.', bad: 'Santo', answer: 'San', explain: 'Vor Männernamen steht die Kurzform San. Santo bleibt nur vor To- und Do-.' },
    { type: 'error', q: 'Cualquiera persona mayor de edad puede presentarse al concurso.', bad: 'Cualquiera', answer: 'Cualquier', explain: 'Vor einem Substantiv steht immer die Kurzform cualquier, auch vor femininen Wörtern.' },
    { type: 'error', q: 'Es la tercer vez que te lo repito esta semana.', bad: 'tercer', answer: 'tercera', explain: 'Die Kurzform tercer gibt es in der Norm nur vor maskulinen Substantiven. Vez ist feminin: la tercera vez.' },
    { type: 'transform', instr: 'Füge das Adjektiv an der richtigen Stelle ein. Gemeint ist: ehemalig.', q: 'Ayer vi a mi profesora de piano. (antiguo)', answer: 'Ayer vi a mi antigua profesora de piano', explain: 'In der Bedeutung ehemalig steht antiguo vor dem Substantiv. Es gleicht sich an profesora an.' },
    { type: 'transform', instr: 'Füge das Adjektiv an der richtigen Stelle ein. Gemeint ist: bedauernswert.', q: 'La mujer lo perdió todo en el incendio. (pobre)', answer: 'La pobre mujer lo perdió todo en el incendio', explain: 'Pobre vor dem Substantiv drückt Mitgefühl aus. La mujer pobre wäre die Frau ohne Geld.' },
    { type: 'transform', instr: 'Füge beide Adjektive an der richtigen Stelle ein.', q: 'Tenemos un problema. (grave, técnico)', answer: 'Tenemos un problema técnico grave|Tenemos un grave problema técnico', explain: 'Das Beziehungsadjektiv técnico bleibt direkt am Substantiv. Die Wertung grave steht dahinter oder ganz vorn.' },
    { type: 'translate', q: 'Er ist ein alter Freund von mir. (Wir kennen uns seit zwanzig Jahren.)', answer: 'Es un viejo amigo mío|Es un viejo amigo|Él es un viejo amigo mío|Es un viejo amigo de los míos', explain: 'Langjährig = viejo vor dem Substantiv. Un amigo viejo wäre ein Freund, der alt an Jahren ist.' },
    { type: 'translate', q: 'Die deutsche Außenpolitik hat sich verändert.', answer: 'La política exterior alemana ha cambiado|La política exterior de Alemania ha cambiado|La política exterior alemana se ha modificado|La política exterior alemana se ha transformado|La política exterior alemana cambió', explain: 'Außenpolitik = política exterior. Die Nationalität steht ganz am Ende, weil exterior enger zum Substantiv gehört.' },
    { type: 'translate', q: 'Sie ist das einzige Mädchen in der Klasse.', answer: 'Es la única chica de la clase|Es la única niña de la clase|Ella es la única chica de la clase|Es la única chica en la clase|Es la única niña en la clase|Ella es la única niña de la clase', explain: 'Einzig = único vor dem Substantiv. Nachgestellt hieße es einzigartig.' },
    { type: 'translate', q: 'Das ist die reine Wahrheit.', answer: 'Es la pura verdad|Esa es la pura verdad|Esta es la pura verdad|Eso es la pura verdad|Esto es la pura verdad', explain: 'Puro vor dem Substantiv heißt nichts als. La pura verdad ist eine feste Wendung.' },
  ],
},
{
  id: 'c1_articulo_avanzado',
  name: 'El artículo: usos avanzados',
  de: 'Der Artikel: Setzen, Weglassen und das neutrale lo',
  desc: 'El café me sienta mal, es médico, lo difícil que es, el agua fría',
  area: 'articulo',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Artikelfehler verraten selbst sehr gute deutsche Lerner. Die Formen sind leicht. Schwer ist die Frage: Artikel <b>ja oder nein</b>? Hier kommen die Regeln, bei denen Deutsch und Spanisch auseinandergehen, und dazu das neutrale <span class="es">lo</span>.</p>
<h3>Allgemeine Aussagen: Subjekt mit Artikel</h3>
<p>Sprichst du über etwas <b>ganz allgemein</b>, braucht das Subjekt den bestimmten Artikel: <span class="es"><b>El</b> café me sienta mal.</span> <span class="es"><b>Los</b> niños necesitan dormir.</span> Das gilt auch bei <span class="es">gustar</span>: <span class="es">Me gusta <b>el</b> vino.</span> Ein Objekt mit unbestimmter Menge steht dagegen <b>ohne</b> Artikel: <span class="es">Bebo café. Compramos pan. No tengo coche.</span></p>
<h3>Wo der unbestimmte Artikel fehlt</h3>
<ul>
<li>Beruf, Nationalität, Religion nach <span class="es">ser</span>: <span class="es">Es médico.</span> Aber mit Zusatz: <span class="es">Es <b>un</b> médico excelente.</span></li>
<li>Vor <span class="es">otro, medio, tal, cierto</span> und nach <span class="es">qué</span>: <span class="es">otro día, medio kilo, tal cosa, cierta persona, ¡qué día!</span></li>
<li>Oft nach <span class="es">tener, llevar, buscar, sin, con</span>: <span class="es">Lleva sombrero. Salió sin paraguas.</span></li>
</ul>
<p>Umgekehrt <b>verstärkt</b> <span class="es">un / una</span> in Ausrufen: <span class="es">¡Hace un frío…!</span> <span class="es">Tiene una paciencia…</span> (= so eine Geduld!).</p>
<h3>Wo der bestimmte Artikel steht</h3>
<table>
<thead><tr><th>Fall</th><th>mit Artikel</th><th>ohne Artikel</th></tr></thead>
<tbody>
<tr><td>Titel + Name</td><td><b>El</b> señor Ruiz no está.</td><td>Anrede: Buenos días, señor Ruiz.</td></tr>
<tr><td>Sprachen</td><td><b>El</b> ruso es difícil.</td><td>nach hablar, en, de: Hablo ruso.</td></tr>
<tr><td>Uhrzeit, Alter</td><td>a <b>las</b> tres, a <b>los</b> veinte años</td><td></td></tr>
<tr><td>Prozent</td><td><b>el</b> 20 % de los alumnos</td><td></td></tr>
<tr><td>Wochentage</td><td><b>el</b> lunes (am Montag), <b>los</b> lunes (montags)</td><td>Hoy es lunes.</td></tr>
<tr><td>Länder</td><td>mit Zusatz: <b>la</b> España del siglo XIX</td><td>España, Alemania</td></tr>
</tbody>
</table>
<p>Auch ein Infinitiv kann einen Artikel haben, vor allem geschrieben: <span class="es">El comer tanto no es sano.</span></p>
<h3>Das neutrale lo</h3>
<ul>
<li><span class="es">lo</span> + Adjektiv = das …e: <span class="es">lo bueno, lo importante, lo mejor</span>.</li>
<li><span class="es">lo</span> + Adjektiv oder Adverb + <span class="es">que</span> = wie (sehr): <span class="es">No sabes <b>lo difícil que</b> es.</span> <span class="es">¡<b>Lo bien que</b> canta!</span> Das Adjektiv gleicht sich an: <span class="es">lo cansad<b>as</b> que están</span>.</li>
<li><span class="es">lo de</span> = die Sache mit: <span class="es">lo de ayer, lo de Marta</span>.</li>
<li><span class="es">lo que</span> = das, was. <span class="es">lo cual</span> = was (bezieht sich auf den ganzen Satz davor): <span class="es">Llegó tarde, lo cual me molestó.</span></li>
</ul>
<h3>el agua, un arma</h3>
<p>Feminine Wörter, die mit betontem <span class="es">a-</span> oder <span class="es">ha-</span> beginnen, bekommen im Singular <span class="es">el</span> und <span class="es">un</span>: <span class="es">el agua, un arma, el hambre</span>. Sie bleiben aber <b>feminin</b>: <span class="es">el agua fría, esta agua, mucha hambre, las aguas</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche sagt „Kaffee bekommt mir nicht", „Herr Ruiz ist nicht da", „um drei", „20 Prozent der Schüler", „mit zwanzig". Überall dort braucht das Spanische den Artikel. Umgekehrt sagt das Deutsche „ein anderer" und „ein halbes Kilo". Falsch sind <span class="es">un otro día</span> und <span class="es">un medio kilo</span>. Und für „wie schwer das ist" gibt es kein <span class="es">cómo difícil</span>, sondern <span class="es">lo difícil que es</span>.</div>
<div class="tip"><b>Tipp:</b> Steht das Substantiv am Satzanfang als Subjekt? Dann braucht es fast immer einen Artikel. Ein spanischer Satz beginnt selten mit einem nackten Substantiv.</div>
`,
  items: [
    { type: 'mc', q: '___ me pone muy nervioso; por eso por la tarde solo tomo infusiones.', choices: ['El café', 'Café', 'Lo café'], correct: 0, explain: 'Eine allgemeine Aussage über Kaffee: Das Subjekt braucht den bestimmten Artikel.' },
    { type: 'mc', q: '¿Me pone ___ kilo de tomates, por favor?', choices: ['un medio', 'medio', 'el medio'], correct: 1, explain: 'Vor medio steht kein unbestimmter Artikel: medio kilo = ein halbes Kilo.' },
    { type: 'mc', q: '___ de los encuestados está en contra de la reforma.', choices: ['60 %', 'Los 60 %', 'El 60 %'], correct: 2, explain: 'Prozentangaben stehen mit Artikel im Singular: el 60 % (oder un 60 %).' },
    { type: 'mc', q: 'No te imaginas ___ que son estas chicas: lo entienden todo a la primera.', choices: ['lo listo', 'lo listas', 'las listas', 'cómo listas'], correct: 1, explain: 'Lo + Adjektiv + que: Lo bleibt unverändert, aber das Adjektiv gleicht sich an estas chicas an.' },
    { type: 'mc', q: 'Buenos días, ___ Ruiz. ¿Cómo está usted?', choices: ['el señor', 'señor', 'un señor'], correct: 1, explain: 'Sprichst du jemanden direkt an, steht der Titel ohne Artikel. Sprichst du über ihn, heißt es el señor Ruiz.' },
    { type: 'mc', q: '¡Hace ___ frío…! Hoy no pienso salir de casa.', choices: ['un', 'el', 'lo'], correct: 0, explain: 'Der unbestimmte Artikel verstärkt in Ausrufen: ¡Hace un frío…! = Es ist so eine Kälte!' },
    { type: 'mc', q: 'Llegó media hora tarde a la reunión, ___ molestó mucho a la directora.', choices: ['el cual', 'lo cual', 'lo de', 'cual'], correct: 1, explain: 'Lo cual bezieht sich auf den ganzen Satz davor: was die Direktorin sehr ärgerte.' },
    { type: 'bucket', q: 'Gehört in die Lücke ein Artikel (el, la, los, las)?', buckets: ['mit Artikel', 'ohne Artikel'], entries: [['___ lunes que viene tengo dentista', 0], ['Hoy es ___ martes', 1], ['Hablo ___ francés desde niña', 1], ['___ francés es una lengua románica', 0], ['Empecé a trabajar a ___ dieciocho años', 0], ['Salió de casa sin ___ paraguas', 1]], explain: 'Mit Artikel: Wochentag als Zeitangabe, Sprache als Subjekt, Alter mit a. Ohne Artikel: Wochentag nach ser, Sprache nach hablar, oft nach sin.' },
    { type: 'pairs', q: 'Ordne die deutsche Entsprechung zu.', pairs: [['lo de ayer', 'die Sache von gestern'], ['lo mejor', 'das Beste'], ['lo que dices', 'das, was du sagst'], ['lo tarde que es', 'wie spät es ist'], ['a lo lejos', 'in der Ferne']], explain: 'Das neutrale lo macht aus Adjektiven und ganzen Ausdrücken etwas Abstraktes. Es steht nie vor einem Substantiv.' },
    { type: 'fill', q: 'No sabes ___ bien que cocina mi suegra.', answer: 'lo', explain: 'Lo + Adverb + que = wie (gut). Das deutsche wie wird hier nicht mit cómo übersetzt.' },
    { type: 'fill', q: '¿Te has enterado de ___ de Marta? Dicen que deja la empresa.', answer: 'lo', explain: 'Lo de + Name oder Substantiv = die Sache mit. Der Sprecher nennt das Thema, ohne es genau zu benennen.' },
    { type: 'fill', q: 'El tren sale a ___ una y media.', answer: 'la', explain: 'Uhrzeiten stehen mit Artikel. Bei una ist er im Singular: a la una.' },
    { type: 'fill', q: '___ (bueno) de vivir en el centro es que lo tienes todo cerca. (Schreib zwei Wörter.)', answer: 'Lo bueno', explain: 'Lo + Adjektiv im maskulinen Singular = das Gute. Lo bueno de … es que … ist eine sehr häufige Satzform.' },
    { type: 'fill', q: 'No bebas de ___ (este) agua: baja muy sucia.', answer: 'esta', explain: 'Agua ist feminin. Nur el und un stehen vor betontem a-. Demonstrative bleiben feminin: esta agua.' },
    { type: 'fill', q: '___ (el / la) arma que encontró la policía estaba cargada.', answer: 'El', explain: 'Arma beginnt mit betontem a-: Im Singular steht el. Das Wort bleibt feminin, wie cargada zeigt.' },
    { type: 'cloze', q: '—¿Cuándo volviste de Sevilla?\n—{1} lunes por la noche. {2} mejor del viaje fue la comida.\n—¿Y {3} del hotel? ¿Se solucionó al final?', answer: ['El', 'Lo', 'lo'], explain: 'El lunes = am Montag. Lo mejor = das Beste. Lo del hotel = die Sache mit dem Hotel.' },
    { type: 'cloze', q: '{1} 30 % de los jóvenes españoles vive todavía con sus padres. Según el informe, {2} difícil no es encontrar trabajo, sino pagar un alquiler. El texto subraya además {3} caros que están los pisos en las grandes ciudades.', answer: ['El|Un', 'lo', 'lo'], explain: 'Prozentangaben brauchen einen Artikel. Lo difícil = das Schwierige. Lo caros que están = wie teuer sie sind; das Adjektiv gleicht sich an pisos an.' },
    { type: 'cloze', q: '—Quería ver a la doctora Vidal.\n—Lo siento, {1} doctora Vidal no puede atenderle hoy: {2} martes nunca pasa consulta. Si quiere, vuelva mañana a {3} nueve.', answer: ['la', 'los', 'las'], explain: 'Über eine Person mit Titel sprichst du mit Artikel. Los martes = dienstags, jede Woche. Uhrzeit mit Artikel: a las nueve.' },
    { type: 'sort', q: 'Du kannst dir nicht vorstellen, wie müde wir sind. (Frauen sprechen)', words: ['No', 'te imaginas', 'lo', 'cansadas', 'que', 'estamos'], answer: 'No te imaginas lo cansadas que estamos', explain: 'Lo + Adjektiv + que + Verb. Das Adjektiv steht direkt nach lo und gleicht sich an: cansadas.' },
    { type: 'sort', q: 'Was mich am meisten stört, ist der Lärm.', words: ['Lo que', 'más', 'me molesta', 'es', 'el ruido'], answer: 'Lo que más me molesta es el ruido|Lo que me molesta más es el ruido|El ruido es lo que más me molesta|El ruido es lo que me molesta más', explain: 'Lo que = das, was. Der Satz mit lo que ist das Subjekt, danach folgt es.' },
    { type: 'error', q: 'La agua del grifo en esta ciudad sabe demasiado a cloro.', bad: 'La', answer: 'El', explain: 'Vor femininen Wörtern mit betontem a- steht im Singular el: el agua.' },
    { type: 'error', q: 'No te puedes imaginar lo simpático que son tus primos.', bad: 'simpático', answer: 'simpáticos', explain: 'In lo + Adjektiv + que gleicht sich das Adjektiv an das Subjekt an: tus primos, also simpáticos.' },
    { type: 'error', q: 'El mejor de la película es la música; los actores no me convencen.', bad: 'El', answer: 'Lo', explain: 'Das Beste (abstrakt) = lo mejor. El mejor wäre der beste (Mann, Film …).' },
    { type: 'transform', instr: 'Verbinde beide Sätze mit lo + Adjektiv + que. Beginne mit «No te imaginas …».', q: 'Este examen es muy difícil. No te lo imaginas.', answer: 'No te imaginas lo difícil que es este examen', explain: 'Muy difícil wird zu lo difícil que. Das Verb steht nach que, das Subjekt am Ende.' },
    { type: 'transform', instr: 'Füge das Adjektiv hinzu und passe den Satz an.', q: 'Su marido es cocinero. (excelente)', answer: 'Su marido es un cocinero excelente|Su marido es un excelente cocinero', explain: 'Der Beruf allein steht ohne Artikel. Kommt ein wertendes Adjektiv dazu, brauchst du un.' },
    { type: 'transform', instr: 'Setze den Satz in den Singular.', q: 'Las aguas del río están frías.', answer: 'El agua del río está fría', explain: 'Im Singular steht el vor betontem a-. Agua bleibt aber feminin: fría.' },
    { type: 'translate', q: 'Herr Molina ist heute nicht im Büro.', answer: 'El señor Molina no está hoy en la oficina|El señor Molina hoy no está en la oficina|Hoy el señor Molina no está en la oficina|El señor Molina no está en la oficina hoy|El señor Molina no está hoy en el despacho|El señor Molina hoy no está en el despacho|Hoy el señor Molina no está en el despacho|El señor Molina no está en el despacho hoy', explain: 'Wer über eine Person mit Titel spricht, setzt den Artikel: el señor Molina.' },
    { type: 'translate', q: 'Gib mir bitte ein anderes Glas.', answer: 'Dame otro vaso, por favor|Por favor, dame otro vaso|Deme otro vaso, por favor|Por favor, deme otro vaso|Dame otra copa, por favor|Por favor, dame otra copa|Deme otra copa, por favor|Dame otro vaso', explain: 'Vor otro steht nie der unbestimmte Artikel. Un otro vaso ist ein typischer deutscher Fehler.' },
    { type: 'translate', q: 'Du weißt nicht, wie müde ich bin. (eine Frau spricht)', answer: 'No sabes lo cansada que estoy|Tú no sabes lo cansada que estoy|No sabes qué cansada estoy|No sabes cuán cansada estoy', explain: 'Wie + Adjektiv im Nebensatz = lo + Adjektiv + que. Das Adjektiv gleicht sich an: cansada.' },
    { type: 'translate', q: 'Zwanzig Prozent der Schüler haben die Prüfung nicht bestanden.', answer: 'El veinte por ciento de los alumnos no ha aprobado el examen|El veinte por ciento de los alumnos no han aprobado el examen|El veinte por ciento de los alumnos no aprobó el examen|El veinte por ciento de los alumnos no aprobaron el examen|Un veinte por ciento de los alumnos no ha aprobado el examen|Un veinte por ciento de los alumnos no han aprobado el examen|El veinte por ciento de los alumnos ha suspendido el examen|El veinte por ciento de los alumnos han suspendido el examen|El veinte por ciento de los alumnos suspendió el examen|El veinte por ciento de los estudiantes no ha aprobado el examen|El veinte por ciento de los estudiantes no han aprobado el examen|El veinte por ciento de los estudiantes no aprobó el examen|El 20 % de los alumnos no ha aprobado el examen|El 20 % de los alumnos no han aprobado el examen', explain: 'Vor Prozentangaben steht ein Artikel: el (oder un) veinte por ciento. Das Verb kann im Singular oder im Plural stehen.' },
  ],
},
{
  id: 'c1_preposiciones_avanzadas',
  name: 'Preposiciones: casos dudosos y formas cultas',
  de: 'Präpositionen: Zweifelsfälle und gehobene Formen',
  desc: 'ante, bajo, tras, so pena de; busco secretaria / busco a mi secretaria; dar con, quedar en',
  area: 'preposiciones',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Die häufigen Präpositionen beherrschst du. Jetzt geht es um drei Dinge: die <b>gehobenen</b> Präpositionen der Schriftsprache, die <b>Zweifelsfälle</b> (wann steht <span class="es">a</span> vor dem Objekt?) und Verben, die mit jeder Präposition <b>etwas anderes bedeuten</b>.</p>
<h3>Präpositionen der Schriftsprache</h3>
<table>
<thead><tr><th>Präposition</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>ante</td><td>vor (einer Person, Instanz); angesichts</td><td>ante el juez, ante la crisis</td></tr>
<tr><td>bajo</td><td>unter</td><td>bajo la lluvia, bajo control</td></tr>
<tr><td>tras</td><td>nach; hinter</td><td>tras la reunión, tras la puerta</td></tr>
<tr><td>mediante</td><td>mittels, durch</td><td>mediante un formulario</td></tr>
<tr><td>hacia / sobre</td><td>gegen, ungefähr (Zeit)</td><td>hacia las ocho, sobre las ocho</td></tr>
<tr><td>salvo, excepto</td><td>außer</td><td>todos salvo Ana</td></tr>
<tr><td>so</td><td>unter (nur in festen Wendungen)</td><td>so pena de multa, so pretexto de</td></tr>
</tbody>
</table>
<p>Nach <span class="es">según, salvo, excepto, incluso, entre</span> und <span class="es">hasta</span> (= sogar) stehen die <b>Subjektformen</b>: <span class="es">según tú, excepto yo, entre tú y yo</span>. <span class="es">Hasta</span> heißt oft „sogar": <span class="es">Hasta mi abuela lo sabe.</span></p>
<h3>a vor dem direkten Objekt: die Zweifelsfälle</h3>
<ul>
<li>Bestimmte Person: <b>mit</b> a. Unbestimmte, irgendeine Person: oft <b>ohne</b>. <span class="es">Busco a mi secretaria.</span> <span class="es">Busco secretaria.</span> <span class="es">Necesitamos camareros.</span></li>
<li>Tiere, zu denen man eine Beziehung hat: mit a. <span class="es">Saqué a mi perra.</span> Aber: <span class="es">Vimos tres jirafas.</span></li>
<li>Gruppen von Personen: mit a. <span class="es">El jefe reunió a la plantilla.</span></li>
<li>Sachen, die wie Personen behandelt werden: <span class="es">temer a la muerte</span>.</li>
<li><span class="es">alguien, nadie, quien</span>: immer mit a. <span class="es">No conozco a nadie.</span></li>
<li><span class="es">tener</span> = haben, besitzen: ohne a. <span class="es">Tengo dos hermanos.</span></li>
</ul>
<h3>Feine Unterschiede</h3>
<ul>
<li><span class="es">en</span> / <span class="es">dentro de</span>: <span class="es">Lo hice <b>en</b> dos horas</span> (so lange hat es gedauert). <span class="es">Vuelvo <b>dentro de</b> dos horas</span> (von jetzt an gerechnet). Umgangssprachlich hörst du im zweiten Fall auch <span class="es">en</span>.</li>
<li><span class="es">de</span> / <span class="es">desde</span>: <span class="es">desde</span> betont den Startpunkt. <span class="es"><b>Desde</b> mi ventana se ve el mar.</span> Paare: <span class="es">de … a</span> oder <span class="es">desde … hasta</span>.</li>
<li><span class="es">por mí</span> = von mir aus, meinetwegen. <span class="es">para mí</span> = meiner Meinung nach. <span class="es"><b>Para</b> ser tan joven, sabe mucho</span> = dafür, dass …</li>
<li>Präposition + Infinitiv bei gleichem Subjekt, Präposition + <span class="es">que</span> + Satz bei verschiedenem: <span class="es">sin saberlo</span> / <span class="es">sin que yo lo supiera</span>. Die Präposition bleibt vor <span class="es">que</span>: <span class="es">Estoy seguro <b>de que</b>…</span></li>
</ul>
<h3>Ein Verb, mehrere Präpositionen</h3>
<ul>
<li><span class="es">pensar en</span> (denken an), <span class="es">pensar de</span> (halten von), <span class="es">pensar sobre</span> (nachdenken über)</li>
<li><span class="es">contar con</span> (rechnen mit, verfügen über), <span class="es">contar a</span> (erzählen)</li>
<li><span class="es">acabar con</span> (ein Ende machen), <span class="es">acabar de</span> (gerade getan haben), <span class="es">acabar por</span> (schließlich tun)</li>
<li><span class="es">dar con</span> (finden, stoßen auf), <span class="es">dar por</span> (halten für), <span class="es">dar a</span> (hinausgehen auf)</li>
<li><span class="es">quedar con</span> (sich verabreden mit), <span class="es">quedar en</span> (vereinbaren), <span class="es">quedar por</span> (noch zu tun sein)</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> „In zwei Stunden bin ich zurück" ist <span class="es">dentro de dos horas</span>. „Denken <b>an</b>" ist <span class="es">pensar <b>en</b></span>, nie <span class="es">pensar a</span>. „Außer mir" ist <span class="es">excepto yo</span>, nicht <span class="es">excepto mí</span>: Der deutsche Dativ führt in die Irre. „Vor dem Richter aussagen" ist <span class="es">ante el juez</span>. Und das deutsche „Ich bin sicher, dass" hat keine Präposition, das Spanische schon: <span class="es">Estoy seguro de que</span>.</div>
<div class="tip"><b>Tipp:</b> Lerne Verben immer zusammen mit ihrer Präposition und einem Beispielsatz: <span class="es">dar con la solución</span>, <span class="es">quedar en algo</span>, <span class="es">contar con alguien</span>.</div>
`,
  items: [
    { type: 'mc', q: 'Ahora no puedo atenderte. Vuelvo ___ diez minutos, espérame aquí.', choices: ['dentro de', 'desde hace', 'tras', 'hacia'], correct: 0, explain: 'Von jetzt an gerechnet: dentro de diez minutos = in zehn Minuten.' },
    { type: 'mc', q: 'El acusado tuvo que declarar ___ el juez durante más de tres horas.', choices: ['antes', 'ante', 'bajo', 'tras'], correct: 1, explain: 'Vor einer Person oder Instanz (Richter, Gericht, Publikum) steht ante.' },
    { type: 'mc', q: 'Todos aprobaron el examen excepto ___.', choices: ['mí', 'yo', 'me'], correct: 1, explain: 'Nach excepto, salvo, menos, según und entre stehen die Subjektformen: excepto yo.' },
    { type: 'mc', q: 'Perdone, busco ___; me han dicho que había bajado a la cafetería.', choices: ['mi secretaria', 'a mi secretaria', 'para mi secretaria'], correct: 1, explain: 'Eine bestimmte Person als direktes Objekt braucht a. Ohne a hieße es: Ich suche irgendeine Sekretärin (busco secretaria).' },
    { type: 'mc', q: 'Después de buscar durante horas, por fin di ___ la solución.', choices: ['por', 'a', 'con', 'en'], correct: 2, explain: 'Dar con algo = etwas finden, auf etwas stoßen.' },
    { type: 'mc', q: 'Queda prohibido aparcar en esta zona, so ___ de multa.', choices: ['pretexto', 'pena', 'causa', 'motivo'], correct: 1, explain: 'So pena de = bei Strafe von. Die Präposition so lebt nur noch in festen Wendungen wie so pena de und so pretexto de.' },
    { type: 'bucket', q: 'Braucht das direkte Objekt die Präposition a?', buckets: ['mit a', 'ohne a'], entries: [['Saqué ___ mi perra a pasear', 0], ['En el zoo vimos ___ tres jirafas', 1], ['Necesitamos ___ camareros para el verano', 1], ['No conozco ___ nadie en esta ciudad', 0], ['Tengo ___ dos primos en Chile', 1], ['El director reunió ___ toda la plantilla', 0]], explain: 'Mit a: das eigene Haustier, nadie, eine Gruppe von Personen. Ohne a: Tiere ohne Beziehung, unbestimmte Personen, und nach tener (haben).' },
    { type: 'pairs', q: 'Ordne die Bedeutung zu.', pairs: [['contar con alguien', 'mit jemandem rechnen'], ['quedar en algo', 'etwas vereinbaren'], ['dar a la calle', 'zur Straße hinausgehen'], ['acabar con algo', 'einer Sache ein Ende machen'], ['dar por perdido', 'für verloren halten']], explain: 'Die Präposition entscheidet über die Bedeutung des Verbs. Lerne beides zusammen.' },
    { type: 'fill', q: 'Últimamente pienso mucho ___ mi infancia en el pueblo.', answer: 'en', explain: 'Denken an = pensar en. Pensar a gibt es nicht.' },
    { type: 'fill', q: 'Al final quedamos ___ que cada uno pagaría lo suyo.', answer: 'en', explain: 'Quedar en que … oder quedar en + Infinitiv = etwas vereinbaren.' },
    { type: 'fill', q: '___ varias horas de reunión, los ministros por fin llegaron a un acuerdo. (ein Wort)', answer: 'Tras', explain: 'Tras = nach, in der Schriftsprache. Es ersetzt después de.' },
    { type: 'fill', q: 'Para mí, la culpa es del entrenador; pero, ___ el presidente del club, los culpables son los jugadores.', answer: 'según|para', explain: 'Según = laut, nach Meinung von. Auch para ist hier möglich, wie in para mí.' },
    { type: 'fill', q: 'Salió de casa de puntillas, sin ___ nadie se diera cuenta.', answer: 'que', explain: 'Verschiedene Subjekte: sin que + Subjuntivo. Bei gleichem Subjekt stünde sin + Infinitiv.' },
    { type: 'fill', q: '___ ser tan joven, tiene muchísima experiencia: nadie diría que solo tiene veinte años.', answer: 'Para', explain: 'Para + Infinitiv = dafür, dass. Die Erwartung und die Wirklichkeit passen nicht zusammen.' },
    { type: 'cloze', q: '—¿Con quién has quedado esta noche?\n—{1} Lucía. Hemos quedado {2} cenar en su casa.\n—¿Y los informes?\n—Tranquilo, solo quedan dos {3} corregir.', answer: ['Con', 'en|para', 'por|sin'], explain: 'Quedar con alguien = sich verabreden. Quedar en + Infinitiv = vereinbaren (quedar para cenar = sich zum Essen verabreden). Quedar por + Infinitiv = noch zu tun sein.' },
    { type: 'cloze', q: '{1} la grave situación económica, el Gobierno ha aprobado nuevas ayudas. Se solicitarán {2} un formulario en línea y estarán disponibles {3} el 1 de enero hasta el 31 de marzo.', answer: ['Ante', 'mediante|con|por', 'desde'], explain: 'Ante = angesichts. Mediante = mittels. Desde … hasta gehören zusammen (oder del … al).' },
    { type: 'cloze', q: 'El pueblo quedó {1} la nieve durante tres días. Nadie podía salir, {2} los vecinos que tenían tractor, y {3} el alcalde tuvo que dormir en el ayuntamiento.', answer: ['bajo', 'salvo|excepto|menos', 'hasta|incluso'], explain: 'Bajo la nieve = unter dem Schnee. Salvo und excepto = außer. Hasta bedeutet hier sogar.' },
    { type: 'sort', q: 'Zwischen dir und mir gibt es keine Geheimnisse.', words: ['Entre', 'tú', 'y', 'yo', 'no hay', 'secretos'], answer: 'Entre tú y yo no hay secretos|Entre yo y tú no hay secretos', explain: 'Nach entre stehen die Subjektformen tú und yo, nicht ti und mí.' },
    { type: 'sort', q: 'Ihr zufolge ist das Problem unter Kontrolle.', words: ['Según', 'ella', 'el problema', 'está', 'bajo', 'control'], answer: 'Según ella, el problema está bajo control|El problema está bajo control según ella|El problema según ella está bajo control', explain: 'Según + Subjektform. Bajo control = unter Kontrolle.' },
    { type: 'error', q: 'Desde que se fue, pienso a ella todos los días.', bad: 'a', answer: 'en', explain: 'Denken an = pensar en. Das deutsche an wird hier nicht mit a übersetzt.' },
    { type: 'error', q: 'El testigo declaró delante el tribunal durante dos horas.', bad: 'delante', answer: 'ante', explain: 'Vor einer Instanz steht ante. Delante braucht außerdem de: delante de.' },
    { type: 'error', q: 'La ventana de la cocina da en un patio interior muy oscuro.', bad: 'en', answer: 'a', explain: 'Dar a = hinausgehen auf, liegen zu.' },
    { type: 'transform', instr: 'Ersetze «después de» durch die gehobene Präposition aus einem Wort.', q: 'Después de la reunión, el director habló con la prensa.', answer: 'Tras la reunión, el director habló con la prensa', explain: 'Tras ersetzt después de in der Schriftsprache. Es steht direkt vor dem Substantiv, ohne de.' },
    { type: 'transform', instr: 'Verbinde die Sätze mit sin que.', q: 'Entró en la habitación. Nadie lo vio.', answer: 'Entró en la habitación sin que nadie lo viera|Entró en la habitación sin que nadie lo viese|Entró en la habitación sin que lo viera nadie|Entró en la habitación sin que lo viese nadie|Entró en la habitación sin que nadie le viera|Entró en la habitación sin que nadie le viese', explain: 'Verschiedene Subjekte: sin que + Subjuntivo. Nach einem Hauptsatz in der Vergangenheit steht das Imperfecto de subjuntivo.' },
    { type: 'transform', instr: 'Sag dasselbe mit acabar con.', q: 'El nuevo alcalde quiere eliminar la corrupción.', answer: 'El nuevo alcalde quiere acabar con la corrupción', explain: 'Acabar con algo = einer Sache ein Ende machen.' },
    { type: 'translate', q: 'Ich bin in zwei Stunden zurück.', answer: 'Vuelvo dentro de dos horas|Volveré dentro de dos horas|Estaré de vuelta dentro de dos horas|Estoy de vuelta dentro de dos horas|Regreso dentro de dos horas|Regresaré dentro de dos horas|Vuelvo en dos horas|Volveré en dos horas|Estaré de vuelta en dos horas|Regreso en dos horas', explain: 'Von jetzt an gerechnet heißt es in gepflegter Sprache dentro de. En dos horas ist umgangssprachlich verbreitet, bedeutet aber eigentlich: innerhalb von zwei Stunden.' },
    { type: 'translate', q: 'Sogar der Chef hat gelacht.', answer: 'Hasta el jefe se rio|Hasta el jefe se ha reído|Hasta el jefe rio|Hasta el jefe ha reído|Incluso el jefe se rio|Incluso el jefe se ha reído|Incluso el jefe rio|Incluso el jefe ha reído|Se rio hasta el jefe|Se ha reído hasta el jefe', explain: 'Sogar = hasta oder incluso. Hasta ist hier keine Ortsangabe, sondern eine Verstärkung.' },
    { type: 'translate', q: 'Wir suchen einen Kellner mit Erfahrung.', answer: 'Buscamos un camarero con experiencia|Buscamos camarero con experiencia|Estamos buscando un camarero con experiencia|Estamos buscando camarero con experiencia', explain: 'Irgendein Kellner, keine bestimmte Person: ohne a. Mit a wäre ein Kellner gemeint, den man schon kennt.' },
    { type: 'translate', q: 'Was hältst du von meinem Vorschlag?', answer: '¿Qué piensas de mi propuesta?|Qué opinas de mi propuesta|Qué te parece mi propuesta|Qué piensas sobre mi propuesta|Qué opinas sobre mi propuesta|Tú qué piensas de mi propuesta|Qué piensas tú de mi propuesta', explain: 'Halten von = pensar de oder opinar de. Pensar en hieße an etwas denken.' },
    { type: 'translate', q: 'Außer mir wissen es alle.', answer: 'Todos lo saben excepto yo|Todos lo saben menos yo|Todos lo saben salvo yo|Excepto yo, todos lo saben|Salvo yo, todos lo saben|Menos yo, todos lo saben|Lo saben todos excepto yo|Lo saben todos menos yo|Lo saben todos salvo yo|Todo el mundo lo sabe excepto yo|Todo el mundo lo sabe menos yo|Todo el mundo lo sabe salvo yo', explain: 'Nach excepto, salvo und menos steht die Subjektform yo. Excepto mí ist ein typischer Fehler.' },
  ],
},
{
  id: 'c1_enfasis',
  name: 'Recursos de énfasis',
  de: 'Hervorheben und Betonen',
  desc: 'Fue Juan quien…, lo que necesito es…, sí que, vaya si, ¡menudo lío!',
  area: 'sintaxis',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Im Deutschen betonst du ein Wort einfach mit der Stimme: „<b>Juan</b> hat das gemacht." Das Spanische arbeitet weniger mit der Stimme und mehr mit dem <b>Satzbau</b>. Es hat dafür feste Muster. Mit ihnen klingst du lebendig und überzeugend, im Gespräch und im Text.</p>
<h3>Spaltsätze: ser + Element + Relativwort</h3>
<table>
<thead><tr><th>Betont wird</th><th>Relativwort</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Person</td><td>quien / el que</td><td>Fue Juan <b>quien</b> llamó.</td></tr>
<tr><td>Zeit</td><td>cuando</td><td>Fue ayer <b>cuando</b> llegó.</td></tr>
<tr><td>Ort</td><td>donde</td><td>Es aquí <b>donde</b> vivo.</td></tr>
<tr><td>Art und Weise</td><td>como</td><td>Así es <b>como</b> se hace.</td></tr>
<tr><td>Sache, Handlung</td><td>lo que</td><td><b>Lo que</b> necesito es descansar.</td></tr>
<tr><td>Grund</td><td>si … es porque / por lo que</td><td>Si no vino fue <b>porque</b> estaba enfermo.</td></tr>
</tbody>
</table>
<p>Eine Präposition wird <b>wiederholt</b>: <span class="es">Es <b>con</b> Ana <b>con</b> quien quiero hablar.</span> <span class="es">Fue <b>por</b> eso <b>por</b> lo que dimitió.</span> Das Verb <span class="es">ser</span> steht meist in der Zeit des anderen Verbs.</p>
<p><b>Norm und Gebrauch:</b> Sätze wie <span class="es">Fue ayer que llegó</span> oder <span class="es">Es por eso que…</span> (mit bloßem <span class="es">que</span>) sind in Amerika normal und auch in Spanien zu hören. In gepflegter Schriftsprache in Spanien vermeidet man sie. Schreib <span class="es">Fue ayer cuando…</span> und <span class="es">Por eso…</span> oder <span class="es">Es por eso por lo que…</span></p>
<h3>Voranstellen und wieder aufnehmen</h3>
<p>Stellst du ein Objekt an den Satzanfang, musst du es mit einem Pronomen <b>wieder aufnehmen</b>: <span class="es">A María <b>la</b> vi ayer.</span> <span class="es">El libro <b>lo</b> compré yo.</span> <span class="es">A mis padres <b>les</b> regalé un viaje.</span></p>
<h3>Bekräftigen</h3>
<ul>
<li><span class="es">sí que</span>: <span class="es">Eso sí que es raro.</span> <span class="es">Ella sí que lo sabía.</span></li>
<li><span class="es">ya lo creo que</span>: <span class="es">¡Ya lo creo que iré!</span> (Und ob ich hingehe!)</li>
<li><span class="es">vaya si</span>: <span class="es">¡Vaya si lo sabe!</span> (Und ob er das weiß!)</li>
</ul>
<h3>Formeln im Gespräch</h3>
<ul>
<li><span class="es">¿A que…?</span> = Wetten, dass …? Stimmt doch, oder? <span class="es">¿A que no sabes quién ha venido?</span></li>
<li><span class="es">Mira que…</span>: Vorwurf oder Staunen. <span class="es">¡Mira que te lo dije!</span> <span class="es">¡Mira que eres pesado!</span></li>
<li><span class="es">Anda que…</span>: ironische Kritik. <span class="es">¡Anda que no tiene cara!</span> (Der ist vielleicht dreist!)</li>
<li><span class="es">¡Menudo…!</span> = Was für ein …! <span class="es">¡Menudo lío!</span></li>
</ul>
<h3>Grad und Menge</h3>
<p><span class="es">¡Qué día <b>más</b> bonito!</span> oder <span class="es">¡Qué día <b>tan</b> bonito!</span> (nie <span class="es">muy</span>). <span class="es">¡Cuánto ha cambiado!</span> <span class="es">¡Cuánta gente!</span> <span class="es">¡Lo bien que canta!</span> Eine Verdopplung heißt: echt, richtig. <span class="es">Quiero un café café.</span> Und <span class="es">lo que se dice</span> heißt: wirklich, im vollen Sinn. <span class="es">No es lo que se dice un genio.</span> (Er ist nicht gerade ein Genie.)</p>
<div class="de"><b>Anders als im Deutschen:</b> „Das Buch habe ich gekauft" wird Wort für Wort zu <span class="es">El libro compré yo</span>. Das ist falsch: Es fehlt das Pronomen. Richtig: <span class="es">El libro <b>lo</b> compré yo.</span> Auch die kleinen deutschen Wörter „doch", „ja", „aber", „und ob" haben kein einzelnes Gegenstück. Du gibst sie mit <span class="es">sí que, mira que, vaya si</span> wieder. Und bei „Was für ein schöner Tag!" lockt <span class="es">¡Qué un día bonito!</span> Richtig ist <span class="es">¡Qué día más bonito!</span></div>
<div class="tip"><b>Tipp:</b> Frag dich beim Spaltsatz: Was betone ich? Person, Zeit oder Ort? Danach wählst du <span class="es">quien, cuando</span> oder <span class="es">donde</span>.</div>
`,
  items: [
    { type: 'mc', q: 'In gepflegter Schriftsprache (Spanien): «Fue en Granada ___ nos conocimos.»', choices: ['que', 'donde', 'cuando', 'quien'], correct: 1, explain: 'Betont wird ein Ort, also steht donde. Das bloße que gilt in gepflegter Schriftsprache in Spanien als zu vermeiden.' },
    { type: 'mc', q: 'Es con el director ___ tienes que hablar, no conmigo.', choices: ['quien', 'que', 'con quien', 'con que'], correct: 2, explain: 'Im Spaltsatz wird die Präposition wiederholt: Es con el director con quien …' },
    { type: 'mc', q: 'Welcher Satz entspricht der Norm der gepflegten Schriftsprache in Spanien?', choices: ['Es por eso que dimitió.', 'Es por eso por lo que dimitió.', 'Es por eso porque dimitió.'], correct: 1, explain: 'Bei der Hervorhebung eines Grundes mit por wird die Präposition wiederholt: por eso por lo que. Einfacher ist: Por eso dimitió.' },
    { type: 'mc', q: '—¿Crees que Laura sabe algo de la fiesta sorpresa?\n—¡___ si lo sabe! Fue ella quien lo organizó todo.', choices: ['Mira', 'Vaya', 'Anda', 'Menudo'], correct: 1, explain: '¡Vaya si …! bekräftigt stark: Und ob sie es weiß!' },
    { type: 'mc', q: 'Was bedeutet der Satz? «¿A que no sabes quién me ha escrito?»', choices: ['Wetten, du weißt nicht, wer mir geschrieben hat?', 'Warum weißt du nicht, wer mir geschrieben hat?', 'Damit du nicht weißt, wer mir geschrieben hat.'], correct: 0, explain: '¿A que …? leitet eine Wette oder eine Frage ein, bei der man Zustimmung erwartet.' },
    { type: 'mc', q: '¡Qué película ___ aburrida! Casi me duermo.', choices: ['muy', 'más', 'tanto', 'mucho'], correct: 1, explain: 'Im Ausruf mit qué + Substantiv steht más oder tan vor dem Adjektiv, nie muy.' },
    { type: 'bucket', q: 'Gepflegte Schriftsprache in Spanien: normgerecht oder besser vermeiden?', buckets: ['normgerecht', 'besser vermeiden'], entries: [['Fue allí donde lo vi', 0], ['Fue allí que lo vi', 1], ['Fue entonces cuando lo entendí', 0], ['Es por eso que no vino', 1], ['Así es como se hace', 0], ['Fue así que se enteró', 1]], explain: 'Der Spaltsatz braucht das passende Relativwort: donde, cuando, como. Das bloße que ist in Amerika üblich, in Spanien gilt es geschrieben als nachlässig.' },
    { type: 'pairs', q: 'Ordne die deutsche Entsprechung zu.', pairs: [['¡Vaya si lo sé!', 'Und ob ich das weiß!'], ['¡Menudo coche!', 'Was für ein Auto!'], ['¡Mira que eres pesado!', 'Du bist aber auch lästig!'], ['Eso sí que no.', 'Das nun wirklich nicht.'], ['¡Ya lo creo!', 'Das will ich meinen!']], explain: 'Diese Formeln ersetzen die deutschen Partikeln wie doch, aber, ja. Lerne sie als Ganzes.' },
    { type: 'fill', q: 'Fuiste tú ___ me lo contó, ¿no te acuerdas?', answer: 'quien', explain: 'Betont wird eine Person: Das Relativwort ist quien (oder el que, la que).' },
    { type: 'fill', q: 'A mis abuelos ___ veo todos los domingos.', answer: 'los', explain: 'Das vorangestellte direkte Objekt (a mis abuelos) wird mit dem Pronomen los wieder aufgenommen.' },
    { type: 'fill', q: 'Lo ___ más me sorprendió de la reunión fue la reacción del jefe.', answer: 'que', explain: 'Lo que … es/fue … hebt eine Sache hervor: Was mich am meisten überraschte, war …' },
    { type: 'fill', q: '¡___ gente había en el concierto! No se podía ni andar.', answer: 'Cuánta', explain: '¡Cuánto/a/os/as + Substantiv! drückt Staunen über die Menge aus. Es gleicht sich an gente an: cuánta.' },
    { type: 'fill', q: '—¿De verdad no lo sabía nadie?\n—Yo no. Pero mi hermana ___ que lo sabía, y no me dijo nada.', answer: 'sí', explain: 'Sí que bekräftigt im Gegensatz zu einer Verneinung: Meine Schwester wusste es sehr wohl.' },
    { type: 'fill', q: 'Si ayer no te llamé ___ porque me quedé sin batería.', answer: 'fue|es', explain: 'Si … fue porque … hebt den Grund hervor. Ser steht meist in der Zeit des anderen Verbs.' },
    { type: 'cloze', q: '—¿Quién rompió el jarrón?\n—Fue Carlos {1} lo rompió.\n—¿Y dónde estabais vosotros?\n—En el jardín. Fue allí {2} oímos el ruido. Y el jarrón {3} recogió él solito, que conste.', answer: ['quien', 'donde', 'lo'], explain: 'Person: quien. Ort: donde. Das vorangestellte Objekt el jarrón wird mit lo wieder aufgenommen.' },
    { type: 'cloze', q: '—¡{1} día tan horrible! Primero perdí el autobús…\n—¡{2} que te dije que salieras antes!\n—Ya. Pero lo {3} de verdad me fastidió fue llegar tarde a la entrevista.', answer: ['Qué|Vaya', 'Mira', 'que'], explain: '¡Qué día tan …! ist ein Ausruf. ¡Mira que te lo dije! ist ein Vorwurf: Ich habe es dir doch gesagt. Lo que … fue … hebt hervor.' },
    { type: 'cloze', q: 'A mi jefa {1} conocí en 2015. Fue entonces {2} empecé a trabajar en la editorial. {3} que más admiro de ella es su paciencia.', answer: ['la', 'cuando', 'Lo'], explain: 'Vorangestelltes Objekt: Wiederaufnahme mit la. Zeit im Spaltsatz: cuando. Lo que … es … hebt eine Sache hervor.' },
    { type: 'sort', q: 'Was ich brauche, ist acht Stunden Schlaf.', words: ['Lo que', 'necesito', 'es', 'dormir', 'ocho horas'], answer: 'Lo que necesito es dormir ocho horas|Dormir ocho horas es lo que necesito', explain: 'Lo que + Verb + es + betontes Element. Nach es kann ein Infinitiv stehen.' },
    { type: 'sort', q: 'Marta habe ich gestern im Kino gesehen.', words: ['A Marta', 'la', 'vi', 'ayer', 'en el cine'], answer: 'A Marta la vi ayer en el cine|A Marta la vi en el cine ayer|Ayer a Marta la vi en el cine|A Marta ayer la vi en el cine', explain: 'Das Objekt steht vorn, das Pronomen la nimmt es direkt vor dem Verb wieder auf.' },
    { type: 'error', q: 'El informe la escribió mi compañera, no yo.', bad: 'la', answer: 'lo', explain: 'Das Pronomen richtet sich nach dem vorangestellten Objekt el informe: maskulin, also lo.' },
    { type: 'error', q: 'Fue en 1992 donde se celebraron los Juegos Olímpicos de Barcelona.', bad: 'donde', answer: 'cuando', explain: 'Betont wird eine Zeitangabe (en 1992). Das passende Relativwort ist cuando.' },
    { type: 'error', q: '¡Qué casa muy bonita tienen tus padres!', bad: 'muy', answer: 'más|tan', explain: 'Im Ausruf mit qué + Substantiv + Adjektiv steht más oder tan, nicht muy.' },
    { type: 'error', q: 'Fueron mis padres quien pagaron todo el viaje.', bad: 'quien', answer: 'quienes', explain: 'Quien gleicht sich in der Zahl an: mis padres, also quienes (oder los que).' },
    { type: 'transform', instr: 'Hebe das Subjekt mit einem Spaltsatz hervor. Beginne mit «Fue …».', q: 'Mi hermana llamó a la policía.', answer: 'Fue mi hermana quien llamó a la policía|Fue mi hermana la que llamó a la policía', explain: 'Fue + Person + quien / la que + Verb. Ser steht im Indefinido wie llamó.' },
    { type: 'transform', instr: 'Stell das Objekt an den Satzanfang und nimm es mit einem Pronomen wieder auf.', q: 'Compré estos zapatos en Roma.', answer: 'Estos zapatos los compré en Roma|Estos zapatos los compré yo en Roma', explain: 'Steht das direkte Objekt vorn, muss das Pronomen los vor dem Verb stehen.' },
    { type: 'transform', instr: 'Schreib den Satz so um, dass er der Norm in Spanien entspricht. Beginne mit «Por eso …».', q: 'Es por eso que no vine.', answer: 'Por eso no vine|Por eso es por lo que no vine', explain: 'Am einfachsten ist Por eso no vine. Als Spaltsatz müsste die Präposition wiederholt werden: Es por eso por lo que no vine.' },
    { type: 'translate', q: 'Das Buch habe ich schon gelesen.', hint: 'Beginne mit «El libro …».', answer: 'El libro ya lo he leído|El libro ya lo leí|El libro lo he leído ya|El libro ya me lo he leído|El libro lo leí ya|El libro ya me lo leí', explain: 'Das vorangestellte Objekt braucht die Wiederaufnahme mit lo. El libro ya he leído ist falsch.' },
    { type: 'translate', q: 'Hier habe ich deinen Vater kennengelernt.', hint: 'Beginne mit «Fue aquí …».', answer: 'Fue aquí donde conocí a tu padre', explain: 'Betont wird der Ort: Fue aquí donde … Vergiss das a vor der Person nicht.' },
    { type: 'translate', q: 'Was für ein schöner Tag!', answer: '¡Qué día más bonito!|Qué día tan bonito|Qué día más hermoso|Qué día tan hermoso|Qué bonito día|Qué buen día|Qué hermoso día|Qué día más bueno|Qué día tan bueno|Menudo día más bonito|Vaya día más bonito|Qué día más lindo|Qué día tan lindo|Qué día más precioso|Qué día tan precioso', explain: 'Qué + Substantiv + más / tan + Adjektiv. Nach qué steht kein unbestimmter Artikel.' },
    { type: 'translate', q: 'Meinen Eltern habe ich nichts gesagt.', hint: 'Beginne mit «A mis padres …».', answer: 'A mis padres no les dije nada|A mis padres no les he dicho nada|A mis padres no les conté nada|A mis padres no les he contado nada', explain: 'Das vorangestellte indirekte Objekt wird mit les wieder aufgenommen.' },
  ],
},
{
  id: 'c1_marcadores_registro',
  name: 'Marcadores y colocaciones del registro formal',
  de: 'Gepflegt schreiben: Marker und feste Verbindungen',
  desc: 'asimismo, no obstante, por consiguiente; llevar a cabo, tomar una decisión',
  area: 'conectores',
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Ein Bericht, eine Bewerbung, ein Aufsatz oder eine Beschwerde klingen anders als ein Gespräch. Zwei Dinge machen einen spanischen Text <b>formell</b>: die richtigen Verbindungswörter (Marker) und die richtigen festen Verbindungen aus Verb und Substantiv (Kollokationen). Beides lernst du am besten als fertige Bausteine.</p>
<h3>Marker nach ihrer Aufgabe</h3>
<table>
<thead><tr><th>Aufgabe</th><th>formell</th><th>im Gespräch</th></tr></thead>
<tbody>
<tr><td>hinzufügen</td><td>asimismo, igualmente, por otra parte</td><td>también, y además</td></tr>
<tr><td>einschränken</td><td>no obstante, ahora bien, con todo</td><td>pero</td></tr>
<tr><td>Folge</td><td>por consiguiente, en consecuencia, por ende</td><td>así que, total, que</td></tr>
<tr><td>erklären</td><td>esto es, es decir; a saber (vor Aufzählungen)</td><td>o sea</td></tr>
<tr><td>Thema nennen</td><td>en lo que respecta a, en cuanto a</td><td>lo de</td></tr>
</tbody>
</table>
<p>Diese Marker stehen meist am Satzanfang, und danach kommt ein <b>Komma</b>: <span class="es">No obstante, el coste es elevado.</span> <span class="es">Ahora bien</span> heißt „allerdings" und leitet einen Einwand ein. <span class="es">Con todo</span> heißt „trotz allem". <span class="es">Por ende</span> ist sehr gehoben.</p>
<h3>Unpersönliche Formeln</h3>
<ul>
<li><span class="es">Cabe señalar / destacar que…</span> = Es ist darauf hinzuweisen / hervorzuheben, dass …</li>
<li><span class="es">Conviene recordar que…</span> = Man sollte daran erinnern, dass …</li>
<li><span class="es">Huelga decir que…</span> = Es versteht sich von selbst, dass … (von <span class="es">holgar</span> = überflüssig sein)</li>
</ul>
<p>Nach diesen Formeln steht der Indikativ, denn du teilst eine Tatsache mit.</p>
<h3>Feste Verbindungen</h3>
<ul>
<li><span class="es">llevar a cabo</span> (un estudio, una reforma) = durchführen</li>
<li><span class="es">tener en cuenta</span> = berücksichtigen</li>
<li><span class="es">poner de manifiesto</span> = deutlich machen, zeigen</li>
<li><span class="es">hacer hincapié en</span> = Nachdruck legen auf</li>
<li><span class="es">dar lugar a</span> = führen zu, Anlass geben zu</li>
<li><span class="es">tomar medidas / una decisión</span> = Maßnahmen ergreifen / eine Entscheidung treffen</li>
<li><span class="es">plantear una cuestión / un problema</span> = eine Frage / ein Problem aufwerfen</li>
<li><span class="es">desempeñar un papel</span> = eine Rolle spielen</li>
<li><span class="es">correr un riesgo</span> = ein Risiko eingehen</li>
</ul>
<h3>Vom Gespräch zum Bericht</h3>
<div class="ex">Hicieron una encuesta, pero salió mal, así que la van a repetir.<br>Se llevó a cabo una encuesta. No obstante, los resultados no fueron satisfactorios; por consiguiente, se repetirá.</div>
<div class="de"><b>Anders als im Deutschen:</b> Deutsche Funktionsverbgefüge lassen sich nicht Wort für Wort übersetzen. Eine Entscheidung <b>trifft</b> man, aber nicht mit <span class="es">encontrar</span> oder <span class="es">hacer</span>: Es heißt <span class="es"><b>tomar</b> una decisión</span>. Maßnahmen <b>ergreift</b> man mit <span class="es">tomar</span> oder <span class="es">adoptar</span>, nicht mit <span class="es">coger</span>. Eine Frage <b>stellt</b> man mit <span class="es">hacer</span> oder <span class="es">plantear</span>, nicht mit <span class="es">poner</span>. Ein Risiko <b>geht</b> man nicht <b>ein</b>, man „läuft" es: <span class="es">correr un riesgo</span>. Für „eine Rolle spielen" hörst du oft <span class="es">jugar un papel</span>; in gepflegten Texten ist <span class="es">desempeñar un papel</span> die bessere Wahl.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">asimismo</span> (ein Wort) = ebenso, außerdem. Nicht verwechseln mit <span class="es">a sí mismo</span> (sich selbst).</li>
<li><span class="es">a saber</span> steht nur vor einer Aufzählung: <span class="es">tres países, a saber: Chile, Perú y Bolivia</span>.</li>
<li>Mische die Register nicht. <span class="es">O sea</span>, <span class="es">total, que</span> oder <span class="es">y encima</span> passen nicht in einen Bericht.</li>
</ul>
<div class="tip"><b>Tipp:</b> Geh deinen fertigen Text durch und such jedes <span class="es">pero</span>, <span class="es">también</span>, <span class="es">así que</span> und <span class="es">hacer</span>. Ersetze einen Teil davon, aber nicht alle. Zu viele Marker wirken steif.</div>
`,
  items: [
    { type: 'mc', q: 'Las ventas han bajado un 20 % este año. ___, la empresa tendrá que reducir gastos.', choices: ['Por consiguiente', 'No obstante', 'Asimismo', 'A saber'], correct: 0, explain: 'Der zweite Satz nennt die Folge: por consiguiente = folglich.' },
    { type: 'mc', q: 'El proyecto es muy interesante. ___, su coste es demasiado alto para nuestro presupuesto.', choices: ['Por ende', 'Ahora bien', 'Esto es', 'Asimismo'], correct: 1, explain: 'Ahora bien leitet einen Einwand ein: allerdings. Die anderen Marker nennen eine Folge, eine Erklärung oder einen Zusatz.' },
    { type: 'mc', q: 'El informe analiza tres países, ___: Alemania, Francia y Portugal.', choices: ['con todo', 'por ende', 'a saber', 'ahora bien'], correct: 2, explain: 'A saber steht vor einer Aufzählung und heißt nämlich.' },
    { type: 'mc', q: 'Was bedeutet «Huelga decir que todos los datos son confidenciales»?', choices: ['Es ist verboten zu sagen, dass alle Daten vertraulich sind.', 'Es versteht sich von selbst, dass alle Daten vertraulich sind.', 'Man muss betonen, dass alle Daten vertraulich sind.'], correct: 1, explain: 'Huelga kommt von holgar = überflüssig sein. Huelga decir que = es ist unnötig zu sagen, dass.' },
    { type: 'mc', q: 'En su discurso, la ministra hizo ___ en la necesidad de ahorrar agua.', choices: ['manifiesto', 'cabo', 'hincapié', 'cuenta'], correct: 2, explain: 'Hacer hincapié en algo = Nachdruck auf etwas legen. Die anderen Wörter gehören zu poner de manifiesto, llevar a cabo und tener en cuenta.' },
    { type: 'mc', q: 'Welcher Marker ist umgangssprachlich und passt nicht in einen formellen Bericht?', choices: ['por consiguiente', 'en consecuencia', 'o sea', 'no obstante'], correct: 2, explain: 'O sea gehört in das Gespräch. Im formellen Text schreibst du es decir oder esto es.' },
    { type: 'bucket', q: 'Welche Aufgabe hat der Marker?', buckets: ['hinzufügen', 'einschränken', 'Folge'], entries: [['asimismo', 0], ['igualmente', 0], ['no obstante', 1], ['con todo', 1], ['por ende', 2], ['en consecuencia', 2]], explain: 'Asimismo und igualmente fügen etwas hinzu. No obstante und con todo schränken ein. Por ende und en consecuencia nennen die Folge.' },
    { type: 'pairs', q: 'Welches Verb gehört zu welcher Ergänzung?', pairs: [['llevar', 'a cabo una reforma'], ['desempeñar', 'un papel importante'], ['correr', 'un riesgo'], ['plantear', 'una cuestión'], ['dar', 'lugar a malentendidos']], explain: 'Diese Verbindungen sind fest. Du kannst das Verb nicht frei durch ein anderes ersetzen.' },
    { type: 'fill', q: 'Antes de decidir, conviene tener en ___ la opinión de los vecinos.', answer: 'cuenta|consideración', explain: 'Tener en cuenta = berücksichtigen.' },
    { type: 'fill', q: 'El cambio climático desempeña un ___ decisivo en estas migraciones.', answer: 'papel|rol', explain: 'Desempeñar un papel = eine Rolle spielen. Papel ist hier das übliche Wort; auch rol ist möglich.' },
    { type: 'fill', q: 'La falta de información oficial dio ___ a numerosos rumores.', answer: 'lugar|pie|origen', explain: 'Dar lugar a = führen zu, Anlass geben zu.' },
    { type: 'fill', q: 'En lo que ___ a los salarios, no habrá cambios este año.', answer: 'respecta|concierne|atañe|toca', explain: 'En lo que respecta a = was … betrifft. Damit nennst du ein neues Thema.' },
    { type: 'fill', q: '___ (caber) señalar que el estudio solo incluye datos de 2020 a 2024.', answer: 'Cabe', explain: 'Cabe + Infinitiv ist eine unpersönliche Formel: Es ist darauf hinzuweisen, dass … Caber steht in der 3. Person Singular.' },
    { type: 'fill', q: 'El diputado ___ (plantear) ayer una cuestión que nadie había previsto.', answer: 'planteó', explain: 'Plantear una cuestión = eine Frage aufwerfen. Ayer verlangt das Indefinido.' },
    { type: 'cloze', q: 'El número de turistas ha aumentado y, por {1}, también los ingresos del sector. No {2}, los vecinos del centro se quejan del ruido. En {3} a los pisos turísticos, el Ayuntamiento estudia limitarlos.', answer: ['consiguiente|tanto|ende|ello|eso', 'obstante', 'cuanto|relación|lo tocante'], explain: 'Por consiguiente = folglich. No obstante = jedoch. En cuanto a = was … betrifft.' },
    { type: 'cloze', q: 'Estimada señora López:\nLe escribo para {1} una cuestión que me preocupa. En mi opinión, la empresa debería {2} medidas antes de fin de año y {3} en cuenta la opinión de los empleados.', answer: ['plantear|plantearle|exponer|exponerle|comentarle', 'tomar|adoptar', 'tener|tomar'], explain: 'Plantear una cuestión, tomar oder adoptar medidas, tener en cuenta: Diese Verben sind fest mit ihrem Substantiv verbunden.' },
    { type: 'cloze', q: 'El estudio se llevó a {1} en 2023. Sus autores hacen {2} en la importancia del sueño y ponen de {3} los riesgos de dormir poco.', answer: ['cabo', 'hincapié', 'manifiesto|relieve'], explain: 'Llevar a cabo = durchführen. Hacer hincapié en = Nachdruck legen auf. Poner de manifiesto = deutlich machen.' },
    { type: 'sort', q: 'Es ist hervorzuheben, dass die Ergebnisse vorläufig sind.', words: ['Cabe', 'destacar', 'que', 'los resultados', 'son', 'provisionales'], answer: 'Cabe destacar que los resultados son provisionales', explain: 'Cabe + Infinitiv + que + Indikativ. Die Formel steht am Satzanfang.' },
    { type: 'sort', q: 'Man sollte daran erinnern, dass die Frist morgen endet.', words: ['Conviene', 'recordar', 'que', 'el plazo', 'termina', 'mañana'], answer: 'Conviene recordar que el plazo termina mañana|Conviene recordar que mañana termina el plazo|Conviene recordar que el plazo mañana termina', explain: 'Conviene + Infinitiv + que + Indikativ: Du erinnerst an eine Tatsache.' },
    { type: 'error', q: 'El director hizo una decisión muy difícil la semana pasada.', bad: 'hizo', answer: 'tomó|adoptó', explain: 'Eine Entscheidung treffen = tomar una decisión. Hacer ist hier eine wörtliche Übersetzung aus dem Englischen oder Deutschen.' },
    { type: 'error', q: 'Quisiera ponerle una pregunta sobre el contrato de alquiler.', bad: 'ponerle', answer: 'hacerle|plantearle|formularle', explain: 'Eine Frage stellen = hacer una pregunta, formell auch plantear oder formular. Poner passt nicht.' },
    { type: 'error', q: 'El Gobierno debe coger medidas urgentes contra el paro juvenil.', bad: 'coger', answer: 'tomar|adoptar', explain: 'Maßnahmen ergreifen = tomar oder adoptar medidas.' },
    { type: 'error', q: 'Los datos ponen en manifiesto que el problema es más grave de lo previsto.', bad: 'en', answer: 'de', explain: 'Die feste Verbindung heißt poner de manifiesto.' },
    { type: 'transform', instr: 'Mach daraus zwei Sätze und ersetze «pero» durch den formellen Marker no obstante.', q: 'El plan es bueno, pero es muy caro.', answer: 'El plan es bueno. No obstante, es muy caro', explain: 'No obstante steht am Anfang des zweiten Satzes, danach folgt ein Komma.' },
    { type: 'transform', instr: 'Ersetze das Verb durch llevar a cabo.', q: 'La universidad hizo una encuesta entre los estudiantes.', answer: 'La universidad llevó a cabo una encuesta entre los estudiantes', explain: 'Llevar a cabo ersetzt hacer im formellen Register. Llevar übernimmt Zeit und Person: llevó.' },
    { type: 'transform', instr: 'Mach daraus zwei Sätze und ersetze «así que» durch por consiguiente.', q: 'No hay dinero, así que el proyecto se cancela.', answer: 'No hay dinero. Por consiguiente, el proyecto se cancela|No hay dinero. Por consiguiente, se cancela el proyecto', explain: 'Por consiguiente nennt die Folge im formellen Register. Danach steht ein Komma.' },
    { type: 'translate', q: 'Wir müssen eine Entscheidung treffen.', answer: 'Tenemos que tomar una decisión|Debemos tomar una decisión|Hemos de tomar una decisión|Hay que tomar una decisión|Tenemos que adoptar una decisión|Debemos adoptar una decisión|Nosotros tenemos que tomar una decisión', explain: 'Eine Entscheidung treffen = tomar una decisión. Encontrar oder hacer passen nicht.' },
    { type: 'translate', q: 'Die Schule spielt eine wichtige Rolle.', answer: 'La escuela desempeña un papel importante|La escuela desempeña un importante papel|La escuela juega un papel importante|El colegio desempeña un papel importante|La escuela tiene un papel importante|La escuela cumple un papel importante|El colegio juega un papel importante|La escuela desempeña una función importante', explain: 'In gepflegten Texten: desempeñar un papel. Jugar un papel ist verbreitet, gilt aber als Lehnübersetzung.' },
    { type: 'translate', q: 'Ich möchte Ihnen eine Frage stellen. (zu einer Person, höflich)', answer: 'Quisiera hacerle una pregunta|Me gustaría hacerle una pregunta|Quiero hacerle una pregunta|Querría hacerle una pregunta|Le quisiera hacer una pregunta|Me gustaría plantearle una pregunta|Quisiera plantearle una pregunta|Quisiera plantearle una cuestión|Me gustaría plantearle una cuestión|Quisiera formularle una pregunta|Me gustaría formularle una pregunta', explain: 'Eine Frage stellen = hacer una pregunta, formell plantear oder formular. Das Pronomen für Ihnen ist le.' },
    { type: 'translate', q: 'Man muss berücksichtigen, dass die Preise gestiegen sind.', answer: 'Hay que tener en cuenta que los precios han subido|Hay que tener en cuenta que han subido los precios|Hay que tener en cuenta que los precios han aumentado|Hay que tener en cuenta que han aumentado los precios|Hay que tener en cuenta que los precios subieron|Se debe tener en cuenta que los precios han subido|Hay que tomar en cuenta que los precios han subido|Hay que tener en consideración que los precios han subido|Hay que tomar en consideración que los precios han subido|Debe tenerse en cuenta que los precios han subido', explain: 'Berücksichtigen = tener en cuenta. Danach steht que + Indikativ, weil es eine Tatsache ist.' },
  ],
},
]);
