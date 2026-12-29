/* A1 — Teil 1: Aussprache, Substantive, Artikel, Pronomen, ser, Presente (regelmäßig), Verneinung. */
AK.add('A1', [
{
  id: "a1_alfabeto",
  name: "Pronunciación y acentos",
  de: "Aussprache, Betonung & Akzent",
  desc: "c, z, g, j, ll, ñ, h, qu — und wann ein Akzent steht",
  area: "ortografia",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Spanisch wird fast genau so gesprochen, wie es geschrieben wird. Wenn du ein paar Regeln kennst, kannst du <b>jedes</b> Wort richtig vorlesen und richtig schreiben – auch Wörter, die du noch nie gehört hast.</p>
<h3>Buchstaben, die anders klingen</h3>
<table>
<thead><tr><th>Schreibung</th><th>Klang</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>c</b> vor e, i · <b>z</b></td><td>wie englisches <i>th</i> in „think"</td><td>cine, cena, zumo, plaza</td></tr>
<tr><td><b>c</b> vor a, o, u</td><td>wie k</td><td>casa, cosa, Cuba</td></tr>
<tr><td><b>qu</b> vor e, i</td><td>wie k (das u ist stumm)</td><td>queso, ¿qué?, aquí</td></tr>
<tr><td><b>j</b> · <b>g</b> vor e, i</td><td>wie ch in „Bach"</td><td>jamón, julio, gente, página</td></tr>
<tr><td><b>g</b> vor a, o, u · <b>gu</b> vor e, i</td><td>wie g (das u ist stumm)</td><td>gato, amigo, guitarra, Miguel</td></tr>
<tr><td><b>h</b></td><td>immer stumm</td><td>hola, hotel, hermano</td></tr>
<tr><td><b>ll</b></td><td>ähnlich wie j in „ja"</td><td>paella, me llamo, calle</td></tr>
<tr><td><b>ñ</b></td><td>wie gn in „Champagner"</td><td>España, niño, mañana</td></tr>
<tr><td><b>ch</b></td><td>wie tsch</td><td>chico, noche</td></tr>
<tr><td><b>v</b></td><td>wie b</td><td>vino, vale</td></tr>
</tbody>
</table>
<div class="tip"><b>Tipp:</b> Das <span class="es">r</span> wird mit der Zungenspitze gerollt, am Wortanfang und als <span class="es">rr</span> besonders kräftig: <span class="es">Roma, perro</span>. In Lateinamerika klingen <span class="es">z</span> und <span class="es">c</span> (vor e, i) einfach wie s.</div>
<h3>Wo wird betont?</h3>
<ul>
<li>Wort endet auf <b>Vokal, -n oder -s</b>: Betonung auf der <b>vorletzten</b> Silbe – <span class="es">CA-sa, HA-blan, LU-nes</span>.</li>
<li>Wort endet auf einen <b>anderen Konsonanten</b>: Betonung auf der <b>letzten</b> Silbe – <span class="es">ho-TEL, ha-BLAR, ciu-DAD</span>.</li>
<li>Jede <b>Ausnahme</b> bekommt einen Akzent (<span class="es">´</span>) auf dem betonten Vokal: <span class="es">ca-FÉ, es-ta-CIÓN, MÚ-si-ca, LÁ-piz</span>.</li>
</ul>
<div class="ex">café — endet auf Vokal, ist aber hinten betont, also mit Akzent · hotel — folgt der Regel, also ohne Akzent</div>
<h3>Akzent bei Fragewörtern</h3>
<p>Fragewörter tragen immer einen Akzent: <span class="es">¿qué?, ¿cómo?, ¿dónde?, ¿quién?</span> Einige kurze Wörter unterscheidet nur der Akzent: <span class="es">tú</span> (du) – <span class="es">tu</span> (dein), <span class="es">él</span> (er) – <span class="es">el</span> (der), <span class="es">sí</span> (ja) – <span class="es">si</span> (wenn).</p>
<h3>¿ und ¡</h3>
<p>Fragen und Ausrufe bekommen <b>vorne ein umgedrehtes</b> und hinten ein normales Zeichen: <span class="es">¿Qué tal?</span> · <span class="es">¡Hola!</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Deutsche lesen <span class="es">z</span> gern wie „ts", <span class="es">j</span> wie „j", <span class="es">qu</span> wie „kw" und sprechen das <span class="es">h</span> mit. Auf Spanisch heißt es aber: <span class="es">zumo</span> mit th-Laut, <span class="es">jamón</span> mit ch-Laut, <span class="es">queso</span> = „keso", <span class="es">hola</span> = „ola". Und: Im Deutschen gibt es keine Akzente – im Spanischen gehören sie zur richtigen Schreibung.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Den k-Laut vor e und i schreibt man <b>qu</b>, nicht k: <span class="es">queso, quince</span>.</li>
<li>Den th-Laut vor e und i schreibt man <b>c</b>, nicht z: <span class="es">cine, cero</span>.</li>
<li>Der Akzent zeigt immer nur nach rechts oben: <span class="es">á, é, í, ó, ú</span>.</li>
</ul>
`,
  items: [
    {type:"mc", q:"Wie wird das c in «cine» in Spanien ausgesprochen?", choices:["wie englisches th in «think»","wie k","wie deutsches z (ts)","wie sch"], correct:0, explain:"Vor e und i klingt c wie das englische th. Vor a, o, u klingt es wie k (casa)."},
    {type:"mc", q:"Welcher Buchstabe wird im Spanischen nie ausgesprochen?", choices:["j","h","ñ","v"], correct:1, explain:"Das h ist immer stumm: hola klingt wie «ola», hotel wie «otel»."},
    {type:"mc", q:"Welches Wort wird auf der letzten Silbe betont?", choices:["casa","hotel","libro","joven"], correct:1, explain:"hotel endet auf einen Konsonanten (nicht n oder s), also liegt die Betonung hinten: ho-TEL. Die anderen enden auf Vokal oder -n und werden auf der vorletzten Silbe betont."},
    {type:"mc", q:"Welches dieser Wörter braucht noch einen Akzent?", choices:["mesa","hablar","cafe","amigo"], correct:2, explain:"café endet auf Vokal, wird aber auf der letzten Silbe betont. Das ist eine Ausnahme von der Regel und braucht deshalb einen Akzent."},
    {type:"mc", q:"Wie klingt das j in «jamón»?", choices:["wie ch in «Bach»","wie j in «ja»","wie dsch in «Dschungel»","es ist stumm"], correct:0, explain:"Das spanische j ist ein rauer Laut hinten im Hals, wie das deutsche ch in «Bach»."},
    {type:"mc", q:"Welche Frage ist richtig geschrieben?", choices:["¿Como estas?","¿Cómo estas?","¿Cómo estás?","¿Como estás?"], correct:2, explain:"Das Fragewort cómo trägt immer einen Akzent. estás ist auf der letzten Silbe betont und endet auf -s, braucht also ebenfalls einen."},
    {type:"mc", q:"Wie spricht man «guitarra» aus?", choices:["gi-TA-rra (das u ist stumm)","gu-i-TA-rra (mit u)","chi-TA-rra (wie ch in «Bach»)","dschi-TA-rra"], correct:0, explain:"In gue und gui ist das u stumm. Es sorgt nur dafür, dass das g wie g klingt und nicht wie j."},
    {type:"bucket", q:"Wie klingt das c in diesen Wörtern?", buckets:["wie k","wie englisches th"], entries:[["casa",0],["cine",1],["cosa",0],["cena",1],["cuatro",0],["cero",1]], explain:"Vor a, o, u klingt c wie k. Vor e und i klingt es wie das englische th."},
    {type:"bucket", q:"Wo liegt die Betonung?", buckets:["vorletzte Silbe","letzte Silbe"], entries:[["mesa",0],["ciudad",1],["joven",0],["español",1],["hablan",0],["comer",1]], explain:"Endet ein Wort auf Vokal, -n oder -s, wird die vorletzte Silbe betont. Endet es auf einen anderen Konsonanten (d, l, r ...), wird die letzte betont."},
    {type:"pairs", q:"Ordne jedem Buchstaben seinen Klang zu.", pairs:[["ñ","wie gn in «Champagner»"],["ll","ähnlich wie j in «ja»"],["h","stumm"],["j","wie ch in «Bach»"],["z","wie englisches th"]], explain:"Diese fünf Buchstaben klingen anders, als Deutsche es erwarten. Präge sie dir mit je einem Wort ein: niño, paella, hola, jamón, zumo."},
    {type:"pairs", q:"So klingt es – wie schreibt man es?", pairs:[["KE-so","queso"],["CHEN-te (ch wie in «Bach»)","gente"],["gi-TA-rra","guitarra"],["O-la","hola"],["NI-njo","niño"]], explain:"k-Laut vor e/i = qu, ch-Laut vor e/i = g oder j, g-Laut vor e/i = gu, das h hört man nicht, nj = ñ."},
    {type:"fill", q:"Ergänze die fehlenden Buchstaben: ¿___é tal? (Wie geht's?)", answer:"Qu", explain:"Den k-Laut vor e und i schreibt man qu. Das u ist dabei stumm."},
    {type:"fill", q:"Ergänze die fehlenden Buchstaben: la ___itarra (die Gitarre)", answer:"gu", explain:"Damit das g vor i wie g klingt, schreibt man gu. Ohne u würde man es wie j sprechen."},
    {type:"fill", q:"Ergänze den fehlenden Buchstaben: Espa___a (Spanien)", answer:"ñ", explain:"Der Laut «nj» wird mit dem eigenen Buchstaben ñ geschrieben: España, español."},
    {type:"fill", q:"Ergänze das fehlende Wort: Buenos ___. (Guten Tag.)", answer:"días", explain:"días trägt einen Akzent auf dem í: Die Betonung liegt auf dem i, und i und a werden getrennt gesprochen (dí-as)."},
    {type:"fill", q:"Ergänze die fehlenden Buchstaben: la pae___a (spanisches Reisgericht)", answer:"ll", explain:"Der j-ähnliche Laut in paella wird ll geschrieben – wie in me llamo und calle."},
    {type:"fill", q:"Ergänze den fehlenden Buchstaben: el ___umo de naranja (der Orangensaft)", answer:"z", explain:"Den th-Laut vor a, o, u schreibt man z: zumo, plaza, zapato."},
    {type:"cloze", q:"— ¡Hola! ¿{1} tal?\n— Bien, {2}. ¿Y {3}?", answer:["Qué","gracias","tú"], explain:"Das Fragewort qué und das Pronomen tú (du) tragen einen Akzent. gracias folgt der Regel (endet auf -s, vorletzte Silbe betont) und braucht keinen."},
    {type:"cloze", q:"Buenos {1}, {2} Ruiz. (Guten Tag, Frau Ruiz.)", answer:["días","señora"], explain:"días schreibt man mit Akzent, señora mit ñ."},
    {type:"cloze", q:"Ergänze die fehlenden Buchstaben: {1}amón, {2}ueso y pae{3}a (Schinken, Käse und Paella)", answer:["j","q","ll"], explain:"jamón mit j (ch-Laut), queso mit qu (k-Laut), paella mit ll."},
    {type:"sort", q:"Bis morgen, Herr Jiménez!", words:["hasta","mañana","señor","Jiménez"], answer:"Hasta mañana, señor Jiménez", explain:"hasta mañana = bis morgen. Achte auf das stumme h in hasta und auf die ñ in mañana und señor."},
    {type:"sort", q:"Wie schreibt man deinen Namen?", words:["cómo","se escribe","tu","nombre"], answer:"¿Cómo se escribe tu nombre?|¿Tu nombre cómo se escribe?", explain:"Das Fragewort cómo trägt einen Akzent. tu ohne Akzent bedeutet «dein» – mit Akzent (tú) bedeutet es «du»."},
    {type:"error", q:"El keso es de España.", bad:"keso", answer:"queso", explain:"Den k-Laut vor e und i schreibt man im Spanischen mit qu. Den Buchstaben k gibt es nur in wenigen Fremdwörtern."},
    {type:"error", q:"Mi ermano se llama Javier.", bad:"ermano", answer:"hermano", explain:"Das h hört man nicht, man muss es aber schreiben: hermano, hola, hotel."},
    {type:"error", q:"La gitarra es de mi amigo.", bad:"gitarra", answer:"guitarra", explain:"Vor i braucht das g ein stummes u, sonst würde man es wie j aussprechen: guitarra."},
    {type:"error", q:"El zine es muy grande.", bad:"zine", answer:"cine", explain:"Den th-Laut schreibt man vor e und i mit c, vor a, o, u mit z: cine, aber zumo."},
    {type:"translate", q:"Hallo! Wie geht's?", answer:"¡Hola! ¿Qué tal?|¡Hola! ¿Cómo estás?", explain:"Hola schreibt man mit stummem h, die Fragewörter qué und cómo mit Akzent. Vergiss ¡ und ¿ am Anfang nicht."},
    {type:"translate", q:"Gut, danke.", answer:"Bien, gracias|Muy bien, gracias|Gracias, bien", explain:"gracias spricht man in Spanien mit th-Laut (c vor i)."},
    {type:"translate", q:"Gute Nacht!", answer:"¡Buenas noches!", explain:"ch klingt wie tsch: NO-tsches. Ausrufe stehen zwischen ¡ und !."},
    {type:"translate", q:"Auf Wiedersehen!", answer:"¡Adiós!|¡Hasta luego!", explain:"adiós endet auf -s, wird aber auf der letzten Silbe betont – darum der Akzent. In hasta ist das h stumm."},
  ],
},
{
  id: "a1_genero",
  name: "El género de los sustantivos",
  de: "Männlich oder weiblich? Das Genus",
  desc: "el libro, la casa — und die Ausnahmen el día, la mano, el problema",
  area: "sustantivo-adjetivo",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Jedes spanische Substantiv ist entweder <b>männlich</b> (maskulin) oder <b>weiblich</b> (feminin). Ein Neutrum wie das deutsche „das" gibt es nicht. Vom Geschlecht hängen der Artikel (<span class="es">el</span> / <span class="es">la</span>) und später auch die Adjektive ab. Lerne deshalb jedes neue Wort gleich <b>mit Artikel</b>.</p>
<h3>Die Grundregel</h3>
<table>
<thead><tr><th>Endung</th><th>Geschlecht</th><th>Beispiele</th></tr></thead>
<tbody>
<tr><td><b>-o</b></td><td>meist männlich</td><td>el libro, el amigo, el vino</td></tr>
<tr><td><b>-a</b></td><td>meist weiblich</td><td>la casa, la amiga, la mesa</td></tr>
<tr><td><b>-ción, -sión</b></td><td>immer weiblich</td><td>la canción, la estación, la televisión</td></tr>
<tr><td><b>-dad, -tad</b></td><td>immer weiblich</td><td>la ciudad, la universidad, la libertad</td></tr>
<tr><td><b>-ma</b> (griechische Wörter)</td><td>männlich</td><td>el problema, el tema, el idioma, el sistema, el programa</td></tr>
<tr><td><b>-or</b></td><td>meist männlich</td><td>el color, el amor, el profesor</td></tr>
</tbody>
</table>
<p>Bei Wörtern auf <b>-e</b> oder auf andere Konsonanten hilft keine Regel: <span class="es">el coche, la noche, el hotel, la flor, el sol, la luz</span>. Hier hilft nur der Artikel.</p>
<h3>Die wichtigsten Ausnahmen</h3>
<ul>
<li>Männlich trotz -a: <span class="es"><b>el día</b></span> (der Tag), <span class="es"><b>el mapa</b></span> (die Landkarte), <span class="es">el sofá</span>.</li>
<li>Weiblich trotz -o: <span class="es"><b>la mano</b></span> (die Hand), <span class="es"><b>la foto</b></span>, <span class="es">la moto</span>. Die beiden letzten sind Kurzformen von <span class="es">la fotografía</span> und <span class="es">la motocicleta</span>.</li>
</ul>
<div class="ex">¡Buenos días! — männlich, weil el día · ¡Buenas noches! — weiblich, weil la noche</div>
<h3>Personen: männliche und weibliche Form</h3>
<ul>
<li><b>-o wird -a:</b> <span class="es">el amigo – la amiga, el chico – la chica, el hermano – la hermana</span></li>
<li><b>Konsonant + a:</b> <span class="es">el profesor – la profesora, el señor – la señora, el doctor – la doctora</span></li>
<li><b>-e und -ista bleiben gleich:</b> <span class="es">el estudiante – la estudiante, el artista – la artista</span>. Nur der Artikel zeigt das Geschlecht.</li>
<li><b>Ganz verschiedene Wörter:</b> <span class="es">el hombre – la mujer, el padre – la madre</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Das deutsche Geschlecht hilft dir nicht – oft ist es genau umgekehrt: <span class="es">el sol</span> (<b>die</b> Sonne), <span class="es">la luna</span> (<b>der</b> Mond), <span class="es">la mesa</span> (<b>der</b> Tisch), <span class="es">el coche</span> (<b>das</b> Auto), <span class="es">la casa</span> (<b>das</b> Haus). Übertrage also nie das deutsche „der, die, das".</div>
<h3>Stolperfallen</h3>
<ul>
<li>Sprachen sind immer männlich: <span class="es">el español, el alemán, el inglés</span>.</li>
<li>Wochentage sind immer männlich: <span class="es">el lunes, el sábado</span>.</li>
<li>Bei Wörtern auf -e musst du das Geschlecht mitlernen: <span class="es">el nombre</span> (der Name), aber <span class="es">la calle</span> (die Straße).</li>
</ul>
<div class="tip"><b>Tipp:</b> Merke dir drei Wörter für die Ausnahmen: <span class="es">el día</span>, <span class="es">la mano</span>, <span class="es">el problema</span>. Wenn du diese drei sicher kannst, vermeidest du die häufigsten Fehler.</div>
`,
  items: [
    {type:"mc", q:"Welches Substantiv ist weiblich?", choices:["libro","mesa","problema","día"], correct:1, explain:"mesa endet auf -a und ist regelmäßig weiblich: la mesa. problema und día enden zwar auch auf -a, sind aber männliche Ausnahmen."},
    {type:"mc", q:"Welcher Artikel passt? ___ problema", choices:["el","la","lo"], correct:0, explain:"Wörter griechischer Herkunft auf -ma sind männlich: el problema, el tema, el idioma."},
    {type:"mc", q:"Welches dieser Wörter ist männlich?", choices:["mano","foto","mapa","moto"], correct:2, explain:"el mapa ist männlich, obwohl es auf -a endet. la mano, la foto und la moto sind weiblich, obwohl sie auf -o enden."},
    {type:"mc", q:"Wörter auf -ción (canción, estación, información) sind …", choices:["immer weiblich","immer männlich","mal männlich, mal weiblich"], correct:0, explain:"Die Endungen -ción und -sión sind ein sicheres Zeichen: Diese Wörter sind immer weiblich."},
    {type:"mc", q:"Wie heißt die weibliche Form von «el profesor»?", choices:["la profesor","la profesora","la profesa","el profesora"], correct:1, explain:"Endet die männliche Form auf Konsonant, hängt man für die weibliche Form ein -a an: profesor – profesora."},
    {type:"mc", q:"Wie sagst du «die Studentin»?", choices:["la estudianta","la estudiante","el estudiante","la estudianto"], correct:1, explain:"Wörter auf -e haben meist nur eine Form für beide Geschlechter. Nur der Artikel ändert sich: el estudiante – la estudiante."},
    {type:"bucket", q:"el oder la?", buckets:["el","la"], entries:[["libro",0],["casa",1],["día",0],["mano",1],["problema",0],["canción",1]], explain:"libro (-o) und casa (-a) folgen der Grundregel. día und problema sind männliche Ausnahmen auf -a, mano ist eine weibliche Ausnahme auf -o, und -ción ist immer weiblich."},
    {type:"bucket", q:"Männlich oder weiblich? Achte auf die Endung.", buckets:["el","la"], entries:[["universidad",1],["idioma",0],["estación",1],["tema",0],["foto",1],["mapa",0]], explain:"-dad und -ción sind immer weiblich. idioma und tema (auf -ma) sowie mapa sind männlich. foto ist kurz für la fotografía und darum weiblich."},
    {type:"pairs", q:"Finde die weibliche Form.", pairs:[["el hombre","la mujer"],["el padre","la madre"],["el hermano","la hermana"],["el señor","la señora"],["el chico","la chica"]], explain:"Meist wird -o zu -a oder man hängt -a an. hombre/mujer und padre/madre sind ganz verschiedene Wörter."},
    {type:"pairs", q:"Im Spanischen ist das Geschlecht oft anders. Ordne zu.", pairs:[["der Mond","la luna"],["die Sonne","el sol"],["das Haus","la casa"],["das Buch","el libro"],["das Auto","el coche"]], explain:"Das deutsche Geschlecht lässt sich nicht übertragen. Lerne jedes Wort gleich mit el oder la."},
    {type:"fill", q:"Ergänze den Artikel: ___ mano (die Hand)", answer:"la", explain:"mano endet auf -o, ist aber weiblich: la mano. Das ist die wichtigste Ausnahme dieser Art."},
    {type:"fill", q:"Ergänze den Artikel: ___ día (der Tag)", answer:"el", explain:"día endet auf -a, ist aber männlich: el día. Darum sagt man auch «Buenos días»."},
    {type:"fill", q:"Ergänze den Artikel: ___ nacionalidad (die Staatsangehörigkeit)", answer:"la", explain:"Wörter auf -dad sind immer weiblich: la nacionalidad, la ciudad, la universidad."},
    {type:"fill", q:"Ergänze den Artikel: ___ televisión (das Fernsehen)", answer:"la", explain:"Wörter auf -sión und -ción sind immer weiblich – auch wenn das deutsche Wort «das» hat."},
    {type:"fill", q:"Ergänze den Artikel: ___ programa (das Programm)", answer:"el", explain:"programa gehört zu den Wörtern auf -ma, die männlich sind – wie el problema und el sistema."},
    {type:"cloze", q:"{1} sol y {2} luna (die Sonne und der Mond)", answer:["el","la"], explain:"Genau umgekehrt wie im Deutschen: el sol ist männlich, la luna ist weiblich."},
    {type:"cloze", q:"Ergänze die weibliche Form:\nel chico y la {1}\nel profesor y la {2}\nel estudiante y la {3}", answer:["chica","profesora","estudiante"], explain:"-o wird zu -a, an einen Konsonanten hängt man -a an, und Wörter auf -e bleiben gleich."},
    {type:"cloze", q:"Ergänze die Artikel: {1} información, {2} tema y {3} universidad", answer:["la","el","la"], explain:"-ción und -dad sind weiblich. tema ist ein Wort auf -ma und deshalb männlich."},
    {type:"sort", q:"der Tag und die Nacht", words:["el","día","y","la","noche"], answer:"el día y la noche", explain:"día ist männlich (el día), noche ist weiblich (la noche)."},
    {type:"sort", q:"das Foto von der Familie", words:["la","foto","de","la","familia"], answer:"la foto de la familia", explain:"foto ist weiblich, obwohl es auf -o endet. Es ist die Kurzform von la fotografía."},
    {type:"error", q:"¡Buenas días, señora Gómez!", bad:"Buenas", answer:"Buenos", explain:"día ist männlich, darum heißt es Buenos días. Weiblich ist dagegen Buenas tardes und Buenas noches."},
    {type:"error", q:"La cabeza, el mano y la pierna.", bad:"el", answer:"la", explain:"mano ist weiblich, obwohl es auf -o endet: la mano."},
    {type:"error", q:"La idioma de España es el español.", bad:"La", answer:"El", explain:"idioma endet auf -ma und ist männlich: el idioma."},
    {type:"error", q:"Marta es una profesor de inglés.", bad:"profesor", answer:"profesora", explain:"Marta ist eine Frau, also braucht man die weibliche Form: profesor + a = profesora."},
    {type:"transform", instr:"Setze in die weibliche Form.", q:"el hermano", answer:"la hermana", explain:"Bei Personen wird -o zu -a, und aus el wird la."},
    {type:"transform", instr:"Setze in die weibliche Form.", q:"el señor García", answer:"la señora García", explain:"An einen Konsonanten hängt man -a an: señor – señora."},
    {type:"transform", instr:"Setze in die weibliche Form.", q:"el artista", answer:"la artista", explain:"Wörter auf -ista haben nur eine Form. Das Geschlecht erkennt man allein am Artikel."},
    {type:"translate", q:"die Hand", answer:"la mano", explain:"la mano ist weiblich, obwohl das Wort auf -o endet."},
    {type:"translate", q:"das Problem", answer:"el problema", explain:"el problema ist männlich, obwohl das Wort auf -a endet (Wörter auf -ma)."},
    {type:"translate", q:"die Lehrerin", answer:"la profesora|la maestra", explain:"Die weibliche Form von profesor ist profesora. maestra sagt man vor allem für die Grundschullehrerin."},
  ],
},
{
  id: "a1_plural",
  name: "El plural de los sustantivos",
  de: "Die Mehrzahl der Substantive",
  desc: "-s oder -es, z wird c, und was mit dem Akzent passiert",
  area: "sustantivo-adjetivo",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Sobald du über mehr als eine Sache sprichst – zwei Kaffee, drei Freunde, die Eltern –, brauchst du den Plural. Die gute Nachricht: Im Spanischen gibt es nur <b>zwei Endungen</b>, <span class="es">-s</span> und <span class="es">-es</span>.</p>
<h3>Bildung</h3>
<table>
<thead><tr><th>Das Wort endet auf …</th><th>Plural</th><th>Beispiele</th></tr></thead>
<tbody>
<tr><td>Vokal (a, e, i, o, u, auch é)</td><td><b>+ s</b></td><td>casa – casas · libro – libros · café – cafés</td></tr>
<tr><td>Konsonant</td><td><b>+ es</b></td><td>hotel – hoteles · ciudad – ciudades · profesor – profesores</td></tr>
<tr><td>-z</td><td><b>z wird c</b>, + es</td><td>lápiz – lápices · luz – luces · vez – veces</td></tr>
<tr><td>unbetonte Silbe + s</td><td><b>bleibt gleich</b></td><td>el lunes – los lunes · el martes – los martes</td></tr>
</tbody>
</table>
<p>Auch die Artikel haben eine Mehrzahl: <span class="es">el</span> wird <span class="es"><b>los</b></span>, <span class="es">la</span> wird <span class="es"><b>las</b></span>.</p>
<div class="ex">el amigo – los amigos · la flor – las flores · el pez – los peces</div>
<h3>Was passiert mit dem Akzent?</h3>
<p>Durch die Endung <span class="es">-es</span> bekommt das Wort eine Silbe mehr. Die Betonung bleibt aber auf demselben Vokal. Deshalb ändert sich manchmal die Schreibung:</p>
<ul>
<li>Der Akzent <b>fällt weg</b> bei Wörtern auf -ón, -án, -és, -ús: <span class="es">canción – canciones, alemán – alemanes, francés – franceses, autobús – autobuses</span>.</li>
<li>Ein Akzent <b>kommt dazu</b> bei: <span class="es">joven – jóvenes, examen – exámenes</span>.</li>
<li>Sonst <b>bleibt</b> er: <span class="es">lápiz – lápices, país – países, café – cafés</span>.</li>
</ul>
<h3>Gemischte Gruppen</h3>
<p>Für Gruppen mit Männern <b>und</b> Frauen nimmt man die männliche Mehrzahl:</p>
<div class="ex">los padres — die Eltern (nicht nur „die Väter") · los hermanos — die Geschwister · los hijos — die Kinder (Söhne und Töchter) · los abuelos — die Großeltern</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen gibt es viele Pluralformen (Häuser, Tische, Autos, Lampen) und Mengenangaben bleiben oft in der Einzahl: „zwei Kaffee, drei Bier". Im Spanischen steht nach Zahlen ab zwei <b>immer</b> der Plural: <span class="es">dos cafés, tres cervezas</span>. Und eigene Wörter wie „Eltern" oder „Geschwister" gibt es nicht – man sagt einfach <span class="es">los padres</span>, <span class="es">los hermanos</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nach Konsonant nie nur -s: <span class="es">hoteles</span>, nicht <i>hotels</i>.</li>
<li>z vor e gibt es fast nie: <span class="es">lápices</span>, nicht <i>lápizes</i>.</li>
<li>Wochentage von Montag bis Freitag ändern sich nicht: <span class="es">los lunes</span>. Aber: <span class="es">los sábados, los domingos</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Sprich das Wort laut. Du hörst, dass die Betonung gleich bleibt: can-CIÓN, can-CIO-nes. Der Akzent wird nur dann geschrieben, wenn die Betonungsregel ihn verlangt.</div>
`,
  items: [
    {type:"mc", q:"Wie heißt der Plural von «la ciudad»?", choices:["las ciudads","las ciudades","las ciudaes","las ciudad"], correct:1, explain:"ciudad endet auf einen Konsonanten, also hängt man -es an: ciudades."},
    {type:"mc", q:"Wie heißt der Plural von «el lápiz»?", choices:["los lápizes","los lápizs","los lápices","los lápiz"], correct:2, explain:"Bei Wörtern auf -z wird das z zu c, dann kommt -es: lápiz – lápices."},
    {type:"mc", q:"Wie heißt der Plural von «el lunes»?", choices:["los luneses","los lunes","los lunees"], correct:1, explain:"Wörter, die auf eine unbetonte Silbe mit -s enden, bleiben im Plural gleich. Nur der Artikel zeigt die Mehrzahl: los lunes."},
    {type:"mc", q:"Was bedeutet «los padres» meistens?", choices:["die Eltern","die Großväter","die Brüder","die Onkel"], correct:0, explain:"Die männliche Mehrzahl steht auch für gemischte Gruppen: el padre + la madre = los padres."},
    {type:"mc", q:"Wie heißt der Plural von «la canción»?", choices:["las canciónes","las cancións","las canciones","las cancionas"], correct:2, explain:"Konsonant + es. Der Akzent fällt weg, weil can-CIO-nes jetzt regelmäßig auf der vorletzten Silbe betont wird."},
    {type:"mc", q:"Wie heißt der Plural von «el joven» (der junge Mann)?", choices:["los jóvenes","los jovenes","los jovens","los jóvens"], correct:0, explain:"Die Betonung bleibt auf dem o. Weil sie jetzt auf der drittletzten Silbe liegt, braucht das Wort einen Akzent: jóvenes."},
    {type:"bucket", q:"Welche Endung bekommt das Wort im Plural?", buckets:["+ s","+ es"], entries:[["casa",0],["hotel",1],["libro",0],["profesor",1],["café",0],["mujer",1]], explain:"Nach Vokal (auch nach betontem é) kommt -s, nach Konsonant kommt -es."},
    {type:"bucket", q:"Was passiert im Plural mit dem Akzent?", buckets:["Akzent fällt weg","Akzent kommt dazu","Akzent bleibt"], entries:[["canción",0],["autobús",0],["joven",1],["examen",1],["café",2],["lápiz",2]], explain:"canciones und autobuses sind jetzt regelmäßig betont – kein Akzent mehr nötig. jóvenes und exámenes brauchen ihn neu. cafés und lápices behalten ihn."},
    {type:"pairs", q:"Wie sagt man das auf Spanisch?", pairs:[["die Eltern","los padres"],["die Geschwister","los hermanos"],["die Kinder (Söhne und Töchter)","los hijos"],["die Großeltern","los abuelos"],["Onkel und Tante","los tíos"]], explain:"Für gemischte Gruppen verwendet das Spanische einfach die männliche Mehrzahl."},
    {type:"fill", q:"un hotel → dos ___", answer:"hoteles", explain:"hotel endet auf Konsonant, also + es."},
    {type:"fill", q:"una flor → tres ___", answer:"flores", explain:"flor endet auf Konsonant, also + es: flores."},
    {type:"fill", q:"el pez → los ___", answer:"peces", explain:"z wird vor -es zu c: pez – peces."},
    {type:"fill", q:"un autobús → dos ___", answer:"autobuses", explain:"Konsonant + es. Der Akzent fällt weg, weil au-to-BU-ses regelmäßig auf der vorletzten Silbe betont wird."},
    {type:"fill", q:"una habitación → dos ___", answer:"habitaciones", explain:"Alle Wörter auf -ción verlieren im Plural den Akzent: habitaciones."},
    {type:"fill", q:"el martes → los ___", answer:"martes", explain:"Die Wochentage von lunes bis viernes enden auf unbetontes -es und bleiben im Plural gleich."},
    {type:"cloze", q:"En la clase: dos {1} (mesa), tres {2} (profesor) y diez {3} (estudiante).", answer:["mesas","profesores","estudiantes"], explain:"Nach Vokal + s (mesas, estudiantes), nach Konsonant + es (profesores)."},
    {type:"cloze", q:"Un lápiz, dos {1}. Una luz, dos {2}. Una vez, dos {3}.", answer:["lápices","luces","veces"], explain:"Bei allen Wörtern auf -z gilt: z wird c, dann -es."},
    {type:"cloze", q:"Un francés, dos {1}. Un inglés, dos {2}. Un país, dos {3}.", answer:["franceses","ingleses","países"], explain:"Bei -és fällt der Akzent im Plural weg. países behält ihn, damit a und i getrennt gesprochen werden (pa-Í-ses)."},
    {type:"sort", q:"zwei Kaffee und drei Bier", words:["dos","cafés","y","tres","cervezas"], answer:"dos cafés y tres cervezas", explain:"Nach Zahlen ab zwei steht im Spanischen immer der Plural – anders als im Deutschen."},
    {type:"sort", q:"die Bücher der Lehrer", words:["los","libros","de","los","profesores"], answer:"los libros de los profesores", explain:"libro + s, profesor + es. Der Artikel el wird im Plural zu los."},
    {type:"error", q:"Los hoteles de las ciudads son caros.", bad:"ciudads", answer:"ciudades", explain:"Nach einem Konsonanten reicht -s nicht aus. Es muss -es sein: ciudades."},
    {type:"error", q:"Tres lápizes y dos libros, por favor.", bad:"lápizes", answer:"lápices", explain:"z wird vor e zu c: lápices."},
    {type:"error", q:"Las canciónes de Shakira son famosas.", bad:"canciónes", answer:"canciones", explain:"Im Plural fällt der Akzent weg: Die Betonung liegt jetzt regelmäßig auf der vorletzten Silbe."},
    {type:"transform", instr:"Setze in den Plural.", q:"la universidad", answer:"las universidades", explain:"la wird las, und nach Konsonant kommt -es."},
    {type:"transform", instr:"Setze in den Plural.", q:"el examen", answer:"los exámenes", explain:"Konsonant + es. Die Betonung bleibt auf dem a und liegt nun auf der drittletzten Silbe – deshalb der neue Akzent."},
    {type:"transform", instr:"Setze in den Singular.", q:"los relojes", answer:"el reloj", explain:"Die Endung -es fällt weg: relojes – reloj. Aus los wird el."},
    {type:"translate", q:"Zwei Bier, bitte.", answer:"Dos cervezas, por favor", explain:"Im Deutschen sagt man «zwei Bier», im Spanischen steht der Plural: dos cervezas."},
    {type:"translate", q:"die Eltern", answer:"los padres", explain:"Es gibt kein eigenes Wort für «Eltern». Man nimmt die männliche Mehrzahl von padre."},
    {type:"translate", q:"drei Städte", answer:"tres ciudades", explain:"ciudad endet auf Konsonant: + es."},
    {type:"translate", q:"die Frauen und die Männer", answer:"las mujeres y los hombres", explain:"mujer + es (Konsonant), hombre + s (Vokal). la wird las, el wird los."},
  ],
},
{
  id: "a1_articulos",
  name: "Los artículos",
  de: "Bestimmter & unbestimmter Artikel",
  desc: "el, la, los, las · un, una · al und del · el agua",
  area: "articulo",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Artikel begleiten fast jedes Substantiv. Mit dem <b>bestimmten</b> Artikel sprichst du über etwas Bekanntes (der, die, das), mit dem <b>unbestimmten</b> über etwas Neues (ein, eine).</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th></th><th>männlich</th><th>weiblich</th></tr></thead>
<tbody>
<tr><td>bestimmt, Singular</td><td><b>el</b> libro</td><td><b>la</b> casa</td></tr>
<tr><td>bestimmt, Plural</td><td><b>los</b> libros</td><td><b>las</b> casas</td></tr>
<tr><td>unbestimmt, Singular</td><td><b>un</b> libro</td><td><b>una</b> casa</td></tr>
<tr><td>unbestimmt, Plural</td><td><b>unos</b> libros</td><td><b>unas</b> casas</td></tr>
</tbody>
</table>
<p><span class="es">unos / unas</span> bedeutet „einige, ein paar": <span class="es">unos amigos</span> – ein paar Freunde.</p>
<h3>al und del</h3>
<p>Die Wörtchen <span class="es">a</span> (zu, nach) und <span class="es">de</span> (von, aus) verschmelzen mit <span class="es">el</span>:</p>
<div class="ex">a + el = <b>al</b>: Voy al cine. — Ich gehe ins Kino. · de + el = <b>del</b>: el coche del profesor — das Auto des Lehrers</div>
<p>Mit <span class="es">la, los, las</span> verschmilzt nichts: <span class="es">a la playa, de la profesora, de los niños</span>.</p>
<h3>el agua</h3>
<p>Weibliche Wörter, die mit <b>betontem a-</b> oder <b>ha-</b> beginnen, bekommen im Singular <span class="es">el</span> – das klingt besser. Sie bleiben aber weiblich: <span class="es">el agua</span>, im Plural <span class="es">las aguas</span>.</p>
<h3>Wann steht der Artikel – und wann nicht?</h3>
<ul>
<li><b>Ohne</b> Artikel: Beruf nach <span class="es">ser</span> (sein): <span class="es">Soy profesora.</span> · <span class="es">Es médico.</span></li>
<li><b>Mit</b> Artikel: Wochentage. <span class="es">el lunes</span> = am Montag, <span class="es">los lunes</span> = montags (jeden Montag).</li>
<li><b>Mit</b> Artikel: Titel, wenn man <b>über</b> jemanden spricht: <span class="es">La señora López es de Madrid.</span> In der direkten Anrede ohne: <span class="es">Buenos días, señora López.</span></li>
<li>Sprachen: nach <span class="es">hablar</span> (sprechen) <b>ohne</b> Artikel: <span class="es">Hablo español.</span> Als Subjekt <b>mit</b>: <span class="es">El español es fácil.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> „Am Montag" heißt nur <span class="es">el lunes</span> – ohne <span class="es">en</span>. „Ich bin Lehrer" heißt <span class="es">Soy profesor</span> – das kennst du aus dem Deutschen, aber Vorsicht, wenn du Englisch kannst: kein <i>un</i> wie bei „a teacher". Und „Herr García ist Arzt" braucht einen Artikel vor dem Titel: <span class="es"><b>El</b> señor García es médico.</span></div>
<h3>Stolperfallen</h3>
<ul>
<li>Nie <i>a el</i> oder <i>de el</i> schreiben – immer <span class="es">al</span>, <span class="es">del</span>.</li>
<li>Im Plural verschmilzt nichts: <span class="es">a los niños, de los profesores, de las chicas</span>.</li>
<li><span class="es">un</span> wird vor einem männlichen Wort nie zu <i>uno</i>: <span class="es">un libro</span>. <span class="es">uno</span> ist nur die Zahl „eins" beim Zählen.</li>
<li>Der Artikel richtet sich nach dem spanischen Geschlecht: <span class="es">la mano, el día, el problema</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> <span class="es">él</span> mit Akzent heißt „er". Mit <span class="es">él</span> verschmilzt nichts: <span class="es">el libro de él</span> (sein Buch).</div>
`,
  items: [
    {type:"mc", q:"Voy ___ cine. (Ich gehe ins Kino.)", choices:["a el","al","a la","del"], correct:1, explain:"a + el verschmilzt immer zu al. cine ist männlich: el cine."},
    {type:"mc", q:"Es el libro ___ profesor. (Das ist das Buch des Lehrers.)", choices:["de el","de la","del","al"], correct:2, explain:"de + el verschmilzt immer zu del."},
    {type:"mc", q:"«El agua» ist weiblich. Wie heißt der Plural?", choices:["los aguas","las aguas","les aguas"], correct:1, explain:"Nur im Singular steht el vor betontem a-. Im Plural sieht man das weibliche Geschlecht wieder: las aguas."},
    {type:"mc", q:"Wie sagst du «Ich bin Arzt»?", choices:["Soy un médico.","Soy el médico.","Soy médico."], correct:2, explain:"Nach ser steht der Beruf ohne Artikel: Soy médico."},
    {type:"mc", q:"Wie sagst du «am Montag»?", choices:["en lunes","el lunes","en el lunes","al lunes"], correct:1, explain:"Bei Wochentagen steht nur der bestimmte Artikel, keine Präposition: el lunes."},
    {type:"mc", q:"___ señora López es mi profesora.", choices:["La","Una","Las"], correct:0, explain:"Spricht man über eine Person mit Titel (señor, señora, doctor), steht der bestimmte Artikel: la señora López."},
    {type:"bucket", q:"Mit oder ohne Artikel? Was gehört in die Lücke?", buckets:["mit Artikel","ohne Artikel"], entries:[["Soy ___ profesora.",1],["___ sábado voy al cine.",0],["Hablo ___ español.",1],["___ señor Ruiz es médico.",0],["Mi madre es ___ médica.",1],["___ lunes voy a la playa.",0]], explain:"Ohne Artikel: Berufe nach ser und Sprachen nach hablar. Mit Artikel: Wochentage und Titel, wenn man über die Person spricht."},
    {type:"bucket", q:"al oder a la?", buckets:["al","a la"], entries:[["Voy ___ supermercado.",0],["Voy ___ playa.",1],["Voy ___ hotel.",0],["Voy ___ universidad.",1],["Voy ___ parque.",0],["Voy ___ farmacia.",1]], explain:"a + el wird al (supermercado, hotel, parque sind männlich). Mit la verschmilzt nichts: a la playa, a la universidad, a la farmacia."},
    {type:"pairs", q:"Singular und Plural: Welche Artikel gehören zusammen?", pairs:[["el","los"],["la","las"],["un","unos"],["una","unas"]], explain:"Der Plural von el ist los (nicht «els»). unos und unas bedeuten «einige, ein paar»."},
    {type:"fill", q:"___ chicos son de Sevilla. (Die Jungen sind aus Sevilla.)", answer:"Los", explain:"chicos ist männlich und Plural, also los."},
    {type:"fill", q:"Lola es ___ amiga de Ana. (Lola ist eine Freundin von Ana.)", answer:"una", explain:"amiga ist weiblich und Singular. «eine» heißt una."},
    {type:"fill", q:"Voy ___ parque. (Ich gehe in den Park.)", answer:"al", explain:"a + el parque wird zu al parque."},
    {type:"fill", q:"Es la casa ___ señor Pérez. (Das ist das Haus von Herrn Pérez.)", answer:"del", explain:"de + el señor wird zu del señor."},
    {type:"fill", q:"___ sábado voy al cine. (Am Samstag gehe ich ins Kino.)", answer:"El", explain:"«am Samstag» heißt el sábado – nur mit Artikel, ohne Präposition."},
    {type:"fill", q:"En la mesa hay ___ libros. (Auf dem Tisch liegen ein paar Bücher.)", answer:"unos|algunos", explain:"«ein paar» + männlicher Plural = unos."},
    {type:"cloze", q:"{1} lunes y {2} martes voy {3} gimnasio. (Montags und dienstags gehe ich ins Fitnessstudio.)", answer:["Los","los","al"], explain:"Etwas, das jede Woche passiert, steht mit los: los lunes = montags. a + el gimnasio = al gimnasio."},
    {type:"cloze", q:"Es {1} foto {2} hotel. (Das ist ein Foto vom Hotel.)", answer:["una","del"], explain:"foto ist weiblich: una foto. de + el hotel = del hotel."},
    {type:"cloze", q:"{1} padres de Laura: {2} padre es médico y {3} madre es profesora.", answer:["Los","el","la"], explain:"los padres (Plural, die Eltern), el padre (männlich), la madre (weiblich). Die Berufe stehen ohne Artikel."},
    {type:"sort", q:"das Auto des Lehrers", words:["el","coche","del","profesor"], answer:"el coche del profesor", explain:"Besitz drückt man mit de aus. de + el wird del."},
    {type:"sort", q:"Sonntags gehe ich an den Strand.", words:["los","domingos","voy","a la","playa"], answer:"Los domingos voy a la playa|Voy a la playa los domingos", explain:"los domingos = sonntags, jeden Sonntag. Mit la verschmilzt a nicht: a la playa."},
    {type:"error", q:"La agua mineral es de Francia.", bad:"La", answer:"El", explain:"Vor weiblichen Wörtern mit betontem a- steht im Singular el: el agua."},
    {type:"error", q:"En lunes voy al gimnasio.", bad:"En", answer:"El", explain:"Wochentage stehen mit Artikel und ohne Präposition: el lunes = am Montag."},
    {type:"error", q:"Unos amigas de Ana son de Berlín.", bad:"Unos", answer:"Unas", explain:"amigas ist weiblich, also unas. Der Artikel passt sich immer dem Substantiv an."},
    {type:"transform", instr:"Setze in den Plural.", q:"un hotel", answer:"unos hoteles", explain:"un wird unos, und hotel bekommt nach Konsonant -es."},
    {type:"transform", instr:"Verbinde beide Teile mit «de» (Besitz).", q:"la casa + el médico", answer:"la casa del médico", explain:"de + el verschmilzt zu del: la casa del médico = das Haus des Arztes."},
    {type:"transform", instr:"Ersetze «cine» durch «playa».", q:"Voy al cine.", answer:"Voy a la playa", explain:"playa ist weiblich. a + la verschmilzt nicht, also a la playa."},
    {type:"translate", q:"Ich bin Lehrerin.", hint:"ich bin = soy", answer:"Soy profesora|Yo soy profesora|Soy maestra|Yo soy maestra", explain:"Nach ser steht der Beruf ohne Artikel – wie im Deutschen."},
    {type:"translate", q:"das Haus der Freundin", answer:"la casa de la amiga", explain:"Besitz mit de. de + la verschmilzt nicht."},
    {type:"translate", q:"am Freitag", answer:"el viernes", explain:"Kein en, nur der Artikel: el viernes."},
    {type:"translate", q:"Herr García ist Arzt.", hint:"ist = es", answer:"El señor García es médico|El señor García es doctor", explain:"Spricht man über jemanden, steht vor señor der Artikel el. Der Beruf selbst steht ohne Artikel."},
  ],
},
{
  id: "a1_pronombres",
  name: "Los pronombres personales de sujeto",
  de: "Ich, du, er, sie … die Subjektpronomen",
  desc: "yo, tú, él … — wann man sie weglässt, tú oder usted",
  area: "pronombres",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Subjektpronomen sagen, <b>wer</b> etwas tut: ich, du, er, wir … Im Spanischen brauchst du sie viel seltener als im Deutschen – aber du musst sie kennen, um die Verbformen zu lernen und um Personen höflich oder vertraut anzusprechen.</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th></th><th>Singular</th><th>Plural</th></tr></thead>
<tbody>
<tr><td>1. Person</td><td><b>yo</b> – ich</td><td><b>nosotros / nosotras</b> – wir</td></tr>
<tr><td>2. Person (vertraut)</td><td><b>tú</b> – du</td><td><b>vosotros / vosotras</b> – ihr</td></tr>
<tr><td>3. Person</td><td><b>él</b> – er · <b>ella</b> – sie</td><td><b>ellos / ellas</b> – sie</td></tr>
<tr><td>höflich</td><td><b>usted</b> – Sie (eine Person)</td><td><b>ustedes</b> – Sie (mehrere)</td></tr>
</tbody>
</table>
<p>Die Formen auf <span class="es">-as</span> (<span class="es">nosotras, vosotras, ellas</span>) verwendest du nur, wenn <b>alle</b> in der Gruppe Frauen sind. Ist ein Mann dabei, gilt die Form auf <span class="es">-os</span>.</p>
<div class="ex">Ana y Marta → ellas · Ana y Pedro → ellos · Lola y yo (zwei Frauen) → nosotras</div>
<h3>Meistens ohne Pronomen</h3>
<p>Die Verbendung zeigt schon, wer gemeint ist. Deshalb lässt man das Pronomen normalerweise weg:</p>
<div class="ex">Soy de Berlín. — Ich bin aus Berlin. · ¿Hablas español? — Sprichst du Spanisch?</div>
<p>Man verwendet es nur, um etwas zu <b>betonen</b> oder zwei Personen <b>gegenüberzustellen</b>: <span class="es">Yo soy de Berlín y ella es de Viena.</span> Oder ganz ohne Verb: <span class="es">¿Y tú?</span> – <span class="es">¿Quién es Carlos? – Yo.</span></p>
<h3>tú oder usted?</h3>
<ul>
<li><span class="es"><b>tú</b></span>: Freunde, Familie, Kinder, junge Leute, Kollegen. In Spanien duzt man schnell.</li>
<li><span class="es"><b>usted</b></span>: ältere Unbekannte, Behörden, sehr förmliche Situationen. Achtung: Das Verb steht bei <span class="es">usted</span> in der <b>3. Person</b>, wie bei <span class="es">él / ella</span>: <span class="es">¿Usted es el señor Ruiz?</span></li>
<li>Plural in Spanien: <span class="es">vosotros</span> für mehrere Personen, die du duzt, <span class="es">ustedes</span> für mehrere, die du siezt. In Lateinamerika sagt man immer <span class="es">ustedes</span>.</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen muss immer ein Subjekt stehen, auch das unpersönliche „es". Im Spanischen gibt es dafür <b>kein Wort</b>: „Es ist ein Buch" heißt einfach <span class="es">Es un libro.</span> – „Es ist einfach" heißt <span class="es">Es fácil.</span> Und wer in jedem Satz <span class="es">yo</span> sagt, klingt, als würde er sich ständig in den Vordergrund stellen. Außerdem: Das deutsche „sie / Sie" hat vier spanische Entsprechungen – <span class="es">ella, ellos, ellas, usted(es)</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">tú</span> (du) und <span class="es">él</span> (er) tragen einen Akzent. Ohne Akzent bedeuten sie „dein" und „der".</li>
<li><span class="es">yo</span> schreibt man im Satz klein.</li>
<li><span class="es">usted</span> wird oft <span class="es">Ud.</span> abgekürzt, <span class="es">ustedes</span> <span class="es">Uds.</span></li>
</ul>
`,
  items: [
    {type:"mc", q:"Welches Pronomen ersetzt «Pedro y yo»?", choices:["nosotros","vosotros","ellos","nosotras"], correct:0, explain:"Eine andere Person + ich = wir. Weil Pedro ein Mann ist, gilt die Form auf -os: nosotros."},
    {type:"mc", q:"Du sprichst zwei Freunde in Madrid an: «tú y Luis». Welches Pronomen passt?", choices:["ellos","ustedes","vosotros","nosotros"], correct:2, explain:"Du + noch jemand, den du duzt = ihr. In Spanien sagt man dafür vosotros."},
    {type:"mc", q:"Du fragst eine ältere Dame auf der Straße nach dem Weg. Wie sprichst du sie an?", choices:["tú","usted","ella","vosotras"], correct:1, explain:"Ältere Unbekannte spricht man höflich mit usted an."},
    {type:"mc", q:"Welches Pronomen ersetzt «Ana y Pedro»?", choices:["ellas","ellos","vosotros","ustedes"], correct:1, explain:"Sobald ein Mann in der Gruppe ist, nimmt man die männliche Form: ellos."},
    {type:"mc", q:"«Soy de Berlín.» – Wer ist gemeint?", choices:["yo","tú","él","nosotros"], correct:0, explain:"Die Verbform soy gehört nur zu yo. Darum kann man das Pronomen weglassen."},
    {type:"mc", q:"Wie übersetzt du «Es ist ein Buch.»?", choices:["Ello es un libro.","Él es un libro.","Es un libro.","Lo es un libro."], correct:2, explain:"Für das deutsche unpersönliche «es» gibt es im Spanischen kein Wort. Der Satz beginnt direkt mit dem Verb."},
    {type:"bucket", q:"tú oder usted? Wie sprichst du diese Personen in Spanien an?", buckets:["tú","usted"], entries:[["deinen Freund Pablo",0],["ein Kind",0],["eine unbekannte ältere Dame",1],["deinen Bruder",0],["einen Polizisten",1],["den Direktor der Bank",1]], explain:"tú für Freunde, Familie und Kinder. usted für Unbekannte in förmlichen Situationen und für Respektspersonen."},
    {type:"bucket", q:"Eine Person oder mehrere?", buckets:["Singular","Plural"], entries:[["yo",0],["vosotras",1],["él",0],["ellos",1],["usted",0],["ustedes",1]], explain:"usted meint eine Person, ustedes mehrere. vosotras und ellos stehen immer für mehrere Personen."},
    {type:"pairs", q:"Ordne das deutsche Pronomen zu.", pairs:[["ich","yo"],["du","tú"],["wir","nosotros"],["ihr","vosotros"],["sie (mehrere Frauen)","ellas"]], explain:"Achte auf die Akzente: tú trägt einen, yo nicht."},
    {type:"pairs", q:"Welches Pronomen ersetzt die Personen?", pairs:[["Luis","él"],["Marta","ella"],["Luis y Marta","ellos"],["Marta y Eva","ellas"],["mi amigo y yo","nosotros"]], explain:"Gemischte Gruppen bekommen die männliche Form (ellos). ellas gibt es nur für reine Frauengruppen."},
    {type:"fill", q:"Yo soy Ana. ¿Y ___? ¿Cómo te llamas?", answer:"tú", explain:"te llamas ist die du-Form, also passt tú. Ohne Verb muss das Pronomen stehen: ¿Y tú?"},
    {type:"fill", q:"Buenos días, señor Ruiz. Yo soy Tom Weber. ¿Y ___? ¿Cómo se llama?", answer:"usted", explain:"señor Ruiz und die Form se llama zeigen: Hier wird gesiezt, also usted."},
    {type:"fill", q:"Marta es de España y Paul es de Alemania: ella es española y ___ es alemán.", answer:"él", explain:"Paul ist ein Mann, also él – mit Akzent. Hier steht das Pronomen, weil zwei Personen gegenübergestellt werden."},
    {type:"fill", q:"Chicos, ¿de dónde sois ___?", answer:"vosotros", explain:"sois ist die ihr-Form. chicos sind Jungen oder eine gemischte Gruppe, also vosotros."},
    {type:"fill", q:"Lola y yo somos amigas. ___ somos de Sevilla.", answer:"Nosotras", explain:"amigas zeigt, dass beide Frauen sind. Eine reine Frauengruppe sagt nosotras."},
    {type:"cloze", q:"— Hola, {1} soy Marco. ¿Y {2}?\n— {3} soy Elena.", answer:["yo","tú","Yo"], explain:"Beim Vorstellen stellt man sich und die andere Person gegenüber – deshalb stehen die Pronomen hier. Die Verbform soy gehört zu yo."},
    {type:"cloze", q:"Mis padres son de Berlín: {1} es médico y {2} es profesora. {3} hablan alemán.", answer:["él","ella","Ellos"], explain:"médico ist die männliche Form (él, der Vater), profesora die weibliche (ella, die Mutter). Beide zusammen sind eine gemischte Gruppe: ellos."},
    {type:"cloze", q:"Du fragst zwei Frauen:\n— ¿Sois {1} de aquí?\n— No, {2} somos de Alemania.", answer:["vosotras","nosotras"], explain:"Nur Frauen: vosotras und nosotras. Wäre ein Mann dabei, hieße es vosotros und nosotros."},
    {type:"sort", q:"Und du, woher bist du?", words:["y","tú","de","dónde","eres"], answer:"¿Y tú de dónde eres?|¿Y de dónde eres tú?", explain:"Das Pronomen tú steht hier, weil man die andere Person hervorhebt: «und du?»"},
    {type:"sort", q:"Sie ist Lehrerin und er ist Arzt.", words:["ella","es","profesora","y","él","es","médico"], answer:"Ella es profesora y él es médico|Él es médico y ella es profesora", explain:"Bei einer Gegenüberstellung braucht man die Pronomen. profesora passt zu ella, médico zu él."},
    {type:"error", q:"Perdone, señora, ¿cómo se llama tú?", bad:"tú", answer:"usted", explain:"Die Anrede señora und die Verbform se llama (3. Person) gehören zur höflichen Form usted. Mit tú hieße es te llamas."},
    {type:"error", q:"Ana y Marta son amigas: ellos son de Bilbao.", bad:"ellos", answer:"ellas", explain:"Ana und Marta sind zwei Frauen. Für reine Frauengruppen sagt man ellas."},
    {type:"error", q:"— ¿Quiénes sois? — Vosotros somos Tom y Lisa.", bad:"Vosotros", answer:"Nosotros", explain:"Wer über die eigene Gruppe spricht, sagt nosotros (wir). Dazu gehört die Verbform somos."},
    {type:"transform", instr:"Ersetze die Namen durch ein Pronomen.", q:"Carlos y Elena son de Perú.", answer:"Ellos son de Perú", explain:"Ein Mann und eine Frau zusammen = ellos."},
    {type:"transform", instr:"Ersetze das Subjekt durch ein Pronomen.", q:"Mi hermana y yo somos estudiantes.", answer:"Nosotros somos estudiantes|Nosotras somos estudiantes", explain:"Jemand + ich = wir. Sind beide Frauen, heißt es nosotras, sonst nosotros."},
    {type:"transform", instr:"Sag dasselbe ohne Subjektpronomen.", q:"Yo soy de Alemania.", answer:"Soy de Alemania", explain:"Die Form soy zeigt schon, dass «ich» gemeint ist. Ohne Betonung lässt man yo weg."},
    {type:"translate", q:"Ich bin Tom. Und du?", hint:"ich bin = soy", answer:"Soy Tom. ¿Y tú?|Yo soy Tom. ¿Y tú?", explain:"Im ersten Satz kann yo stehen oder fehlen. In «¿Y tú?» gibt es kein Verb – dort muss das Pronomen stehen."},
    {type:"translate", q:"Und Sie? (zu einer Person, höflich)", answer:"¿Y usted?", explain:"Die höfliche Anrede für eine Person ist usted."},
    {type:"translate", q:"Wir sind aus Deutschland.", hint:"wir sind = somos", answer:"Somos de Alemania|Nosotros somos de Alemania|Nosotras somos de Alemania", explain:"Am natürlichsten ist der Satz ohne Pronomen: Die Form somos sagt schon «wir»."},
    {type:"translate", q:"Es ist einfach.", hint:"einfach = fácil", answer:"Es fácil", explain:"Das deutsche «es» wird nicht übersetzt. es ist hier die Verbform «ist», nicht das Pronomen."},
  ],
},
{
  id: "a1_ser",
  name: "El verbo ser",
  de: "Das Verb «sein» (ser)",
  desc: "Identität, Herkunft, Beruf, Nationalität, Uhrzeit",
  area: "ser-estar",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Mit <span class="es">ser</span> sagst du, <b>wer oder was</b> jemand ist: Name, Herkunft, Beruf, Nationalität. Auch Uhrzeit und Wochentag gibst du mit <span class="es">ser</span> an. Es ist das wichtigste Verb für die ersten Gespräche.</p>
<h3>Bildung</h3>
<p><span class="es">ser</span> ist unregelmäßig. Lerne die sechs Formen auswendig:</p>
<table>
<thead><tr><th>Person</th><th>ser</th><th>Deutsch</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>soy</b></td><td>ich bin</td></tr>
<tr><td>tú</td><td><b>eres</b></td><td>du bist</td></tr>
<tr><td>él / ella / usted</td><td><b>es</b></td><td>er / sie ist, Sie sind</td></tr>
<tr><td>nosotros/-as</td><td><b>somos</b></td><td>wir sind</td></tr>
<tr><td>vosotros/-as</td><td><b>sois</b></td><td>ihr seid</td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>son</b></td><td>sie sind, Sie sind</td></tr>
</tbody>
</table>
<h3>Gebrauch</h3>
<ul>
<li><b>Identität:</b> <span class="es">Soy Laura.</span> · <span class="es">Es mi hermano.</span> · <span class="es">Es un libro.</span></li>
<li><b>Herkunft</b> mit <span class="es">de</span>: <span class="es">Somos de Alemania.</span> · <span class="es">¿De dónde eres?</span></li>
<li><b>Nationalität:</b> <span class="es">Soy alemán.</span> / <span class="es">Soy alemana.</span></li>
<li><b>Beruf</b> (ohne Artikel): <span class="es">Mi madre es médica.</span></li>
<li><b>Eigenschaft:</b> <span class="es">Eres muy simpático.</span></li>
<li><b>Besitz und Material</b> mit <span class="es">de</span>: <span class="es">El libro es de Ana.</span> · <span class="es">La mesa es de madera.</span></li>
<li><b>Wochentag und Datum:</b> <span class="es">Hoy es lunes.</span></li>
</ul>
<h3>Die Uhrzeit</h3>
<div class="ex">¿Qué hora es? — Wie spät ist es? · <b>Es la</b> una. — Es ist ein Uhr. · <b>Son las</b> dos. — Es ist zwei Uhr. · Son las cuatro y media. — Es ist halb fünf.</div>
<p>Nur bei „ein Uhr" steht der Singular <span class="es">es la</span>. Ab zwei Uhr steht der Plural <span class="es">son las</span>.</p>
<h3>Wichtige Fragen mit ser</h3>
<div class="ex">¿Quién es? — Wer ist das? · ¿Qué es esto? — Was ist das? · ¿De quién es el libro? — Wem gehört das Buch? · ¿Cómo es tu ciudad? — Wie ist deine Stadt?</div>
<div class="de"><b>Anders als im Deutschen:</b> Das deutsche „sein" hat im Spanischen <b>zwei</b> Verben: <span class="es">ser</span> und <span class="es">estar</span>. Für Beruf, Herkunft und Nationalität gilt immer <span class="es">ser</span> – nie <i>Estoy profesora</i>. Das Alter gibt man gar nicht mit „sein" an, sondern mit <span class="es">tener</span> (haben): <span class="es">Tengo 20 años.</span> – nie <i>Soy 20 años</i>. Und bei der Uhrzeit sagt man im Deutschen immer „es ist", im Spanischen ab zwei Uhr <span class="es">son</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">usted</span> hat die Form von <span class="es">él</span>: <span class="es">¿Usted es el señor Molina?</span> Mit <span class="es">ustedes</span> steht <span class="es">son</span>.</li>
<li>Nationalitäten schreibt man klein und passt sie an: <span class="es">alemán – alemana, español – española</span>.</li>
<li>Kein Artikel beim Beruf: <span class="es">Soy estudiante.</span></li>
<li>Die Frage nach der Uhrzeit steht immer im Singular: <span class="es">¿Qué hora es?</span> – auch wenn die Antwort <span class="es">Son las …</span> lautet.</li>
</ul>
<div class="tip"><b>Tipp:</b> Das Pronomen brauchst du meist nicht – <span class="es">Soy de Viena</span> reicht. Wo etwas <b>ist</b> (Ort) und wie es jemandem gerade <b>geht</b>, sagst du mit <span class="es">estar</span>. Das lernst du später.</div>
`,
  items: [
    {type:"mc", q:"Yo ___ de Alemania.", choices:["soy","eres","es","somos"], correct:0, explain:"Zu yo gehört die Form soy."},
    {type:"mc", q:"¿De dónde ___ vosotros?", choices:["son","somos","sois","eres"], correct:2, explain:"Zu vosotros gehört die Form sois."},
    {type:"mc", q:"___ las tres. (Es ist drei Uhr.)", choices:["Es","Son","Sois","Somos"], correct:1, explain:"Ab zwei Uhr steht die Uhrzeit im Plural: Son las tres."},
    {type:"mc", q:"Mi madre ___ médica.", choices:["es una","está","es","son"], correct:2, explain:"Berufe stehen mit ser und ohne Artikel: es médica."},
    {type:"mc", q:"Wie sagst du «Ich bin 20 Jahre alt.»?", choices:["Soy 20 años.","Tengo 20 años.","Estoy 20 años."], correct:1, explain:"Das Alter gibt man im Spanischen mit tener (haben) an, nicht mit «sein»: Tengo 20 años."},
    {type:"mc", q:"Hoy ___ martes.", choices:["es","son","eres","soy"], correct:0, explain:"Den Wochentag gibt man mit ser in der 3. Person Singular an: Hoy es martes."},
    {type:"bucket", q:"es oder son? Was gehört in die Lücke?", buckets:["es","son"], entries:[["Ana ___ profesora.",0],["Mis amigos ___ de Chile.",1],["___ las cinco.",1],["___ la una.",0],["Hoy ___ viernes.",0],["Los libros ___ de Carlos.",1]], explain:"es für eine Person oder Sache, son für mehrere. Bei der Uhrzeit: es la una, aber son las cinco."},
    {type:"pairs", q:"Welche Form von ser gehört zu welcher Person?", pairs:[["yo","soy"],["tú","eres"],["nosotros","somos"],["vosotros","sois"],["ellos","son"]], explain:"ser ist unregelmäßig. Diese Formen muss man auswendig lernen."},
    {type:"pairs", q:"Welche Antwort passt zu welcher Frage?", pairs:[["¿De dónde eres?","Soy de Austria."],["¿Qué hora es?","Son las cuatro."],["¿Quién es ella?","Es mi hermana."],["¿Qué día es hoy?","Hoy es jueves."],["¿Sois estudiantes?","Sí, somos estudiantes."]], explain:"Auf eres antwortet man mit soy, auf sois mit somos. Uhrzeit und Wochentag stehen mit es oder son."},
    {type:"fill", q:"Nosotros ___ estudiantes.", answer:"somos", explain:"Zu nosotros gehört somos."},
    {type:"fill", q:"Tú ___ muy simpático.", answer:"eres", explain:"Zu tú gehört eres. Eigenschaften einer Person beschreibt man mit ser."},
    {type:"fill", q:"¿Usted ___ el señor Molina?", answer:"es", explain:"usted wird wie él und ella mit der 3. Person verbunden: usted es."},
    {type:"fill", q:"¿Vosotras ___ hermanas?", answer:"sois", explain:"Zu vosotras gehört sois."},
    {type:"fill", q:"La mesa ___ de madera.", hint:"madera = Holz", answer:"es", explain:"Das Material gibt man mit ser de an: es de madera."},
    {type:"fill", q:"Paula y Diego ___ de Argentina.", answer:"son", explain:"Zwei Personen = ellos, also son. Die Herkunft steht mit ser de."},
    {type:"cloze", q:"— ¿De dónde {1}, Tom?\n— {2} de Alemania. ¿Y vosotros?\n— Nosotros {3} de México.", answer:["eres","Soy","somos"], explain:"Die Frage geht an eine Person, die man duzt (eres). Tom antwortet mit soy, die Gruppe mit somos."},
    {type:"cloze", q:"— ¿Qué hora {1}?\n— {2} las dos y media.", answer:["es","Son"], explain:"Die Frage steht immer im Singular: ¿Qué hora es? Die Antwort steht ab zwei Uhr im Plural: Son las dos."},
    {type:"cloze", q:"Mi padre {1} profesor y mis hermanos {2} estudiantes. Yo {3} enfermera.", answer:["es","son","soy"], explain:"mi padre = él (es), mis hermanos = ellos (son), yo (soy). Die Berufe stehen ohne Artikel."},
    {type:"sort", q:"Mein Bruder ist Spanischlehrer.", words:["mi","hermano","es","profesor","de español"], answer:"Mi hermano es profesor de español", explain:"Beruf mit ser und ohne Artikel. «Spanischlehrer» heißt profesor de español."},
    {type:"sort", q:"Woher sind deine Eltern?", words:["de","dónde","son","tus","padres"], answer:"¿De dónde son tus padres?|¿Tus padres de dónde son?", explain:"Die Präposition de steht vor dem Fragewort: ¿De dónde …? tus padres = ellos, also son."},
    {type:"error", q:"Mi hermana está profesora en un colegio.", bad:"está", answer:"es", explain:"Der Beruf steht immer mit ser, nie mit estar: es profesora."},
    {type:"error", q:"Es las cuatro y media.", bad:"Es", answer:"Son", explain:"Ab zwei Uhr steht die Uhrzeit im Plural: Son las cuatro. Nur bei ein Uhr heißt es Es la una."},
    {type:"error", q:"Mis amigos es de Italia.", bad:"es", answer:"son", explain:"mis amigos sind mehrere Personen (ellos), also son."},
    {type:"error", q:"Mi hermano y yo es de Madrid.", bad:"es", answer:"somos", explain:"mi hermano y yo = wir (nosotros), also somos."},
    {type:"transform", instr:"Setze den Satz in die wir-Form.", q:"Soy de Suiza.", answer:"Somos de Suiza|Nosotros somos de Suiza|Nosotras somos de Suiza", explain:"soy (ich bin) wird zu somos (wir sind)."},
    {type:"transform", instr:"Stelle die Frage, auf die dieser Satz antwortet (mit tú).", q:"Soy de Colombia.", answer:"¿De dónde eres?|¿De dónde eres tú?|¿Tú de dónde eres?", explain:"Nach der Herkunft fragt man mit ¿De dónde …? Die du-Form von ser ist eres."},
    {type:"transform", instr:"Ersetze «una» durch «tres».", q:"Es la una.", answer:"Son las tres", explain:"Bei ein Uhr steht der Singular (es la), ab zwei Uhr der Plural (son las)."},
    {type:"translate", q:"Ich bin Deutsche.", answer:"Soy alemana|Yo soy alemana", explain:"Die Nationalität steht mit ser. Eine Frau sagt alemana, ein Mann alemán. Man schreibt Nationalitäten klein."},
    {type:"translate", q:"Es ist zwei Uhr.", answer:"Son las dos", explain:"Ab zwei Uhr: son las + Zahl. Das deutsche «es» wird nicht übersetzt."},
    {type:"translate", q:"Woher seid ihr?", answer:"¿De dónde sois?|¿De dónde sois vosotros?|¿De dónde sois vosotras?|¿Vosotros de dónde sois?|¿Vosotras de dónde sois?", explain:"¿De dónde …? fragt nach der Herkunft. Die ihr-Form von ser ist sois."},
  ],
},
{
  id: "a1_presente_ar",
  name: "Presente: verbos en -ar",
  de: "Gegenwart: regelmäßige Verben auf -ar",
  desc: "hablo, hablas, habla … — die größte Verbgruppe",
  area: "verbo",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Mit dem <b>Presente</b> (Gegenwart) sagst du, was du jetzt tust, was du regelmäßig tust und was allgemein gilt. Die meisten spanischen Verben enden im Infinitiv auf <span class="es">-ar</span>. Wenn du <b>ein</b> Muster kannst, kannst du Hunderte Verben benutzen.</p>
<h3>Bildung</h3>
<p>Streiche die Endung <span class="es">-ar</span>. Übrig bleibt der Stamm (<span class="es">habl-</span>). An den Stamm hängst du die Personalendung:</p>
<table>
<thead><tr><th>Person</th><th>Endung</th><th>hablar (sprechen)</th><th>trabajar (arbeiten)</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>-o</b></td><td>hablo</td><td>trabajo</td></tr>
<tr><td>tú</td><td><b>-as</b></td><td>hablas</td><td>trabajas</td></tr>
<tr><td>él / ella / usted</td><td><b>-a</b></td><td>habla</td><td>trabaja</td></tr>
<tr><td>nosotros/-as</td><td><b>-amos</b></td><td>hablamos</td><td>trabajamos</td></tr>
<tr><td>vosotros/-as</td><td><b>-áis</b></td><td>habláis</td><td>trabajáis</td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>-an</b></td><td>hablan</td><td>trabajan</td></tr>
</tbody>
</table>
<p>Wichtige Verben nach diesem Muster: <span class="es">estudiar</span> (lernen, studieren), <span class="es">comprar</span> (kaufen), <span class="es">escuchar</span> (hören), <span class="es">tomar</span> (nehmen, trinken), <span class="es">cocinar</span> (kochen), <span class="es">cenar</span> (zu Abend essen), <span class="es">cantar</span> (singen), <span class="es">bailar</span> (tanzen), <span class="es">viajar</span> (reisen), <span class="es">tocar</span> (ein Instrument spielen).</p>
<h3>Gebrauch</h3>
<div class="ex">Trabajo en un hospital. — Ich arbeite in einem Krankenhaus. · ¿Estudias alemán? — Lernst du Deutsch? · Mis padres cenan a las nueve. — Meine Eltern essen um neun zu Abend.</div>
<ul>
<li>Das Pronomen lässt man meist weg: Die Endung <span class="es">-o</span> sagt schon „ich".</li>
<li><span class="es">usted</span> bekommt die Endung von <span class="es">él / ella</span>: <span class="es">¿Habla usted inglés?</span> – <span class="es">ustedes</span> die von <span class="es">ellos</span>: <span class="es">¿Hablan ustedes inglés?</span></li>
<li>Fragen brauchen kein Hilfsverb. Nur die Satzmelodie und <span class="es">¿ ?</span> zeigen die Frage: <span class="es">¿Trabajas aquí?</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen klingen viele Formen gleich (wir arbeiten – sie arbeiten), darum braucht man das Pronomen. Im Spanischen hat <b>jede Person ihre eigene Endung</b> – verwechselst du die Endung, verwechselst du die Person. Typische Fehler: bei <span class="es">usted</span> die du-Form benutzen (richtig: <span class="es">usted habla</span>) und bei „mein Bruder und ich" die sie-Form (richtig: <span class="es">mi hermano y yo hablamos</span>). Außerdem: Sprachen stehen nach <span class="es">hablar</span> ohne Artikel und klein – <span class="es">Hablo alemán.</span></div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">-áis</span> trägt immer einen Akzent: <span class="es">habláis, trabajáis</span>.</li>
<li>Die Betonung liegt bei <span class="es">yo, tú, él, ellos</span> auf dem Stamm (<span class="es">HA-blo</span>), bei <span class="es">nosotros</span> und <span class="es">vosotros</span> auf der Endung (<span class="es">ha-BLA-mos</span>).</li>
<li>Verben auf <span class="es">-iar</span> wie <span class="es">estudiar</span> behalten ihr i: <span class="es">estudio, estudias, estudia</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Lerne die Endungen als kleine Melodie: <span class="es">-o, -as, -a, -amos, -áis, -an</span>. Das a ist das Kennzeichen der Gruppe – nur bei <span class="es">yo</span> steht ein o.</div>
`,
  items: [
    {type:"mc", q:"Yo ___ español y alemán.", choices:["hablo","hablas","habla","hablan"], correct:0, explain:"Die Endung für yo ist -o: hablo."},
    {type:"mc", q:"Vosotros ___ en un banco.", choices:["trabajan","trabajamos","trabajáis","trabajas"], correct:2, explain:"Die Endung für vosotros ist -áis, mit Akzent: trabajáis."},
    {type:"mc", q:"Mis padres ___ música clásica.", choices:["escucha","escuchan","escucháis","escuchamos"], correct:1, explain:"mis padres = ellos, also die Endung -an: escuchan."},
    {type:"mc", q:"Señora Vega, ¿usted ___ inglés?", choices:["hablas","habláis","hablo","habla"], correct:3, explain:"usted bekommt die Endung der 3. Person (wie él und ella): usted habla."},
    {type:"mc", q:"Welche Form gehört zu «nosotros»?", choices:["compráis","compran","compramos","compro"], correct:2, explain:"Die Endung für nosotros ist -amos: compramos."},
    {type:"mc", q:"Was bedeutet «bailo»?", choices:["ich tanze","du tanzt","er tanzt","tanzen"], correct:0, explain:"Die Endung -o zeigt die 1. Person Singular: (yo) bailo = ich tanze."},
    {type:"bucket", q:"Wer ist gemeint? Ordne die Verbformen zu.", buckets:["yo","tú","él / ella / usted"], entries:[["canto",0],["cantas",1],["canta",2],["trabajo",0],["estudia",2],["compras",1]], explain:"-o gehört zu yo, -as zu tú, -a zu él, ella und usted."},
    {type:"bucket", q:"Mehrere Personen: Zu wem gehört die Verbform?", buckets:["nosotros","vosotros","ellos / ustedes"], entries:[["hablamos",0],["habláis",1],["hablan",2],["cenáis",1],["toman",2],["viajamos",0]], explain:"-amos gehört zu nosotros, -áis zu vosotros, -an zu ellos, ellas und ustedes."},
    {type:"pairs", q:"estudiar: Welche Form gehört zu welcher Person?", pairs:[["yo","estudio"],["tú","estudias"],["ella","estudia"],["nosotros","estudiamos"],["vosotros","estudiáis"]], explain:"Der Stamm ist estudi-. Das i bleibt in allen Formen erhalten."},
    {type:"fill", q:"Yo ___ (trabajar) en un hospital.", answer:"trabajo", explain:"Stamm trabaj- + Endung -o für yo."},
    {type:"fill", q:"¿Tú ___ (estudiar) alemán?", answer:"estudias", explain:"Stamm estudi- + Endung -as für tú."},
    {type:"fill", q:"Marta ___ (cocinar) muy bien.", answer:"cocina", explain:"Marta = ella, also Endung -a: cocina."},
    {type:"fill", q:"Nosotros ___ (cenar) a las nueve.", answer:"cenamos", explain:"Stamm cen- + Endung -amos für nosotros."},
    {type:"fill", q:"¿Vosotros ___ (bailar) salsa?", answer:"bailáis", explain:"Stamm bail- + Endung -áis für vosotros. Der Akzent gehört dazu."},
    {type:"fill", q:"Los niños ___ (cantar) en la escuela.", answer:"cantan", explain:"los niños = ellos, also Endung -an: cantan."},
    {type:"cloze", q:"— ¿Qué idiomas {1} (hablar, tú)?\n— {2} (hablar) alemán e inglés, y ahora {3} (estudiar) español.", answer:["hablas","Hablo","estudio"], explain:"Die Frage steht in der du-Form (-as). Die Antwort steht in der ich-Form (-o)."},
    {type:"cloze", q:"Carmen {1} (trabajar) en un bar. Sus amigos {2} (tomar) café allí y ella {3} (escuchar) música.", answer:["trabaja","toman","escucha"], explain:"Carmen und ella = 3. Person Singular (-a). sus amigos = 3. Person Plural (-an)."},
    {type:"cloze", q:"— ¿Dónde {1} (comprar, vosotros) la fruta?\n— {2} (comprar) la fruta en el mercado.", answer:["compráis","Compramos"], explain:"Auf eine Frage mit vosotros (-áis) antwortet man mit nosotros (-amos)."},
    {type:"sort", q:"Meine Mutter arbeitet in einer Apotheke.", words:["mi madre","trabaja","en","una farmacia"], answer:"Mi madre trabaja en una farmacia", explain:"mi madre = ella, also trabaja. Die Satzstellung ist wie im Deutschen: Subjekt – Verb – Ort."},
    {type:"sort", q:"Sprichst du zu Hause Spanisch?", words:["hablas","español","en casa"], answer:"¿Hablas español en casa?|¿En casa hablas español?", explain:"Die Frage braucht kein Hilfsverb und kein Pronomen. español steht nach hablar ohne Artikel."},
    {type:"error", q:"Mi amigo Jan hablo alemán e inglés.", bad:"hablo", answer:"habla", explain:"mi amigo Jan = él, also Endung -a. hablo wäre die ich-Form."},
    {type:"error", q:"Mis amigos estudia en la universidad.", bad:"estudia", answer:"estudian", explain:"mis amigos sind mehrere (ellos), also Endung -an: estudian."},
    {type:"error", q:"Laura y yo compran pan en el supermercado.", bad:"compran", answer:"compramos", explain:"Laura y yo = wir (nosotros), also Endung -amos: compramos."},
    {type:"transform", instr:"Setze den Satz in die wir-Form.", q:"Trabajo en casa.", answer:"Trabajamos en casa|Nosotros trabajamos en casa|Nosotras trabajamos en casa", explain:"Aus -o (yo) wird -amos (nosotros): trabajamos."},
    {type:"transform", instr:"Stelle dieselbe Frage höflich (usted).", q:"¿Hablas alemán?", answer:"¿Habla alemán?|¿Habla usted alemán?|¿Usted habla alemán?", explain:"usted verlangt die 3. Person: aus hablas wird habla."},
    {type:"transform", instr:"Ersetze das Subjekt durch «mis hermanos».", q:"Mi hermano toca la guitarra.", answer:"Mis hermanos tocan la guitarra", explain:"mis hermanos = ellos, also wird aus toca die Form tocan."},
    {type:"translate", q:"Ich arbeite in einer Schule.", answer:"Trabajo en una escuela|Yo trabajo en una escuela|Trabajo en un colegio|Yo trabajo en un colegio", explain:"trabajar, ich-Form: trabajo. Das Pronomen yo ist nicht nötig."},
    {type:"translate", q:"Sprecht ihr Deutsch?", answer:"¿Habláis alemán?|¿Vosotros habláis alemán?|¿Habláis vosotros alemán?|¿Vosotras habláis alemán?|¿Habláis vosotras alemán?", explain:"ihr-Form von hablar: habláis. Sprachen stehen nach hablar ohne Artikel und werden kleingeschrieben."},
    {type:"translate", q:"Wir lernen Spanisch.", answer:"Estudiamos español|Nosotros estudiamos español|Nosotras estudiamos español|Aprendemos español|Nosotros aprendemos español|Nosotras aprendemos español", explain:"estudiar, wir-Form: estudiamos. Auch aprender (lernen) ist möglich."},
    {type:"translate", q:"Sie tanzt sehr gut.", answer:"Baila muy bien|Ella baila muy bien", explain:"bailar, 3. Person Singular: baila. «sehr gut» heißt muy bien."},
  ],
},
{
  id: "a1_presente_er_ir",
  name: "Presente: verbos en -er y en -ir",
  de: "Gegenwart: regelmäßige Verben auf -er und -ir",
  desc: "como, comes, come … · vivo, vives, vive …",
  area: "verbo",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Neben den Verben auf <span class="es">-ar</span> gibt es zwei weitere Gruppen: Verben auf <span class="es">-er</span> (<span class="es">comer</span> – essen) und auf <span class="es">-ir</span> (<span class="es">vivir</span> – wohnen, leben). Damit kannst du über Essen, Trinken, Lesen, Schreiben und deinen Wohnort sprechen.</p>
<h3>Bildung</h3>
<p>Wie bei <span class="es">-ar</span>: Endung streichen, Personalendung an den Stamm hängen.</p>
<table>
<thead><tr><th>Person</th><th>comer (essen)</th><th>vivir (wohnen)</th></tr></thead>
<tbody>
<tr><td>yo</td><td>com<b>o</b></td><td>viv<b>o</b></td></tr>
<tr><td>tú</td><td>com<b>es</b></td><td>viv<b>es</b></td></tr>
<tr><td>él / ella / usted</td><td>com<b>e</b></td><td>viv<b>e</b></td></tr>
<tr><td>nosotros/-as</td><td>com<b>emos</b></td><td>viv<b>imos</b></td></tr>
<tr><td>vosotros/-as</td><td>com<b>éis</b></td><td>viv<b>ís</b></td></tr>
<tr><td>ellos / ellas / ustedes</td><td>com<b>en</b></td><td>viv<b>en</b></td></tr>
</tbody>
</table>
<p>Die beiden Gruppen sind fast gleich. Sie unterscheiden sich <b>nur bei nosotros und vosotros</b>: <span class="es">comemos / coméis</span>, aber <span class="es">vivimos / vivís</span>.</p>
<h3>Wichtige Verben</h3>
<ul>
<li><b>-er:</b> <span class="es">comer</span> (essen), <span class="es">beber</span> (trinken), <span class="es">leer</span> (lesen), <span class="es">aprender</span> (lernen), <span class="es">comprender</span> (verstehen), <span class="es">vender</span> (verkaufen), <span class="es">correr</span> (laufen)</li>
<li><b>-ir:</b> <span class="es">vivir</span> (wohnen, leben), <span class="es">escribir</span> (schreiben), <span class="es">abrir</span> (öffnen), <span class="es">recibir</span> (bekommen), <span class="es">subir</span> (hinaufgehen)</li>
</ul>
<div class="ex">Vivo en Colonia. — Ich wohne in Köln. · ¿Qué bebes? — Was trinkst du? · Leemos el periódico. — Wir lesen die Zeitung. · ¿Dónde vivís? — Wo wohnt ihr?</div>
<h3>Vergleich mit -ar</h3>
<p>Wo die a-Gruppe ein <span class="es">a</span> hat, steht hier ein <span class="es">e</span>: <span class="es">hablas – comes, habla – come, hablan – comen</span>. Die ich-Form endet in allen drei Gruppen auf <span class="es">-o</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche hat nur ein Endungsmuster, das Spanische drei. Deutsche Lerner bilden die -ir-Verben oft wie die -er-Verben: <i>vivemos</i>, <i>vivéis</i>. Richtig ist <span class="es">vivimos</span>, <span class="es">vivís</span> – der Vokal des Infinitivs (<span class="es">-ir</span>) kommt zurück. Und: „wohnen" und „leben" sind im Spanischen dasselbe Verb, <span class="es">vivir</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Akzente: <span class="es">coméis</span> und <span class="es">vivís</span> tragen immer einen.</li>
<li>An <span class="es">como, comes, come</span> und <span class="es">vivo, vives, vive</span> erkennst du die Gruppe nicht. Du brauchst den Infinitiv, um <span class="es">nosotros</span> und <span class="es">vosotros</span> richtig zu bilden.</li>
<li>Nach <span class="es">comer</span> und <span class="es">beber</span> steht das Lebensmittel meist ohne Artikel: <span class="es">Como pan y bebo agua.</span></li>
<li><span class="es">leer</span> hat zwei e: <span class="es">leo, lees, lee, leemos, leéis, leen</span>.</li>
<li>Die Endung richtet sich nach dem Infinitiv – lerne jedes neue Verb mit seiner Endung: <span class="es">beb<b>er</b></span>, aber <span class="es">escrib<b>ir</b></span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Merke dir nur zwei Formen pro Gruppe extra: <span class="es">-emos / -éis</span> für -er und <span class="es">-imos / -ís</span> für -ir. Alle anderen Endungen sind gleich: <span class="es">-o, -es, -e, -en</span>.</div>
`,
  items: [
    {type:"mc", q:"Nosotros ___ en un piso pequeño.", choices:["vivemos","vivimos","vivamos","vivís"], correct:1, explain:"vivir ist ein -ir-Verb. Die Endung für nosotros ist -imos: vivimos."},
    {type:"mc", q:"Vosotros ___ mucha fruta.", choices:["comís","comáis","coméis","comen"], correct:2, explain:"comer ist ein -er-Verb. Die Endung für vosotros ist -éis: coméis."},
    {type:"mc", q:"¿Vosotros ___ en España?", choices:["vivís","vivéis","viváis","viven"], correct:0, explain:"Bei -ir-Verben ist die Endung für vosotros -ís: vivís."},
    {type:"mc", q:"Ella ___ un libro de Isabel Allende.", choices:["leo","lees","lee","leen"], correct:2, explain:"Die Endung für él und ella ist -e. Der Stamm ist le-, also lee."},
    {type:"mc", q:"In welchen Personen unterscheiden sich die Endungen von -er- und -ir-Verben?", choices:["nur bei yo","bei nosotros und vosotros","bei tú und él","bei allen Personen"], correct:1, explain:"comemos / coméis, aber vivimos / vivís. Alle anderen Endungen sind gleich: -o, -es, -e, -en."},
    {type:"bucket", q:"Von welcher Verbgruppe kommt die Form?", buckets:["Verb auf -er","Verb auf -ir"], entries:[["comemos",0],["vivimos",1],["bebéis",0],["escribís",1],["leemos",0],["abrís",1]], explain:"-emos und -éis gehören zu den -er-Verben, -imos und -ís zu den -ir-Verben."},
    {type:"bucket", q:"Wer ist gemeint? Ordne die Verbformen zu.", buckets:["tú","nosotros","ellos"], entries:[["comes",0],["escribes",0],["vivimos",1],["leemos",1],["beben",2],["abren",2]], explain:"-es gehört zu tú, -emos / -imos zu nosotros, -en zu ellos, ellas und ustedes."},
    {type:"pairs", q:"vivir: Welche Form gehört zu welcher Person?", pairs:[["yo","vivo"],["tú","vives"],["él","vive"],["nosotros","vivimos"],["vosotros","vivís"]], explain:"Die Endungen der -ir-Verben: -o, -es, -e, -imos, -ís, -en."},
    {type:"fill", q:"Yo ___ (comer) a las dos.", answer:"como", explain:"Die ich-Form endet in allen Gruppen auf -o: como."},
    {type:"fill", q:"¿Tú ___ (leer) el periódico?", answer:"lees", explain:"Stamm le- + Endung -es für tú: lees."},
    {type:"fill", q:"Mi hermana ___ (escribir) un correo.", answer:"escribe", explain:"mi hermana = ella, also Endung -e: escribe."},
    {type:"fill", q:"Nosotros ___ (aprender) español.", answer:"aprendemos", explain:"aprender ist ein -er-Verb. nosotros: -emos."},
    {type:"fill", q:"¿Dónde ___ (vivir) vosotros?", answer:"vivís", explain:"vivir ist ein -ir-Verb. vosotros: -ís, mit Akzent."},
    {type:"fill", q:"Nosotras ___ (abrir) la ventana.", answer:"abrimos", explain:"abrir ist ein -ir-Verb. nosotras: -imos."},
    {type:"cloze", q:"— ¿Dónde {1} (vivir, tú)?\n— {2} (vivir) en Valencia, pero mis padres {3} (vivir) en Bilbao.", answer:["vives","Vivo","viven"], explain:"tú: -es, yo: -o, mis padres (ellos): -en."},
    {type:"cloze", q:"En casa {1} (comer, nosotros) a las tres. Mi padre {2} (beber) agua y yo {3} (beber) zumo.", answer:["comemos","bebe","bebo"], explain:"nosotros: -emos. mi padre (él): -e. yo: -o."},
    {type:"cloze", q:"— ¿{1} (comprender, vosotros) el texto?\n— Sí, {2} (comprender) casi todo.", answer:["Comprendéis","comprendemos"], explain:"Auf die Frage mit vosotros (-éis) antwortet die Gruppe mit nosotros (-emos)."},
    {type:"sort", q:"Meine Großeltern wohnen in einem kleinen Dorf.", words:["mis abuelos","viven","en","un pueblo","pequeño"], answer:"Mis abuelos viven en un pueblo pequeño", explain:"mis abuelos = ellos, also viven. Das Adjektiv pequeño steht hinter dem Substantiv."},
    {type:"sort", q:"Zum Essen trinken wir Wasser.", words:["bebemos","agua","con","la comida"], answer:"Bebemos agua con la comida|Con la comida bebemos agua", explain:"beber, wir-Form: bebemos. Das Pronomen nosotros ist nicht nötig."},
    {type:"error", q:"Mi hermano y yo vivemos en Hamburgo.", bad:"vivemos", answer:"vivimos", explain:"vivir ist ein -ir-Verb: Die wir-Form endet auf -imos, nicht auf -emos."},
    {type:"error", q:"¿Qué bebís vosotros con la paella?", bad:"bebís", answer:"bebéis", explain:"beber ist ein -er-Verb: Die ihr-Form endet auf -éis. Die Endung -ís gibt es nur bei -ir-Verben."},
    {type:"error", q:"Mi amigo Pablo escribes muchos mensajes.", bad:"escribes", answer:"escribe", explain:"mi amigo Pablo = él, also Endung -e. escribes wäre die du-Form."},
    {type:"error", q:"Mis padres lee el periódico en la cocina.", bad:"lee", answer:"leen", explain:"mis padres sind zwei Personen (ellos), also leen."},
    {type:"transform", instr:"Setze den Satz in die wir-Form.", q:"Vivo en Alemania.", answer:"Vivimos en Alemania|Nosotros vivimos en Alemania|Nosotras vivimos en Alemania", explain:"Aus -o (yo) wird bei -ir-Verben -imos (nosotros)."},
    {type:"transform", instr:"Stelle dieselbe Frage an mehrere Freunde (vosotros).", q:"¿Comes carne?", answer:"¿Coméis carne?|¿Vosotros coméis carne?|¿Coméis vosotros carne?|¿Coméis carne vosotros?|¿Vosotras coméis carne?", explain:"Aus -es (tú) wird bei -er-Verben -éis (vosotros)."},
    {type:"transform", instr:"Ersetze das Subjekt durch «Lucía».", q:"Mis primos leen muchos libros.", answer:"Lucía lee muchos libros", explain:"Lucía = ella, also wird aus leen die Form lee."},
    {type:"translate", q:"Ich wohne in Köln.", hint:"Köln = Colonia", answer:"Vivo en Colonia|Yo vivo en Colonia", explain:"«wohnen» und «leben» heißen beide vivir. Ich-Form: vivo."},
    {type:"translate", q:"Was trinkst du?", answer:"¿Qué bebes?|¿Qué bebes tú?|¿Tú qué bebes?|¿Qué tomas?|¿Qué tomas tú?", explain:"beber, du-Form: bebes. Auch tomar ist für «trinken» üblich."},
    {type:"translate", q:"Wir schreiben einen Brief.", hint:"Brief = la carta", answer:"Escribimos una carta|Nosotros escribimos una carta|Nosotras escribimos una carta", explain:"escribir ist ein -ir-Verb. Wir-Form: escribimos."},
    {type:"translate", q:"Sie (mehrere Personen) essen Paella.", answer:"Comen paella|Ellos comen paella|Ellas comen paella", explain:"comer, 3. Person Plural: comen."},
  ],
},
{
  id: "a1_negacion",
  name: "La negación y las preguntas de sí o no",
  de: "Verneinung und Ja/Nein-Fragen",
  desc: "no, nunca, tampoco · también · y, o, pero",
  area: "sintaxis",
  article: `
<h3>Wofür brauche ich das?</h3>
<p>Du willst sagen, was du <b>nicht</b> tust, auf Fragen mit Ja oder Nein antworten und Sätze mit „und", „oder", „aber" verbinden. Dafür reichen wenige kleine Wörter.</p>
<h3>Verneinung mit no</h3>
<p><span class="es">no</span> steht immer <b>direkt vor dem Verb</b>:</p>
<div class="ex">No hablo francés. — Ich spreche kein Französisch. · Mi hermana no vive aquí. — Meine Schwester wohnt nicht hier.</div>
<p><span class="es">no</span> bedeutet auch „nein". In der Antwort steht es darum oft zweimal: <span class="es">¿Eres de Madrid? – <b>No, no</b> soy de Madrid.</span></p>
<h3>nunca und tampoco</h3>
<table>
<thead><tr><th>Wort</th><th>vor dem Verb</th><th>nach dem Verb (mit no)</th></tr></thead>
<tbody>
<tr><td><b>nunca</b> – nie</td><td>Nunca como carne.</td><td>No como carne nunca.</td></tr>
<tr><td><b>tampoco</b> – auch nicht</td><td>Tampoco bebo café.</td><td>No bebo café tampoco.</td></tr>
</tbody>
</table>
<p>Steht <span class="es">nunca</span> oder <span class="es">tampoco</span> <b>hinter</b> dem Verb, muss <span class="es">no</span> davor stehen. Diese doppelte Verneinung ist im Spanischen richtig.</p>
<h3>también und tampoco</h3>
<div class="ex">— Hablo inglés. — Yo también. (Ich auch.) · — No hablo inglés. — Yo tampoco. (Ich auch nicht.)</div>
<p>Auf einen positiven Satz reagierst du mit <span class="es">también</span>, auf einen verneinten mit <span class="es">tampoco</span>.</p>
<h3>Ja/Nein-Fragen</h3>
<p>Die Frage sieht aus wie der Aussagesatz. Nur die Stimme geht am Ende nach oben, und man schreibt <span class="es">¿ ?</span>: <span class="es">Hablas español.</span> → <span class="es">¿Hablas español?</span> Antwort: <span class="es">Sí, hablo español.</span> / <span class="es">No, no hablo español.</span></p>
<h3>y, o, pero</h3>
<ul>
<li><span class="es"><b>y</b></span> – und. Vor einem Wort mit <span class="es">i-</span> oder <span class="es">hi-</span> wird es zu <span class="es"><b>e</b></span>: <span class="es">español e inglés, padre e hijo</span>.</li>
<li><span class="es"><b>o</b></span> – oder. Vor einem Wort mit <span class="es">o-</span> oder <span class="es">ho-</span> wird es zu <span class="es"><b>u</b></span>: <span class="es">siete u ocho</span>.</li>
<li><span class="es"><b>pero</b></span> – aber: <span class="es">Vivo en Madrid, pero soy de Sevilla.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steht „nicht" <b>hinter</b> dem Verb (Ich arbeite nicht), im Spanischen steht <span class="es">no</span> <b>davor</b> (<span class="es">No trabajo</span>). Ein Wort für „kein" brauchst du nicht: „Ich trinke keinen Kaffee" = <span class="es">No bebo café.</span> Und was im Deutschen falsch wäre, ist hier Pflicht: <span class="es">No trabajo nunca</span> (wörtlich „Ich arbeite nicht nie").</div>
<h3>Stolperfallen</h3>
<ul>
<li>Nie <i>no también</i>: „auch nicht" heißt immer <span class="es">tampoco</span>.</li>
<li>Das Subjekt steht <b>vor</b> <span class="es">no</span>: <span class="es">Yo no hablo ruso.</span> · <span class="es">Mis padres no viven aquí.</span></li>
<li>Auch Fragen kann man verneinen: <span class="es">¿No hablas inglés?</span> – Sprichst du kein Englisch?</li>
<li>Nie <span class="es">nunca</span> und <span class="es">no</span> zusammen <b>vor</b> dem Verb: <span class="es">Nunca trabajo</span> oder <span class="es">No trabajo nunca</span>.</li>
<li><span class="es">sí</span> (ja) trägt einen Akzent; <span class="es">si</span> ohne Akzent heißt „wenn".</li>
</ul>
`,
  items: [
    {type:"mc", q:"Wie sagst du «Ich spreche kein Französisch.»?", choices:["Hablo no francés.","No hablo francés.","Hablo francés no.","No francés hablo."], correct:1, explain:"no steht immer direkt vor dem Verb. Ein eigenes Wort für «kein» gibt es nicht."},
    {type:"mc", q:"Welcher Satz ist richtig?", choices:["Nunca no trabajo los domingos.","Trabajo nunca los domingos.","No trabajo nunca los domingos."], correct:2, explain:"Steht nunca hinter dem Verb, muss no davor stehen. Steht nunca vor dem Verb, entfällt no: Nunca trabajo los domingos."},
    {type:"mc", q:"¿Té ___ café? (Tee oder Kaffee?)", choices:["u","o","e","pero"], correct:1, explain:"«oder» heißt o. Zu u wird es nur vor Wörtern, die mit o- oder ho- beginnen."},
    {type:"mc", q:"Vivo en Madrid, ___ soy de Sevilla.", choices:["pero","o","e","tampoco"], correct:0, explain:"Zwischen den beiden Aussagen besteht ein Gegensatz – das drückt pero (aber) aus."},
    {type:"mc", q:"¿Siete ___ ocho? (Sieben oder acht?)", choices:["o","e","u","y"], correct:2, explain:"Vor einem Wort, das mit o- beginnt, wird o zu u: siete u ocho."},
    {type:"bucket", q:"Wie reagierst du, wenn für dich dasselbe gilt?", buckets:["Yo también.","Yo tampoco."], entries:[["Soy de Berlín.",0],["No bebo café.",1],["Trabajo mucho.",0],["No vivo aquí.",1],["Nunca como carne.",1],["Estudio español.",0]], explain:"Auf einen positiven Satz antwortest du mit también (auch), auf einen verneinten – auch mit nunca – mit tampoco (auch nicht)."},
    {type:"bucket", q:"y oder e? Was gehört in die Lücke?", buckets:["y","e"], entries:[["padre ___ hijo",1],["Francia ___ Italia",1],["español ___ inglés",1],["inglés ___ español",0],["Ana ___ Luis",0],["té ___ café",0]], explain:"Vor Wörtern, die mit i- oder hi- beginnen, wird y zu e. Sonst bleibt y."},
    {type:"pairs", q:"Ordne die deutsche Bedeutung zu.", pairs:[["nie","nunca"],["auch","también"],["auch nicht","tampoco"],["aber","pero"],["oder","o"]], explain:"también und tampoco sind ein Paar: positiv «auch», verneint «auch nicht»."},
    {type:"fill", q:"— ¿Eres de Alemania?\n— No, ___ soy de Alemania. Soy de Austria.", answer:"no", explain:"Das erste no bedeutet «nein», das zweite verneint das Verb. Deshalb steht no zweimal."},
    {type:"fill", q:"No trabajo ___ los domingos. (Ich arbeite sonntags nie.)", answer:"nunca", explain:"«nie» heißt nunca. Steht es hinter dem Verb, bleibt no vor dem Verb stehen."},
    {type:"fill", q:"Ana no come carne y Luis ___ come carne. (… auch nicht.)", answer:"tampoco", explain:"«auch nicht» heißt tampoco. Vor dem Verb ersetzt es das no."},
    {type:"fill", q:"Hablo alemán, inglés ___ italiano. (… und Italienisch.)", answer:"e", explain:"italiano beginnt mit i-, darum wird y zu e."},
    {type:"fill", q:"Mi madre habla francés y mi padre ___ habla francés. (… auch.)", answer:"también", explain:"Beide Sätze sind positiv, also también."},
    {type:"cloze", q:"— ¿{1} (vivir, tú) en Madrid?\n— No, {2} vivo en Madrid. Vivo en Toledo.\n— Yo {3} vivo en Madrid. Vivo en Ávila.", answer:["Vives","no","tampoco"], explain:"Die Frage ist wie ein Aussagesatz gebaut. In der Antwort steht no zweimal. Die dritte Person wohnt auch nicht in Madrid: tampoco."},
    {type:"cloze", q:"— Hablo inglés {1} alemán. ¿Y tú?\n— Yo {2} hablo inglés, {3} no hablo alemán.", answer:["y","también","pero"], explain:"y verbindet (vor alemán bleibt es y). también = auch. pero leitet den Gegensatz ein."},
    {type:"cloze", q:"Mi hermano {1} come pescado {2}. (Mein Bruder isst nie Fisch.)", answer:["no","nunca"], explain:"Doppelte Verneinung: no vor dem Verb, nunca dahinter."},
    {type:"sort", q:"Meine Eltern sprechen kein Englisch.", words:["mis padres","no","hablan","inglés"], answer:"Mis padres no hablan inglés|No hablan inglés mis padres", explain:"no steht zwischen Subjekt und Verb, direkt vor dem Verb. «kein» wird nicht übersetzt."},
    {type:"sort", q:"Ich esse auch kein Fleisch.", words:["yo","tampoco","como","carne"], answer:"Yo tampoco como carne|Tampoco como carne yo|Tampoco yo como carne", explain:"tampoco steht vor dem Verb und ersetzt no."},
    {type:"error", q:"No bebo café también.", bad:"también", answer:"tampoco", explain:"In einem verneinten Satz heißt «auch» tampoco, nie también."},
    {type:"error", q:"Hablo español y inglés.", bad:"y", answer:"e", explain:"Vor einem Wort mit i- wird y zu e, damit man die beiden i-Laute unterscheiden kann."},
    {type:"error", q:"¿Bebes té u café?", bad:"u", answer:"o", explain:"u steht nur vor Wörtern mit o- oder ho-. Vor café bleibt es bei o."},
    {type:"error", q:"Soy de Alemania, o vivo en España.", bad:"o", answer:"pero|y", explain:"Hier geht es nicht um eine Auswahl (oder), sondern um einen Gegensatz: pero (aber)."},
    {type:"transform", instr:"Verneine den Satz.", q:"Trabajo los sábados.", answer:"No trabajo los sábados|Yo no trabajo los sábados|Los sábados no trabajo", explain:"no kommt direkt vor das Verb."},
    {type:"transform", instr:"Verneine den Satz.", q:"Mi hermana vive en Barcelona.", answer:"Mi hermana no vive en Barcelona", explain:"no steht zwischen Subjekt und Verb: mi hermana no vive."},
    {type:"transform", instr:"Sag dasselbe mit «nunca» am Satzanfang.", q:"No leo nunca el periódico.", answer:"Nunca leo el periódico|Yo nunca leo el periódico", explain:"Steht nunca vor dem Verb, fällt no weg."},
    {type:"transform", instr:"Antworte mit Nein, in einem ganzen Satz.", q:"¿Comes carne?", answer:"No, no como carne|No, yo no como carne|No como carne", explain:"Das erste no ist «nein», das zweite verneint das Verb. Aus comes (du) wird in der Antwort como (ich)."},
    {type:"translate", q:"Ich trinke keinen Kaffee.", answer:"No bebo café|Yo no bebo café|No tomo café|Yo no tomo café", explain:"«kein» = no vor dem Verb. Das Substantiv steht dann ohne Artikel."},
    {type:"translate", q:"Ich auch nicht.", answer:"Yo tampoco", explain:"«auch nicht» ist ein einziges Wort: tampoco. Nie «no también»."},
    {type:"translate", q:"Wohnst du in Berlin?", answer:"¿Vives en Berlín?|¿Tú vives en Berlín?|¿Vives tú en Berlín?", explain:"Die Frage ist wie der Aussagesatz gebaut, nur mit ¿ ? und Fragemelodie. Berlín schreibt man mit Akzent."},
    {type:"translate", q:"Wir arbeiten sonntags nie.", answer:"Nunca trabajamos los domingos|No trabajamos nunca los domingos|Los domingos no trabajamos nunca|Los domingos nunca trabajamos|No trabajamos los domingos nunca|Nosotros nunca trabajamos los domingos|Nosotros no trabajamos nunca los domingos", explain:"nunca vor dem Verb – oder no vor dem Verb und nunca dahinter. sonntags = los domingos."},
  ],
},
]);
