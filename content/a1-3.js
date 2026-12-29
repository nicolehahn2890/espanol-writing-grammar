/* A1 — Teil 3: Possessiva, Demonstrativa, Zahlen/Uhrzeit/Datum, gustar, reflexive Verben,
   muy/mucho, Präpositionen, ir a / tener que. Schema: CONTENT-GUIDE.md */
AK.add('A1', [
{
  id: "a1_posesivos",
  name: "Los posesivos",
  de: "Possessivbegleiter: mi, tu, su …",
  desc: "mi casa, tus amigos, nuestra profesora — wem gehört was?",
  area: "pronombres",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit den Possessivbegleitern sagst du, <b>wem etwas gehört</b> oder <b>zu wem jemand gehört</b>: <span class="es">mi madre</span> (meine Mutter), <span class="es">tu móvil</span> (dein Handy), <span class="es">nuestros amigos</span> (unsere Freunde). Sie stehen immer <b>vor</b> dem Substantiv.</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Besitzer</th><th>+ Singular</th><th>+ Plural</th><th>Deutsch</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>mi</b></td><td><b>mis</b></td><td>mein(e)</td></tr>
<tr><td>tú</td><td><b>tu</b></td><td><b>tus</b></td><td>dein(e)</td></tr>
<tr><td>él / ella / usted</td><td><b>su</b></td><td><b>sus</b></td><td>sein(e), ihr(e), Ihr(e)</td></tr>
<tr><td>nosotros/-as</td><td><b>nuestro / nuestra</b></td><td><b>nuestros / nuestras</b></td><td>unser(e)</td></tr>
<tr><td>vosotros/-as</td><td><b>vuestro / vuestra</b></td><td><b>vuestros / vuestras</b></td><td>euer / eure</td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>su</b></td><td><b>sus</b></td><td>ihr(e), Ihr(e)</td></tr>
</tbody>
</table>
<h3>Die wichtigste Regel</h3>
<p>Der Possessivbegleiter richtet sich nach dem, <b>was besessen wird</b> — nicht nach dem Besitzer.</p>
<ul>
<li><b>mi, tu, su</b> ändern sich nur in der Zahl: <span class="es">mi hermano → mis hermanos</span>.</li>
<li><b>nuestro</b> und <b>vuestro</b> ändern sich in Zahl <b>und</b> Geschlecht: <span class="es">nuestro piso, nuestra casa, nuestros hijos, nuestras hijas</span>.</li>
</ul>
<div class="ex">Mi hermana vive en Madrid. — Meine Schwester wohnt in Madrid.</div>
<div class="ex">¿Dónde están tus llaves? — Wo sind deine Schlüssel?</div>
<div class="ex">Nuestra profesora es de Chile. — Unsere Lehrerin ist aus Chile.</div>
<h3>su und sus: viele Bedeutungen</h3>
<p><span class="es">su coche</span> kann heißen: <b>sein</b> Auto, <b>ihr</b> Auto (von einer Frau), <b>ihr</b> Auto (von mehreren Personen) oder <b>Ihr</b> Auto (höflich). Meistens ist aus dem Zusammenhang klar, wer gemeint ist. Wenn nicht, sagst du es genauer mit <b>de</b>: <span class="es">el coche de Ana, el coche de mis padres</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen entscheidet der Besitzer über das Wort (sein Hund, ihr Hund). Im Spanischen ist das egal: beides heißt <span class="es">su perro</span>. Wichtig ist nur, ob das Besessene Singular oder Plural ist. Auch wenn mehrere Personen <b>einen</b> Hund haben, heißt es <span class="es">su perro</span> — und eine Person mit zwei Hunden hat <span class="es">sus perros</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><b>Kein Artikel</b> vor dem Possessivbegleiter: <span class="es">mi casa</span>, nicht <span class="es">la mi casa</span>.</li>
<li><b>tu</b> (dein) hat keinen Akzent, <b>tú</b> (du) hat einen: <span class="es">Tú tienes tu libro.</span> Genauso: <b>mi</b> (mein) und <b>mí</b> (mich/mir nach Präposition: <span class="es">para mí</span>).</li>
<li>Bei Körperteilen und Kleidung steht oft der Artikel statt des Possessivbegleiters: <span class="es">Tengo las manos frías.</span> (Meine Hände sind kalt.)</li>
</ul>
<div class="tip"><b>Tipp:</b> Schau immer zuerst auf die Endung des Substantivs. Endet es auf -s (Plural)? Dann braucht auch der Possessivbegleiter ein -s.</div>
`,
  items: [
    {type:"mc", q:"Meine Eltern wohnen in Sevilla: ___ padres viven en Sevilla.", choices:["Mi","Mis","Mes","Míos"], correct:1, explain:"padres ist Plural, also braucht auch der Possessivbegleiter ein -s: mis padres."},
    {type:"mc", q:"Unsere Lehrerin ist aus Chile: ___ profesora es de Chile.", choices:["Nuestro","Nuestra","Nuestras","Nos"], correct:1, explain:"nuestro richtet sich in Zahl und Geschlecht nach dem Substantiv: la profesora ist weiblich und Singular → nuestra."},
    {type:"mc", q:"Welcher Satz ist richtig?", choices:["Es el mi coche.","Es mi coche.","Es mío coche."], correct:1, explain:"Vor dem Possessivbegleiter steht kein Artikel, und vor dem Substantiv heißt es mi (nicht mío)."},
    {type:"mc", q:"Was kann su libro NICHT bedeuten?", choices:["sein Buch","ihr Buch","Ihr Buch (höflich)","unser Buch"], correct:3, explain:"su gehört zu él, ella, usted, ellos, ellas und ustedes. Unser Buch heißt nuestro libro."},
    {type:"mc", q:"Chicos, ¿dónde están ___ mochilas?", choices:["vuestra","vuestros","vuestras","tu"], correct:2, explain:"Du sprichst mehrere Personen an (vosotros), und mochilas ist weiblich und Plural → vuestras."},
    {type:"mc", q:"¿___ tienes ___ pasaporte?", choices:["Tú … tu","Tu … tú","Tu … tu","Tú … tú"], correct:0, explain:"tú mit Akzent heißt du, tu ohne Akzent heißt dein: Tú tienes tu pasaporte."},
    {type:"bucket", q:"su oder sus? Sortiere.", buckets:["su","sus"], entries:[["___ hijos (de María)",1],["___ madre (de los niños)",0],["___ coche (de mis padres)",0],["___ amigas (de Pedro)",1],["___ casa (de Ana y Luis)",0],["___ libros (de la profesora)",1]], explain:"Es zählt nur das Besessene: Singular → su, Plural → sus. Wie viele Besitzer es gibt, spielt keine Rolle."},
    {type:"pairs", q:"Verbinde Deutsch und Spanisch.", pairs:[["mein Bruder","mi hermano"],["meine Brüder","mis hermanos"],["unsere Schwester","nuestra hermana"],["eure Schwestern","vuestras hermanas"],["unser Bruder","nuestro hermano"]], explain:"mi/mis ändern nur die Zahl. nuestro und vuestro passen sich auch im Geschlecht an: nuestro hermano, nuestra hermana."},
    {type:"fill", q:"Tengo dos hermanas. ___ (meine) hermanas son muy simpáticas.", answer:"Mis", explain:"hermanas ist Plural → mis. Das Geschlecht spielt bei mi/mis keine Rolle."},
    {type:"fill", q:"Vivimos en Valencia. ___ (unser/unsere) piso es pequeño.", answer:"Nuestro", hint:"el piso = die Wohnung", explain:"el piso ist männlich und Singular → nuestro piso. Im Deutschen ist Wohnung weiblich, im Spanischen zählt aber das spanische Wort."},
    {type:"fill", q:"Pablo tiene una moto. ___ (sein/seine) moto es roja.", answer:"Su", explain:"Besitzer ist él → su. Weil moto Singular ist, bleibt es bei su."},
    {type:"fill", q:"Señor García, ¿es este ___ (Ihr) paraguas?", answer:"su", hint:"el paraguas = der Regenschirm", explain:"Zur höflichen Anrede usted gehört su."},
    {type:"fill", q:"¿Dónde vivís? ¿Está ___ (euer/eure) casa cerca de aquí?", answer:"vuestra", explain:"Besitzer ist vosotros, casa ist weiblich und Singular → vuestra casa."},
    {type:"fill", q:"Marta y Juan tienen tres hijos. ___ (ihre) hijos estudian en Madrid.", answer:"Sus", explain:"Besitzer sind ellos → su/sus. hijos ist Plural → sus hijos."},
    {type:"cloze", q:"— ¿Es {1} bolígrafo, Ana?\n— No, no es {2} bolígrafo. Es de Luis.", answer:["tu","mi"], explain:"Die Frage geht an Ana (tú) → tu bolígrafo. Ana antwortet über sich selbst → mi bolígrafo."},
    {type:"cloze", q:"Me llamo Laura. {1} padre es médico y {2} madre es profesora. {3} padres trabajan mucho.", answer:["Mi","mi","Mis"], explain:"padre und madre sind Singular → mi. padres ist Plural → mis."},
    {type:"cloze", q:"Tenemos un perro y dos gatos. {1} perro es muy grande y {2} gatos son muy tranquilos.", answer:["Nuestro","nuestros"], explain:"Besitzer ist nosotros: el perro (männlich, Singular) → nuestro; los gatos (männlich, Plural) → nuestros."},
    {type:"sort", q:"Wo ist deine Brille?", words:["¿Dónde","están","tus","gafas?"], answer:"¿Dónde están tus gafas?", explain:"las gafas ist im Spanischen Plural, deshalb están und tus."},
    {type:"sort", q:"Unsere Großeltern haben ein Haus auf dem Land.", words:["nuestros","abuelos","tienen","una casa","en el campo"], answer:"Nuestros abuelos tienen una casa en el campo|En el campo nuestros abuelos tienen una casa", explain:"Der Possessivbegleiter steht direkt vor dem Substantiv: nuestros abuelos."},
    {type:"error", q:"Mis hermano tiene veinte años.", bad:"Mis", answer:"Mi", explain:"hermano ist Singular, also mi hermano. mis steht nur vor einem Plural."},
    {type:"error", q:"Nuestro casa está cerca de la playa.", bad:"Nuestro", answer:"Nuestra", explain:"casa ist weiblich → nuestra casa. nuestro passt sich dem Geschlecht des Substantivs an."},
    {type:"error", q:"Mis padres pasean con sus perro por el parque.", bad:"sus", answer:"su", explain:"Es ist nur ein Hund (Singular) → su perro. Dass es zwei Besitzer sind, ändert nichts."},
    {type:"error", q:"¿Tú hermano vive en Alemania?", bad:"Tú", answer:"Tu", explain:"dein = tu ohne Akzent. tú mit Akzent bedeutet du."},
    {type:"transform", instr:"Setze die Wortgruppe in den Plural.", q:"mi amigo", answer:"mis amigos", explain:"Wird das Substantiv Plural, bekommt auch der Possessivbegleiter ein -s: mis amigos."},
    {type:"transform", instr:"Ersetze den Besitzer durch einen Possessivbegleiter.", q:"el coche de Carlos", answer:"su coche", explain:"Carlos = él → su. Der Artikel el fällt weg."},
    {type:"transform", instr:"Ersetze den Besitzer durch einen Possessivbegleiter.", q:"las amigas de mis padres", answer:"sus amigas", explain:"mis padres = ellos → su/sus. amigas ist Plural → sus amigas."},
    {type:"translate", q:"Mein Bruder ist Lehrer.", answer:"Mi hermano es profesor|Mi hermano es maestro", explain:"mi + Singular. Bei Berufen steht nach ser kein Artikel."},
    {type:"translate", q:"Unsere Freunde sind aus Mexiko.", answer:"Nuestros amigos son de México|Nuestros amigos son de Méjico|Nuestros amigos son mexicanos", explain:"amigos ist männlich und Plural → nuestros amigos."},
    {type:"translate", q:"Anas Eltern wohnen in Bilbao. (Sage: ihre Eltern)", answer:"Sus padres viven en Bilbao", explain:"ihre (von Ana) = su/sus. padres ist Plural → sus padres."},
    {type:"translate", q:"Das ist mein Auto.", answer:"Es mi coche|Este es mi coche|Ese es mi coche|Es mi auto|Este es mi auto|Ese es mi auto", explain:"mi coche ohne Artikel — nicht el mi coche."},
  ],
},
{
  id: "a1_demostrativos",
  name: "Los demostrativos",
  de: "Demonstrativa: este, ese, aquel",
  desc: "este libro, esa casa, aquellas montañas — hier, da und dort",
  area: "pronombres",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit den Demonstrativa <b>zeigst</b> du auf Personen und Dinge: <span class="es">este libro</span> (dieses Buch hier), <span class="es">esa casa</span> (das Haus da), <span class="es">aquel hotel</span> (das Hotel dort drüben). Das Spanische unterscheidet dabei <b>drei Entfernungen</b> — das Deutsche meist nur zwei.</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Entfernung</th><th>männlich</th><th>weiblich</th><th>Ortswort</th></tr></thead>
<tbody>
<tr><td>nah bei mir</td><td><b>este</b> / <b>estos</b></td><td><b>esta</b> / <b>estas</b></td><td>aquí (hier)</td></tr>
<tr><td>nah bei dir, etwas entfernt</td><td><b>ese</b> / <b>esos</b></td><td><b>esa</b> / <b>esas</b></td><td>ahí (da)</td></tr>
<tr><td>weit weg von uns beiden</td><td><b>aquel</b> / <b>aquellos</b></td><td><b>aquella</b> / <b>aquellas</b></td><td>allí (dort)</td></tr>
</tbody>
</table>
<p>Das Demonstrativum richtet sich in <b>Geschlecht und Zahl</b> nach dem Substantiv. Achtung: Die männlichen Formen im Singular enden <b>nicht</b> auf -o: <span class="es">este chico</span>, <span class="es">ese chico</span>, <span class="es">aquel chico</span>.</p>
<div class="ex">Este café está muy bueno. — Dieser Kaffee (hier) schmeckt sehr gut.</div>
<div class="ex">¿De quién es esa mochila de ahí? — Wem gehört der Rucksack da?</div>
<div class="ex">Aquellas montañas de allí son muy altas. — Die Berge dort drüben sind sehr hoch.</div>
<h3>Ohne Substantiv</h3>
<p>Die Formen können auch allein stehen, wenn klar ist, wovon man spricht: <span class="es">Esta es mi amiga Lucía.</span> (Das ist meine Freundin Lucía.) — <span class="es">¿Qué zapatos quieres? — Estos.</span></p>
<h3>esto, eso, aquello</h3>
<p>Diese drei Formen sind <b>neutral</b>. Du benutzt sie für etwas, das du <b>nicht kennst oder nicht benennst</b>, oder für eine ganze Situation. Sie stehen <b>nie vor einem Substantiv</b> und haben keinen Plural.</p>
<div class="ex">¿Qué es esto? — Was ist das (hier)?</div>
<div class="ex">Eso es muy interesante. — Das ist sehr interessant.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagst du „Das ist meine Schwester“ und „Das sind meine Eltern“ — immer mit „das“. Im Spanischen passt sich das Wort an die Person an: <span class="es">Esta es mi hermana.</span> / <span class="es">Estos son mis padres.</span> Falsch ist: <span class="es">Esto es mi hermana.</span> Und: <span class="es">esto</span> ist nicht die männliche Form! Dieses Buch heißt <span class="es">este libro</span>, nicht <span class="es">esto libro</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><b>este</b> oder <b>ese</b>? Was du in der Hand hast oder was direkt bei dir ist: <span class="es">este</span>. Was dein Gesprächspartner hat oder was ein Stück entfernt ist: <span class="es">ese</span>.</li>
<li><b>aquel</b> hat im Plural und in der weiblichen Form ein Doppel-l: <span class="es">aquellos, aquella, aquellas</span>.</li>
<li>Für Zeit: <span class="es">esta semana</span> (diese Woche), <span class="es">este año</span> (dieses Jahr), <span class="es">esta tarde</span> (heute Nachmittag).</li>
</ul>
<div class="tip"><b>Tipp:</b> Merke dir drei Paare: <span class="es">este – aquí</span>, <span class="es">ese – ahí</span>, <span class="es">aquel – allí</span>.</div>
`,
  items: [
    {type:"mc", q:"Aquí tengo un libro. ___ libro es muy interesante.", choices:["Este","Esto","Esta","Aquel"], correct:0, explain:"Das Buch ist bei mir (aquí) → este. libro ist männlich; esto steht nie vor einem Substantiv."},
    {type:"mc", q:"— ¿Qué es ___?\n— Es un regalo para ti.", choices:["este","esta","esto","estos"], correct:2, explain:"Du weißt noch nicht, was es ist, und nennst kein Substantiv → neutrale Form esto."},
    {type:"mc", q:"___ montañas de allí son muy altas.", choices:["Aquellos","Aquellas","Estas","Aquello"], correct:1, explain:"allí = weit weg → aquel-. montañas ist weiblich und Plural → aquellas."},
    {type:"mc", q:"Welcher Satz ist richtig?", choices:["Esto coche es nuevo.","Este coche es nuevo.","Esta coche es nuevo."], correct:1, explain:"coche ist männlich → este coche. esto ist neutral und steht nie vor einem Substantiv."},
    {type:"mc", q:"Welches Ortswort gehört zu ese / esa?", choices:["aquí","ahí","allí"], correct:1, explain:"este – aquí (hier), ese – ahí (da), aquel – allí (dort drüben)."},
    {type:"mc", q:"No comprendo ___ palabras del texto.", choices:["estos","esta","estas","esto"], correct:2, explain:"palabras ist weiblich und Plural → estas palabras."},
    {type:"bucket", q:"Wo ist die Person oder Sache? Ordne dem passenden Ortswort zu.", buckets:["aquí (bei mir)","ahí (da, bei dir)","allí (weit weg)"], entries:[["este chico",0],["esa mesa",1],["aquellos árboles",2],["estas llaves",0],["ese bar",1],["aquella iglesia",2]], explain:"este/esta → aquí, ese/esa → ahí, aquel/aquella → allí. Das gilt auch für die Pluralformen."},
    {type:"pairs", q:"Verbinde Singular und Plural.", pairs:[["este","estos"],["esa","esas"],["aquel","aquellos"],["esta","estas"],["aquella","aquellas"]], explain:"Männlich: este → estos, aquel → aquellos (nicht estes oder aqueles). Weiblich: einfach -s anhängen."},
    {type:"fill", q:"Mira, aquí tengo las fotos. ___ fotos son de mi viaje a Perú.", answer:"Estas", explain:"Die Fotos sind bei mir (aquí) → est-. fotos ist weiblich und Plural → estas."},
    {type:"fill", q:"¿Ves ___ casa de allí? Es la casa de mis abuelos.", answer:"aquella|esa", explain:"allí = weit weg von beiden → aquel-. casa ist weiblich → aquella."},
    {type:"fill", q:"¿De quién es ___ mochila de ahí?", answer:"esa", hint:"la mochila = der Rucksack", explain:"ahí = da, etwas entfernt → es-. mochila ist weiblich → esa."},
    {type:"fill", q:"No sé qué es ___ de aquí. ¿Es una fruta?", answer:"esto", explain:"Du weißt nicht, was es ist → neutrale Form. Es ist bei dir (aquí) → esto."},
    {type:"fill", q:"___ chicos de allí son mis compañeros de clase.", answer:"Aquellos|Esos", explain:"allí → aquel-. chicos ist männlich und Plural → aquellos (mit Doppel-l)."},
    {type:"fill", q:"Vivo aquí, en ___ ciudad. Es muy bonita.", answer:"esta", explain:"Die Stadt, in der ich gerade bin (aquí) → est-. ciudad ist weiblich → esta ciudad."},
    {type:"cloze", q:"— ¿Cuánto cuestan {1} zapatos de aquí?\n— Cuarenta euros.\n— ¿Y {2} botas de allí?", answer:["estos","aquellas|esas"], explain:"aquí → estos zapatos (männlich, Plural). allí → aquellas botas (weiblich, Plural)."},
    {type:"cloze", q:"— ¿Qué es {1} que tienes ahí?\n— ¿{2} de aquí? Es un regalo para mi madre.", answer:["eso","Esto"], explain:"Unbekanntes ohne Substantiv → neutrale Form. Beim anderen (ahí) → eso; bei mir selbst (aquí) → esto."},
    {type:"cloze", q:"Mira la foto: {1} señor de aquí es mi abuelo y {2} señora de aquí es mi abuela. {3} niños de allí, al fondo, son mis primos.", answer:["este","esta","Aquellos|Esos"], explain:"aquí → este señor, esta señora. allí → aquellos niños."},
    {type:"sort", q:"Das ist meine Freundin Lucía.", words:["esta","es","mi","amiga","Lucía"], answer:"Esta es mi amiga Lucía", explain:"Beim Vorstellen passt sich das Demonstrativum an die Person an: esta (weiblich), nicht esto."},
    {type:"sort", q:"Wie viel kostet das T-Shirt da?", words:["¿Cuánto","cuesta","esa","camiseta?"], answer:"¿Cuánto cuesta esa camiseta?", explain:"Das Demonstrativum steht direkt vor dem Substantiv: esa camiseta."},
    {type:"error", q:"Esto libro es muy interesante.", bad:"Esto", answer:"Este", explain:"Vor einem männlichen Substantiv steht este. esto ist neutral und steht immer allein."},
    {type:"error", q:"Estos casas son muy caras.", bad:"Estos", answer:"Estas", explain:"casas ist weiblich und Plural → estas casas."},
    {type:"error", q:"¿Qué es este? ¿Un regalo para mí?", bad:"este", answer:"esto", explain:"Wenn du etwas Unbekanntes meinst und kein Substantiv nennst, brauchst du die neutrale Form esto."},
    {type:"error", q:"Aquel mujer de allí es mi profesora.", bad:"Aquel", answer:"Aquella", explain:"mujer ist weiblich → aquella mujer."},
    {type:"transform", instr:"Setze den Satz in den Plural.", q:"Este coche es rápido.", answer:"Estos coches son rápidos", explain:"este → estos (nicht estes). Verb und Adjektiv gehen mit in den Plural."},
    {type:"transform", instr:"Setze den Satz in den Singular.", q:"Esas chicas son españolas.", answer:"Esa chica es española", explain:"esas → esa. Verb und Adjektiv stehen dann auch im Singular."},
    {type:"transform", instr:"Das Haus ist jetzt weit weg (allí). Ändere nur das Demonstrativum.", q:"Esta casa es grande.", answer:"Aquella casa es grande", explain:"Weit weg von beiden Sprechern → aquel-. casa ist weiblich → aquella."},
    {type:"translate", q:"Dieses Buch ist teuer.", answer:"Este libro es caro", explain:"libro ist männlich → este libro, nicht esto libro."},
    {type:"translate", q:"Was ist das?", answer:"¿Qué es esto?|¿Qué es eso?|¿Qué es aquello?", explain:"Für etwas Unbekanntes nimmst du die neutrale Form: esto (hier), eso (da) oder aquello (dort)."},
    {type:"translate", q:"Das ist meine Schwester.", answer:"Esta es mi hermana|Esa es mi hermana|Ésta es mi hermana|Ésa es mi hermana|Es mi hermana", explain:"Bei Personen passt sich das Demonstrativum an: esta (weiblich). Esto es mi hermana ist falsch."},
    {type:"translate", q:"Das Haus dort drüben ist sehr alt.", answer:"Aquella casa es muy antigua|Aquella casa es muy vieja|Aquella casa de allí es muy antigua|Aquella casa de allí es muy vieja", hint:"alt (bei Häusern) = antiguo", explain:"dort drüben = weit weg → aquella casa."},
  ],
},
{
  id: "a1_numeros",
  name: "Números, hora y fecha",
  de: "Zahlen, Uhrzeit & Datum",
  desc: "veintiún años, son las tres y media, el 3 de mayo",
  area: "lexico",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Alter, Preise, Telefonnummern, Termine: Zahlen brauchst du jeden Tag. Hier lernst du die Zahlen bis 1000, die Uhrzeit und das Datum.</p>
<h3>Die Zahlen</h3>
<table>
<thead><tr><th>0–10</th><th>11–20</th><th>Zehner</th><th>Hunderter</th></tr></thead>
<tbody>
<tr><td>cero, uno, dos, tres, cuatro, cinco</td><td>once, doce, trece, catorce, quince</td><td>veinte, treinta, cuarenta, cincuenta</td><td>cien, doscientos, trescientos, cuatrocientos</td></tr>
<tr><td>seis, siete, ocho, nueve, diez</td><td>dieciséis, diecisiete, dieciocho, diecinueve, veinte</td><td>sesenta, setenta, ochenta, noventa</td><td><b>quinientos</b>, seiscientos, <b>setecientos</b>, ochocientos, <b>novecientos</b>, mil</td></tr>
</tbody>
</table>
<ul>
<li><b>16–29 in einem Wort:</b> <span class="es">dieciséis, veintiuno, veintidós, veintitrés, veintiséis</span>.</li>
<li><b>Ab 31 mit y:</b> <span class="es">treinta y uno, cuarenta y cinco, noventa y nueve</span>.</li>
<li><b>100</b> allein heißt <span class="es">cien</span>, mit weiteren Zahlen <span class="es">ciento</span>: <span class="es">cien euros</span>, aber <span class="es">ciento veinte euros</span>. Zwischen Hunderter und Zehner steht <b>kein</b> y.</li>
<li><b>uno</b> wird vor einem Substantiv zu <b>un</b> oder <b>una</b>: <span class="es">un euro, una semana, veintiún años, veintiuna personas, treinta y un días</span>.</li>
<li>Die Hunderter ab 200 haben eine weibliche Form: <span class="es">doscientas personas</span>.</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen kommt der Einer zuerst (fünf-und-vierzig), im Spanischen der Zehner: <span class="es">cuarenta y cinco</span>. Und das Alter gibst du mit <b>tener</b> an, nicht mit ser: <span class="es">Tengo veintiún años.</span></div>
<h3>Die Uhrzeit</h3>
<p>Frage: <span class="es">¿Qué hora es?</span> Antwort mit <b>es la</b> (nur bei ein Uhr) oder <b>son las</b> (alle anderen Stunden).</p>
<div class="ex">Es la una. · Son las tres en punto. — Es ist ein Uhr. · Es ist genau drei Uhr.</div>
<div class="ex">Son las tres y diez / y cuarto / y media. — 3:10 / 3:15 / 3:30</div>
<div class="ex">Son las cuatro menos veinte / menos cuarto. — 3:40 / 3:45</div>
<p>Bis zur halben Stunde rechnest du mit <b>y</b>, danach mit <b>menos</b> von der nächsten Stunde. Wann etwas passiert, sagst du mit <b>a</b>: <span class="es">La clase es a las nueve.</span> Tageszeit: <span class="es">de la mañana, de la tarde, de la noche</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> „Halb vier“ ist auf Spanisch <span class="es">las tres y media</span> (drei und eine halbe). <span class="es">Las cuatro y media</span> ist halb fünf!</div>
<h3>Datum und Wochentage</h3>
<p>Das Datum bildest du mit <b>el + Zahl + de + Monat</b>: <span class="es">el 3 de mayo</span>, <span class="es">el quince de agosto</span>. Du benutzt die normale Zahl (tres), nicht „dritter“. Monate und Wochentage schreibt man <b>klein</b>.</p>
<ul>
<li><span class="es">lunes, martes, miércoles, jueves, viernes, sábado, domingo</span></li>
<li><span class="es">el lunes</span> = am Montag · <span class="es">los lunes</span> = montags, jeden Montag</li>
<li><span class="es">en mayo</span> = im Mai · <span class="es">en verano</span> = im Sommer</li>
</ul>
<div class="tip"><b>Tipp:</b> „am“ beim Datum und beim Wochentag ist einfach der Artikel <span class="es">el</span> — ohne Präposition: <span class="es">La fiesta es el sábado.</span></div>
`,
  items: [
    {type:"mc", q:"Tengo ___ años. (21)", choices:["veintiuno","veintiún","veinte y uno","veintiuna"], correct:1, explain:"Vor einem männlichen Substantiv wird uno zu un: veintiún años. Die Zahlen bis 29 schreibt man in einem Wort."},
    {type:"mc", q:"Wie schreibt man 16?", choices:["diez y seis","diecisiés","dieciséis","deciséis"], correct:2, explain:"16 bis 19 schreibt man zusammen: dieci + seis. Der Akzent steht auf dem e: dieciséis."},
    {type:"mc", q:"Son las tres menos cuarto. Wie spät ist es?", choices:["2:45","3:15","3:45","2:15"], correct:0, explain:"menos cuarto = Viertel vor. Du ziehst eine Viertelstunde von drei Uhr ab: 2:45."},
    {type:"mc", q:"13:00 Uhr: ___ la una.", choices:["Son","Es","Está","Hay"], correct:1, explain:"Nur bei ein Uhr steht das Verb im Singular: Es la una. Sonst: Son las …"},
    {type:"mc", q:"Mi cumpleaños es ___.", choices:["el 3 de mayo","el 3. mayo","en 3 de mayo","al 3 mayo"], correct:0, explain:"Datum: el + Zahl + de + Monat. Kein Punkt nach der Zahl und keine Präposition für am."},
    {type:"mc", q:"Wie heißt 500?", choices:["cincocientos","cinco cientos","quinientos","quiniento"], correct:2, explain:"500 ist unregelmäßig: quinientos. Genauso unregelmäßig sind setecientos (700) und novecientos (900)."},
    {type:"bucket", q:"cien oder ciento?", buckets:["cien","ciento"], entries:[["___ euros",0],["___ cincuenta euros",1],["___ personas",0],["___ dos páginas",1],["___ años",0]], explain:"Genau 100 = cien. Folgen noch Zehner oder Einer, heißt es ciento: ciento cincuenta, ciento dos."},
    {type:"pairs", q:"Verbinde Uhrzeit und Satz.", pairs:[["1:00","Es la una"],["2:30","Son las dos y media"],["4:15","Son las cuatro y cuarto"],["6:45","Son las siete menos cuarto"],["12:10","Son las doce y diez"]], explain:"Bis zur halben Stunde mit y, danach mit menos von der nächsten Stunde. Nur bei ein Uhr: Es la una."},
    {type:"fill", q:"En la clase hay ___ (21) alumnas.", answer:"veintiuna", explain:"Vor einem weiblichen Substantiv wird uno zu una: veintiuna alumnas."},
    {type:"fill", q:"8:30 → Son las ocho ___ media.", answer:"y", explain:"Minuten nach der vollen Stunde hängst du mit y an: las ocho y media = halb neun."},
    {type:"fill", q:"9:45 → Son las diez ___ cuarto.", answer:"menos", explain:"Nach der halben Stunde rechnest du von der nächsten Stunde zurück: las diez menos cuarto."},
    {type:"fill", q:"Mi cumpleaños es ___ 12 de octubre.", answer:"el", explain:"am + Datum ist auf Spanisch nur der Artikel el: el 12 de octubre."},
    {type:"fill", q:"La clase de español es ___ las nueve.", answer:"a", explain:"Wann etwas stattfindet (um … Uhr), sagst du mit a: a las nueve."},
    {type:"fill", q:"El hotel tiene ___ (700) habitaciones.", answer:"setecientas", hint:"la habitación = das Zimmer", explain:"700 ist unregelmäßig (sete-, nicht siete-). habitaciones ist weiblich, deshalb setecientas."},
    {type:"cloze", q:"(5:20)\n— ¿Qué hora {1}?\n— {2} las cinco {3} veinte.", answer:["es","Son","y"], explain:"Die Frage steht immer im Singular: ¿Qué hora es? Die Antwort ab zwei Uhr im Plural: Son las cinco y veinte."},
    {type:"cloze", q:"— ¿Cuándo es tu cumpleaños?\n— Es {1} quince {2} agosto.\n— ¡Ah, {3} verano!", answer:["el","de","en"], explain:"Datum: el + Zahl + de + Monat. Monate und Jahreszeiten stehen mit en: en agosto, en verano."},
    {type:"cloze", q:"Tengo {1} hermano y {2} hermana. Mi hermano tiene treinta y {3} años. (31)", answer:["un","una","un"], explain:"uno wird vor einem Substantiv zu un (männlich) oder una (weiblich) — auch in treinta y un años."},
    {type:"sort", q:"Es ist Viertel nach vier.", words:["son","las","cuatro","y","cuarto"], answer:"Son las cuatro y cuarto", explain:"Son las + Stunde + y + Minuten. cuarto ist die Viertelstunde, cuatro die Zahl vier."},
    {type:"sort", q:"Der Film beginnt um zwanzig vor zehn.", words:["la película","empieza","a las","diez","menos","veinte"], answer:"La película empieza a las diez menos veinte", explain:"um … Uhr = a las …; zwanzig vor zehn = las diez menos veinte."},
    {type:"error", q:"Son la una y media.", bad:"Son", answer:"Es", explain:"Bei ein Uhr steht das Verb im Singular: Es la una y media."},
    {type:"error", q:"Mi abuelo tiene ochenta y uno años.", bad:"uno", answer:"un", explain:"Vor einem männlichen Substantiv wird uno zu un: ochenta y un años."},
    {type:"error", q:"El concierto es en las ocho.", bad:"en", answer:"a", explain:"Uhrzeiten stehen mit a: a las ocho."},
    {type:"error", q:"En lunes tengo clase de español.", bad:"En", answer:"El|Los", explain:"am Montag = el lunes, montags = los lunes. Vor Wochentagen steht keine Präposition."},
    {type:"transform", instr:"Schreibe die Uhrzeit als ganzen Satz in Worten.", q:"10:30", answer:"Son las diez y media|Son las diez y treinta", explain:"Son las + Stunde; halb = y media. Halb elf ist also las diez y media."},
    {type:"transform", instr:"Schreibe die Uhrzeit als ganzen Satz in Worten.", q:"8:45", answer:"Son las nueve menos cuarto|Son las ocho y cuarenta y cinco", explain:"Nach der halben Stunde rechnest du mit menos von der nächsten Stunde: las nueve menos cuarto."},
    {type:"transform", instr:"Schreibe die Zahl in Worten.", q:"110", answer:"ciento diez", explain:"100 + weitere Zahl = ciento. Zwischen Hunderter und Zehner steht kein y."},
    {type:"translate", q:"Es ist ein Uhr.", answer:"Es la una|Es la una en punto", explain:"Bei ein Uhr: es la (Singular). Ab zwei Uhr: son las."},
    {type:"translate", q:"Die Party ist am Samstag.", answer:"La fiesta es el sábado", explain:"am Samstag = el sábado, ohne Präposition. Wochentage schreibt man klein."},
    {type:"translate", q:"Um wie viel Uhr ist das Abendessen?", answer:"¿A qué hora es la cena?", hint:"das Abendessen = la cena", explain:"Um wie viel Uhr = ¿A qué hora …? Die Präposition a steht am Anfang der Frage."},
    {type:"translate", q:"Ich bin dreißig Jahre alt.", answer:"Tengo treinta años|Yo tengo treinta años|Tengo 30 años|Yo tengo 30 años", explain:"Das Alter steht mit tener: Tengo treinta años — nicht Soy treinta años."},
  ],
},
{
  id: "a1_gustar",
  name: "El verbo gustar",
  de: "gustar: mögen und gefallen",
  desc: "me gusta el café, me gustan los gatos, a mí también",
  area: "pronombres",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <b>gustar</b> sagst du, was du magst und was du gern machst: <span class="es">Me gusta el café.</span> (Ich mag Kaffee.) <span class="es">Me gusta bailar.</span> (Ich tanze gern.)</p>
<h3>So funktioniert gustar</h3>
<p>gustar funktioniert wie das deutsche <b>gefallen</b>: <span class="es">Me gusta la ciudad</span> = Mir gefällt die Stadt. Die Sache, die gefällt, bestimmt die Verbform. Die Person steht als kleines Pronomen davor.</p>
<table>
<thead><tr><th>(betont)</th><th>Pronomen</th><th>Verb</th><th>Was gefällt?</th></tr></thead>
<tbody>
<tr><td>(a mí)</td><td><b>me</b></td><td rowspan="3"><b>gusta</b></td><td rowspan="3">el café, la playa (Singular)<br>bailar, leer (Infinitiv)</td></tr>
<tr><td>(a ti)</td><td><b>te</b></td></tr>
<tr><td>(a él / a ella / a usted)</td><td><b>le</b></td></tr>
<tr><td>(a nosotros/-as)</td><td><b>nos</b></td><td rowspan="3"><b>gustan</b></td><td rowspan="3">los gatos, las fresas (Plural)</td></tr>
<tr><td>(a vosotros/-as)</td><td><b>os</b></td></tr>
<tr><td>(a ellos / a ellas / a ustedes)</td><td><b>les</b></td></tr>
</tbody>
</table>
<p>Du brauchst also fast immer nur zwei Formen: <b>gusta</b> (eine Sache oder eine Tätigkeit) und <b>gustan</b> (mehrere Sachen). Jedes Pronomen kann mit beiden Formen stehen.</p>
<div class="ex">Me gusta el chocolate. — Ich mag Schokolade.</div>
<div class="ex">¿Te gustan los perros? — Magst du Hunde?</div>
<div class="ex">Nos gusta cocinar y comer. — Wir kochen und essen gern.</div>
<div class="ex">No me gusta el invierno. — Ich mag den Winter nicht.</div>
<h3>Mit a + Person</h3>
<p>Wenn du die Person nennst oder betonst, steht sie mit <b>a</b> am Satzanfang. Das kleine Pronomen bleibt trotzdem stehen: <span class="es">A Carlos <b>le</b> gusta el fútbol.</span> · <span class="es">A mis padres <b>les</b> gusta viajar.</span> · <span class="es">A mí <b>me</b> gusta el té.</span></p>
<h3>Zustimmen und widersprechen</h3>
<ul>
<li><span class="es">Me gusta el cine. — <b>A mí también.</b></span> (Mir auch.) / <span class="es"><b>A mí no.</b></span> (Mir nicht.)</li>
<li><span class="es">No me gusta el pescado. — <b>A mí tampoco.</b></span> (Mir auch nicht.) / <span class="es"><b>A mí sí.</b></span> (Mir schon.)</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> „Ich mag Kaffee“ wird nicht mit yo gebildet. Falsch: <span class="es">Yo gusto el café.</span> Richtig: <span class="es">Me gusta el café.</span> Außerdem braucht die Sache einen <b>Artikel</b> (oder mi, este …), auch wenn im Deutschen keiner steht: <span class="es">Me gusta <b>el</b> café.</span> / <span class="es">Me gustan <b>los</b> gatos.</span> Nur vor dem Infinitiv steht kein Artikel.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Mehrere Infinitive → trotzdem <b>gusta</b>: <span class="es">Me gusta leer y escribir.</span></li>
<li>Bei gustar antwortest du mit <span class="es">A mí también</span>, nicht mit <span class="es">Yo también</span>.</li>
<li><b>mucho</b> steht direkt nach dem Verb: <span class="es">Me gusta mucho esta ciudad.</span></li>
<li><b>mí</b> hat einen Akzent, <b>ti</b> hat keinen: <span class="es">a mí, a ti</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Übersetze im Kopf mit „gefallen“: Die Katzen gefallen mir → <span class="es">Me gustan los gatos.</span></div>
`,
  items: [
    {type:"mc", q:"Me ___ el chocolate.", choices:["gusto","gusta","gustan","gustas"], correct:1, explain:"el chocolate ist eine Sache im Singular → gusta. Das Verb richtet sich nach der Sache, nicht nach der Person."},
    {type:"mc", q:"A Carlos ___ gusta el fútbol.", choices:["se","él","le","les"], correct:2, explain:"Zu él/ella gehört das Pronomen le. Es steht auch dann, wenn die Person mit a Carlos schon genannt ist."},
    {type:"mc", q:"— Me gusta el cine.\n— ___ (Du stimmst zu.)", choices:["Yo también.","A mí también.","A mí tampoco.","Yo tampoco."], correct:1, explain:"Bei gustar stimmst du mit A mí también zu. Yo también passt nur zu normalen Verben."},
    {type:"mc", q:"— No me gusta el pescado.\n— ___ (Du magst ihn auch nicht.)", choices:["A mí también.","Yo tampoco.","A mí tampoco.","A mí sí."], correct:2, explain:"Auf einen verneinten Satz mit gustar antwortest du zustimmend mit A mí tampoco (mir auch nicht)."},
    {type:"mc", q:"Welcher Satz ist richtig?", choices:["Me gusta café.","Yo gusto el café.","Me gusta el café.","Me gusto el café."], correct:2, explain:"gustar funktioniert wie gefallen: me gusta. Die Sache braucht einen Artikel: el café."},
    {type:"mc", q:"Nos ___ bailar y cantar.", choices:["gusta","gustan","gustamos"], correct:0, explain:"Vor Infinitiven steht immer gusta — auch wenn es zwei Tätigkeiten sind."},
    {type:"bucket", q:"gusta oder gustan?", buckets:["gusta","gustan"], entries:[["Me ___ la playa.",0],["Me ___ las películas de terror.",1],["Me ___ leer.",0],["Me ___ tus zapatos.",1],["Me ___ este bar.",0],["Me ___ los lunes.",1]], explain:"Singular oder Infinitiv → gusta. Plural → gustan."},
    {type:"pairs", q:"Welches Pronomen gehört zu welcher Person?", pairs:[["a mí","me"],["a ti","te"],["a ella","le"],["a nosotros","nos"],["a vosotros","os"]], explain:"Die betonte Form mit a und das kleine Pronomen gehören zusammen: a mí me, a ti te, a ella le, a nosotros nos, a vosotros os."},
    {type:"fill", q:"Ana, ¿___ gusta la paella?", answer:"te", explain:"Du sprichst Ana mit tú an → te gusta."},
    {type:"fill", q:"A nosotros ___ gusta mucho esta ciudad.", answer:"nos", explain:"Zu a nosotros gehört nos. Das Pronomen muss stehen, auch wenn a nosotros schon da ist."},
    {type:"fill", q:"A mí me ___ (gustar) las fresas.", answer:"gustan", hint:"la fresa = die Erdbeere", explain:"las fresas ist Plural → gustan."},
    {type:"fill", q:"¿Os ___ (gustar) vivir en Madrid?", answer:"gusta", explain:"vivir ist ein Infinitiv → gusta. os ändert nichts an der Verbform."},
    {type:"fill", q:"A Lucía y a Marta ___ gustan los perros.", answer:"les", explain:"Zwei Personen (ellas) → les."},
    {type:"fill", q:"No me gusta ___ té, pero me gusta mucho el café.", answer:"el", explain:"Die Sache braucht bei gustar einen Artikel: el té. Im Deutschen steht hier keiner."},
    {type:"cloze", q:"— ¿{1} gusta el fútbol, Pablo?\n— No, no {2} gusta nada. ¿Y a ti?\n— A mí {3}. Es muy aburrido.", answer:["Te","me","tampoco"], explain:"Frage an Pablo → te; Pablo über sich → me. Zustimmung zu einem verneinten Satz: A mí tampoco."},
    {type:"cloze", q:"A mi hermano {1} {2} (gustar) los videojuegos, pero a mí no {3} gustan.", answer:["le","gustan","me"], explain:"a mi hermano → le; los videojuegos ist Plural → gustan; a mí → me."},
    {type:"cloze", q:"— Me {1} (gustar) mucho las películas españolas.\n— A mí {2}. ¡Son geniales! ¿Y te {3} (gustar) ir al cine?", answer:["gustan","también","gusta"], explain:"las películas (Plural) → gustan. Zustimmung: A mí también. ir ist ein Infinitiv → gusta."},
    {type:"sort", q:"Meine Schwester mag Katzen.", words:["a","mi","hermana","le","gustan","los","gatos"], answer:"A mi hermana le gustan los gatos|Los gatos le gustan a mi hermana", explain:"a + Person steht meist vorn; le bleibt direkt vor dem Verb."},
    {type:"sort", q:"Wir mögen den Winter überhaupt nicht.", words:["no","nos","gusta","nada","el","invierno"], answer:"No nos gusta nada el invierno|El invierno no nos gusta nada", explain:"no steht vor dem Pronomen: no nos gusta. nada verstärkt die Verneinung."},
    {type:"error", q:"Me gusta los animales.", bad:"gusta", answer:"gustan", explain:"los animales ist Plural → gustan."},
    {type:"error", q:"A Pedro se gusta el tenis.", bad:"se", answer:"le", explain:"Bei gustar heißt das Pronomen für él/ella le, nicht se."},
    {type:"error", q:"Yo gusta la música clásica.", bad:"Yo", answer:"Me", explain:"gustar steht nicht mit yo, sondern mit me: Me gusta la música clásica."},
    {type:"error", q:"Nos gustamos las vacaciones.", bad:"gustamos", answer:"gustan", explain:"Das Verb richtet sich nach der Sache: las vacaciones ist Plural → gustan."},
    {type:"transform", instr:"Setze das, was gefällt, in den Plural.", q:"Me gusta este libro.", answer:"Me gustan estos libros", explain:"estos libros ist Plural → gustan."},
    {type:"transform", instr:"Nenne die Person am Satzanfang: Ana.", q:"Le gusta bailar.", answer:"A Ana le gusta bailar", explain:"Die Person steht mit a davor; le bleibt trotzdem stehen."},
    {type:"transform", instr:"Stelle die passende Frage an einen Freund (tú).", q:"Me gusta el jazz.", answer:"¿Te gusta el jazz?|¿A ti te gusta el jazz?|¿Te gusta el jazz a ti?", explain:"me → te. Die Verbform gusta bleibt, weil el jazz Singular ist."},
    {type:"translate", q:"Ich mag Kaffee.", answer:"Me gusta el café|A mí me gusta el café", explain:"Nicht Yo gusto. Und el café braucht den Artikel."},
    {type:"translate", q:"Magst du Katzen?", answer:"¿Te gustan los gatos?|¿A ti te gustan los gatos?", explain:"los gatos ist Plural → gustan, mit Artikel los."},
    {type:"translate", q:"Wir tanzen gern.", answer:"Nos gusta bailar|A nosotros nos gusta bailar|A nosotras nos gusta bailar", explain:"gern + Verb = gustar + Infinitiv: Nos gusta bailar."},
    {type:"translate", q:"Meine Mutter mag dieses Lied nicht.", answer:"A mi madre no le gusta esta canción|A mi mamá no le gusta esta canción|Esta canción no le gusta a mi madre", hint:"das Lied = la canción", explain:"A mi madre + le. Das no steht vor dem Pronomen: no le gusta."},
  ],
},
{
  id: "a1_reflexivos",
  name: "Verbos reflexivos",
  de: "Reflexive Verben & Tagesablauf",
  desc: "me levanto, te duchas, se acuesta — dein Tag auf Spanisch",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wenn du deinen <b>Tagesablauf</b> beschreibst, brauchst du reflexive Verben: aufstehen, duschen, sich anziehen, ins Bett gehen. Auch <span class="es">Me llamo …</span> (Ich heiße …) ist ein reflexives Verb. Im Wörterbuch erkennst du diese Verben am <b>-se</b> am Ende: <span class="es">levantar<b>se</b>, duchar<b>se</b>, llamar<b>se</b></span>.</p>
<h3>Bildung</h3>
<p>Du konjugierst das Verb ganz normal und stellst das passende <b>Reflexivpronomen</b> davor:</p>
<table>
<thead><tr><th>Person</th><th>Pronomen</th><th>levantarse</th><th>acostarse (o → ue)</th><th>vestirse (e → i)</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>me</b></td><td>me levanto</td><td>me acuesto</td><td>me visto</td></tr>
<tr><td>tú</td><td><b>te</b></td><td>te levantas</td><td>te acuestas</td><td>te vistes</td></tr>
<tr><td>él / ella / usted</td><td><b>se</b></td><td>se levanta</td><td>se acuesta</td><td>se viste</td></tr>
<tr><td>nosotros/-as</td><td><b>nos</b></td><td>nos levantamos</td><td>nos acostamos</td><td>nos vestimos</td></tr>
<tr><td>vosotros/-as</td><td><b>os</b></td><td>os levantáis</td><td>os acostáis</td><td>os vestís</td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>se</b></td><td>se levantan</td><td>se acuestan</td><td>se visten</td></tr>
</tbody>
</table>
<p>Bei <span class="es">acostarse</span> wird das o zu <b>ue</b>, bei <span class="es">vestirse</span> das e zu <b>i</b> und bei <span class="es">despertarse</span> (aufwachen) das e zu <b>ie</b> (<span class="es">me despierto</span>) — aber <b>nicht</b> bei nosotros und vosotros.</p>
<h3>Wichtige Verben für den Tag</h3>
<ul>
<li><span class="es">despertarse</span> aufwachen · <span class="es">levantarse</span> aufstehen · <span class="es">ducharse</span> duschen</li>
<li><span class="es">lavarse</span> sich waschen · <span class="es">vestirse</span> sich anziehen · <span class="es">acostarse</span> ins Bett gehen</li>
</ul>
<div class="ex">Me levanto a las siete y me ducho. — Ich stehe um sieben auf und dusche.</div>
<div class="ex">¿A qué hora te acuestas? — Um wie viel Uhr gehst du ins Bett?</div>
<div class="ex">Mis hijos se llaman Leo y Eva. — Meine Kinder heißen Leo und Eva.</div>
<h3>Wo steht das Pronomen?</h3>
<ul>
<li><b>Vor</b> dem konjugierten Verb: <span class="es">Me ducho.</span></li>
<li>Bei Verneinung steht <b>no</b> davor: <span class="es">No me ducho por la noche.</span></li>
<li>Mit einem Infinitiv gibt es zwei Möglichkeiten: <b>angehängt</b> an den Infinitiv oder <b>vor</b> dem konjugierten Verb: <span class="es">Quiero duchar<b>me</b>.</span> = <span class="es"><b>Me</b> quiero duchar.</span> Das Pronomen passt immer zur Person: <span class="es">Quieres ducharte, queremos ducharnos.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Viele dieser Verben sind im Deutschen nicht reflexiv: aufstehen, heißen, duschen, ins Bett gehen, aufwachen. Im Spanischen brauchen sie trotzdem das Pronomen: <span class="es">Me levanto</span>, nicht nur <span class="es">Levanto</span>. Und das Pronomen steht <b>vor</b> dem Verb, nicht danach wie im Deutschen (ich wasche <b>mich</b> → <span class="es"><b>me</b> lavo</span>).</div>
<h3>Stolperfallen</h3>
<ul>
<li>Körperteile stehen mit dem <b>Artikel</b>, nicht mit mi/tu/su: <span class="es">Me lavo <b>las</b> manos.</span> (Ich wasche mir die Hände.)</li>
<li>Das Pronomen für yo ist <b>me</b>, nicht se: <span class="es">me llamo</span>. <b>se</b> gehört nur zur 3. Person.</li>
<li>Ohne Pronomen ändert sich die Bedeutung: <span class="es">Me levanto</span> (ich stehe auf) — <span class="es">Levanto la mano</span> (ich hebe die Hand).</li>
</ul>
<div class="tip"><b>Tipp:</b> Lerne das Verb gleich mit Pronomen: nicht „levantar“, sondern <span class="es">me levanto</span>.</div>
`,
  items: [
    {type:"mc", q:"Yo ___ a las siete.", choices:["me levanto","levanto me","se levanto","me levanta"], correct:0, explain:"Zu yo gehört me, und das Pronomen steht vor dem konjugierten Verb: me levanto."},
    {type:"mc", q:"Mis hijos ___ a las nueve.", choices:["se acostan","se acuestan","os acostáis","acuestan se"], correct:1, explain:"acostarse: o wird zu ue (außer bei nosotros/vosotros). ellos → se acuestan."},
    {type:"mc", q:"Nosotros ___ temprano.", choices:["nos acuestamos","se acostamos","nos acostamos","nos acostáis"], correct:2, explain:"Bei nosotros gibt es keinen Wechsel o → ue: nos acostamos. Das Pronomen ist nos."},
    {type:"mc", q:"Quiero ___ ahora.", choices:["me duchar","ducharme","ducharse","duchome"], correct:1, explain:"Am Infinitiv wird das Pronomen angehängt, und es passt zur Person (yo → me): ducharme."},
    {type:"mc", q:"Ella ___ muy rápido por la mañana.", choices:["se veste","se viste","le viste","viste se"], correct:1, explain:"vestirse: e wird zu i → se viste. Das Reflexivpronomen der 3. Person ist se, nicht le."},
    {type:"mc", q:"Wie sagst du: Ich wasche mir die Hände?", choices:["Lavo mis manos.","Me lavo mis manos.","Me lavo las manos.","Lavo me las manos."], correct:2, explain:"Reflexivpronomen + Artikel: Me lavo las manos. Kein mi/mis bei Körperteilen."},
    {type:"bucket", q:"Welches Pronomen fehlt?", buckets:["me","te","se"], entries:[["(yo) ___ ducho",0],["(tú) ___ levantas",1],["(ella) ___ llama Eva",2],["(ellos) ___ acuestan",2],["(yo) ___ visto",0],["(usted) ___ levanta",2]], explain:"yo → me, tú → te, él/ella/usted und ellos/ellas/ustedes → se."},
    {type:"pairs", q:"Verbinde Deutsch und Spanisch.", pairs:[["aufstehen","levantarse"],["ins Bett gehen","acostarse"],["sich anziehen","vestirse"],["aufwachen","despertarse"],["heißen","llamarse"]], explain:"Alle fünf sind im Spanischen reflexiv (-se), auch wenn das deutsche Verb kein sich hat."},
    {type:"fill", q:"Mi padre ___ (levantarse) a las seis.", answer:"se levanta", explain:"mi padre = él → se levanta."},
    {type:"fill", q:"¿A qué hora ___ (acostarse, tú)?", answer:"te acuestas", explain:"tú → te; acostarse wechselt o → ue: te acuestas."},
    {type:"fill", q:"Me ducho y después ___ (vestirse, yo).", answer:"me visto", explain:"vestirse wechselt e → i: me visto."},
    {type:"fill", q:"Los niños ___ (lavarse) los dientes.", answer:"se lavan", hint:"los dientes = die Zähne", explain:"los niños = ellos → se lavan. Der Körperteil steht mit Artikel: los dientes."},
    {type:"fill", q:"No quiero ___ (levantarse, yo) todavía.", answer:"levantarme", explain:"Nach quiero steht der Infinitiv. Das Pronomen wird angehängt und passt zu yo: levantarme."},
    {type:"fill", q:"Vosotros ___ (vestirse) muy bien.", answer:"os vestís", explain:"vosotros → os. Bei vosotros gibt es keinen Vokalwechsel: os vestís."},
    {type:"cloze", q:"Todos los días {1} levanto a las siete, {2} ducho y desayuno. Mi hermana {3} levanta más tarde.", answer:["me","me","se"], explain:"levanto und ducho sind yo-Formen → me. Mi hermana levanta → se."},
    {type:"cloze", q:"— ¿A qué hora {1} acostáis?\n— Normalmente {2} acostamos a las once.", answer:["os","nos"], explain:"acostáis ist die vosotros-Form → os. acostamos ist die nosotros-Form → nos."},
    {type:"cloze", q:"Por la mañana (yo) {1} (despertarse) a las siete y {2} (levantarse) enseguida.", answer:["me despierto","me levanto"], explain:"despertarse wechselt e → ie: me despierto. levantarse ist regelmäßig: me levanto."},
    {type:"sort", q:"Mein Bruder duscht morgens nicht.", words:["mi hermano","no","se","ducha","por la mañana"], answer:"Mi hermano no se ducha por la mañana|Por la mañana mi hermano no se ducha|Por la mañana no se ducha mi hermano", explain:"Reihenfolge: no + Pronomen + Verb → no se ducha."},
    {type:"sort", q:"Um wie viel Uhr gehst du normalerweise ins Bett?", words:["¿A qué hora","te","acuestas","normalmente?"], answer:"¿A qué hora te acuestas normalmente?|¿A qué hora normalmente te acuestas?", explain:"Das Pronomen te steht direkt vor dem Verb acuestas."},
    {type:"error", q:"Yo se levanto a las ocho.", bad:"se", answer:"me", explain:"Zu yo gehört me. se steht nur in der 3. Person."},
    {type:"error", q:"Mi hermana se acosta muy tarde.", bad:"acosta", answer:"acuesta", explain:"acostarse: o wird zu ue → se acuesta."},
    {type:"error", q:"Nos levantamos, nos duchamos y después nos vestemos.", bad:"vestemos", answer:"vestimos", explain:"vestirse ist ein Verb auf -ir: nosotros → nos vestimos."},
    {type:"error", q:"Me lavo mis manos antes de comer.", bad:"mis", answer:"las", explain:"Bei Körperteilen steht der Artikel. Wem die Hände gehören, zeigt schon das me."},
    {type:"transform", instr:"Setze den Satz in die Wir-Form (nosotros).", q:"Me acuesto a las doce.", answer:"Nos acostamos a las doce|Nosotros nos acostamos a las doce|Nosotras nos acostamos a las doce", explain:"me → nos. Bei nosotros fällt der Wechsel o → ue weg: nos acostamos."},
    {type:"transform", instr:"Verneine den Satz.", q:"Se ducha por la noche.", answer:"No se ducha por la noche|Por la noche no se ducha", explain:"no steht vor dem Reflexivpronomen: no se ducha."},
    {type:"transform", instr:"Stelle das Pronomen an die andere mögliche Stelle.", q:"Me quiero duchar.", answer:"Quiero ducharme", explain:"Das Pronomen steht entweder vor dem konjugierten Verb oder angehängt am Infinitiv."},
    {type:"translate", q:"Ich heiße Ana.", answer:"Me llamo Ana|Yo me llamo Ana", explain:"llamarse ist reflexiv: me llamo. Falsch wäre Yo llamo Ana (= ich rufe Ana an)."},
    {type:"translate", q:"Um wie viel Uhr stehst du auf?", answer:"¿A qué hora te levantas?|¿A qué hora te levantas tú?|¿Cuándo te levantas?", explain:"aufstehen = levantarse; tú → te levantas."},
    {type:"translate", q:"Wir gehen um elf ins Bett.", answer:"Nos acostamos a las once|Nosotros nos acostamos a las once|Nosotras nos acostamos a las once|Nos vamos a la cama a las once|Vamos a la cama a las once", explain:"ins Bett gehen = acostarse; nosotros → nos acostamos (ohne ue)."},
    {type:"translate", q:"Sie duscht jeden Morgen.", answer:"Se ducha todas las mañanas|Se ducha cada mañana|Ella se ducha todas las mañanas|Ella se ducha cada mañana|Todas las mañanas se ducha|Cada mañana se ducha", explain:"duschen = ducharse; ella → se ducha."},
  ],
},
{
  id: "a1_muy_mucho",
  name: "Muy y mucho",
  de: "muy vs. mucho, Mengenwörter",
  desc: "muy bueno, mucho trabajo, pocas veces, demasiada gente",
  area: "sustantivo-adjetivo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <b>muy</b> und <b>mucho</b> sagst du „sehr“ und „viel“. Das Problem: Die beiden Wörter verteilen sich im Spanischen anders als im Deutschen. Die Regel ist aber einfach — du musst nur schauen, <b>welches Wort danach kommt</b>.</p>
<h3>muy oder mucho?</h3>
<table>
<thead><tr><th>Form</th><th>steht bei …</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>muy</b></td><td>Adjektiv oder Adverb (wie?)</td><td>muy grande, muy bien, muy tarde</td></tr>
<tr><td><b>mucho, mucha, muchos, muchas</b></td><td>Substantiv (wie viel? wie viele?)</td><td>mucho tiempo, mucha gente, muchos amigos, muchas casas</td></tr>
<tr><td><b>mucho</b></td><td>Verb (steht danach)</td><td>Trabajo mucho. Me gusta mucho.</td></tr>
</tbody>
</table>
<ul>
<li><b>muy</b> ändert sich nie.</li>
<li><b>mucho</b> vor einem Substantiv passt sich in Geschlecht und Zahl an.</li>
<li><b>mucho</b> nach einem Verb ändert sich nicht.</li>
</ul>
<div class="ex">Madrid es muy grande. — Madrid ist sehr groß.</div>
<div class="ex">Tengo muchos amigos en España. — Ich habe viele Freunde in Spanien.</div>
<div class="ex">Mi madre trabaja mucho. — Meine Mutter arbeitet viel.</div>
<p>Als kurze Antwort ohne Adjektiv heißt es immer <b>mucho</b>: <span class="es">¿Estás cansado? — Sí, mucho.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Deutsch sagt „Ich habe <b>sehr</b> großen Hunger“ oder „Es ist <b>sehr</b> heiß“. Im Spanischen stehen hier Substantive (Hunger, Hitze), also brauchst du <b>mucho/mucha</b>: <span class="es">Tengo mucha hambre. Tengo mucho frío. Hace mucho calor.</span> Falsch: <span class="es">Tengo muy hambre.</span> Und „sehr viel“ ist nicht <span class="es">muy mucho</span>, sondern <span class="es">muchísimo</span>. Auch „Ich mag … sehr“ heißt <span class="es">Me gusta mucho</span>, weil gustar ein Verb ist.</div>
<h3>Weitere Mengenwörter</h3>
<p>Diese Wörter funktionieren wie mucho: Vor einem Substantiv passen sie sich an, nach einem Verb und vor einem Adjektiv bleiben sie unverändert.</p>
<ul>
<li><b>poco/-a/-os/-as</b> (wenig, wenige): <span class="es">poco dinero, pocas personas, come poco</span></li>
<li><b>bastante/-s</b> (ziemlich, genug): <span class="es">bastante caro, bastantes libros</span></li>
<li><b>demasiado/-a/-os/-as</b> (zu, zu viel): <span class="es">demasiado caro, demasiada gente, trabaja demasiado</span></li>
<li><b>todo/-a/-os/-as + Artikel</b> (ganz, alle): <span class="es">todo el día</span> (den ganzen Tag), <span class="es">todos los días</span> (jeden Tag), <span class="es">toda la familia</span></li>
</ul>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">la gente</span> (die Leute) ist <b>Singular</b> und weiblich: <span class="es">mucha gente</span>, nicht <span class="es">muchas gentes</span>.</li>
<li>Nach <span class="es">todos / todas</span> steht der Artikel: <span class="es">todos <b>los</b> días</span>, <span class="es">todas <b>mis</b> amigas</span>.</li>
<li><span class="es">demasiado</span> vor einem Adjektiv ändert sich nicht: <span class="es">La sopa está demasiado caliente.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Frage dich: Kommt danach ein Adjektiv oder Adverb? → <span class="es">muy</span>. Kommt ein Substantiv oder nichts mehr? → <span class="es">mucho</span>.</div>
`,
  items: [
    {type:"mc", q:"Madrid es ___ grande.", choices:["mucho","muy","mucha","muchos"], correct:1, explain:"grande ist ein Adjektiv → muy."},
    {type:"mc", q:"Tengo ___ amigos en España.", choices:["muy","mucho","muchos","muchas"], correct:2, explain:"amigos ist ein Substantiv (männlich, Plural) → muchos."},
    {type:"mc", q:"Hablas español ___ bien.", choices:["mucho","muy","mucha"], correct:1, explain:"bien ist ein Adverb → muy bien."},
    {type:"mc", q:"Hay ___ gente en la playa.", choices:["mucho","muchas","muy","mucha"], correct:3, explain:"la gente ist weiblich und Singular → mucha gente."},
    {type:"mc", q:"— ¿Estás cansada?\n— Sí, ___.", choices:["muy","mucho","mucha"], correct:1, explain:"Allein, ohne Adjektiv dahinter, steht immer mucho — nie muy."},
    {type:"mc", q:"___ los días desayuno en casa.", choices:["Todo","Todos","Todas","Cada"], correct:1, explain:"días ist männlich und Plural → todos los días. Nach cada steht kein Artikel."},
    {type:"bucket", q:"muy oder mucho?", buckets:["muy","mucho"], entries:[["Estoy ___ cansado.",0],["Tengo ___ trabajo.",1],["Es ___ tarde.",0],["Hace ___ calor.",1],["Ella es ___ simpática.",0],["Mi tío tiene ___ dinero.",1]], explain:"Vor Adjektiv oder Adverb → muy. Vor einem Substantiv (trabajo, calor, dinero) → mucho."},
    {type:"bucket", q:"Welche Form passt?", buckets:["mucho","mucha","muchas"], entries:[["___ tiempo",0],["___ leche",1],["___ personas",2],["___ dinero",0],["___ ciudades",2],["___ hambre",1]], explain:"mucho passt sich dem Substantiv an: männlich Singular mucho, weiblich Singular mucha, weiblich Plural muchas."},
    {type:"fill", q:"Estoy ___ (sehr) contenta con mi nuevo trabajo.", answer:"muy", explain:"contenta ist ein Adjektiv → muy."},
    {type:"fill", q:"En esta ciudad hay ___ (viele) museos.", answer:"muchos", explain:"museos ist ein Substantiv, männlich und Plural → muchos museos."},
    {type:"fill", q:"Tengo ___ (viel) sed. ¿Hay agua?", answer:"mucha", explain:"la sed ist ein weibliches Substantiv → mucha sed. Nicht muy sed."},
    {type:"fill", q:"Estudiamos ___ (viel) porque el examen es difícil.", answer:"mucho", explain:"Nach einem Verb steht mucho und bleibt unverändert."},
    {type:"fill", q:"Tengo ___ (wenige) amigas aquí; soy nueva en la ciudad.", answer:"pocas", explain:"poco passt sich wie mucho an: amigas ist weiblich und Plural → pocas."},
    {type:"fill", q:"Hay ___ (zu viele) coches en el centro.", answer:"demasiados", explain:"Vor einem Substantiv passt sich demasiado an: coches ist männlich und Plural → demasiados."},
    {type:"cloze", q:"muy oder eine Form von mucho?\nMi ciudad es {1} bonita y tiene {2} parques. Me gusta {3}.", answer:["muy","muchos","mucho"], explain:"Adjektiv → muy; Substantiv im Plural → muchos; nach dem Verb gustar → mucho."},
    {type:"cloze", q:"muy oder eine Form von mucho?\n— ¿Tienes {1} trabajo esta semana?\n— Sí, y estoy {2} cansado.", answer:["mucho","muy"], explain:"trabajo ist ein Substantiv → mucho. cansado ist ein Adjektiv → muy."},
    {type:"cloze", q:"muy oder eine Form von mucho?\nEn verano hace {1} calor y hay {2} gente en la playa. El agua está {3} buena.", answer:["mucho","mucha","muy"], explain:"el calor → mucho calor; la gente → mucha gente; buena ist ein Adjektiv → muy."},
    {type:"sort", q:"Meine Schwester lernt viel, weil sie viele Prüfungen hat.", words:["mi hermana","estudia","mucho","porque","tiene","muchos","exámenes"], answer:"Mi hermana estudia mucho porque tiene muchos exámenes", explain:"Nach dem Verb: mucho (unverändert). Vor dem Substantiv exámenes: muchos."},
    {type:"sort", q:"In der U-Bahn sind zu viele Leute.", words:["hay","demasiada","gente","en","el","metro"], answer:"Hay demasiada gente en el metro|En el metro hay demasiada gente", explain:"la gente ist weiblich und Singular → demasiada gente."},
    {type:"error", q:"Estoy mucho contento con mi piso.", bad:"mucho", answer:"muy", explain:"Vor einem Adjektiv steht muy: muy contento."},
    {type:"error", q:"Tengo muy hambre.", bad:"muy", answer:"mucha", explain:"hambre ist ein Substantiv (weiblich) → mucha hambre. muy steht nur vor Adjektiven und Adverbien."},
    {type:"error", q:"En Madrid hay muchos tiendas.", bad:"muchos", answer:"muchas", explain:"tiendas ist weiblich und Plural → muchas tiendas."},
    {type:"error", q:"Me gusta muy el chocolate.", bad:"muy", answer:"mucho", explain:"gustar ist ein Verb, und nach einem Verb steht mucho: Me gusta mucho."},
    {type:"transform", instr:"Verstärke das Adjektiv (sehr).", q:"La casa es grande.", answer:"La casa es muy grande", explain:"sehr + Adjektiv = muy + Adjektiv."},
    {type:"transform", instr:"Ergänze: Sie reisen viel.", q:"Mis padres viajan.", answer:"Mis padres viajan mucho", explain:"viel bei einem Verb = mucho, direkt nach dem Verb."},
    {type:"transform", instr:"Sage das Gegenteil mit der passenden Form von poco.", q:"Hay mucha gente.", answer:"Hay poca gente", explain:"poco passt sich wie mucho an: la gente → poca gente."},
    {type:"translate", q:"Ich habe großen Hunger.", answer:"Tengo mucha hambre|Yo tengo mucha hambre", explain:"Hunger haben = tener hambre. hambre ist ein Substantiv → mucha, nicht muy."},
    {type:"translate", q:"Das Buch ist sehr interessant.", answer:"El libro es muy interesante", explain:"interessant ist ein Adjektiv → muy interesante."},
    {type:"translate", q:"Wir haben nicht viel Zeit.", answer:"No tenemos mucho tiempo|Nosotros no tenemos mucho tiempo|Nosotras no tenemos mucho tiempo", explain:"el tiempo ist männlich und Singular → mucho tiempo."},
    {type:"translate", q:"Sie arbeitet zu viel.", answer:"Trabaja demasiado|Ella trabaja demasiado", explain:"zu viel bei einem Verb = demasiado, unverändert nach dem Verb."},
  ],
},
{
  id: "a1_preposiciones",
  name: "Preposiciones básicas",
  de: "Grundpräpositionen & Ortsangaben",
  desc: "a, de, en, con, sin, para — und wo etwas ist: encima de, al lado de …",
  area: "preposiciones",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Präpositionen sind kleine Wörter mit großer Wirkung: Sie sagen, <b>wohin</b> du gehst, <b>wo</b> du bist, <b>woher</b> du kommst, <b>mit wem</b> und <b>wofür</b>. Hier lernst du die sechs wichtigsten und die häufigsten Ortsangaben.</p>
<h3>Die sechs Grundpräpositionen</h3>
<table>
<thead><tr><th>Präposition</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>a</b></td><td>Ziel, Richtung (wohin?); Uhrzeit</td><td>Voy a Madrid. · a las ocho</td></tr>
<tr><td><b>en</b></td><td>Ort (wo?); Verkehrsmittel; Monat</td><td>Vivo en Berlín. · en tren · en mayo</td></tr>
<tr><td><b>de</b></td><td>Herkunft (woher?); Besitz; Material, Inhalt</td><td>Soy de Austria. · el libro de Ana · un zumo de naranja</td></tr>
<tr><td><b>con</b></td><td>mit</td><td>café con leche · con mis amigos</td></tr>
<tr><td><b>sin</b></td><td>ohne</td><td>agua sin gas</td></tr>
<tr><td><b>para</b></td><td>für (Empfänger); um zu (Zweck)</td><td>Es para ti. · Estudio para aprender.</td></tr>
</tbody>
</table>
<p>Denk an die Verschmelzung: <b>a + el = al</b>, <b>de + el = del</b>: <span class="es">Voy al cine. Salgo del trabajo.</span> Mit <span class="es">la, los, las</span> passiert nichts: <span class="es">a la playa, de los niños</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> Deutsch benutzt „in“ für Ort <b>und</b> Richtung (ich bin in Madrid / ich fahre nach Madrid, ins Kino). Spanisch trennt streng: <b>Bewegung zum Ziel = a</b>, <b>Ort = en</b>. Also: <span class="es">Voy <b>a</b> Madrid</span>, aber <span class="es">Estoy <b>en</b> Madrid</span>. Und Verkehrsmittel stehen mit <b>en</b>, nicht mit con: <span class="es">Voy en coche, en autobús, en tren</span> — nur <span class="es">a pie</span> (zu Fuß) ist anders.</div>
<h3>Ortsangaben: Wo ist es?</h3>
<p>Diese Ausdrücke stehen mit <b>estar</b> und brauchen fast alle ein <b>de</b> vor dem Substantiv:</p>
<ul>
<li><span class="es">encima de</span> auf, über · <span class="es">debajo de</span> unter</li>
<li><span class="es">delante de</span> vor · <span class="es">detrás de</span> hinter</li>
<li><span class="es">al lado de</span> neben · <span class="es">entre … y …</span> zwischen (ohne de!)</li>
<li><span class="es">cerca de</span> in der Nähe von · <span class="es">lejos de</span> weit weg von</li>
</ul>
<div class="ex">El gato está debajo de la mesa. — Die Katze ist unter dem Tisch.</div>
<div class="ex">La farmacia está al lado del banco. — Die Apotheke ist neben der Bank.</div>
<div class="ex">Mi casa está cerca de la estación. — Mein Haus ist in der Nähe vom Bahnhof.</div>
<div class="ex">El hotel está entre el museo y el parque. — Das Hotel ist zwischen dem Museum und dem Park.</div>
<p>Für „auf“ einer Fläche geht auch einfach <b>en</b>: <span class="es">El libro está en la mesa.</span></p>
<h3>Stolperfallen</h3>
<ul>
<li>Das <b>de</b> nicht vergessen — und mit el verschmelzen: <span class="es">delante <b>del</b> hotel</span>, <span class="es">cerca <b>de la</b> playa</span>.</li>
<li>Nach Präpositionen heißt es <b>mí</b> und <b>ti</b>: <span class="es">para mí, de ti, sin ti</span>. Ausnahme: <span class="es">conmigo</span> (mit mir), <span class="es">contigo</span> (mit dir).</li>
<li><span class="es">a casa</span> (nach Hause) — <span class="es">en casa</span> (zu Hause) — <span class="es">de casa</span> (von zu Hause).</li>
<li>Nach einer Präposition steht das Verb im <b>Infinitiv</b>: <span class="es">para aprender, sin hablar</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Frage dich bei Orten immer: Wohin? → <span class="es">a</span>. Wo? → <span class="es">en</span>. Woher? → <span class="es">de</span>.</div>
`,
  items: [
    {type:"mc", q:"Mañana voy ___ Madrid en tren.", choices:["en","a","de","para"], correct:1, explain:"Bewegung zu einem Ziel (wohin?) → a. Das deutsche nach ist hier a."},
    {type:"mc", q:"Vivo ___ Berlín, cerca del centro.", choices:["a","de","en","con"], correct:2, explain:"Ort (wo?) → en."},
    {type:"mc", q:"Tomo el té ___ azúcar: no me gusta el azúcar.", choices:["con","sin","de","para"], correct:1, explain:"Du magst keinen Zucker, also ohne = sin."},
    {type:"mc", q:"Este regalo es ___ ti. ¡Feliz cumpleaños!", choices:["a","para","con","en"], correct:1, explain:"Der Empfänger (für wen?) steht mit para: para ti."},
    {type:"mc", q:"Los sábados voy ___ cine.", choices:["a el","a","al","en el"], correct:2, explain:"ir + a (wohin?) und a + el verschmilzt zu al: al cine."},
    {type:"mc", q:"La farmacia está ___ banco.", choices:["al lado del","al lado de el","al lado el","lado del"], correct:0, explain:"neben = al lado de; de + el wird zu del: al lado del banco."},
    {type:"bucket", q:"a, en oder de?", buckets:["a","en","de"], entries:[["Vamos ___ la playa.",0],["Estoy ___ casa.",1],["Soy ___ Perú.",2],["Viajamos ___ avión.",1],["Es el libro ___ Marta.",2],["Mañana voy ___ Sevilla.",0]], explain:"Ziel → a; Ort und Verkehrsmittel → en; Herkunft und Besitz → de."},
    {type:"pairs", q:"Verbinde Deutsch und Spanisch.", pairs:[["auf","encima de"],["unter","debajo de"],["neben","al lado de"],["vor","delante de"],["hinter","detrás de"]], explain:"Alle diese Ortsangaben brauchen de vor dem Substantiv: encima de la mesa, detrás de la puerta."},
    {type:"fill", q:"Mi casa está cerca ___ la estación.", answer:"de", explain:"cerca braucht de vor dem Substantiv: cerca de la estación."},
    {type:"fill", q:"La farmacia está ___ (zwischen) el banco y el cine.", answer:"entre", explain:"zwischen = entre … y … — ohne de."},
    {type:"fill", q:"Salgo ___ trabajo a las seis y voy a casa.", answer:"del", explain:"salir de (woher?) und de + el = del: del trabajo."},
    {type:"fill", q:"Estudio español ___ trabajar en Chile.", answer:"para", explain:"Zweck (um zu) = para + Infinitiv."},
    {type:"fill", q:"Las llaves están debajo ___ periódico.", answer:"del", hint:"el periódico = die Zeitung", explain:"debajo de + el periódico → debajo del periódico."},
    {type:"fill", q:"No salgo de casa ___ mi móvil: es muy importante para mí.", answer:"sin", explain:"ohne = sin. Das Handy ist wichtig, also geht man nicht ohne es aus dem Haus."},
    {type:"cloze", q:"— ¿{1} dónde eres?\n— Soy {2} Alemania, pero vivo {3} Valencia.", answer:["De","de","en"], explain:"Herkunft → de (auch in der Frage: ¿De dónde?). Wohnort (wo?) → en."},
    {type:"cloze", q:"Todos los días voy {1} la oficina {2} metro y llego {3} casa a las seis.", answer:["a","en","a"], explain:"Ziel → a la oficina, a casa. Verkehrsmittel → en metro."},
    {type:"cloze", q:"Voy {1} supermercado {2} mi hermana {3} comprar fruta.", answer:["al","con","para"], explain:"Ziel: a + el = al. Begleitung: con. Zweck: para + Infinitiv."},
    {type:"sort", q:"Der Supermarkt ist neben der Apotheke.", words:["el","supermercado","está","al","lado","de","la","farmacia"], answer:"El supermercado está al lado de la farmacia", explain:"al lado de + Substantiv. Mit la verschmilzt de nicht: de la farmacia."},
    {type:"sort", q:"Ich fahre mit dem Fahrrad zur Universität.", words:["voy","a","la","universidad","en","bicicleta"], answer:"Voy a la universidad en bicicleta|Voy en bicicleta a la universidad", explain:"Ziel mit a, Verkehrsmittel mit en (ohne Artikel): en bicicleta."},
    {type:"error", q:"Mañana voy en Barcelona.", bad:"en", answer:"a", explain:"Nach ir steht das Ziel mit a: voy a Barcelona. en beantwortet nur die Frage wo?"},
    {type:"error", q:"Voy al trabajo con coche.", bad:"con", answer:"en", explain:"Verkehrsmittel stehen mit en: en coche — nicht mit con wie im Deutschen (mit dem Auto)."},
    {type:"error", q:"Soy de Hamburgo y vivo a Múnich.", bad:"a", answer:"en", explain:"Wohnort (wo?) → en: vivo en Múnich."},
    {type:"error", q:"El gato está debajo en la cama.", bad:"en", answer:"de", explain:"Die Ortsangabe heißt debajo de: debajo de la cama."},
    {type:"transform", instr:"Sage das Gegenteil (Ortsangabe ändern).", q:"El perro está delante de la casa.", answer:"El perro está detrás de la casa", explain:"delante de (vor) ↔ detrás de (hinter)."},
    {type:"transform", instr:"Sage das Gegenteil (Präposition ändern).", q:"Tomo el café con leche.", answer:"Tomo el café sin leche", explain:"con (mit) ↔ sin (ohne)."},
    {type:"transform", instr:"Ersetze la playa durch el mercado.", q:"Vamos a la playa.", answer:"Vamos al mercado", explain:"a + el verschmilzt zu al: al mercado."},
    {type:"translate", q:"Ich fahre mit dem Zug nach Madrid.", answer:"Voy a Madrid en tren|Voy en tren a Madrid|Yo voy a Madrid en tren|Yo voy en tren a Madrid|Viajo a Madrid en tren|Viajo en tren a Madrid", explain:"nach + Ziel = a; mit + Verkehrsmittel = en: a Madrid en tren."},
    {type:"translate", q:"Die Bank ist neben der Apotheke.", answer:"El banco está al lado de la farmacia|El banco está junto a la farmacia", explain:"neben = al lado de. Der Ort steht mit estar."},
    {type:"translate", q:"Ich wohne in der Nähe vom Zentrum.", answer:"Vivo cerca del centro|Yo vivo cerca del centro", explain:"in der Nähe von = cerca de; de + el = del."},
    {type:"translate", q:"Dieser Kaffee ist für dich.", answer:"Este café es para ti", explain:"für + Person = para. Nach einer Präposition heißt es ti (ohne Akzent)."},
  ],
},
{
  id: "a1_ir_a_tener_que",
  name: "Ir a, tener que, querer, poder",
  de: "Pläne, Pflichten, Wünsche: Verb + Infinitiv",
  desc: "voy a estudiar, tengo que trabajar, hay que esperar, sé nadar",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit einem konjugierten Verb + <b>Infinitiv</b> kannst du schon sehr viel sagen: was du <b>vorhast</b>, was du tun <b>musst</b>, <b>willst</b> und <b>kannst</b>. Du konjugierst nur das erste Verb — das zweite bleibt immer im Infinitiv.</p>
<h3>ir a + Infinitiv: Pläne und nahe Zukunft</h3>
<table>
<thead><tr><th>Person</th><th>ir</th><th>a</th><th>Infinitiv</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>voy</b></td><td rowspan="6"><b>a</b></td><td rowspan="6">estudiar, comer, salir …</td></tr>
<tr><td>tú</td><td><b>vas</b></td></tr>
<tr><td>él / ella / usted</td><td><b>va</b></td></tr>
<tr><td>nosotros/-as</td><td><b>vamos</b></td></tr>
<tr><td>vosotros/-as</td><td><b>vais</b></td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b>van</b></td></tr>
</tbody>
</table>
<div class="ex">Mañana voy a visitar a mis abuelos. — Morgen besuche ich meine Großeltern.</div>
<div class="ex">¿Qué vas a hacer el sábado? — Was machst du am Samstag?</div>
<p>Typische Zeitangaben: <span class="es">mañana, esta tarde, esta noche, el sábado, este fin de semana, en agosto</span>.</p>
<h3>tener que und hay que: müssen</h3>
<ul>
<li><b>tener que + Infinitiv</b>: Eine bestimmte Person muss etwas tun. <span class="es">Tengo que trabajar. Tienes que estudiar más.</span></li>
<li><b>hay que + Infinitiv</b>: Man muss — eine allgemeine Regel, ohne Person. <span class="es">Hay que pagar en la caja.</span> hay ändert sich nie.</li>
</ul>
<h3>querer, poder, saber + Infinitiv</h3>
<p>Nach diesen Verben folgt der Infinitiv <b>direkt</b>, ohne a oder que:</p>
<ul>
<li><b>querer</b> (wollen): <span class="es">Quiero aprender español.</span></li>
<li><b>poder</b> (können = möglich sein, dürfen): <span class="es">Hoy no puedo salir. ¿Puedo entrar?</span></li>
<li><b>saber</b> (können = gelernt haben): <span class="es">Sé nadar. ¿Sabes cocinar?</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Deutsch hat nur ein „können“. Spanisch trennt: Etwas <b>gelernt</b> haben = <b>saber</b> (<span class="es">Sé conducir</span> — ich kann Auto fahren, ich habe den Führerschein). Etwas ist gerade <b>möglich</b> oder erlaubt = <b>poder</b> (<span class="es">Hoy no puedo conducir</span> — heute kann ich nicht fahren). Außerdem: „müssen“ ist nicht <span class="es">tener de</span> oder nur <span class="es">tener</span>, sondern immer <span class="es">tener <b>que</b></span>. Und bei ir darfst du das <b>a</b> nicht vergessen: <span class="es">Voy <b>a</b> comer</span>, nicht <span class="es">Voy comer</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Das zweite Verb bleibt im <b>Infinitiv</b>: <span class="es">Voy a comprar pan</span>, nicht <span class="es">Voy a compro</span>.</li>
<li>Verneinung: <b>no</b> steht vor dem konjugierten Verb: <span class="es">No voy a salir. No tengo que trabajar.</span></li>
<li>Reflexive Verben: Das Pronomen passt zur Person: <span class="es">Tengo que levantar<b>me</b> temprano.</span> / <span class="es"><b>Me</b> tengo que levantar temprano.</span></li>
<li><span class="es">Voy a Madrid</span> (ich fahre nach Madrid) ist Bewegung. <span class="es">Voy a viajar a Madrid</span> ist ein Plan.</li>
</ul>
<div class="tip"><b>Tipp:</b> Für Pläne brauchst du im Alltag fast nur <span class="es">ir a + Infinitiv</span>. Damit kannst du über die Zukunft sprechen, ohne eine neue Zeitform zu lernen.</div>
`,
  items: [
    {type:"mc", q:"Mañana ___ visitar a mis abuelos.", choices:["voy","voy a","voy de","voy que"], correct:1, explain:"Plan = ir + a + Infinitiv. Das a darf nicht fehlen: voy a visitar."},
    {type:"mc", q:"Tengo ___ estudiar para el examen.", choices:["de","a","que","para"], correct:2, explain:"müssen = tener que + Infinitiv."},
    {type:"mc", q:"En esta biblioteca ___ que hablar en voz baja.", choices:["es","hay","está","son"], correct:1, explain:"Allgemeine Regel ohne bestimmte Person (man muss) = hay que + Infinitiv."},
    {type:"mc", q:"Mi hijo tiene cuatro años y todavía no ___ leer.", choices:["puede","sabe","conoce"], correct:1, explain:"Etwas (noch nicht) gelernt haben → saber: no sabe leer."},
    {type:"mc", q:"Esta noche no ___ ir a la fiesta: tengo que trabajar.", choices:["sé","hay","puedo","voy"], correct:2, explain:"Es ist nicht möglich (keine Zeit) → poder: no puedo ir."},
    {type:"mc", q:"Chicos, ¿qué ___ hacer este fin de semana?", choices:["vais","vais a","van a","vamos a"], correct:1, explain:"Du sprichst mehrere Personen mit vosotros an → vais a + Infinitiv."},
    {type:"bucket", q:"Was drückt der Satz aus?", buckets:["Plan","Pflicht","Fähigkeit / Möglichkeit"], entries:[["Voy a llamar a Marta.",0],["Tenemos que salir ya.",1],["Sé cocinar muy bien.",2],["Hay que pagar aquí.",1],["Van a comprar un piso.",0],["Puedes entrar.",2]], explain:"ir a + Infinitiv = Plan; tener que / hay que = Pflicht; saber / poder = können."},
    {type:"pairs", q:"Verbinde Person und Form von ir a.", pairs:[["yo","voy a"],["tú","vas a"],["ella","va a"],["nosotros","vamos a"],["ellos","van a"]], explain:"Nur ir wird konjugiert: voy, vas, va, vamos, vais, van — dann a + Infinitiv."},
    {type:"fill", q:"Esta tarde ___ (ir, yo) a ver una película.", answer:"voy", explain:"yo → voy a + Infinitiv."},
    {type:"fill", q:"Mis padres ___ (ir) a viajar a México en agosto.", answer:"van", explain:"mis padres = ellos → van a viajar."},
    {type:"fill", q:"Tenemos ___ comprar pan; no hay en casa.", answer:"que", explain:"tener que + Infinitiv = müssen."},
    {type:"fill", q:"¿Qué vas ___ hacer mañana?", answer:"a", explain:"Zwischen ir und dem Infinitiv steht immer a: vas a hacer."},
    {type:"fill", q:"Mañana no hay clase: no ___ (tener, tú) que levantarte temprano.", answer:"tienes", explain:"tú → tienes que. Das Pronomen am Infinitiv passt dazu: levantarte."},
    {type:"fill", q:"Los niños no ___ (querer) acostarse todavía.", answer:"quieren", explain:"los niños = ellos → quieren (e → ie). Danach folgt direkt der Infinitiv."},
    {type:"cloze", q:"— ¿Qué {1} a hacer el sábado, Marta?\n— {2} a ir a la playa con Luis. ¿Y vosotros?\n— Nosotros {3} a estudiar.", answer:["vas","Voy","vamos"], explain:"Frage an Marta (tú) → vas; Marta über sich (yo) → voy; nosotros → vamos."},
    {type:"cloze", q:"No puedo salir esta noche: {1} que estudiar. Mañana {2} a hacer un examen muy difícil.", answer:["tengo","voy"], explain:"Pflicht: tengo que + Infinitiv. Plan für morgen: voy a + Infinitiv."},
    {type:"cloze", q:"— ¿Tienes carné de conducir? ¿{1} (tú) conducir?\n— Sí, pero hoy no {2} conducir: no tengo el coche aquí.", answer:["Sabes","puedo"], explain:"Führerschein haben = es gelernt haben → saber. Heute ist es nicht möglich → poder."},
    {type:"sort", q:"Du musst mit deiner Lehrerin sprechen.", words:["tienes","que","hablar","con","tu","profesora"], answer:"Tienes que hablar con tu profesora", explain:"tener que + Infinitiv: tienes que hablar."},
    {type:"sort", q:"Wir gehen heute Abend nicht aus.", words:["no","vamos","a","salir","esta noche"], answer:"No vamos a salir esta noche|Esta noche no vamos a salir", explain:"no steht vor dem konjugierten Verb: no vamos a salir."},
    {type:"error", q:"Mañana voy a visito a mi tía.", bad:"visito", answer:"visitar", explain:"Nach ir a steht das zweite Verb im Infinitiv: voy a visitar."},
    {type:"error", q:"Tengo de estudiar esta tarde.", bad:"de", answer:"que", explain:"müssen heißt tener que, nicht tener de."},
    {type:"error", q:"Mis amigos va a comprar una casa.", bad:"va", answer:"van", explain:"mis amigos = ellos → van a comprar."},
    {type:"error", q:"En agosto vamos de viajar a Portugal.", bad:"de", answer:"a", explain:"Der Plan wird mit ir a + Infinitiv gebildet: vamos a viajar."},
    {type:"transform", instr:"Drücke den Plan mit ir a + Infinitiv aus.", q:"Mañana estudio en la biblioteca.", answer:"Mañana voy a estudiar en la biblioteca|Voy a estudiar en la biblioteca mañana|Mañana yo voy a estudiar en la biblioteca", explain:"estudio (yo) → voy a estudiar."},
    {type:"transform", instr:"Drücke die Pflicht mit tener que aus.", q:"Trabajo el sábado.", answer:"Tengo que trabajar el sábado|El sábado tengo que trabajar|Yo tengo que trabajar el sábado", explain:"trabajo (yo) → tengo que trabajar."},
    {type:"transform", instr:"Mache daraus eine allgemeine Regel (man muss).", q:"Tienes que reservar mesa.", answer:"Hay que reservar mesa", explain:"Ohne bestimmte Person: hay que + Infinitiv. hay bleibt immer gleich."},
    {type:"translate", q:"Ich werde morgen meine Mutter anrufen.", answer:"Mañana voy a llamar a mi madre|Voy a llamar a mi madre mañana|Mañana voy a llamar a mi mamá|Voy a llamar a mi mamá mañana|Mañana llamo a mi madre", hint:"anrufen = llamar a", explain:"Plan = ir a + Infinitiv: voy a llamar."},
    {type:"translate", q:"Kannst du kochen? (Hast du es gelernt?)", answer:"¿Sabes cocinar?|¿Tú sabes cocinar?|¿Sabes cocinar tú?", explain:"Eine gelernte Fähigkeit steht mit saber, nicht mit poder."},
    {type:"translate", q:"Ich will Spanisch lernen.", answer:"Quiero aprender español|Yo quiero aprender español|Quiero estudiar español|Yo quiero estudiar español", explain:"Nach querer folgt der Infinitiv direkt — ohne a."},
    {type:"translate", q:"Man muss viel Wasser trinken.", answer:"Hay que beber mucha agua|Hay que tomar mucha agua", explain:"man muss = hay que + Infinitiv. Achtung: mucha agua (agua ist weiblich)."},
  ],
},
]);
