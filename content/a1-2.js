/* A1 — Teil 2: Fragewörter, Adjektive, estar, hay, ser/estar, tener, ir/venir, erste unregelmäßige Verben. */
AK.add('A1', [
{
  id: "a1_interrogativos",
  name: "Los interrogativos",
  de: "Fragewörter",
  desc: "qué, cuál, quién, dónde, cómo, cuándo, cuánto, por qué",
  area: "sintaxis",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit Fragewörtern fragst du nach Personen, Dingen, Orten, Zeiten und Gründen. Ohne sie kommst du in keinem Gespräch weit: <span class="es">¿Dónde vives?</span>, <span class="es">¿Quién es?</span>, <span class="es">¿Cuánto cuesta?</span></p>
<h3>Die wichtigsten Fragewörter</h3>
<table>
<thead><tr><th>Spanisch</th><th>Deutsch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>qué</b></td><td>was / welche(r, s) + Nomen</td><td>¿Qué estudias? · ¿Qué libro lees?</td></tr>
<tr><td><b>cuál, cuáles</b></td><td>welche(r, s) / was (Auswahl)</td><td>¿Cuál es tu apellido?</td></tr>
<tr><td><b>quién, quiénes</b></td><td>wer</td><td>¿Quién es ella? · ¿Quiénes son ellos?</td></tr>
<tr><td><b>dónde</b></td><td>wo</td><td>¿Dónde trabajas?</td></tr>
<tr><td><b>cómo</b></td><td>wie</td><td>¿Cómo es tu ciudad?</td></tr>
<tr><td><b>cuándo</b></td><td>wann</td><td>¿Cuándo estudias?</td></tr>
<tr><td><b>cuánto, -a, -os, -as</b></td><td>wie viel(e)</td><td>¿Cuántos idiomas hablas?</td></tr>
<tr><td><b>por qué</b></td><td>warum</td><td>¿Por qué estudias español?</td></tr>
</tbody>
</table>
<h3>Drei feste Regeln</h3>
<ul>
<li>Fragewörter tragen <b>immer einen Akzent</b>: <span class="es">qué, dónde, cómo</span>.</li>
<li>Die Frage beginnt mit <b>¿</b> und endet mit <b>?</b>.</li>
<li>Nach dem Fragewort kommt direkt das <b>Verb</b>, das Subjekt steht dahinter: <span class="es">¿Dónde trabaja <b>Carlos</b>?</span></li>
</ul>
<p>Eine Präposition steht <b>vor</b> dem Fragewort: <span class="es">¿<b>De</b> dónde eres?</span> (Woher bist du?), <span class="es">¿<b>Con</b> quién vives?</span> (Mit wem wohnst du?), <span class="es">¿<b>A</b>dónde …?</span> (Wohin …?).</p>
<h3>cuánto passt sich an</h3>
<p><span class="es">cuánto</span> richtet sich nach dem Nomen: <span class="es">¿Cuánt<b>o</b> dinero?</span> · <span class="es">¿Cuánt<b>a</b> agua?</span> · <span class="es">¿Cuánt<b>os</b> libros?</span> · <span class="es">¿Cuánt<b>as</b> personas?</span></p>
<h3>qué oder cuál?</h3>
<ul>
<li><b>qué + Nomen</b>: <span class="es">¿Qué música escuchas?</span></li>
<li><b>qué + Verb</b>: <span class="es">¿Qué comes?</span></li>
<li><b>qué es …?</b> fragt nach einer Erklärung: <span class="es">¿Qué es una tortilla?</span> (Was ist das überhaupt?)</li>
<li><b>cuál es …?</b> fragt nach einer bestimmten Angabe aus mehreren Möglichkeiten: <span class="es">¿Cuál es tu número de teléfono?</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Du sagst „<b>Was</b> ist deine Adresse?" – auf Spanisch heißt das <span class="es">¿<b>Cuál</b> es tu dirección?</span>, nicht <span class="es">¿Qué es …?</span>. Mit <span class="es">¿Qué es tu dirección?</span> würdest du fragen, was das Wort „Adresse" bedeutet. Merke: Name, Adresse, Telefonnummer, Hauptstadt, Lieblingsfarbe → <b>cuál es</b>.</div>
<h3>por qué und porque</h3>
<div class="ex">¿<b>Por qué</b> no comes carne? — <b>Porque</b> soy vegetariano. — Warum isst du kein Fleisch? — Weil ich Vegetarier bin.</div>
<p>Die Frage: zwei Wörter mit Akzent (<span class="es">por qué</span> = warum). Die Antwort: ein Wort ohne Akzent (<span class="es">porque</span> = weil). Beim Sprechen hörst du den Unterschied an der Betonung: In der Frage ist <span class="es">qué</span> betont, in der Antwort die erste Silbe (<span class="es"><b>por</b>que</span>).</p>
<div class="tip"><b>Tipp:</b> Nach <span class="es">quién</span> steht das Verb in der 3. Person: <span class="es">¿Quién habla alemán?</span> Fragst du nach mehreren Personen, nimm <span class="es">quiénes</span> + Plural: <span class="es">¿Quiénes son?</span></div>
`,
  items: [
    {"type":"mc","q":"¿___ vives? — Vivo en Sevilla.","choices":["Dónde","Cuándo","Quién","Cuánto"],"correct":0,"explain":"Die Antwort nennt einen Ort (en Sevilla). Nach dem Ort fragst du mit dónde (wo)."},
    {"type":"mc","q":"¿___ es tu número de teléfono?","choices":["Qué","Cuál","Cómo","Quién"],"correct":1,"explain":"Bei einer bestimmten Angabe (Telefonnummer, Name, Adresse) steht cuál es, auch wenn du auf Deutsch „was\" sagst."},
    {"type":"mc","q":"¿___ horas trabajas al día?","choices":["Cuánto","Cuánta","Cuántos","Cuántas"],"correct":3,"explain":"cuánto richtet sich nach dem Nomen: horas ist feminin und Plural, also cuántas."},
    {"type":"mc","q":"No trabajo hoy ___ es domingo.","choices":["por qué","porque","qué"],"correct":1,"explain":"Hier wird ein Grund genannt (weil). Das ist porque: ein Wort, ohne Akzent. por qué steht nur in der Frage."},
    {"type":"mc","q":"¿___ es una tortilla? — Es una comida típica de España.","choices":["Qué","Cuál","Quién","Cuánto"],"correct":0,"explain":"Du fragst nach einer Erklärung (Was ist das überhaupt?). Dafür steht qué es."},
    {"type":"mc","q":"Welche Frage ist richtig geschrieben?","choices":["¿Donde trabaja Carlos?","¿Dónde Carlos trabaja?","¿Dónde trabaja Carlos?"],"correct":2,"explain":"Das Fragewort trägt immer einen Akzent (dónde), und das Verb steht direkt nach dem Fragewort, das Subjekt dahinter."},
    {"type":"bucket","q":"qué oder cuál? Sortiere die Fragen.","buckets":["qué","cuál"],"entries":[["¿___ libro lees?",0],["¿___ es tu apellido?",1],["¿___ música escuchas?",0],["¿___ es tu color favorito?",1],["¿___ estudias?",0],["¿___ es tu ciudad favorita?",1]],"explain":"qué steht direkt vor einem Nomen oder vor einem Verb. cuál es fragt nach einer bestimmten Angabe aus mehreren Möglichkeiten."},
    {"type":"pairs","q":"Welche Antwort passt zu welcher Frage?","pairs":[["¿Dónde vives?","En Madrid."],["¿Cuándo estudias?","Por la tarde."],["¿Quién es ella?","Mi hermana Laura."],["¿Cómo es tu profesor?","Alto y simpático."],["¿Por qué corres?","Porque es muy tarde."]],"explain":"dónde fragt nach dem Ort, cuándo nach der Zeit, quién nach der Person, cómo nach der Art und por qué nach dem Grund."},
    {"type":"fill","q":"Aprendo español ___ viajo mucho a Argentina.","answer":"porque","explain":"Der zweite Satzteil nennt den Grund: porque (weil) ist ein Wort ohne Akzent."},
    {"type":"fill","q":"¿___ es el chico de la foto? — Es mi hermano Pablo.","answer":"Quién","explain":"Die Antwort nennt eine Person. Nach einer Person fragst du mit quién (wer)."},
    {"type":"fill","q":"¿Con ___ vives? — Con mi hermana.","answer":"quién","explain":"Mit wem? = con quién. Die Präposition steht vor dem Fragewort. Es geht um eine Person, also Singular."},
    {"type":"fill","q":"¿___ dinero necesitas? — Diez euros.","answer":"Cuánto","explain":"Nach der Menge fragst du mit cuánto. dinero ist maskulin und Singular, also cuánto."},
    {"type":"fill","q":"¿___ abre el museo? — El lunes.","answer":"Cuándo","explain":"Die Antwort nennt einen Zeitpunkt (el lunes). Danach fragst du mit cuándo (wann)."},
    {"type":"fill","q":"¿___ es tu ciudad? — Es pequeña y tranquila.","answer":"Cómo","explain":"Die Antwort beschreibt die Stadt. Nach einer Beschreibung fragst du mit cómo (wie)."},
    {"type":"cloze","q":"— ¿De {1} eres?\n— Soy de Austria.\n— ¿Y {2} vives ahora?\n— En Valencia.\n— ¿{3} estudias español?\n— Porque trabajo en España.","answer":["dónde","dónde","Por qué"],"explain":"de dónde = woher, dónde = wo. Auf porque (weil) in der Antwort passt die Frage por qué (warum)."},
    {"type":"cloze","q":"— ¿{1} son Ana y Luis?\n— Son mis compañeros de clase.\n— ¿Y {2} son?\n— Muy simpáticos.\n— ¿{3} idiomas hablan?\n— Tres: español, inglés y alemán.","answer":["Quiénes","cómo","Cuántos"],"explain":"Bei mehreren Personen steht quiénes. cómo fragt nach der Beschreibung. idiomas ist maskulin Plural, also cuántos."},
    {"type":"cloze","q":"— ¿{1} es tu dirección de correo?\n— ana@correo.es\n— ¿Y {2} día es tu cumpleaños?\n— El dos de mayo.","answer":["Cuál","qué"],"explain":"Bestimmte Angabe (die Adresse) → cuál es. Direkt vor einem Nomen (día) steht qué."},
    {"type":"sort","q":"Wo arbeitet deine Mutter?","words":["¿Dónde","trabaja","tu madre?"],"answer":"¿Dónde trabaja tu madre?","explain":"Nach dem Fragewort folgt direkt das Verb, das Subjekt (tu madre) steht dahinter."},
    {"type":"sort","q":"Warum isst du kein Fleisch?","words":["¿Por qué","no","comes","carne?"],"answer":"¿Por qué no comes carne?","explain":"Reihenfolge: Fragewort – no – Verb – Rest. Das no steht immer direkt vor dem Verb."},
    {"type":"error","q":"¿Qué es tu número de teléfono?","bad":"Qué","answer":"Cuál","explain":"Die Telefonnummer ist eine bestimmte Angabe. Dafür steht cuál es, nicht qué es."},
    {"type":"error","q":"¿Cuánto personas trabajan aquí?","bad":"Cuánto","answer":"Cuántas","explain":"cuánto passt sich dem Nomen an: personas ist feminin Plural, also cuántas."},
    {"type":"error","q":"¿Porque estudias alemán?","bad":"Porque","answer":"Por qué","explain":"In der Frage (warum?) schreibst du zwei Wörter mit Akzent: por qué. porque (weil) steht nur in der Antwort."},
    {"type":"transform","instr":"Frage mit dem passenden Fragewort nach dem Teil in GROSSBUCHSTABEN.","q":"Laura trabaja EN UN HOSPITAL.","answer":"¿Dónde trabaja Laura?|¿Laura dónde trabaja?|¿En dónde trabaja Laura?","explain":"Nach dem Ort fragst du mit dónde. Das Verb steht direkt nach dem Fragewort, dann das Subjekt."},
    {"type":"transform","instr":"Frage mit dem passenden Fragewort nach dem Teil in GROSSBUCHSTABEN.","q":"El concierto es EL SÁBADO.","answer":"¿Cuándo es el concierto?","explain":"Nach dem Zeitpunkt fragst du mit cuándo. Danach kommt das Verb, dann das Subjekt."},
    {"type":"transform","instr":"Frage mit dem passenden Fragewort nach dem Teil in GROSSBUCHSTABEN.","q":"Marta lee TRES libros al mes.","answer":"¿Cuántos libros lee Marta al mes?|¿Cuántos libros al mes lee Marta?|¿Cuántos libros lee al mes Marta?","explain":"Nach der Anzahl fragst du mit cuántos + Nomen. libros ist maskulin Plural, also cuántos libros."},
    {"type":"translate","q":"Woher bist du?","answer":"¿De dónde eres?|¿De dónde eres tú?|¿Tú de dónde eres?","explain":"woher = de dónde. Die Präposition de steht vor dem Fragewort. Herkunft steht mit ser."},
    {"type":"translate","q":"Was ist die Hauptstadt von Spanien?","answer":"¿Cuál es la capital de España?","explain":"Die Hauptstadt ist eine bestimmte Angabe. Auf Spanisch fragst du mit cuál es, nicht mit qué es.","hint":"Hauptstadt = la capital"},
    {"type":"translate","q":"Warum lernst du Spanisch?","answer":"¿Por qué estudias español?|¿Por qué aprendes español?|¿Por qué estudias tú español?|¿Por qué aprendes tú español?|¿Tú por qué estudias español?|¿Tú por qué aprendes español?","explain":"warum = por qué (zwei Wörter, mit Akzent). Danach folgt direkt das Verb."},
    {"type":"translate","q":"Wann arbeitet Carmen?","answer":"¿Cuándo trabaja Carmen?|¿Carmen cuándo trabaja?","explain":"wann = cuándo. Wie im Deutschen steht das Verb vor dem Subjekt: cuándo – trabaja – Carmen."},
  ],
},
{
  id: "a1_adjetivos",
  name: "Los adjetivos",
  de: "Adjektive: Angleichung und Stellung",
  desc: "alto/alta/altos/altas, Farben, Nationalitäten, un coche rojo",
  area: "sustantivo-adjetivo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit Adjektiven beschreibst du Menschen und Dinge: groß, nett, rot, spanisch. Im Spanischen richtet sich das Adjektiv <b>immer</b> nach dem Nomen – in Geschlecht (maskulin/feminin) und Zahl (Singular/Plural).</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Typ</th><th>mask. Sg.</th><th>fem. Sg.</th><th>mask. Pl.</th><th>fem. Pl.</th></tr></thead>
<tbody>
<tr><td>auf <b>-o</b></td><td>alto</td><td>alta</td><td>altos</td><td>altas</td></tr>
<tr><td>auf <b>-e</b></td><td>grande</td><td>grande</td><td>grandes</td><td>grandes</td></tr>
<tr><td>auf <b>Konsonant</b></td><td>azul</td><td>azul</td><td>azules</td><td>azules</td></tr>
<tr><td>Nationalität auf Konsonant</td><td>español</td><td>española</td><td>españoles</td><td>españolas</td></tr>
</tbody>
</table>
<ul>
<li>Adjektive auf <b>-o</b> haben vier Formen.</li>
<li>Adjektive auf <b>-e</b> oder <b>Konsonant</b> sind für maskulin und feminin gleich. Plural: Vokal + <b>-s</b>, Konsonant + <b>-es</b> (<span class="es">fácil → fáciles</span>, <span class="es">feliz → felices</span>).</li>
<li><b>Nationalitäten</b> auf Konsonant bekommen im Femininum ein <b>-a</b>: <span class="es">alemán → alemana</span>, <span class="es">inglés → inglesa</span>, <span class="es">francés → francesa</span>. Der Akzent fällt dabei weg, auch im Plural: <span class="es">alemanes, ingleses</span>. Genauso: <span class="es">trabajador → trabajadora</span>.</li>
<li>Gemischte Gruppe = maskuliner Plural: <span class="es">Juan y María son alt<b>os</b>.</span></li>
</ul>
<h3>Farben</h3>
<p><span class="es">rojo, blanco, negro, amarillo</span> haben vier Formen. <span class="es">verde, azul, gris, marrón</span> ändern nur die Zahl: <span class="es">verdes, azules, grises, marrones</span>.</p>
<div class="ex">una camisa blanc<b>a</b> · unos zapatos negr<b>os</b> · dos faldas azul<b>es</b> — ein weißes Hemd · schwarze Schuhe · zwei blaue Röcke</div>
<h3>Die Stellung</h3>
<p>Das Adjektiv steht normalerweise <b>hinter</b> dem Nomen: <span class="es">un coche <b>rojo</b></span>, <span class="es">una chica <b>alemana</b></span>, <span class="es">un libro <b>interesante</b></span>.</p>
<p><span class="es">bueno</span> und <span class="es">malo</span> stehen oft vor dem Nomen. Vor einem maskulinen Nomen im Singular verlieren sie das -o: <span class="es">un <b>buen</b> amigo</span>, <span class="es">un <b>mal</b> día</span> – aber <span class="es">una buena amiga</span>. Ähnlich ist es bei <span class="es">grande</span>: Vor einem Nomen im Singular wird es zu <span class="es">gran</span> und bedeutet dann „großartig": <span class="es">una <b>gran</b> ciudad</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen bleibt das Adjektiv nach „sein" unverändert: „Die Häuser sind schön." Im Spanischen musst du auch hier angleichen: <span class="es">Las casas son bonit<b>as</b></span> – nicht <span class="es">bonito</span>. Und: Du sagst „ein rotes Auto", auf Spanisch aber <span class="es">un coche rojo</span> – das Adjektiv kommt nach dem Nomen.</div>
<div class="tip"><b>Tipp:</b> Nationalitäten schreibst du klein: <span class="es">Soy alemana.</span> <span class="es">Ellos son mexicanos.</span></div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">joven → jóvenes</span>: Im Plural kommt ein Akzent dazu.</li>
<li><span class="es">muy</span> (sehr) vor dem Adjektiv ändert sich nie: <span class="es">Son muy simpáticas.</span></li>
</ul>
`,
  items: [
    {"type":"mc","q":"La casa es ___.","choices":["blanco","blanca","blancos","blancas"],"correct":1,"explain":"casa ist feminin und Singular, also blanca. Das Adjektiv richtet sich immer nach dem Nomen."},
    {"type":"mc","q":"Mis amigos son muy ___.","choices":["simpático","simpática","simpáticos","simpáticas"],"correct":2,"explain":"amigos ist maskulin Plural, also simpáticos. Auch nach ser wird das Adjektiv angeglichen."},
    {"type":"mc","q":"Laura es ___.","choices":["alemán","alemana","alemána","Alemania"],"correct":1,"explain":"Nationalitäten auf Konsonant bekommen im Femininum ein -a. Der Akzent von alemán fällt weg: alemana."},
    {"type":"mc","q":"Welche Wortgruppe ist richtig?","choices":["un rojo coche","un coche rojo","un coche roja"],"correct":1,"explain":"Das Adjektiv steht hinter dem Nomen und richtet sich nach ihm: coche ist maskulin, also rojo."},
    {"type":"mc","q":"Las camisas son ___.","choices":["azul","azules","azulas"],"correct":1,"explain":"azul endet auf Konsonant: keine eigene feminine Form, im Plural kommt -es dazu."},
    {"type":"mc","q":"Pablo es un ___ amigo.","choices":["bueno","buen","buena"],"correct":1,"explain":"bueno verliert vor einem maskulinen Nomen im Singular das -o: un buen amigo."},
    {"type":"bucket","q":"Hat das Adjektiv eine eigene feminine Form?","buckets":["ja: -o wird -a","nein: m. und f. gleich"],"entries":[["alto",0],["verde",1],["pequeño",0],["azul",1],["inteligente",1],["rojo",0]],"explain":"Adjektive auf -o bilden das Femininum auf -a. Adjektive auf -e oder Konsonant (keine Nationalitäten) bleiben gleich."},
    {"type":"pairs","q":"Welches Adjektiv passt in Geschlecht und Zahl zum Nomen?","pairs":[["los zapatos","negros"],["la mesa","redonda"],["las flores","amarillas"],["el libro","nuevo"]],"explain":"Das Adjektiv übernimmt Geschlecht und Zahl des Nomens: -os, -a, -as, -o."},
    {"type":"fill","q":"Las chicas son ___ (alto).","answer":"altas","explain":"chicas ist feminin Plural, also altas."},
    {"type":"fill","q":"Mi profesora es ___ (español).","answer":"española","explain":"Nationalitäten auf Konsonant bekommen im Femininum ein -a: español → española."},
    {"type":"fill","q":"Los exámenes son ___ (difícil).","answer":"difíciles","explain":"Adjektive auf Konsonant bilden den Plural mit -es. Der Akzent bleibt: difíciles."},
    {"type":"fill","q":"Carmen y Lucía son ___ (inglés).","answer":"inglesas","explain":"Zwei Frauen: feminin Plural. inglés → inglesa → inglesas, der Akzent fällt weg."},
    {"type":"fill","q":"Juan y María son muy ___ (trabajador).","answer":"trabajadores","explain":"Eine gemischte Gruppe bekommt den maskulinen Plural: trabajador + -es."},
    {"type":"fill","q":"Mis hermanas son ___ (feliz).","answer":"felices","explain":"feliz ist für maskulin und feminin gleich. Im Plural wird z zu c: felices."},
    {"type":"cloze","q":"Mi ciudad es {1} (pequeño), pero las calles son {2} (bonito) y los parques son {3} (grande).","answer":["pequeña","bonitas","grandes"],"explain":"ciudad ist feminin Singular, calles feminin Plural. grande hat keine eigene feminine Form, im Plural kommt -s dazu."},
    {"type":"cloze","q":"— ¿Cómo es tu profesor?\n— Es {1} (joven) y muy {2} (simpático).\n— ¿Y tus compañeras?\n— Son {3} (francés).","answer":["joven","simpático","francesas"],"explain":"profesor ist maskulin Singular: joven und simpático bleiben in der Grundform. compañeras ist feminin Plural: francesas, ohne Akzent."},
    {"type":"cloze","q":"Compro una camisa {1} (blanco), unos pantalones {2} (gris) y unos zapatos {3} (marrón).","answer":["blanca","grises","marrones"],"explain":"camisa ist feminin: blanca. gris und marrón enden auf Konsonant: Plural mit -es, bei marrones fällt der Akzent weg."},
    {"type":"sort","q":"Ich wohne in einem sehr kleinen Haus.","words":["Vivo","en","una","casa","muy","pequeña"],"answer":"Vivo en una casa muy pequeña","explain":"Das Adjektiv steht hinter dem Nomen, muy direkt vor dem Adjektiv: una casa muy pequeña."},
    {"type":"sort","q":"Ana liest ein sehr interessantes Buch.","words":["Ana","lee","un","libro","muy","interesante"],"answer":"Ana lee un libro muy interesante","explain":"Anders als im Deutschen kommt erst das Nomen, dann das Adjektiv: un libro muy interesante."},
    {"type":"error","q":"Las casas son bonito.","bad":"bonito","answer":"bonitas","explain":"Auch nach ser wird angeglichen: casas ist feminin Plural, also bonitas. Im Deutschen bleibt das Adjektiv hier unverändert, im Spanischen nicht."},
    {"type":"error","q":"Es un bueno restaurante.","bad":"bueno","answer":"buen","explain":"Vor einem maskulinen Nomen im Singular wird bueno zu buen: un buen restaurante."},
    {"type":"error","q":"Mis padres son alemans.","bad":"alemans","answer":"alemanes","explain":"Nach Konsonant bildest du den Plural mit -es: alemán → alemanes (ohne Akzent)."},
    {"type":"transform","instr":"Setze den Satz in den Plural.","q":"El chico es alto.","answer":"Los chicos son altos","explain":"Im Plural ändern sich Artikel, Nomen, Verb und Adjektiv: los chicos son altos."},
    {"type":"transform","instr":"Ersetze Pedro durch Marta und passe den Satz an.","q":"Pedro es español y muy trabajador.","answer":"Marta es española y muy trabajadora","explain":"Nationalitäten auf Konsonant und Adjektive auf -or bekommen im Femininum ein -a: española, trabajadora."},
    {"type":"transform","instr":"Setze den Satz in den Singular.","q":"Los estudiantes son jóvenes.","answer":"El estudiante es joven|La estudiante es joven","explain":"Der Akzent steht nur im Plural (jóvenes). Im Singular heißt es joven, für maskulin und feminin gleich."},
    {"type":"translate","q":"Die Häuser sind weiß.","answer":"Las casas son blancas","explain":"casas ist feminin Plural, deshalb blancas. Im Spanischen wird das Adjektiv auch nach ser angeglichen."},
    {"type":"translate","q":"Ich kaufe ein rotes Auto.","answer":"Compro un coche rojo|Yo compro un coche rojo|Compro un auto rojo|Yo compro un auto rojo|Compro un carro rojo|Yo compro un carro rojo","explain":"Das Adjektiv steht hinter dem Nomen: un coche rojo, nicht un rojo coche."},
    {"type":"translate","q":"Meine Freundinnen sind deutsch.","answer":"Mis amigas son alemanas","explain":"amigas ist feminin Plural: alemán → alemanas. Nationalitäten schreibst du klein."},
    {"type":"translate","q":"Er ist ein guter Lehrer.","answer":"Es un buen profesor|Él es un buen profesor|Es un buen maestro|Él es un buen maestro|Es un profesor bueno|Él es un profesor bueno|Es un maestro bueno|Él es un maestro bueno","explain":"bueno steht oft vor dem Nomen und wird vor einem maskulinen Nomen im Singular zu buen."},
  ],
},
{
  id: "a1_estar",
  name: "El verbo estar",
  de: "Das Verb estar (sein: Ort und Befinden)",
  desc: "Ort und Befinden: Estoy en casa. Estoy bien.",
  area: "ser-estar",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du kennst schon <span class="es">ser</span>. Das Spanische hat aber ein zweites Verb für „sein": <b>estar</b>. Du brauchst es vor allem für zwei Dinge: um zu sagen, <b>wo</b> jemand oder etwas ist, und um zu sagen, <b>wie es jemandem geht</b>.</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Person</th><th>estar</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>estoy</b></td></tr>
<tr><td>tú</td><td><b>estás</b></td></tr>
<tr><td>él / ella / usted</td><td><b>está</b></td></tr>
<tr><td>nosotros / nosotras</td><td><b>estamos</b></td></tr>
<tr><td>vosotros / vosotras</td><td><b>estáis</b></td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>están</b></td></tr>
</tbody>
</table>
<p>Achte auf die <b>Akzente</b>: <span class="es">estás, está, estáis, están</span>. Die Betonung liegt immer auf dem <b>a</b>. Die yo-Form ist unregelmäßig: <span class="es">estoy</span>.</p>
<h3>1. Ort: Wo ist jemand oder etwas?</h3>
<div class="ex">Estoy en casa. — Ich bin zu Hause.</div>
<div class="ex">¿Dónde está el baño? — Wo ist die Toilette?</div>
<div class="ex">Madrid está en España. — Madrid liegt in Spanien.</div>
<div class="ex">Mis padres están de vacaciones en Mallorca. — Meine Eltern sind im Urlaub auf Mallorca.</div>
<p>Typische Ortsangaben: <span class="es">aquí</span> (hier), <span class="es">allí</span> (dort), <span class="es">cerca (de)</span> (in der Nähe von), <span class="es">lejos (de)</span> (weit weg von), <span class="es">a la derecha</span> (rechts), <span class="es">a la izquierda</span> (links). Eine feste Wendung ist <span class="es">estar de vacaciones</span> (im Urlaub sein).</p>
<h3>2. Befinden: Wie geht es jemandem?</h3>
<div class="ex">¿Cómo estás? — Estoy bien, gracias. — Wie geht es dir? — Mir geht es gut, danke.</div>
<p>Mit <span class="es">estar</span> sagst du, wie du dich <b>gerade</b> fühlst: <span class="es">cansado</span> (müde), <span class="es">enfermo</span> (krank), <span class="es">contento</span> (zufrieden, froh), <span class="es">triste</span> (traurig), <span class="es">nervioso</span> (nervös). Diese Adjektive richten sich nach der Person: <span class="es">Ana está cansad<b>a</b>.</span> <span class="es">Los niños están content<b>os</b>.</span></p>
<p><span class="es">bien</span> (gut) und <span class="es">mal</span> (schlecht) stehen <b>immer mit estar</b> und ändern sich nie: <span class="es">Ellas están bien.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagst du für alles „sein": „Ich bin Studentin" und „Ich bin in Berlin". Auf Spanisch brauchst du für den Ort <span class="es">estar</span>: <span class="es"><b>Estoy</b> en Berlín</span> – nicht <span class="es">Soy en Berlín</span>. Und „Mir geht es gut" übersetzt du nicht Wort für Wort: Es heißt einfach <span class="es"><b>Estoy</b> bien</span> – nicht <span class="es">Soy bien</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">est<b>á</b></span> (er/sie ist) hat einen Akzent. <span class="es">esta</span> ohne Akzent bedeutet „diese".</li>
<li>Die Verneinung steht vor dem Verb: <span class="es">No estoy cansado.</span></li>
<li>Auf <span class="es">¿Cómo estás?</span> antwortest du mit <span class="es">Muy bien</span>, <span class="es">Regular</span> (geht so) oder <span class="es">Mal</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Zwei Fragen helfen dir: <b>Wo?</b> und <b>Wie geht es?</b> Passt eine davon, nimmst du <span class="es">estar</span>. Den genauen Unterschied zu <span class="es">ser</span> übst du in einer eigenen Lektion.</div>
`,
  items: [
    {"type":"mc","q":"Yo ___ en casa.","choices":["está","estoy","estás","estamos"],"correct":1,"explain":"Die yo-Form von estar ist unregelmäßig: estoy."},
    {"type":"mc","q":"Hola, Pablo, ¿cómo ___ tú?","choices":["estás","está","estáis","estoy"],"correct":0,"explain":"Zu tú gehört estás, mit Akzent auf dem a."},
    {"type":"mc","q":"Mis padres ___ en Mallorca.","choices":["está","están","estáis","estamos"],"correct":1,"explain":"mis padres = ellos, also están. Ein Ort steht mit estar."},
    {"type":"mc","q":"Welche Schreibweise ist richtig? Ella ___ cansada.","choices":["esta","está","ésta"],"correct":1,"explain":"Die Verbform heißt está, mit Akzent auf dem letzten a. esta ohne Akzent bedeutet „diese\"."},
    {"type":"mc","q":"Las chicas están ___.","choices":["bien","bienes","bienas"],"correct":0,"explain":"bien ist ein Adverb und ändert sich nie, auch nicht im Plural oder Femininum."},
    {"type":"mc","q":"¿Dónde ___ vosotros?","choices":["estáis","están","estamos","estás"],"correct":0,"explain":"Zu vosotros gehört estáis. Nach dem Ort fragst du mit dónde + estar."},
    {"type":"pairs","q":"Welche Form von estar gehört zu welcher Person?","pairs":[["yo","estoy"],["tú","estás"],["nosotros","estamos"],["vosotras","estáis"],["ellos","están"]],"explain":"estoy, estás, está, estamos, estáis, están: außer bei estoy und estamos steht ein Akzent auf dem a."},
    {"type":"bucket","q":"Wofür steht estar hier: Ort oder Befinden?","buckets":["Ort","Befinden"],"entries":[["Estoy en el supermercado.",0],["Estamos cansados.",1],["El baño está a la derecha.",0],["¿Estás bien?",1],["Están en clase.",0],["Estoy un poco nerviosa.",1]],"explain":"estar sagt, wo jemand oder etwas ist (en, a la derecha), und wie es jemandem gerade geht (cansado, bien, nervioso)."},
    {"type":"fill","q":"Nosotros ___ (estar) en la playa.","answer":"estamos","explain":"Zu nosotros gehört estamos, ohne Akzent."},
    {"type":"fill","q":"¿Dónde ___ (estar) el baño, por favor?","answer":"está","explain":"el baño = 3. Person Singular: está. Nach dem Ort fragst du immer mit estar."},
    {"type":"fill","q":"Hoy no trabajo porque ___ (estar) enfermo.","answer":"estoy","explain":"trabajo zeigt: Es geht um yo. Die yo-Form heißt estoy. Wie es dir gerade geht, sagst du mit estar."},
    {"type":"fill","q":"Niños, ¿por qué ___ (estar) tristes?","answer":"estáis","explain":"Du sprichst mehrere Kinder direkt an: vosotros → estáis."},
    {"type":"fill","q":"Lucía está muy ___ (cansado) hoy.","answer":"cansada","explain":"Das Adjektiv richtet sich nach der Person: Lucía ist feminin, also cansada."},
    {"type":"fill","q":"Las llaves ___ (estar) en la mesa.","answer":"están","explain":"las llaves = 3. Person Plural: están."},
    {"type":"cloze","q":"— Hola, Marta, ¿cómo {1}?\n— {2} muy bien, gracias. ¿Y tus padres?\n— {3} bien también.","answer":["estás","Estoy","Están"],"explain":"Nach dem Befinden fragst du mit estar: ¿Cómo estás? Antwort mit yo: estoy. Die Eltern (ellos): están."},
    {"type":"cloze","q":"— ¿Dónde {1} (vosotros)?\n— {2} en el bar de la plaza.\n— ¿Y Luis?\n— Luis {3} en casa.","answer":["estáis","Estamos","está"],"explain":"Ortsangaben stehen mit estar: vosotros estáis, nosotros estamos, Luis está."},
    {"type":"cloze","q":"Barcelona {1} en España. Yo {2} aquí de vacaciones y {3} muy contento.","answer":["está","estoy","estoy"],"explain":"Eine Stadt liegt irgendwo: está. Ich bin hier (Ort) und froh (Befinden): beide Male estoy."},
    {"type":"sort","q":"Das Hotel ist in der Nähe vom Strand.","words":["El hotel","está","cerca de","la playa"],"answer":"El hotel está cerca de la playa","explain":"Subjekt – estar – Ortsangabe. cerca de = in der Nähe von."},
    {"type":"sort","q":"Heute sind wir nicht im Büro.","words":["Hoy","no","estamos","en","la","oficina"],"answer":"Hoy no estamos en la oficina|No estamos en la oficina hoy|No estamos hoy en la oficina","explain":"no steht direkt vor dem Verb: no estamos. Danach folgt die Ortsangabe."},
    {"type":"error","q":"Yo soy bien, gracias.","bad":"soy","answer":"estoy","explain":"bien steht immer mit estar: Estoy bien. Soy bien gibt es nicht."},
    {"type":"error","q":"Mis amigos está en el cine.","bad":"está","answer":"están","explain":"mis amigos ist Plural (ellos), also están."},
    {"type":"error","q":"Carmen está cansado.","bad":"cansado","answer":"cansada","explain":"Das Adjektiv richtet sich nach der Person: Carmen ist eine Frau, also cansada."},
    {"type":"transform","instr":"Setze den Satz in die nosotros-Form.","q":"Estoy en el parque.","answer":"Estamos en el parque|Nosotros estamos en el parque|Nosotras estamos en el parque","explain":"yo estoy → nosotros estamos. Der Rest des Satzes bleibt gleich."},
    {"type":"transform","instr":"Verneine den Satz.","q":"El museo está lejos.","answer":"El museo no está lejos","explain":"no steht direkt vor dem Verb: no está."},
    {"type":"transform","instr":"Ersetze Pedro durch «Ana y Rosa» und passe den Satz an.","q":"Pedro está contento.","answer":"Ana y Rosa están contentas","explain":"Zwei Frauen: Das Verb steht im Plural (están) und das Adjektiv im femininen Plural (contentas)."},
    {"type":"translate","q":"Wie geht es dir?","answer":"¿Cómo estás?|¿Cómo estás tú?|¿Tú cómo estás?|¿Qué tal?|¿Qué tal estás?","explain":"Nach dem Befinden fragst du mit cómo + estar. Wörtlich: Wie bist du (gerade)?"},
    {"type":"translate","q":"Ich bin in Berlin.","answer":"Estoy en Berlín|Yo estoy en Berlín","explain":"Ein Ort steht mit estar, nicht mit ser: Estoy en Berlín."},
    {"type":"translate","q":"Wo ist der Bahnhof?","answer":"¿Dónde está la estación?|¿Dónde está la estación de tren?|¿Dónde está la estación de trenes?","explain":"Wo etwas ist, fragst du mit dónde + estar. la estación ist Singular: está.","hint":"Bahnhof = la estación"},
    {"type":"translate","q":"Wir sind müde.","answer":"Estamos cansados|Estamos cansadas|Nosotros estamos cansados|Nosotras estamos cansadas","explain":"Wie es euch gerade geht, sagst du mit estar. Das Adjektiv steht im Plural: cansados oder cansadas.","hint":"müde = cansado"},
  ],
},
{
  id: "a1_hay",
  name: "Hay y está / están",
  de: "hay (es gibt) oder está/están (ist/sind)",
  desc: "Hay un banco. — El banco está en la plaza.",
  area: "ser-estar",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du willst sagen, <b>was es an einem Ort gibt</b> (ein Hotel, zwei Bars, viele Touristen) oder <b>wo etwas Bestimmtes ist</b> (das Hotel, meine Schlüssel, Madrid). Dafür hat das Spanische zwei verschiedene Verben: <b>hay</b> und <b>está / están</b>.</p>
<h3>hay = es gibt</h3>
<p><span class="es">hay</span> ist eine feste Form. Sie ändert sich <b>nie</b> – egal ob ein Ding oder viele:</p>
<div class="ex">Hay <b>un</b> banco en la plaza. — Auf dem Platz gibt es eine Bank.</div>
<div class="ex">Hay <b>dos</b> bancos en la plaza. — Auf dem Platz gibt es zwei Banken.</div>
<p>Mit <span class="es">hay</span> nennst du etwas <b>zum ersten Mal</b> oder etwas <b>Unbestimmtes</b>. Der Zuhörer weiß noch nicht, welches Ding genau gemeint ist.</p>
<h3>está / están = befindet sich</h3>
<p>Mit <span class="es">está</span> (Singular) und <span class="es">están</span> (Plural) sagst du, <b>wo etwas Bestimmtes</b> ist. Der Zuhörer weiß schon, wovon du sprichst.</p>
<div class="ex"><b>El</b> banco está en la plaza. — Die Bank ist auf dem Platz.</div>
<h3>Was steht danach?</h3>
<table>
<thead><tr><th>hay +</th><th>está / están +</th></tr></thead>
<tbody>
<tr><td><b>un, una, unos, unas</b>: hay un bar</td><td><b>el, la, los, las</b>: el bar está …</td></tr>
<tr><td><b>Zahl</b>: hay tres bares</td><td><b>mi, tu, su …</b>: mi casa está …</td></tr>
<tr><td><b>mucho, poco</b>: hay mucha gente</td><td><b>Namen</b>: Madrid está …, Ana está …</td></tr>
<tr><td><b>kein Artikel</b>: hay leche, hay tiendas</td><td></td></tr>
</tbody>
</table>
<p><b>Nie:</b> <span class="es">hay el …</span>, <span class="es">hay la …</span>, <span class="es">hay mi …</span></p>
<h3>Fragen und Verneinen</h3>
<div class="ex">¿Hay una farmacia por aquí? — Sí, hay una en la plaza. — Gibt es hier in der Nähe eine Apotheke? — Ja, es gibt eine auf dem Platz.</div>
<div class="ex">¿Dónde está la farmacia? — Wo ist die Apotheke?</div>
<p>In der Verneinung steht nach <span class="es">no hay</span> meist kein Artikel: <span class="es">No hay leche.</span> <span class="es">Aquí no hay hoteles.</span> Als kurze Antwort reicht <span class="es">Sí, hay.</span> oder <span class="es">No, no hay.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagst du oft „ist" oder „sind", wenn du „es gibt" meinst: „In der Küche <b>ist</b> ein Tisch." Auf Spanisch muss hier <span class="es">hay</span> stehen: <span class="es">En la cocina <b>hay</b> una mesa</span> – nicht <span class="es">está una mesa</span>. Achte auf den Artikel: <b>ein/eine</b> → <span class="es">hay</span>, <b>der/die/das</b> → <span class="es">está</span>. Außerdem braucht <span class="es">hay</span> kein Wort für „es".</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">hay</span> hat keinen Plural: <span class="es">Hay muchos coches</span> – nicht <span class="es">hayn</span> oder <span class="es">han</span>.</li>
<li>Bei <span class="es">está / están</span> achtest du auf die Zahl: <span class="es">La llave está aquí.</span> – <span class="es">Las llaves están aquí.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Typischer Ablauf im Gespräch: erst <span class="es">hay</span>, dann <span class="es">está</span>. <span class="es">En mi barrio hay un parque. El parque está cerca de mi casa.</span></div>
`,
  items: [
    {"type":"mc","q":"En mi calle ___ un supermercado.","choices":["hay","está","es","están"],"correct":0,"explain":"Du nennst etwas Unbestimmtes zum ersten Mal (un supermercado). Dafür steht hay."},
    {"type":"mc","q":"¿Dónde ___ el supermercado?","choices":["hay","está","están"],"correct":1,"explain":"el supermercado ist etwas Bestimmtes. Wo es ist, fragst du mit está."},
    {"type":"mc","q":"En la clase ___ veinte estudiantes.","choices":["hay","están","son"],"correct":0,"explain":"Vor einer Zahl ohne Artikel steht hay. hay bleibt auch bei mehreren Personen gleich."},
    {"type":"mc","q":"Mis llaves ___ en el coche.","choices":["hay","está","están"],"correct":2,"explain":"mis llaves ist etwas Bestimmtes und Plural, also están."},
    {"type":"mc","q":"No ___ pan en casa.","choices":["hay","está","es"],"correct":0,"explain":"Es gibt kein Brot: no hay + Nomen ohne Artikel."},
    {"type":"mc","q":"Welcher Satz ist richtig?","choices":["Hay el libro en la mesa.","El libro está en la mesa.","El libro hay en la mesa."],"correct":1,"explain":"Mit dem bestimmten Artikel (el libro) steht está. hay verbindet sich nie mit el, la, los, las."},
    {"type":"bucket","q":"Was fehlt: hay oder está / están?","buckets":["hay","está / están"],"entries":[["___ un parque cerca.",0],["___ muchos turistas en la playa.",0],["La farmacia ___ en la plaza.",1],["Mis padres ___ en casa.",1],["___ tres bares en el pueblo.",0],["Madrid ___ en el centro de España.",1]],"explain":"hay steht vor un/una, Zahlen und mucho. está/están steht bei el/la, mi/tu und Namen."},
    {"type":"bucket","q":"Was kann nach hay stehen, was gehört zu está / están?","buckets":["hay …","está / están …"],"entries":[["un hotel",0],["el hotel",1],["dos farmacias",0],["mi casa",1],["mucha gente",0],["los niños",1]],"explain":"Unbestimmt (un, Zahl, mucho) → hay. Bestimmt (el, los, mi) → está/están."},
    {"type":"fill","q":"En el centro ___ muchos restaurantes. (hay / está / están)","answer":"hay","explain":"Vor mucho/muchos steht hay. hay ändert sich im Plural nicht."},
    {"type":"fill","q":"El restaurante Sol ___ en el centro. (hay / está / están)","answer":"está","explain":"Ein bestimmtes Restaurant mit Artikel und Namen: Wo es ist, sagst du mit está."},
    {"type":"fill","q":"¿___ una farmacia por aquí? (hay / está / están)","answer":"Hay","explain":"Du fragst, ob es irgendeine Apotheke gibt (una farmacia). Dafür steht hay."},
    {"type":"fill","q":"Los niños ___ en el jardín. (hay / está / están)","answer":"están","explain":"los niños ist bestimmt und Plural, also están."},
    {"type":"fill","q":"En mi habitación no ___ televisión. (hay / está / están)","answer":"hay","explain":"Es gibt keinen Fernseher: no hay + Nomen ohne Artikel."},
    {"type":"fill","q":"¿Dónde ___ mis gafas? (hay / está / están)","answer":"están","explain":"mis gafas ist bestimmt (mis) und Plural, also están."},
    {"type":"cloze","q":"— Perdona, ¿{1} un banco por aquí?\n— Sí, {2} uno en la plaza.\n— ¿Y dónde {3} la plaza?\n— Aquí cerca, a la derecha.","answer":["hay","hay","está"],"explain":"un banco und uno sind unbestimmt: hay. la plaza ist bestimmt: está."},
    {"type":"cloze","q":"En mi barrio {1} dos parques. El parque grande {2} cerca de mi casa. También {3} muchas tiendas.","answer":["hay","está","hay"],"explain":"Vor Zahl und muchas steht hay. El parque grande ist bestimmt, also está."},
    {"type":"cloze","q":"— ¿Dónde {1} los vasos?\n— {2} en el armario.\n— Aquí no {3} vasos.","answer":["están","Están","hay"],"explain":"los vasos ist bestimmt und Plural: están. vasos ohne Artikel nach no: no hay."},
    {"type":"sort","q":"In meiner Stadt gibt es ein berühmtes Museum.","words":["En mi ciudad","hay","un museo","famoso"],"answer":"En mi ciudad hay un museo famoso|Hay un museo famoso en mi ciudad","explain":"hay + un museo. Die Ortsangabe kann am Anfang oder am Ende stehen."},
    {"type":"sort","q":"Das Museum ist neben der Kathedrale.","words":["El museo","está","al lado de","la catedral"],"answer":"El museo está al lado de la catedral","explain":"Etwas Bestimmtes (el museo) + está + Ortsangabe."},
    {"type":"error","q":"En la mesa está un libro.","bad":"está","answer":"hay","explain":"un libro ist unbestimmt und wird neu genannt. Dafür steht hay, auch wenn du auf Deutsch „ist\" sagst."},
    {"type":"error","q":"En mi ciudad hayn dos teatros.","bad":"hayn","answer":"hay","explain":"hay ist eine feste Form ohne Plural: hay un teatro, hay dos teatros."},
    {"type":"error","q":"¿Dónde hay la estación?","bad":"hay","answer":"está","explain":"la estación ist bestimmt. Wo sie ist, fragst du mit está."},
    {"type":"transform","instr":"Verneine den Satz.","q":"Hay un hotel en el pueblo.","answer":"No hay hotel en el pueblo|No hay un hotel en el pueblo|No hay ningún hotel en el pueblo|No hay hoteles en el pueblo|En el pueblo no hay hotel|En el pueblo no hay un hotel|En el pueblo no hay ningún hotel|En el pueblo no hay hoteles","explain":"no steht direkt vor hay. Nach no hay fällt der Artikel meist weg: No hay hotel."},
    {"type":"transform","instr":"Ersetze «un libro» durch «dos libros».","q":"Hay un libro en la mesa.","answer":"Hay dos libros en la mesa|En la mesa hay dos libros","explain":"hay bleibt im Plural unverändert: hay un libro, hay dos libros."},
    {"type":"transform","instr":"Ersetze «un bar» durch «el bar Pepe» und passe das Verb an.","q":"En la plaza hay un bar.","answer":"En la plaza está el bar Pepe|El bar Pepe está en la plaza","explain":"Mit dem bestimmten Artikel (el bar Pepe) kann hay nicht stehen. Du brauchst está."},
    {"type":"translate","q":"Gibt es hier ein Hotel?","answer":"¿Hay un hotel aquí?|¿Hay un hotel por aquí?|¿Aquí hay un hotel?|¿Hay aquí un hotel?|¿Hay algún hotel por aquí?|¿Hay algún hotel aquí?|¿Por aquí hay un hotel?","explain":"es gibt = hay. Du brauchst kein Wort für „es\"."},
    {"type":"translate","q":"Wo ist das Hotel?","answer":"¿Dónde está el hotel?","explain":"das Hotel ist bestimmt (el hotel). Wo es ist, fragst du mit está."},
    {"type":"translate","q":"In der Küche ist ein Tisch.","answer":"En la cocina hay una mesa|Hay una mesa en la cocina","explain":"ein Tisch ist unbestimmt: Auf Spanisch steht hay, obwohl du auf Deutsch „ist\" sagst.","hint":"Küche = la cocina"},
    {"type":"translate","q":"Es gibt kein Wasser.","answer":"No hay agua","explain":"no hay + Nomen ohne Artikel. Für „es\" und „kein\" brauchst du keine eigenen Wörter."},
  ],
},
{
  id: "a1_ser_estar",
  name: "Ser y estar",
  de: "ser oder estar: der Grundunterschied",
  desc: "Soy de Berlín. — Estoy en Madrid.",
  area: "ser-estar",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Das Deutsche hat ein Verb „sein", das Spanische zwei: <b>ser</b> und <b>estar</b>. Du kannst sie nicht frei tauschen. Beide kennst du schon einzeln – jetzt lernst du, wann du welches nimmst.</p>
<h3>Die Formen im Vergleich</h3>
<table>
<thead><tr><th>Person</th><th>ser</th><th>estar</th></tr></thead>
<tbody>
<tr><td>yo</td><td>soy</td><td>estoy</td></tr>
<tr><td>tú</td><td>eres</td><td>estás</td></tr>
<tr><td>él / ella / usted</td><td>es</td><td>está</td></tr>
<tr><td>nosotros / nosotras</td><td>somos</td><td>estamos</td></tr>
<tr><td>vosotros / vosotras</td><td>sois</td><td>estáis</td></tr>
<tr><td>ellos / ellas / ustedes</td><td>son</td><td>están</td></tr>
</tbody>
</table>
<h3>ser: Wer oder was ist jemand? Wie ist er immer?</h3>
<ul>
<li><b>Identität, Name:</b> <span class="es">Soy Paula. Es mi hermano.</span></li>
<li><b>Beruf:</b> <span class="es">Mi madre es profesora.</span></li>
<li><b>Herkunft, Nationalität:</b> <span class="es">Somos de Alemania. Son mexicanos.</span></li>
<li><b>Feste Eigenschaft</b> (Aussehen, Charakter): <span class="es">Luis es alto y simpático.</span></li>
<li><b>Wochentag und Datum:</b> <span class="es">Hoy es lunes.</span></li>
</ul>
<h3>estar: Wo ist jemand? Wie geht es ihm gerade?</h3>
<ul>
<li><b>Ort:</b> <span class="es">Estoy en Madrid. El baño está a la derecha.</span></li>
<li><b>Zustand, Befinden im Moment:</b> <span class="es">Estamos cansados. Ana está enferma.</span></li>
<li><b>bien / mal:</b> <span class="es">Estoy bien.</span></li>
</ul>
<div class="ex">Paula <b>es</b> de Sevilla, pero ahora <b>está</b> en Berlín. — Paula ist aus Sevilla, aber jetzt ist sie in Berlin.</div>
<div class="ex">Luis <b>es</b> camarero. Hoy <b>está</b> muy cansado. — Luis ist Kellner. Heute ist er sehr müde.</div>
<div class="de"><b>Anders als im Deutschen:</b> Weil es im Deutschen nur „sein" gibt, nehmen deutsche Lerner oft für alles <span class="es">ser</span>. Die vier typischen Fehler: <span class="es">Soy en Madrid</span> (richtig: <span class="es"><b>Estoy</b> en Madrid</span>), <span class="es">Soy cansado</span> (richtig: <span class="es"><b>Estoy</b> cansado</span>), <span class="es">Estoy profesora</span> (richtig: <span class="es"><b>Soy</b> profesora</span>) und <span class="es">Estoy de Alemania</span> (richtig: <span class="es"><b>Soy</b> de Alemania</span>).</div>
<h3>Achte auf das Wort nach dem Verb</h3>
<ul>
<li><span class="es"><b>de</b> + Land/Stadt</span> (Herkunft) → <span class="es">ser</span>: <span class="es">Soy de Viena.</span></li>
<li><span class="es"><b>en</b> + Ort</span> → <span class="es">estar</span>: <span class="es">Estoy en Viena.</span></li>
<li><b>Nomen</b> (Beruf, Person) → <span class="es">ser</span>: <span class="es">Es médico. Es mi amiga.</span></li>
<li><span class="es">bien / mal</span> → immer <span class="es">estar</span>: <span class="es">Estamos bien.</span></li>
</ul>
<h3>Stolperfalle: Die Faustregel „dauerhaft oder vorübergehend"</h3>
<p>Oft hörst du: <span class="es">ser</span> = dauerhaft, <span class="es">estar</span> = vorübergehend. Das hilft bei Adjektiven (<span class="es">es tranquilo</span> = er ist ein ruhiger Mensch, <span class="es">está tranquilo</span> = er ist gerade ruhig). Beim <b>Ort</b> stimmt die Regel aber nicht: <span class="es">Madrid <b>está</b> en España</span> – für immer, trotzdem <span class="es">estar</span>.</p>
<div class="tip"><b>Tipp:</b> Frag dich: <b>Was</b> oder <b>wie</b> ist jemand grundsätzlich? → <span class="es">ser</span>. <b>Wo</b> ist er oder <b>wie geht es</b> ihm gerade? → <span class="es">estar</span>.</div>
`,
  items: [
    {"type":"mc","q":"Mi madre ___ profesora.","choices":["es","está","hay"],"correct":0,"explain":"Ein Beruf sagt, was jemand ist. Dafür steht ser: es profesora."},
    {"type":"mc","q":"El hotel ___ en el centro.","choices":["es","está","son"],"correct":1,"explain":"Du sagst, wo das Hotel ist. Ein Ort steht mit estar."},
    {"type":"mc","q":"Hoy ___ muy cansada.","choices":["soy","estoy","es"],"correct":1,"explain":"Müde bist du nur im Moment (hoy). Für das Befinden steht estar: estoy cansada."},
    {"type":"mc","q":"Nosotros ___ de Alemania.","choices":["somos","estamos","son"],"correct":0,"explain":"de + Land nennt die Herkunft. Herkunft steht immer mit ser."},
    {"type":"mc","q":"Mi hermano ___ alto y moreno.","choices":["es","está","estoy"],"correct":0,"explain":"Groß und dunkelhaarig sind feste Eigenschaften einer Person. Dafür steht ser."},
    {"type":"mc","q":"Normalmente Juan es muy tranquilo, pero hoy ___ nervioso.","choices":["es","está","son"],"correct":1,"explain":"Heute ist er ausnahmsweise nervös. Das ist ein Zustand im Moment, also estar."},
    {"type":"bucket","q":"Mit welchem Verb geht der Satz weiter: Juan es … oder Juan está …?","buckets":["Juan es …","Juan está …"],"entries":[["de Colombia",0],["en la oficina",1],["enfermo",1],["médico",0],["bien",1],["mi hermano",0]],"explain":"Herkunft, Beruf und Identität stehen mit ser. Ort, Befinden und bien stehen mit estar."},
    {"type":"bucket","q":"Was drückt der Satz aus?","buckets":["Wer/was/wie jemand ist","Ort","Befinden im Moment"],"entries":[["Soy estudiante.",0],["Estamos en Roma.",1],["Estás muy contenta hoy.",2],["Sois muy inteligentes.",0],["El gato está en el sofá.",1],["Están enfermos.",2]],"explain":"ser beschreibt, wer oder wie jemand grundsätzlich ist. estar nennt den Ort oder das Befinden im Moment."},
    {"type":"fill","q":"Yo ___ de Hamburgo, pero ahora vivo en Madrid. (ser / estar)","answer":"soy","explain":"de Hamburgo nennt die Herkunft. Herkunft steht mit ser: soy."},
    {"type":"fill","q":"¿Dónde ___ (vosotros)? — En la estación. (ser / estar)","answer":"estáis","explain":"Nach dem Ort fragst du mit dónde + estar. vosotros: estáis."},
    {"type":"fill","q":"Mis abuelos ___ muy simpáticos. (ser / estar)","answer":"son","explain":"Nett sein ist eine feste Eigenschaft der Großeltern. Dafür steht ser: son."},
    {"type":"fill","q":"¿___ (tú) bien? — No, estoy enferma. (ser / estar)","answer":"Estás","explain":"bien steht immer mit estar. tú: estás."},
    {"type":"fill","q":"Berlín ___ la capital de Alemania. (ser / estar)","answer":"es","explain":"Du sagst, was Berlin ist (die Hauptstadt). Vor einem Nomen steht ser."},
    {"type":"fill","q":"Berlín ___ en Alemania. (ser / estar)","answer":"está","explain":"Du sagst, wo Berlin liegt. Ein Ort steht mit estar, auch wenn er für immer gilt."},
    {"type":"cloze","q":"Hola, {1} Paula. {2} de Sevilla, pero ahora {3} en Berlín.","answer":["soy","Soy","estoy"],"explain":"Name und Herkunft stehen mit ser (soy). Wo du gerade bist, sagst du mit estar (estoy)."},
    {"type":"cloze","q":"— Hola, Luis, ¿cómo {1}?\n— {2} un poco cansado.\n— ¿Por qué?\n— Porque trabajo mucho: {3} camarero.","answer":["estás","Estoy","soy"],"explain":"Nach dem Befinden fragst du mit estar, und müde ist ein Zustand: estás, estoy. Der Beruf steht mit ser: soy camarero."},
    {"type":"cloze","q":"Mi profesora {1} mexicana. {2} muy simpática, pero hoy no {3} en clase porque {4} enferma.","answer":["es","Es","está","está"],"explain":"Nationalität und Charakter stehen mit ser. Der Ort (en clase) und der Zustand (enferma) stehen mit estar."},
    {"type":"sort","q":"Meine Eltern sind aus Peru, aber sie sind in Spanien.","words":["Mis padres","son","de Perú,","pero","están","en España"],"answer":"Mis padres son de Perú, pero están en España|Mis padres están en España pero son de Perú,","explain":"Herkunft (de Perú) mit ser, Ort (en España) mit estar."},
    {"type":"sort","q":"Wo ist dein Spanischlehrer?","words":["¿Dónde","está","tu","profesor","de","español?"],"answer":"¿Dónde está tu profesor de español?","explain":"Nach dem Ort fragst du mit dónde + estar. Das Verb steht direkt nach dem Fragewort."},
    {"type":"error","q":"Soy en Madrid esta semana.","bad":"Soy","answer":"Estoy","explain":"en Madrid ist ein Ort. Wo du bist, sagst du mit estar: Estoy en Madrid."},
    {"type":"error","q":"Mi padre está ingeniero.","bad":"está","answer":"es","explain":"Ein Beruf steht mit ser: Mi padre es ingeniero."},
    {"type":"error","q":"Estamos de Austria.","bad":"Estamos","answer":"Somos","explain":"de + Land nennt die Herkunft, und die steht mit ser: Somos de Austria."},
    {"type":"transform","instr":"Ersetze «médica» durch «en el hospital» und passe das Verb an.","q":"Lucía es médica.","answer":"Lucía está en el hospital","explain":"Beruf mit ser, Ort mit estar: es médica, aber está en el hospital."},
    {"type":"transform","instr":"Ersetze «en casa» durch «de Italia» und passe das Verb an.","q":"Estamos en casa.","answer":"Somos de Italia|Nosotros somos de Italia|Nosotras somos de Italia","explain":"Ort mit estar, Herkunft mit ser: estamos en casa, aber somos de Italia."},
    {"type":"transform","instr":"Ersetze «simpáticos» durch «cansados» und passe das Verb an.","q":"Los niños son simpáticos.","answer":"Los niños están cansados","explain":"simpático ist eine feste Eigenschaft (ser). cansado ist ein Zustand im Moment (estar)."},
    {"type":"translate","q":"Ich bin Lehrerin.","answer":"Soy profesora|Yo soy profesora|Soy maestra|Yo soy maestra","explain":"Der Beruf steht mit ser und ohne Artikel: Soy profesora."},
    {"type":"translate","q":"Wir sind im Restaurant.","answer":"Estamos en el restaurante|Nosotros estamos en el restaurante|Nosotras estamos en el restaurante","explain":"Wo ihr seid, sagst du mit estar: Estamos en el restaurante."},
    {"type":"translate","q":"Sie ist heute sehr müde.","answer":"Hoy está muy cansada|Está muy cansada hoy|Ella está muy cansada hoy|Hoy ella está muy cansada|Ella hoy está muy cansada|Ella está hoy muy cansada|Está hoy muy cansada","explain":"Müde ist ein Zustand im Moment: estar. Das Adjektiv richtet sich nach ella: cansada."},
    {"type":"translate","q":"Woher seid ihr?","answer":"¿De dónde sois?|¿De dónde sois vosotros?|¿De dónde sois vosotras?|¿Vosotros de dónde sois?|¿Vosotras de dónde sois?","explain":"Nach der Herkunft fragst du mit de dónde + ser. ihr = vosotros: sois."},
  ],
},
{
  id: "a1_tener",
  name: "El verbo tener",
  de: "tener (haben) und Ausdrücke mit tener",
  desc: "Tengo 20 años. Tengo hambre, sed, frío, prisa …",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p><b>tener</b> bedeutet „haben". Du brauchst es für Besitz und Familie – und für viele feste Ausdrücke, bei denen das Deutsche „sein" benutzt: dein Alter, Hunger, Durst, Kälte, Müdigkeit.</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Person</th><th>tener</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>tengo</b></td></tr>
<tr><td>tú</td><td><b>tienes</b></td></tr>
<tr><td>él / ella / usted</td><td><b>tiene</b></td></tr>
<tr><td>nosotros / nosotras</td><td>tenemos</td></tr>
<tr><td>vosotros / vosotras</td><td>tenéis</td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>tienen</b></td></tr>
</tbody>
</table>
<p>Die yo-Form hat ein <b>g</b>: <span class="es">tengo</span>. Bei <span class="es">tú, él, ellos</span> wird aus e ein <b>ie</b>: <span class="es">tienes, tiene, tienen</span>. Nur <span class="es">tenemos</span> und <span class="es">tenéis</span> sind regelmäßig.</p>
<h3>Besitz und Familie</h3>
<div class="ex">Tengo un perro y dos gatos. — Ich habe einen Hund und zwei Katzen.</div>
<div class="ex">¿Tienes hermanos? — No, no tengo hermanos. — Hast du Geschwister? — Nein, ich habe keine Geschwister.</div>
<h3>Das Alter</h3>
<div class="ex">¿Cuántos años tienes? — Tengo veinte años. — Wie alt bist du? — Ich bin zwanzig Jahre alt.</div>
<h3>Feste Ausdrücke mit tener</h3>
<table>
<thead><tr><th>Spanisch</th><th>Deutsch</th></tr></thead>
<tbody>
<tr><td>tener hambre / sed</td><td>Hunger / Durst haben</td></tr>
<tr><td>tener frío / calor</td><td>mir ist kalt / warm</td></tr>
<tr><td>tener sueño</td><td>müde, schläfrig sein</td></tr>
<tr><td>tener prisa</td><td>es eilig haben</td></tr>
<tr><td>tener miedo (de)</td><td>Angst haben (vor)</td></tr>
<tr><td>tener razón</td><td>recht haben</td></tr>
<tr><td>tener ganas de + Infinitiv</td><td>Lust haben, etwas zu tun</td></tr>
</tbody>
</table>
<p>Zwischen <span class="es">tener</span> und dem Nomen steht <b>kein Artikel</b>: <span class="es">Tengo hambre</span>, nicht <span class="es">Tengo la hambre</span>.</p>
<div class="ex">¿Tienes frío? — Sí, tengo mucho frío. — Ist dir kalt? — Ja, mir ist sehr kalt.</div>
<div class="ex">Mi hijo tiene miedo de los perros. — Mein Sohn hat Angst vor Hunden.</div>
<div class="ex">Tengo ganas de bailar. — Ich habe Lust zu tanzen.</div>
<p>Nach <span class="es">tener ganas de</span> steht das Verb im Infinitiv. Das <span class="es">de</span> darf nicht fehlen.</p>
<div class="de"><b>Anders als im Deutschen:</b> Du sagst „Ich <b>bin</b> 20 Jahre alt" – auf Spanisch <b>hast</b> du Jahre: <span class="es"><b>Tengo</b> 20 años</span>, nie <span class="es">Soy 20 años</span>. Genauso: „Mir ist kalt" = <span class="es"><b>Tengo</b> frío</span> (nicht <span class="es">Estoy frío</span>), „Ich bin müde und will schlafen" = <span class="es"><b>Tengo</b> sueño</span>, „Ich habe es eilig" = <span class="es"><b>Tengo</b> prisa</span>.</div>
<h3>Stolperfalle: sehr = mucho / mucha</h3>
<p><span class="es">hambre, sed, frío …</span> sind Nomen. Deshalb steht davor <span class="es">mucho</span> oder <span class="es">mucha</span>, nicht <span class="es">muy</span>:</p>
<ul>
<li><span class="es">much<b>o</b> frío, calor, sueño, miedo</span> (maskulin)</li>
<li><span class="es">much<b>a</b> hambre, sed, prisa</span> (feminin)</li>
</ul>
<div class="tip"><b>Tipp:</b> Sagst du nur allgemein, dass du etwas hast oder nicht hast, fällt der Artikel oft weg: <span class="es">No tengo coche.</span> <span class="es">¿Tienes móvil?</span></div>
`,
  items: [
    {"type":"mc","q":"Yo ___ dos hermanos.","choices":["tengo","tiene","tienes","teno"],"correct":0,"explain":"Die yo-Form von tener ist unregelmäßig und hat ein g: tengo."},
    {"type":"mc","q":"¿Cuántos años ___ tu hija?","choices":["es","tiene","está","tienes"],"correct":1,"explain":"Das Alter steht mit tener, nicht mit ser. tu hija = 3. Person Singular: tiene."},
    {"type":"mc","q":"Tengo ___ hambre.","choices":["muy","mucha","mucho"],"correct":1,"explain":"hambre ist ein feminines Nomen. Vor einem Nomen steht mucho/mucha, nicht muy: mucha hambre."},
    {"type":"mc","q":"Wie sagst du auf Spanisch: Mir ist kalt?","choices":["Estoy frío.","Tengo frío.","Soy frío.","Me es frío."],"correct":1,"explain":"Auf Spanisch „hast\" du Kälte: tener frío. Mit ser oder estar bedeutet der Satz etwas anderes."},
    {"type":"mc","q":"¿Vosotros ___ coche?","choices":["tenéis","tienen","tenemos","tienéis"],"correct":0,"explain":"Zu vosotros gehört tenéis. Hier bleibt das e, es gibt kein ie."},
    {"type":"mc","q":"Es muy tarde y los niños ___. Necesitan dormir.","choices":["tienen sueño","tienen sed","tienen razón","tienen calor"],"correct":0,"explain":"Wer spät abends schlafen muss, ist schläfrig: tener sueño."},
    {"type":"pairs","q":"Was bedeuten die Ausdrücke?","pairs":[["tener hambre","Hunger haben"],["tener sed","Durst haben"],["tener prisa","es eilig haben"],["tener razón","recht haben"],["tener miedo","Angst haben"]],"explain":"Alle diese Ausdrücke bestehen aus tener + Nomen ohne Artikel."},
    {"type":"bucket","q":"Mit welchem Verb sagst du das auf Spanisch?","buckets":["tener","ser","estar"],"entries":[["30 años",0],["cansado",2],["sueño",0],["alemán",1],["calor",0],["en casa",2]],"explain":"Alter, sueño und calor stehen mit tener. Die Nationalität steht mit ser, der Ort und cansado mit estar."},
    {"type":"fill","q":"Nosotros ___ (tener) una casa en el campo.","answer":"tenemos","explain":"Die nosotros-Form ist regelmäßig: tenemos."},
    {"type":"fill","q":"¿___ (tener, tú) hambre? — Sí, mucha.","answer":"Tienes","explain":"Bei tú wird e zu ie: tienes."},
    {"type":"fill","q":"Mis vecinos ___ (tener) tres gatos.","answer":"tienen","explain":"mis vecinos = ellos. Auch hier wird e zu ie: tienen."},
    {"type":"fill","q":"Bebo mucha agua porque tengo ___.","answer":"sed","explain":"Wer Wasser trinkt, hat Durst: tener sed."},
    {"type":"fill","q":"No tengo tiempo ahora. El tren sale en cinco minutos y tengo mucha ___.","answer":"prisa","explain":"Der Zug fährt gleich: Du hast es eilig. Das heißt tener prisa."},
    {"type":"fill","q":"Sí, es verdad. Tú tienes ___.","answer":"razón","explain":"recht haben = tener razón, mit Akzent auf dem o."},
    {"type":"cloze","q":"— ¿Cuántos años {1}, Pablo?\n— {2} veinte años. ¿Y tu hermana?\n— Ella {3} veintidós.","answer":["tienes","Tengo","tiene"],"explain":"Das Alter steht immer mit tener: tú tienes, yo tengo, ella tiene."},
    {"type":"cloze","q":"— Chicos, ¿{1} hambre?\n— No, pero {2} mucha sed.\n— Un momento, yo {3} agua aquí.","answer":["tenéis","tenemos","tengo"],"explain":"Du sprichst mehrere Personen an: vosotros tenéis. Sie antworten mit nosotros: tenemos. yo: tengo."},
    {"type":"cloze","q":"En invierno llevo abrigo porque tengo {1}. En verano abro todas las ventanas porque tengo {2}. Y cuando hay una araña en mi habitación, tengo {3}.","answer":["frío","calor","miedo"],"explain":"Im Winter ist dir kalt (tener frío), im Sommer warm (tener calor), und vor einer Spinne hast du Angst (tener miedo)."},
    {"type":"sort","q":"Meine Schwester ist fünfzehn Jahre alt.","words":["Mi","hermana","tiene","quince","años"],"answer":"Mi hermana tiene quince años","explain":"Alter = tener + Zahl + años."},
    {"type":"sort","q":"Heute habe ich keine Lust zu arbeiten.","words":["Hoy","no","tengo","ganas de","trabajar"],"answer":"Hoy no tengo ganas de trabajar|No tengo ganas de trabajar hoy","explain":"tener ganas de + Infinitiv. no steht direkt vor dem Verb."},
    {"type":"error","q":"Soy veinte años.","bad":"Soy","answer":"Tengo","explain":"Im Spanischen „hat\" man Jahre: Tengo veinte años. Mit ser geht das nicht."},
    {"type":"error","q":"Tengo muy hambre.","bad":"muy","answer":"mucha","explain":"hambre ist ein Nomen, deshalb mucha statt muy: Tengo mucha hambre."},
    {"type":"error","q":"Los niños tenen sed.","bad":"tenen","answer":"tienen","explain":"In der 3. Person Plural wird e zu ie: tienen."},
    {"type":"transform","instr":"Setze den Satz in die 3. Person Plural (ellos).","q":"Tengo miedo de los perros.","answer":"Tienen miedo de los perros|Ellos tienen miedo de los perros|Ellas tienen miedo de los perros","explain":"yo tengo → ellos tienen. Der Rest bleibt gleich."},
    {"type":"transform","instr":"Verneine den Satz.","q":"Tenemos prisa.","answer":"No tenemos prisa|Nosotros no tenemos prisa|Nosotras no tenemos prisa","explain":"no steht direkt vor dem Verb: no tenemos."},
    {"type":"transform","instr":"Bilde die passende Frage zu dieser Antwort (tú-Form).","q":"Tengo treinta años.","answer":"¿Cuántos años tienes?|¿Cuántos años tienes tú?|¿Tú cuántos años tienes?","explain":"Nach dem Alter fragst du mit cuántos años + tener: Wie viele Jahre hast du?"},
    {"type":"translate","q":"Ich bin 25 Jahre alt.","answer":"Tengo 25 años|Tengo veinticinco años|Yo tengo 25 años|Yo tengo veinticinco años","explain":"Das Alter steht mit tener: Tengo 25 años. Soy 25 años ist falsch."},
    {"type":"translate","q":"Hast du Durst?","answer":"¿Tienes sed?|¿Tú tienes sed?|¿Tienes sed tú?","explain":"Durst haben = tener sed, ohne Artikel. tú: tienes."},
    {"type":"translate","q":"Wir haben keine Lust zu kochen.","answer":"No tenemos ganas de cocinar|Nosotros no tenemos ganas de cocinar|Nosotras no tenemos ganas de cocinar","explain":"Lust haben zu = tener ganas de + Infinitiv. Das de darf nicht fehlen.","hint":"kochen = cocinar"},
    {"type":"translate","q":"Mir ist sehr warm.","answer":"Tengo mucho calor|Yo tengo mucho calor","explain":"mir ist warm = tener calor. calor ist ein maskulines Nomen, deshalb mucho und nicht muy."},
  ],
},
{
  id: "a1_ir",
  name: "Ir y venir",
  de: "gehen/fahren (ir) und kommen (venir)",
  desc: "Voy al cine. Vengo del trabajo. Voy en tren, a pie.",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <b>ir</b> sagst du, wohin du gehst oder fährst. Mit <b>venir</b> sagst du, woher du kommst oder dass jemand zu dir kommt. Beide Verben sind unregelmäßig und gehören zu den häufigsten überhaupt.</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Person</th><th>ir</th><th>venir</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>voy</b></td><td><b>vengo</b></td></tr>
<tr><td>tú</td><td><b>vas</b></td><td><b>vienes</b></td></tr>
<tr><td>él / ella / usted</td><td><b>va</b></td><td><b>viene</b></td></tr>
<tr><td>nosotros / nosotras</td><td><b>vamos</b></td><td>venimos</td></tr>
<tr><td>vosotros / vosotras</td><td><b>vais</b></td><td>venís</td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>van</b></td><td><b>vienen</b></td></tr>
</tbody>
</table>
<p><span class="es">ir</span> ist komplett unregelmäßig. <span class="es">venir</span> funktioniert wie <span class="es">tener</span>: <span class="es">vengo</span> mit g, dann <span class="es">vienes, viene, vienen</span> mit ie.</p>
<h3>ir a + Ort: wohin?</h3>
<p>Das Ziel steht immer mit <b>a</b>. Achtung: <span class="es">a + el</span> wird zu <b>al</b>.</p>
<div class="ex">Voy <b>a</b> Madrid. · Voy <b>a la</b> playa. · Voy <b>al</b> cine. — Ich fahre nach Madrid. · Ich gehe an den Strand. · Ich gehe ins Kino.</div>
<p>Ohne Artikel: <span class="es">Voy <b>a casa</b>.</span> (Ich gehe nach Hause.) Die Frage heißt <span class="es">¿Adónde vas?</span> Zwei feste Wendungen mit <span class="es">de</span>: <span class="es">ir de compras</span> (einkaufen gehen) und <span class="es">ir de vacaciones</span> (in den Urlaub fahren).</p>
<h3>venir de + Ort: woher?</h3>
<p>Der Ausgangspunkt steht mit <b>de</b>. Auch hier: <span class="es">de + el</span> wird zu <b>del</b>.</p>
<div class="ex">Vengo <b>de la</b> oficina. · Vengo <b>del</b> gimnasio. — Ich komme aus dem Büro. · Ich komme aus dem Fitnessstudio.</div>
<h3>en + Verkehrsmittel</h3>
<p>Das Verkehrsmittel steht mit <b>en</b> und <b>ohne Artikel</b>: <span class="es">en tren, en coche, en autobús, en metro, en avión, en bicicleta</span>. Eine Ausnahme: <span class="es"><b>a pie</b></span> (zu Fuß).</p>
<div class="ex">Voy al trabajo en metro, pero mi hermana va a pie. — Ich fahre mit der U-Bahn zur Arbeit, aber meine Schwester geht zu Fuß.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche wechselt die Präposition: <b>nach</b> Madrid, <b>in</b> die Schule, <b>an</b> den Strand, <b>zum</b> Arzt. Im Spanischen steht nach <span class="es">ir</span> immer <b>a</b>: <span class="es">a Madrid, a la escuela, a la playa, al médico</span> – nie <span class="es">en</span>. Und „<b>mit dem</b> Zug" heißt <span class="es"><b>en</b> tren</span>, nicht <span class="es">con el tren</span>.</div>
<h3>Stolperfalle: ir oder venir?</h3>
<ul>
<li><span class="es">venir</span> = eine Bewegung <b>zu dem Ort, an dem der Sprecher ist</b>: <span class="es">¿Vienes a mi casa?</span> (Ich bin zu Hause.)</li>
<li><span class="es">ir</span> = eine Bewegung zu <b>jedem anderen Ort</b>: <span class="es">Voy a tu casa.</span></li>
</ul>
<p>Im Deutschen sagst du am Telefon „Ja, ich <b>komme</b>". Auf Spanisch gehst du vom eigenen Standort weg, also: <span class="es">Sí, <b>voy</b>.</span></p>
<div class="tip"><b>Tipp:</b> <span class="es">ir</span> bedeutet gehen und fahren. Spanisch unterscheidet das nicht – das Verkehrsmittel zeigt, was gemeint ist.</div>
`,
  items: [
    {"type":"mc","q":"Yo ___ al trabajo en metro.","choices":["voy","vas","va","vo"],"correct":0,"explain":"Die yo-Form von ir heißt voy."},
    {"type":"mc","q":"Los sábados vamos ___ cine.","choices":["a el","al","en el","a la"],"correct":1,"explain":"Das Ziel steht mit a. cine ist maskulin: a + el verschmilzt zu al."},
    {"type":"mc","q":"Voy a la oficina ___ autobús.","choices":["con","en","a","por"],"correct":1,"explain":"Verkehrsmittel stehen mit en und ohne Artikel: en autobús."},
    {"type":"mc","q":"Mi casa está cerca: voy al colegio ___ pie.","choices":["en","a","de","con"],"correct":1,"explain":"zu Fuß ist die Ausnahme: a pie. Alle Verkehrsmittel stehen mit en."},
    {"type":"mc","q":"¿De dónde ___? — Vengo del gimnasio.","choices":["vas","vienes","venes"],"correct":1,"explain":"Nach dem Ausgangspunkt (de dónde) fragst du mit venir. Bei tú wird e zu ie: vienes."},
    {"type":"mc","q":"Eine Freundin ruft dich von ihrer Party aus an: ¿Vienes a mi fiesta? Was antwortest du?","choices":["Sí, vengo.","Sí, voy.","Sí, vas."],"correct":1,"explain":"Du gehst von deinem Standort weg zu einem anderen Ort. Dafür steht ir: Sí, voy. Auf Deutsch sagst du hier „ich komme\"."},
    {"type":"bucket","q":"Was fehlt: al, a la oder nur a?","buckets":["al","a la","a"],"entries":[["Voy ___ supermercado.",0],["Voy ___ playa.",1],["Voy ___ casa.",2],["Voy ___ banco.",0],["Voy ___ universidad.",1],["Voy ___ Barcelona.",2]],"explain":"Maskulines Nomen: al (a + el). Feminines Nomen: a la. Städte und a casa stehen ohne Artikel."},
    {"type":"pairs","q":"Welche Form gehört zu welcher Person?","pairs":[["yo (ir)","voy"],["tú (venir)","vienes"],["nosotros (ir)","vamos"],["ellos (venir)","vienen"],["vosotros (ir)","vais"]],"explain":"ir: voy, vas, va, vamos, vais, van. venir: vengo, vienes, viene, venimos, venís, vienen."},
    {"type":"fill","q":"¿Adónde ___ (ir, vosotros) de vacaciones?","answer":"vais","explain":"Zu vosotros gehört vais, ohne Akzent."},
    {"type":"fill","q":"Mis hijos ___ (ir) a la escuela en bicicleta.","answer":"van","explain":"mis hijos = ellos: van."},
    {"type":"fill","q":"Yo ___ (venir) de la biblioteca.","answer":"vengo","explain":"Die yo-Form von venir hat ein g: vengo."},
    {"type":"fill","q":"¿___ (venir, tú) con nosotros al concierto?","answer":"Vienes","explain":"Bei tú wird e zu ie: vienes."},
    {"type":"fill","q":"Ana y yo vamos a Sevilla ___ tren.","answer":"en","explain":"Verkehrsmittel stehen mit en und ohne Artikel: en tren. Nicht con el tren."},
    {"type":"fill","q":"¿De dónde vienes? — Vengo ___ mercado.","answer":"del","explain":"Der Ausgangspunkt steht mit de. mercado ist maskulin: de + el verschmilzt zu del."},
    {"type":"cloze","q":"— ¿Adónde {1}, Carmen?\n— {2} a la piscina con Laura.\n— ¿Y cómo {3} (vosotras)?\n— En bici.","answer":["vas","Voy","vais"],"explain":"Wohin jemand geht, sagst du mit ir: tú vas, yo voy, vosotras vais."},
    {"type":"cloze","q":"Todos los días voy {1} trabajo {2} coche, pero mi mujer va {3} pie.","answer":["al","en","a"],"explain":"Ziel: a + el trabajo = al trabajo. Verkehrsmittel: en coche. Zu Fuß: a pie."},
    {"type":"cloze","q":"— Hola, Luis, ¿de dónde {1}?\n— {2} del gimnasio. Ahora {3} a casa.","answer":["vienes","Vengo","voy"],"explain":"Woher: venir de (vienes, vengo). Wohin: ir a (voy a casa)."},
    {"type":"sort","q":"Mein Vater fährt mit der U-Bahn zur Arbeit.","words":["Mi padre","va","al trabajo","en metro"],"answer":"Mi padre va al trabajo en metro|Mi padre va en metro al trabajo","explain":"ir + a + Ziel (al trabajo) + en + Verkehrsmittel (en metro)."},
    {"type":"sort","q":"Kommst du zu Martas Party?","words":["¿Vienes","a","la","fiesta","de","Marta?"],"answer":"¿Vienes a la fiesta de Marta?","explain":"Die Frage beginnt mit dem Verb. Das Ziel steht mit a: a la fiesta."},
    {"type":"error","q":"Vamos en la playa.","bad":"en","answer":"a","explain":"Das Ziel einer Bewegung steht immer mit a: Vamos a la playa. en la playa bedeutet am Strand (Ort)."},
    {"type":"error","q":"Voy al trabajo con tren.","bad":"con","answer":"en","explain":"Verkehrsmittel stehen mit en: en tren. con ist eine wörtliche Übersetzung von „mit\"."},
    {"type":"error","q":"Marta y yo van al mercado.","bad":"van","answer":"vamos","explain":"Marta y yo = nosotros, also vamos."},
    {"type":"transform","instr":"Setze den Satz in die nosotros-Form.","q":"Voy al cine.","answer":"Vamos al cine|Nosotros vamos al cine|Nosotras vamos al cine","explain":"yo voy → nosotros vamos."},
    {"type":"transform","instr":"Ersetze «la farmacia» durch «el mercado».","q":"Vengo de la farmacia.","answer":"Vengo del mercado|Yo vengo del mercado","explain":"de + el verschmilzt zu del: Vengo del mercado."},
    {"type":"transform","instr":"Bilde die passende Frage zu dieser Antwort (tú-Form).","q":"Voy a la biblioteca.","answer":"¿Adónde vas?|¿A dónde vas?|¿Dónde vas?|¿Adónde vas tú?|¿A dónde vas tú?|¿Tú adónde vas?","explain":"Nach dem Ziel fragst du mit adónde (wohin) + ir. tú: vas."},
    {"type":"translate","q":"Ich gehe nach Hause.","answer":"Voy a casa|Yo voy a casa|Me voy a casa","explain":"nach Hause = a casa, ohne Artikel. ich gehe = voy."},
    {"type":"translate","q":"Wir fahren mit dem Zug nach Madrid.","answer":"Vamos a Madrid en tren|Vamos en tren a Madrid|Nosotros vamos a Madrid en tren|Nosotros vamos en tren a Madrid|Nosotras vamos a Madrid en tren|Nosotras vamos en tren a Madrid","explain":"nach + Stadt = a. mit dem Zug = en tren, ohne Artikel."},
    {"type":"translate","q":"Kommst du aus dem Büro?","answer":"¿Vienes de la oficina?|¿Tú vienes de la oficina?|¿Vienes tú de la oficina?|¿Vienes del despacho?","explain":"Woher jemand kommt, sagst du mit venir de. tú: vienes.","hint":"Büro = la oficina"},
    {"type":"translate","q":"Sie gehen zu Fuß zur Schule.","answer":"Van a la escuela a pie|Van a pie a la escuela|Van al colegio a pie|Van a pie al colegio|Ellos van a la escuela a pie|Ellos van a pie a la escuela|Ellos van al colegio a pie|Ellos van a pie al colegio|Ellas van a la escuela a pie|Ellas van a pie a la escuela|Ellas van al colegio a pie|Ellas van a pie al colegio|Van andando a la escuela|Van andando al colegio|Van a la escuela andando|Van al colegio andando","explain":"zur Schule = a la escuela oder al colegio (Ziel mit a). zu Fuß = a pie.","hint":"Schule = la escuela / el colegio"},
  ],
},
{
  id: "a1_irregulares",
  name: "Verbos irregulares en presente",
  de: "Häufige unregelmäßige Verben im Presente",
  desc: "hago, salgo, pongo, sé, veo, doy · quiero, puedo",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Gerade die Verben, die du jeden Tag brauchst, sind oft unregelmäßig: machen, rausgehen, wissen, sehen, wollen, können. Die gute Nachricht: Es gibt nur zwei einfache Muster.</p>
<h3>Muster 1: Nur die yo-Form ist unregelmäßig</h3>
<table>
<thead><tr><th>Verb</th><th>Deutsch</th><th>yo</th><th>tú, él … (regelmäßig)</th></tr></thead>
<tbody>
<tr><td>hacer</td><td>machen</td><td><b>hago</b></td><td>haces, hace, hacemos, hacéis, hacen</td></tr>
<tr><td>salir</td><td>hinausgehen, ausgehen</td><td><b>salgo</b></td><td>sales, sale, salimos, salís, salen</td></tr>
<tr><td>poner</td><td>stellen, legen</td><td><b>pongo</b></td><td>pones, pone, ponemos, ponéis, ponen</td></tr>
<tr><td>saber</td><td>wissen, können</td><td><b>sé</b></td><td>sabes, sabe, sabemos, sabéis, saben</td></tr>
<tr><td>ver</td><td>sehen</td><td><b>veo</b></td><td>ves, ve, vemos, veis, ven</td></tr>
<tr><td>dar</td><td>geben</td><td><b>doy</b></td><td>das, da, damos, dais, dan</td></tr>
</tbody>
</table>
<div class="ex">Los sábados <b>salgo</b> con mis amigos. — Samstags gehe ich mit meinen Freunden aus.</div>
<div class="ex">No <b>sé</b> dónde vive Marta. — Ich weiß nicht, wo Marta wohnt.</div>
<h3>Muster 2: Der Stammvokal wechselt</h3>
<p>Bei <b>querer</b> (wollen) wird <b>e</b> zu <b>ie</b>, bei <b>poder</b> (können) wird <b>o</b> zu <b>ue</b> – aber <b>nicht</b> bei <span class="es">nosotros</span> und <span class="es">vosotros</span>.</p>
<table>
<thead><tr><th>Person</th><th>querer (e → ie)</th><th>poder (o → ue)</th></tr></thead>
<tbody>
<tr><td>yo</td><td>qu<b>ie</b>ro</td><td>p<b>ue</b>do</td></tr>
<tr><td>tú</td><td>qu<b>ie</b>res</td><td>p<b>ue</b>des</td></tr>
<tr><td>él / ella / usted</td><td>qu<b>ie</b>re</td><td>p<b>ue</b>de</td></tr>
<tr><td>nosotros / nosotras</td><td>queremos</td><td>podemos</td></tr>
<tr><td>vosotros / vosotras</td><td>queréis</td><td>podéis</td></tr>
<tr><td>ellos / ellas / ustedes</td><td>qu<b>ie</b>ren</td><td>p<b>ue</b>den</td></tr>
</tbody>
</table>
<p>Nach <span class="es">querer</span> und <span class="es">poder</span> steht direkt der <b>Infinitiv</b>:</p>
<div class="ex">Quiero comer paella. · ¿Puedes venir mañana? — Ich will Paella essen. · Kannst du morgen kommen?</div>
<div class="de"><b>Anders als im Deutschen:</b> Für „können" hat das Spanische zwei Verben. <span class="es"><b>saber</b> + Infinitiv</span> = etwas gelernt haben: <span class="es">Sé nadar.</span> (Ich kann schwimmen.) <span class="es"><b>poder</b> + Infinitiv</span> = es ist möglich oder erlaubt: <span class="es">Hoy no puedo nadar.</span> (Heute kann ich nicht schwimmen – keine Zeit, krank …) Außerdem steht der Infinitiv im Spanischen direkt hinter dem ersten Verb, nicht am Satzende: <span class="es">Quiero <b>comer</b> paella</span> – „Ich will Paella <b>essen</b>".</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">sé</span> (ich weiß) trägt einen Akzent.</li>
<li><span class="es">veis</span> und <span class="es">dais</span> haben keinen Akzent.</li>
<li>Kein Vokalwechsel bei nosotros/vosotros: <span class="es">podemos</span>, nicht <span class="es">puedemos</span>.</li>
<li>Sport machen = <span class="es">hacer deporte</span>; aus dem Haus gehen = <span class="es">salir <b>de</b> casa</span>.</li>
<li>Nützliche Wendungen: <span class="es">poner la mesa</span> (den Tisch decken), <span class="es">ver la tele</span> (fernsehen), <span class="es">dar un paseo</span> (einen Spaziergang machen).</li>
</ul>
<div class="tip"><b>Tipp:</b> Lerne die sechs yo-Formen als Reihe: <span class="es">hago, salgo, pongo, sé, veo, doy</span>.</div>
`,
  items: [
    {"type":"mc","q":"Yo ___ los deberes por la tarde.","choices":["hago","haco","hace","hazo"],"correct":0,"explain":"Die yo-Form von hacer ist unregelmäßig: hago."},
    {"type":"mc","q":"Yo no ___ dónde vive Marta.","choices":["sabo","sé","sabe"],"correct":1,"explain":"Die yo-Form von saber ist sehr kurz und trägt einen Akzent: sé."},
    {"type":"mc","q":"Laura, ¿___ un café?","choices":["quieres","queres","quieren","quiero"],"correct":0,"explain":"Du sprichst Laura mit tú an. Bei querer wird e zu ie: quieres."},
    {"type":"mc","q":"Nosotros no ___ ir a la fiesta.","choices":["puedemos","podemos","pueden","podéis"],"correct":1,"explain":"Bei nosotros gibt es keinen Vokalwechsel: podemos."},
    {"type":"mc","q":"Du hast als Kind schwimmen gelernt. Wie sagst du: Ich kann schwimmen?","choices":["Sé nadar.","Puedo nadar.","Sabo nadar."],"correct":0,"explain":"Etwas gelernt haben und deshalb können = saber + Infinitiv. poder heißt: Es ist gerade möglich oder erlaubt."},
    {"type":"mc","q":"Los niños ___ jugar en el parque.","choices":["quieren","queren","quieremos","queréis"],"correct":0,"explain":"los niños = ellos. Hier wird e zu ie: quieren."},
    {"type":"pairs","q":"Welche yo-Form gehört zu welchem Verb?","pairs":[["hacer","hago"],["salir","salgo"],["poner","pongo"],["ver","veo"],["dar","doy"]],"explain":"Bei diesen Verben ist nur die yo-Form unregelmäßig: hago, salgo, pongo (mit g), veo, doy."},
    {"type":"bucket","q":"Wechselt bei dieser Person der Stammvokal (ie / ue)?","buckets":["mit Wechsel","ohne Wechsel"],"entries":[["yo (querer)",0],["nosotros (querer)",1],["tú (poder)",0],["vosotros (poder)",1],["ellos (poder)",0],["vosotras (querer)",1]],"explain":"Der Vokal wechselt bei yo, tú, él und ellos. Bei nosotros und vosotros bleibt der Stamm wie im Infinitiv."},
    {"type":"fill","q":"Yo ___ (salir) de casa muy temprano.","answer":"salgo","explain":"Die yo-Form von salir hat ein g: salgo."},
    {"type":"fill","q":"¿Dónde ___ (poner, yo) las llaves?","answer":"pongo","explain":"Die yo-Form von poner hat ein g: pongo."},
    {"type":"fill","q":"Los fines de semana yo ___ (ver) películas con mis amigos.","answer":"veo","explain":"Die yo-Form von ver behält das e: veo."},
    {"type":"fill","q":"¿___ (poder, vosotros) ayudar a Marta?","answer":"Podéis","explain":"Bei vosotros gibt es keinen Vokalwechsel: podéis."},
    {"type":"fill","q":"Mi hermana ___ (querer) estudiar medicina.","answer":"quiere","explain":"3. Person Singular mit Vokalwechsel e → ie: quiere."},
    {"type":"fill","q":"Soy profesor: yo ___ (dar) clases de alemán.","answer":"doy","explain":"Die yo-Form von dar endet auf -oy, wie soy, estoy und voy: doy."},
    {"type":"cloze","q":"— ¿Qué {1} (hacer, tú) los domingos?\n— Yo {2} (hacer) deporte y después {3} (salir) con mis amigos.","answer":["haces","hago","salgo"],"explain":"Die tú-Form ist regelmäßig (haces). Nur die yo-Formen sind unregelmäßig: hago, salgo."},
    {"type":"cloze","q":"— ¿{1} (querer, vosotros) ir al cine?\n— Sí, pero hoy no {2} (poder, nosotros). Yo {3} (querer) ir mañana.","answer":["Queréis","podemos","quiero"],"explain":"Bei vosotros und nosotros bleibt der Stamm (queréis, podemos). Bei yo wechselt der Vokal: quiero."},
    {"type":"cloze","q":"— ¿{1} (saber, tú) dónde está mi móvil?\n— No, no {2} (saber, yo). Yo no {3} (ver) nada aquí.","answer":["Sabes","sé","veo"],"explain":"saber ist nur bei yo unregelmäßig: sabes, aber sé. Die yo-Form von ver ist veo."},
    {"type":"sort","q":"Heute kann ich nicht an den Strand gehen.","words":["Hoy","no puedo","ir","a la playa"],"answer":"Hoy no puedo ir a la playa|No puedo ir a la playa hoy|No puedo ir hoy a la playa","explain":"Der Infinitiv (ir) steht direkt hinter poder, nicht am Satzende wie im Deutschen."},
    {"type":"sort","q":"Willst du in einem mexikanischen Restaurant essen?","words":["¿Quieres","comer","en","un","restaurante","mexicano?"],"answer":"¿Quieres comer en un restaurante mexicano?","explain":"querer + Infinitiv direkt dahinter: quieres comer. Das Adjektiv steht nach dem Nomen."},
    {"type":"error","q":"Yo hace la comida todos los días.","bad":"hace","answer":"hago","explain":"hace ist die Form für él/ella. Die yo-Form heißt hago."},
    {"type":"error","q":"Mi hermano quere un perro.","bad":"quere","answer":"quiere","explain":"In der 3. Person Singular wird e zu ie: quiere."},
    {"type":"error","q":"Nosotros puedemos trabajar mañana.","bad":"puedemos","answer":"podemos","explain":"Bei nosotros gibt es keinen Vokalwechsel: podemos."},
    {"type":"transform","instr":"Setze den Satz in die yo-Form.","q":"Pedro hace la cena y pone la mesa.","answer":"Hago la cena y pongo la mesa|Yo hago la cena y pongo la mesa","explain":"Beide Verben haben eine unregelmäßige yo-Form mit g: hago, pongo."},
    {"type":"transform","instr":"Setze den Satz in die nosotros-Form.","q":"Quiero aprender español.","answer":"Queremos aprender español|Nosotros queremos aprender español|Nosotras queremos aprender español","explain":"Bei nosotros bleibt das e: queremos. Der Infinitiv aprender ändert sich nicht."},
    {"type":"transform","instr":"Setze den Satz in die 3. Person Singular (ella).","q":"No podemos salir esta noche.","answer":"No puede salir esta noche|Ella no puede salir esta noche","explain":"In der 3. Person Singular wird o zu ue: puede."},
    {"type":"translate","q":"Ich mache viel Sport.","answer":"Hago mucho deporte|Yo hago mucho deporte","explain":"Sport machen = hacer deporte. Die yo-Form von hacer ist hago.","hint":"Sport = el deporte"},
    {"type":"translate","q":"Ich will Paella essen.","answer":"Quiero comer paella|Yo quiero comer paella|Quiero comer una paella|Yo quiero comer una paella","explain":"querer + Infinitiv direkt dahinter: quiero comer. Im Deutschen steht „essen\" am Satzende, im Spanischen nicht."},
    {"type":"translate","q":"Kannst du morgen kommen?","answer":"¿Puedes venir mañana?|¿Tú puedes venir mañana?|¿Mañana puedes venir?|¿Puedes venir tú mañana?|¿Puedes tú venir mañana?","explain":"Es geht darum, ob es möglich ist: poder. tú: puedes, danach der Infinitiv venir."},
    {"type":"translate","q":"Ich kann nicht kochen (ich habe es nie gelernt).","answer":"No sé cocinar|Yo no sé cocinar","explain":"Etwas nicht gelernt haben = no saber + Infinitiv. No puedo cocinar würde heißen: Es geht gerade nicht.","hint":"Übersetze nur den Satz vor der Klammer. kochen = cocinar"},
  ],
},
]);
