/* A2 — Teil 1: Presente unregelmäßig, estar + Gerundio, Objektpronomen, a personal, gustar-Verben, Perfecto, Indefinido (regelmäßig). */
AK.add('A2', [
{
  id: "a2_presente_irreg",
  name: "Presente: verbos irregulares",
  de: "Presente: alle unregelmäßigen Muster",
  desc: "quiero, puedo, pido, tengo, conozco, construyo",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Viele der wichtigsten Alltagsverben sind im Presente unregelmäßig: <span class="es">querer, poder, tener, hacer, decir, salir</span> … Die gute Nachricht: Es gibt nur wenige Muster. Wenn du sie kennst, kannst du fast jedes Verb richtig bilden.</p>
<h3>Muster 1: Der Vokal im Stamm ändert sich</h3>
<p>Der Vokal ändert sich in allen Formen <b>außer bei nosotros und vosotros</b>. Die Endungen bleiben ganz normal.</p>
<table>
<thead><tr><th></th><th>e → ie<br>querer</th><th>o → ue<br>poder</th><th>e → i<br>pedir</th><th>u → ue<br>jugar</th></tr></thead>
<tbody>
<tr><td>yo</td><td>qu<b>ie</b>ro</td><td>p<b>ue</b>do</td><td>p<b>i</b>do</td><td>j<b>ue</b>go</td></tr>
<tr><td>tú</td><td>qu<b>ie</b>res</td><td>p<b>ue</b>des</td><td>p<b>i</b>des</td><td>j<b>ue</b>gas</td></tr>
<tr><td>él / ella / usted</td><td>qu<b>ie</b>re</td><td>p<b>ue</b>de</td><td>p<b>i</b>de</td><td>j<b>ue</b>ga</td></tr>
<tr><td>nosotros</td><td>queremos</td><td>podemos</td><td>pedimos</td><td>jugamos</td></tr>
<tr><td>vosotros</td><td>queréis</td><td>podéis</td><td>pedís</td><td>jugáis</td></tr>
<tr><td>ellos / ustedes</td><td>qu<b>ie</b>ren</td><td>p<b>ue</b>den</td><td>p<b>i</b>den</td><td>j<b>ue</b>gan</td></tr>
</tbody>
</table>
<ul>
<li><b>e → ie:</b> <span class="es">pensar, empezar, cerrar, entender, preferir, sentir</span></li>
<li><b>o → ue:</b> <span class="es">dormir, volver, encontrar, costar, recordar, contar</span></li>
<li><b>e → i</b> (nur Verben auf -ir): <span class="es">repetir, servir, seguir, vestirse</span></li>
<li><b>u → ue:</b> nur <span class="es">jugar</span></li>
</ul>
<h3>Muster 2: Nur die yo-Form ist anders</h3>
<ul>
<li><b>-go:</b> <span class="es">hacer → hago · poner → pongo · salir → salgo · traer → traigo</span></li>
<li><b>-zco</b> (Verben auf -cer/-cir): <span class="es">conocer → conozco · traducir → traduzco · conducir → conduzco</span></li>
<li>Einzelfälle: <span class="es">saber → sé · dar → doy · ver → veo</span></li>
</ul>
<div class="ex">Hago deporte, pero mi hermano no hace nada. — Ich mache Sport, aber mein Bruder macht nichts.</div>
<h3>Muster 3: Beides zusammen</h3>
<p>Einige Verben haben eine besondere yo-Form <b>und</b> einen Vokalwechsel:</p>
<ul>
<li><span class="es">tener: <b>tengo</b>, tienes, tiene, tenemos, tenéis, tienen</span></li>
<li><span class="es">venir: <b>vengo</b>, vienes, viene, venimos, venís, vienen</span></li>
<li><span class="es">decir: <b>digo</b>, dices, dice, decimos, decís, dicen</span></li>
<li><span class="es">oír: <b>oigo</b>, oyes, oye, oímos, oís, oyen</span></li>
</ul>
<h3>Verben auf -uir und Rechtschreibung</h3>
<p>Verben auf <b>-uir</b> bekommen ein <b>y</b> (außer nosotros/vosotros): <span class="es">construir → construyo, construyes, construye, construimos, construís, construyen</span>.</p>
<p>Manchmal ändert sich nur die Schreibung, damit die Aussprache gleich bleibt: <span class="es">coger → co<b>j</b>o</span> (aber: <span class="es">coges, coge</span>), <span class="es">seguir → si<b>g</b>o</span> (aber: <span class="es">sigues</span>).</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen ändert sich der Vokal nur bei du und er/sie (ich fahre, du f<b>ä</b>hrst, er f<b>ä</b>hrt). Im Spanischen ändert er sich auch bei <span class="es">yo</span> und <span class="es">ellos</span> — aber nie bei <span class="es">nosotros</span> und <span class="es">vosotros</span>. Typische Fehler: <i>nosotros quieremos</i> (richtig: <span class="es">queremos</span>) und <i>yo pono</i> (richtig: <span class="es">pongo</span>).</div>
<div class="tip"><b>Tipp:</b> Male die sechs Formen in zwei Spalten auf (links yo, tú, él — rechts nosotros, vosotros, ellos). Die Formen mit Vokalwechsel bilden einen Stiefel. Nosotros und vosotros stehen draußen.</div>
`,
  items: [
    {"type":"mc","q":"Yo no ___ (entender) la pregunta.","choices":["entiendo","entendo","entiendes","entenda"],"correct":0,"explain":"entender ist ein e → ie-Verb. In der yo-Form wechselt der Vokal: entiendo."},
    {"type":"mc","q":"Chicos, ¿a qué hora ___ (volver, vosotros) a casa?","choices":["vuelvéis","volvéis","volvés","vuelven"],"correct":1,"explain":"Bei vosotros gibt es keinen Vokalwechsel: volvéis. Der Wechsel o → ue gilt nur innerhalb des Stiefels."},
    {"type":"mc","q":"Siempre ___ (hacer, yo) los deberes por la tarde.","choices":["haco","hazo","hago","hace"],"correct":2,"explain":"hacer hat eine besondere yo-Form auf -go: hago. Alle anderen Formen sind regelmäßig (haces, hace …)."},
    {"type":"mc","q":"Nosotros ___ (pedir) la cuenta.","choices":["pidimos","pedimos","piedimos"],"correct":1,"explain":"Bei nosotros bleibt der Stamm unverändert: pedimos. Der Wechsel e → i gilt nur für yo, tú, él und ellos."},
    {"type":"mc","q":"Mi hermano ___ (jugar) al fútbol los sábados.","choices":["juga","juege","juega","jugue"],"correct":2,"explain":"jugar ist das einzige Verb mit u → ue: juego, juegas, juega."},
    {"type":"mc","q":"Yo no ___ (conocer) esta ciudad.","choices":["conoco","conozo","conosco","conozco"],"correct":3,"explain":"Verben auf -cer bilden die yo-Form mit -zco: conozco. Die anderen Formen sind regelmäßig (conoces, conoce …)."},
    {"type":"bucket","q":"Welcher Vokalwechsel gehört zu dem Verb?","buckets":["e → ie","o → ue","e → i"],"entries":[["cerrar",0],["dormir",1],["repetir",2],["empezar",0],["costar",1],["servir",2]],"explain":"cerrar → cierro, empezar → empiezo (e → ie); dormir → duermo, costar → cuesta (o → ue); repetir → repito, servir → sirvo (e → i)."},
    {"type":"pairs","q":"Ordne dem Infinitiv die yo-Form zu.","pairs":[["poner","pongo"],["salir","salgo"],["traer","traigo"],["oír","oigo"],["decir","digo"]],"explain":"Diese Verben haben in der yo-Form ein g: pongo, salgo, traigo, oigo, digo."},
    {"type":"fill","q":"Los niños ___ (dormir) ocho horas cada noche.","answer":"duermen","explain":"dormir ist ein o → ue-Verb. Bei ellos wechselt der Vokal: duermen."},
    {"type":"fill","q":"Yo ___ (salir) de casa a las siete y media.","answer":"salgo","explain":"salir hat die yo-Form salgo. Die anderen Formen sind regelmäßig: sales, sale …"},
    {"type":"fill","q":"¿Qué ___ (decir) tu madre de tu nuevo trabajo?","answer":"dice","explain":"decir: digo, dices, dice … In der 3. Person wechselt e → i: dice."},
    {"type":"fill","q":"Mi mujer y yo ___ (preferir) el té.","answer":"preferimos","explain":"Mi mujer y yo = nosotros. Bei nosotros gibt es keinen Vokalwechsel: preferimos (aber: yo prefiero)."},
    {"type":"fill","q":"Yo siempre ___ (coger) el autobús número 5.","answer":"cojo","explain":"Vor o schreibt man j statt g, damit die Aussprache gleich bleibt: coger → cojo (aber: coges, coge)."},
    {"type":"fill","q":"Esta empresa ___ (construir) casas muy modernas.","answer":"construye","explain":"Verben auf -uir bekommen ein y zwischen Stamm und Endung: construyo, construyes, construye."},
    {"type":"cloze","q":"—¿{1} (poder, tú) venir a mi fiesta el sábado?\n—No, no {2} (poder, yo). {3} (tener, yo) un examen el lunes.","answer":["Puedes","puedo","Tengo"],"explain":"poder: o → ue (puedes, puedo). tener hat die yo-Form tengo."},
    {"type":"cloze","q":"—¿Qué {1} (querer) tomar ustedes?\n—Yo {2} (querer) un café y mi amigo {3} (preferir) un zumo.","answer":["quieren","quiero","prefiere"],"explain":"querer und preferir sind e → ie-Verben: ustedes quieren, yo quiero, él prefiere."},
    {"type":"cloze","q":"Por la mañana yo {1} (venir) a la oficina en bici. Mi compañera Laura {2} (venir) en metro. Laura y yo {3} (empezar) a trabajar a las nueve.","answer":["vengo","viene","empezamos"],"explain":"venir: vengo (yo-Form mit g), viene (e → ie). Laura y yo = nosotros, also ohne Vokalwechsel: empezamos."},
    {"type":"sort","q":"Wie viel kosten diese Schuhe?","words":["Cuánto","cuestan","estos","zapatos"],"answer":"¿Cuánto cuestan estos zapatos?","explain":"costar ist ein o → ue-Verb: cuesta (Singular), cuestan (Plural). Die Schuhe sind Plural."},
    {"type":"sort","q":"Ich verstehe dieses Wort nicht.","words":["Yo","no","entiendo","esta","palabra"],"answer":"Yo no entiendo esta palabra","explain":"entender → entiendo (e → ie). Das no steht direkt vor dem Verb."},
    {"type":"error","q":"Nosotros quieremos ir al cine esta noche.","bad":"quieremos","answer":"queremos","explain":"Bei nosotros gibt es keinen Vokalwechsel: queremos. Nur yo, tú, él und ellos haben ie."},
    {"type":"error","q":"Yo pono la mesa todos los días.","bad":"pono","answer":"pongo","explain":"poner hat eine besondere yo-Form mit g: pongo."},
    {"type":"error","q":"Yo juego mal al tenis, pero mis amigos jugan muy bien.","bad":"jugan","answer":"juegan","explain":"jugar: u → ue auch in der 3. Person Plural: juegan."},
    {"type":"transform","instr":"Setze den Satz in die yo-Form.","q":"Nosotros hacemos la cama y salimos de casa.","answer":"Yo hago la cama y salgo de casa|Hago la cama y salgo de casa","explain":"hacer und salir haben yo-Formen auf -go: hago, salgo."},
    {"type":"transform","instr":"Setze den Satz in die nosotros-Form.","q":"Yo pido una pizza y vuelvo a casa.","answer":"Nosotros pedimos una pizza y volvemos a casa|Pedimos una pizza y volvemos a casa|Nosotras pedimos una pizza y volvemos a casa","explain":"Bei nosotros fällt der Vokalwechsel weg: pido → pedimos, vuelvo → volvemos."},
    {"type":"transform","instr":"Setze den Satz in den Plural: Los niños …","q":"El niño no encuentra su mochila.","answer":"Los niños no encuentran su mochila|Los niños no encuentran sus mochilas","explain":"encontrar: o → ue bleibt auch bei ellos: encuentran."},
    {"type":"translate","q":"Ich kenne Madrid nicht.","answer":"No conozco Madrid|Yo no conozco Madrid","explain":"conocer → conozco. Bei Städten steht kein a vor dem Objekt."},
    {"type":"translate","q":"Kannst du heute kommen?","answer":"¿Puedes venir hoy?|¿Tú puedes venir hoy?|¿Hoy puedes venir?|¿Puedes venir hoy tú?","explain":"poder: o → ue, also puedes. Nach poder steht der Infinitiv: venir."},
    {"type":"translate","q":"Der Film beginnt um acht.","answer":"La película empieza a las ocho|La película comienza a las ocho|La peli empieza a las ocho|La peli comienza a las ocho","explain":"empezar und comenzar sind e → ie-Verben: empieza, comienza."},
    {"type":"translate","q":"Ich sage immer die Wahrheit.","answer":"Siempre digo la verdad|Yo siempre digo la verdad|Digo siempre la verdad|Yo digo siempre la verdad","hint":"Wahrheit = la verdad","explain":"decir hat die yo-Form digo."},
  ],
},
{
  id: "a2_estar_gerundio",
  name: "Estar + gerundio",
  de: "Was gerade passiert: estar + Gerundio",
  desc: "Estoy leyendo — ich lese gerade",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit <span class="es">estar</span> + Gerundio sagst du, was <b>gerade in diesem Moment</b> passiert: <span class="es">Estoy comiendo</span> — Ich esse gerade. Du brauchst das am Telefon, in Nachrichten und immer, wenn jemand fragt: <span class="es">¿Qué estás haciendo?</span></p>
<h3>Bildung</h3>
<p>Du brauchst zwei Teile: die passende Form von <span class="es">estar</span> und das Gerundio. Das Gerundio ändert sich nie.</p>
<table>
<thead><tr><th>estar</th><th>Gerundio</th></tr></thead>
<tbody>
<tr><td>estoy · estás · está<br>estamos · estáis · están</td><td>-ar → <b>-ando</b>: hablar → habl<b>ando</b><br>-er → <b>-iendo</b>: comer → com<b>iendo</b><br>-ir → <b>-iendo</b>: vivir → viv<b>iendo</b></td></tr>
</tbody>
</table>
<h3>Unregelmäßige Gerundios</h3>
<ul>
<li><b>e → i</b> (Verben auf -ir): <span class="es">pedir → p<b>i</b>diendo · decir → d<b>i</b>ciendo · venir → v<b>i</b>niendo · servir → s<b>i</b>rviendo · repetir → rep<b>i</b>tiendo</span></li>
<li><b>o → u:</b> <span class="es">dormir → d<b>u</b>rmiendo · morir → m<b>u</b>riendo</span></li>
<li><b>Vokal + -iendo wird -yendo:</b> <span class="es">leer → le<b>y</b>endo · oír → o<b>y</b>endo · traer → tra<b>y</b>endo · construir → constru<b>y</b>endo · ir → <b>y</b>endo</span></li>
</ul>
<p>Verben auf -ar und -er haben im Gerundio keinen Vokalwechsel: <span class="es">pensar → pensando, volver → volviendo</span>.</p>
<h3>Gebrauch</h3>
<ul>
<li><b>Jetzt gerade:</b> <span class="es">Ahora mismo estoy cocinando.</span></li>
<li><b>Vorübergehend, in dieser Zeit:</b> <span class="es">Estos días estoy trabajando mucho.</span></li>
</ul>
<p>Das einfache Presente nimmst du dagegen für <b>Gewohnheiten</b> und Dinge, die immer gelten:</p>
<div class="ex">Normalmente desayuno en casa, pero hoy estoy desayunando en un bar. — Normalerweise frühstücke ich zu Hause, aber heute frühstücke ich (gerade) in einer Bar.</div>
<h3>Pronomen</h3>
<p>Pronomen stehen entweder <b>vor estar</b> oder <b>hinten am Gerundio</b> (dann mit Akzent) — nie dazwischen:</p>
<div class="ex">Me estoy duchando. = Estoy duchándome. — Ich dusche gerade.</div>
<div class="de"><b>Anders als im Deutschen:</b> Das Deutsche hat keine eigene Form dafür. Wir sagen „Ich lese gerade" oder „Ich bin am Lesen". Deshalb vergessen deutsche Lerner die Form oft — oder sie nehmen <span class="es">ser</span> statt <span class="es">estar</span>: <i>Soy comiendo</i> ist falsch, richtig ist <span class="es">Estoy comiendo</span>. Achtung auch bei der Zukunft: „Morgen fahre ich nach Sevilla" heißt <span class="es">Mañana voy a Sevilla</span>, nicht <i>Mañana estoy yendo</i>.</div>
<div class="tip"><b>Tipp:</b> Zustände stehen normalerweise nicht mit Gerundio. Sag <span class="es">Tengo hambre</span>, <span class="es">Quiero un café</span>, <span class="es">Sé la respuesta</span> — nicht <i>estoy teniendo, estoy queriendo, estoy sabiendo</i>.</div>
`,
  items: [
    {"type":"mc","q":"Wie heißt das Gerundio von «leer»?","choices":["leiendo","leyendo","leendo","leando"],"correct":1,"explain":"Steht vor -iendo ein Vokal, wird das i zu y: leer → leyendo."},
    {"type":"mc","q":"¡Silencio! El bebé ___.","choices":["está dormiendo","es durmiendo","está durmiendo","estar durmiendo"],"correct":2,"explain":"Man braucht estar (nicht ser) in der passenden Form. dormir hat im Gerundio o → u: durmiendo."},
    {"type":"mc","q":"Todos los días ___ al trabajo en metro.","choices":["estoy yendo","voy","estoy ir"],"correct":1,"explain":"«Todos los días» beschreibt eine Gewohnheit. Dafür steht das einfache Presente: voy."},
    {"type":"mc","q":"—¿Qué ___ ahora mismo?\n—Estoy viendo una serie.","choices":["estás hacendo","eres haciendo","estás hacer","estás haciendo"],"correct":3,"explain":"estar + Gerundio: estás haciendo. hacer ist ein -er-Verb, also -iendo: haciendo."},
    {"type":"mc","q":"Mañana ___ a Sevilla con mis padres.","choices":["voy","estoy yendo","estoy voy"],"correct":0,"explain":"estar + Gerundio steht nicht für die Zukunft. Für Pläne nimmst du das Presente (voy) oder ir a + Infinitiv."},
    {"type":"mc","q":"Welcher Satz ist richtig?","choices":["Estoy me lavando las manos.","Me estoy lavando las manos.","Estoy lavando me las manos."],"correct":1,"explain":"Das Pronomen steht vor estar (Me estoy lavando) oder am Gerundio (Estoy lavándome) — nie zwischen estar und Gerundio."},
    {"type":"bucket","q":"Welche Form passt zu der Zeitangabe?","buckets":["Gewohnheit: einfaches Presente","Jetzt gerade: estar + Gerundio"],"entries":[["todos los días",0],["ahora mismo",1],["normalmente",0],["en este momento",1],["los domingos",0],["¡Mira!",1]],"explain":"Gewohnheiten (todos los días, normalmente, los domingos) stehen im einfachen Presente. Was gerade passiert (ahora mismo, en este momento, ¡Mira!), steht mit estar + Gerundio."},
    {"type":"pairs","q":"Ordne dem Infinitiv das Gerundio zu.","pairs":[["decir","diciendo"],["dormir","durmiendo"],["pedir","pidiendo"],["oír","oyendo"],["escribir","escribiendo"]],"explain":"e → i: diciendo, pidiendo. o → u: durmiendo. Vokal + iendo → yendo: oyendo. escribir ist regelmäßig."},
    {"type":"fill","q":"Los niños están ___ (leer) un cómic en el sofá.","answer":"leyendo","explain":"Vokal + -iendo wird zu -yendo: leer → leyendo."},
    {"type":"fill","q":"Mi abuelo está ___ (dormir) la siesta.","answer":"durmiendo","explain":"dormir hat im Gerundio o → u: durmiendo."},
    {"type":"fill","q":"¿Por qué estás ___ (pedir) otra pizza? ¡Tenemos dos en casa!","answer":"pidiendo","explain":"pedir hat im Gerundio e → i: pidiendo."},
    {"type":"fill","q":"Mi marido y yo ___ (estar) esperando el autobús.","answer":"estamos","explain":"Mi marido y yo = nosotros, also estamos. Das Gerundio esperando bleibt unverändert."},
    {"type":"fill","q":"No oigo nada. ¿Qué estás ___ (decir)?","answer":"diciendo","explain":"decir hat im Gerundio e → i: diciendo."},
    {"type":"fill","q":"Estos días yo ___ (estar) trabajando mucho.","answer":"estoy","explain":"Auch für etwas Vorübergehendes (estos días) nimmt man estar + Gerundio. yo → estoy."},
    {"type":"fill","q":"Todos los domingos mi padre ___ (hacer) paella para toda la familia.","answer":"hace","explain":"«Todos los domingos» ist eine Gewohnheit. Dafür steht das einfache Presente: hace."},
    {"type":"cloze","q":"—Hola, Pablo. ¿Qué {1} haciendo?\n—{2} cocinando. Y mis hijos {3} viendo la tele.","answer":["estás","Estoy","están"],"explain":"estar richtet sich nach der Person: tú estás, yo estoy, mis hijos están. Das Gerundio bleibt immer gleich."},
    {"type":"cloze","q":"Normalmente Ana {1} (trabajar) en la oficina, pero esta semana está {2} (trabajar) en casa.","answer":["trabaja","trabajando"],"explain":"Gewohnheit (normalmente) → einfaches Presente: trabaja. Vorübergehend (esta semana) → está trabajando."},
    {"type":"cloze","q":"—¿Puedes venir un momento?\n—Ahora no, me estoy {1} (duchar).\n—¿Y tu hermano?\n—Está {2} (escribir) un correo.","answer":["duchando","escribiendo"],"explain":"-ar → -ando: duchando. -ir → -iendo: escribiendo."},
    {"type":"sort","q":"Meine Eltern essen gerade in einem Restaurant zu Abend.","words":["Mis padres","están","cenando","en","un restaurante"],"answer":"Mis padres están cenando en un restaurante","explain":"estar und Gerundio stehen direkt zusammen: están cenando."},
    {"type":"sort","q":"Welches Buch liest du gerade?","words":["Qué","libro","estás","leyendo"],"answer":"¿Qué libro estás leyendo?","explain":"Das Fragewort steht mit seinem Nomen vorne (Qué libro), dann estar + Gerundio: estás leyendo."},
    {"type":"error","q":"Ahora soy comiendo con mi familia.","bad":"soy","answer":"estoy","explain":"Die Verlaufsform bildet man immer mit estar, nie mit ser: estoy comiendo."},
    {"type":"error","q":"Mi hermana está leendo un libro muy interesante.","bad":"leendo","answer":"leyendo","explain":"Vokal + -iendo wird zu -yendo: leyendo."},
    {"type":"error","q":"Juan y Luis está jugando al fútbol en el parque.","bad":"está","answer":"están","explain":"Juan y Luis sind zwei Personen (ellos): están jugando. Nur estar wird angepasst, das Gerundio nicht."},
    {"type":"transform","instr":"Sag, dass es gerade jetzt passiert (estar + Gerundio).","q":"Marta lee el periódico.","answer":"Marta está leyendo el periódico","explain":"lee → está leyendo. Achtung: leer → leyendo mit y."},
    {"type":"transform","instr":"Sag, dass es gerade jetzt passiert (estar + Gerundio).","q":"Nosotros hacemos los deberes.","answer":"Nosotros estamos haciendo los deberes|Estamos haciendo los deberes|Nosotras estamos haciendo los deberes","explain":"hacemos → estamos haciendo. estar steht in der nosotros-Form."},
    {"type":"transform","instr":"Sag, dass es gerade jetzt passiert (estar + Gerundio).","q":"Me lavo los dientes.","answer":"Me estoy lavando los dientes|Estoy lavándome los dientes","explain":"Das Pronomen me steht vor estar oder hinten am Gerundio (dann mit Akzent: lavándome)."},
    {"type":"translate","q":"Was machst du gerade?","answer":"¿Qué estás haciendo?|¿Qué estás haciendo ahora?|¿Qué estás haciendo ahora mismo?|¿Qué estás haciendo en este momento?|¿Qué haces?|¿Qué haces ahora?|¿Qué haces ahora mismo?","explain":"«gerade» drückst du mit estar + Gerundio aus: estás haciendo."},
    {"type":"translate","q":"Wir warten gerade auf den Bus.","answer":"Estamos esperando el autobús|Nosotros estamos esperando el autobús|Estamos esperando el bus|Ahora estamos esperando el autobús|Estamos esperando al autobús|Estamos esperando el autobús ahora","tag":"preposiciones","explain":"esperar hat im Spanischen ein direktes Objekt: esperar el autobús — ohne Präposition für «auf»."},
    {"type":"translate","q":"Es regnet gerade.","answer":"Está lloviendo|Ahora está lloviendo|Está lloviendo ahora|Está lloviendo ahora mismo|Ahora mismo está lloviendo|Está lloviendo en este momento","hint":"regnen = llover","explain":"llover → lloviendo. Beim Wetter steht estar in der 3. Person Singular: está lloviendo."},
    {"type":"translate","q":"Die Kinder spielen gerade im Garten.","answer":"Los niños están jugando en el jardín|Los niños están jugando ahora en el jardín|Ahora los niños están jugando en el jardín|Los niños están jugando en el jardín ahora|Los niños están jugando ahora mismo en el jardín","explain":"los niños → están; jugar → jugando (regelmäßig, kein Vokalwechsel im Gerundio)."},
  ],
},
{
  id: "a2_od",
  name: "Pronombres de objeto directo",
  de: "Direkte Objektpronomen (lo, la, los, las)",
  desc: "Lo compro, la veo, quiero verlos",
  area: "pronombres",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit Objektpronomen musst du ein Wort nicht ständig wiederholen: <span class="es">—¿Compras el pan? —Sí, <b>lo</b> compro.</span> Das direkte Objekt antwortet auf die Frage <b>wen oder was?</b></p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Pronomen</th><th>Deutsch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>me</b></td><td>mich</td><td>¿Me oyes?</td></tr>
<tr><td><b>te</b></td><td>dich</td><td>Te veo.</td></tr>
<tr><td><b>lo</b></td><td>ihn, es, Sie (Mann)</td><td>El libro lo tengo yo.</td></tr>
<tr><td><b>la</b></td><td>sie, Sie (Frau)</td><td>La puerta la cierro yo.</td></tr>
<tr><td><b>nos</b></td><td>uns</td><td>Nos invitan.</td></tr>
<tr><td><b>os</b></td><td>euch</td><td>Os espero.</td></tr>
<tr><td><b>los</b></td><td>sie (männlich oder gemischt)</td><td>Los conozco.</td></tr>
<tr><td><b>las</b></td><td>sie (weiblich)</td><td>Las compro.</td></tr>
</tbody>
</table>
<p><span class="es">lo, la, los, las</span> richten sich nach dem <b>spanischen</b> Wort, das sie ersetzen: <span class="es">la mesa → la</span>, <span class="es">el problema → lo</span>.</p>
<h3>Wo steht das Pronomen?</h3>
<ul>
<li><b>Vor dem konjugierten Verb:</b> <span class="es">Lo compro.</span> Bei Verneinung steht <span class="es">no</span> davor: <span class="es">No lo compro.</span></li>
<li><b>Mit Infinitiv oder Gerundio</b> hast du zwei Möglichkeiten: ganz vorne oder hinten angehängt.</li>
</ul>
<div class="ex">Lo quiero comprar. = Quiero comprarlo. — Ich will es kaufen.</div>
<div class="ex">La estoy leyendo. = Estoy leyéndola. — Ich lese sie gerade.</div>
<p>Hängst du das Pronomen an ein Gerundio, bekommt das Gerundio einen Akzent: <span class="es">leyéndola, haciéndolo</span>. Nie in die Mitte: <i>Quiero lo comprar</i> ist falsch.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steht das Pronomen <b>nach</b> dem Verb: „Ich kaufe <b>es</b>". Im Spanischen steht es <b>davor</b>: <span class="es"><b>Lo</b> compro</span>. Der typische Fehler ist <i>Compro lo</i>. Und: Das Geschlecht kommt vom spanischen Wort. „Der Tisch — ich sehe <b>ihn</b>" heißt <span class="es">la mesa — <b>la</b> veo</span>.</div>
<h3>Stolperfallen</h3>
<p>Einige Verben haben im Spanischen ein direktes Objekt, im Deutschen aber Dativ oder eine Präposition:</p>
<ul>
<li><span class="es">ayudar</span>: jemandem helfen → <span class="es">La ayudo.</span> (Ich helfe ihr.)</li>
<li><span class="es">esperar</span>: auf jemanden warten → <span class="es">Te espero.</span> (Ich warte auf dich.)</li>
<li><span class="es">escuchar</span>: jemandem zuhören → <span class="es">Os escucho.</span> (Ich höre euch zu.)</li>
<li><span class="es">llamar</span>: jemanden anrufen → <span class="es">Lo llamo.</span> (Ich rufe ihn an.)</li>
</ul>
<div class="tip"><b>Tipp:</b> Das neutrale <span class="es">lo</span> steht auch für eine ganze Aussage: <span class="es">No lo sé</span> (Ich weiß es nicht), <span class="es">Lo entiendo</span> (Ich verstehe das). In Spanien hörst du für männliche Personen oft <span class="es">le</span> statt <span class="es">lo</span> (<span class="es">Le veo</span>). Beides ist richtig — hier üben wir <span class="es">lo</span>.</div>
`,
  items: [
    {"type":"mc","q":"—¿Compras el periódico?\n—Sí, ___ compro todos los días.","choices":["la","lo","los","él"],"correct":1,"explain":"el periódico ist maskulin Singular, also lo. Das Pronomen steht vor dem Verb."},
    {"type":"mc","q":"¿Dónde están mis llaves? No ___ encuentro.","choices":["los","la","las","ellas"],"correct":2,"explain":"las llaves ist feminin Plural, also las."},
    {"type":"mc","q":"Welcher Satz ist richtig?","choices":["Quiero la ver.","La quiero ver.","Quiero ver la."],"correct":1,"explain":"Mit Infinitiv steht das Pronomen ganz vorne (La quiero ver) oder angehängt (Quiero verla) — nie zwischen den Verben."},
    {"type":"mc","q":"—¿Me oyes?\n—Sí, ___ oigo muy bien.","choices":["me","te","lo","tú"],"correct":1,"explain":"Auf die Frage mit me (mich) antwortest du mit te (dich): Te oigo."},
    {"type":"mc","q":"—¿Vuestros abuelos ___ visitan mucho?\n—Sí, nos visitan todos los domingos.","choices":["os","nos","los","vosotros"],"correct":0,"explain":"Gefragt wird nach «euch» (vuestros abuelos): os. Die Antwort mit nos (uns) bestätigt das."},
    {"type":"mc","q":"Ana está enferma. Hoy ___ llamo por teléfono.","choices":["lo","las","ella","la"],"correct":3,"explain":"Ana ist eine Frau, also la. llamar hat ein direktes Objekt: La llamo (Ich rufe sie an)."},
    {"type":"bucket","q":"Welches Pronomen ersetzt das Wort?","buckets":["lo","la","los"],"entries":[["el café",0],["la leche",1],["los tomates",2],["el problema",0],["la mano",1],["los deberes",2]],"explain":"Das Pronomen richtet sich nach Geschlecht und Zahl des spanischen Wortes. Achtung: el problema ist maskulin, la mano ist feminin."},
    {"type":"pairs","q":"Ordne das passende Pronomen zu.","pairs":[["el libro","lo"],["la carta","la"],["los zapatos","los"],["las gafas","las"],["a nosotros","nos"]],"explain":"lo, la, los, las ersetzen Nomen je nach Geschlecht und Zahl. nos steht für «uns»."},
    {"type":"fill","q":"¿Dónde está mi móvil? No ___ veo.","answer":"lo","explain":"el móvil ist maskulin Singular → lo. Es steht zwischen no und dem Verb."},
    {"type":"fill","q":"Estas manzanas son muy buenas. ¿___ compramos?","answer":"Las","explain":"las manzanas ist feminin Plural → las."},
    {"type":"fill","q":"—¿Conoces a mis hermanos Pablo y Luis?\n—No, no ___ conozco.","answer":"los","explain":"mis hermanos ist maskulin Plural → los."},
    {"type":"fill","q":"Tengo una bici nueva. ___ uso todos los días.","answer":"La","explain":"la bici ist feminin Singular → la."},
    {"type":"fill","q":"Chicos, ¿dónde estáis? No ___ veo.","answer":"os","explain":"Du sprichst mehrere Personen mit vosotros an (estáis). «euch» heißt os."},
    {"type":"fill","q":"Somos tus amigos. ¿Por qué no ___ invitas a tu fiesta?","answer":"nos","explain":"Somos = wir. «uns» heißt nos."},
    {"type":"cloze","q":"—¿Tienes las entradas?\n—Sí, {1} tengo en el bolso.\n—¿Y el pasaporte?\n—No {2} encuentro.","answer":["las","lo"],"explain":"las entradas → las; el pasaporte → lo. Das Pronomen steht immer direkt vor dem Verb."},
    {"type":"cloze","q":"—¿Quién hace la compra en tu casa?\n—{1} hace mi padre. Y los platos {2} lavo yo.","answer":["La","los"],"explain":"la compra → la; los platos → los. Steht das Objekt am Satzanfang (Los platos …), wiederholt man es mit dem Pronomen."},
    {"type":"cloze","q":"—¿Me esperas en la puerta?\n—Sí, {1} espero allí. ¿Y Carmen?\n—A Carmen {2} llamo ahora.","answer":["te","la"],"explain":"me (mich) wird in der Antwort zu te (dich). Carmen ist eine Frau → la."},
    {"type":"sort","q":"Ich kann sie nicht öffnen. (die Tür)","words":["No","la","puedo","abrir"],"answer":"No la puedo abrir","explain":"Reihenfolge: no + Pronomen + konjugiertes Verb + Infinitiv. Möglich wäre auch: No puedo abrirla."},
    {"type":"sort","q":"Meine Mutter ruft uns jeden Tag an.","words":["Mi madre","nos","llama","todos","los días"],"answer":"Mi madre nos llama todos los días|Todos los días mi madre nos llama|Todos los días nos llama mi madre|Mi madre todos los días nos llama","explain":"Das Pronomen nos steht direkt vor dem konjugierten Verb: nos llama."},
    {"type":"error","q":"¿La tele? No lo veo mucho.","bad":"lo","answer":"la","explain":"la tele ist feminin, also la: No la veo mucho."},
    {"type":"error","q":"¿Tus padres? Sí, las conozco muy bien.","bad":"las","answer":"los","explain":"tus padres ist maskulin Plural (auch für Vater und Mutter zusammen) → los."},
    {"type":"error","q":"Quiero comprar esta camiseta, pero no puedo pagarlo.","bad":"pagarlo","answer":"pagarla","explain":"la camiseta ist feminin → la. Am Infinitiv angehängt: pagarla."},
    {"type":"transform","instr":"Ersetze «la carta» durch ein Pronomen.","q":"Escribo la carta.","answer":"La escribo|Yo la escribo","explain":"la carta → la. Das Pronomen steht vor dem konjugierten Verb, nicht dahinter."},
    {"type":"transform","instr":"Ersetze «los ejercicios» durch ein Pronomen.","q":"Estamos haciendo los ejercicios.","answer":"Los estamos haciendo|Estamos haciéndolos|Nosotros los estamos haciendo|Nosotros estamos haciéndolos","explain":"los ejercicios → los. Es steht vor estar oder am Gerundio (mit Akzent: haciéndolos)."},
    {"type":"transform","instr":"Ersetze «el coche» durch ein Pronomen.","q":"No voy a vender el coche.","answer":"No lo voy a vender|No voy a venderlo|Yo no lo voy a vender|Yo no voy a venderlo","explain":"el coche → lo. Es steht vor voy oder am Infinitiv: venderlo."},
    {"type":"translate","q":"Ich sehe dich nicht.","answer":"No te veo|Yo no te veo","explain":"Reihenfolge: no + te + Verb. Im Deutschen steht «dich» nach dem Verb, im Spanischen davor."},
    {"type":"translate","q":"Kannst du mir helfen?","answer":"¿Me puedes ayudar?|¿Puedes ayudarme?|¿Tú me puedes ayudar?|¿Tú puedes ayudarme?","explain":"ayudar hat im Spanischen ein direktes Objekt. me steht vor puedes oder am Infinitiv: ayudarme."},
    {"type":"translate","q":"Ich rufe sie morgen an. (sie = Ana)","answer":"La llamo mañana|Mañana la llamo|La voy a llamar mañana|Voy a llamarla mañana|Yo la llamo mañana|Mañana la voy a llamar|Mañana voy a llamarla","explain":"Ana → la. llamar (anrufen) hat ein direktes Objekt: La llamo."},
    {"type":"translate","q":"Das Buch? Ich lese es gerade.","answer":"¿El libro? Lo estoy leyendo|¿El libro? Estoy leyéndolo|¿El libro? Lo estoy leyendo ahora|¿El libro? Estoy leyéndolo ahora|¿El libro? Ahora lo estoy leyendo|El libro lo estoy leyendo","explain":"el libro → lo. Mit estar + Gerundio steht lo vor estar oder am Gerundio: leyéndolo."},
    {"type":"translate","q":"Ich warte auf euch im Café.","answer":"Os espero en el café|Yo os espero en el café|Os espero en la cafetería|Os estoy esperando en el café|Estoy esperándoos en el café|Os estoy esperando en la cafetería|Yo os espero en la cafetería","explain":"esperar hat ein direktes Objekt, ohne Präposition: Os espero (wörtlich: Ich erwarte euch)."},
  ],
},
{
  id: "a2_oi",
  name: "Pronombres de objeto indirecto",
  de: "Indirekte Objektpronomen (me, te, le …)",
  desc: "Le doy el libro a Ana — wem?",
  area: "pronombres",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Das indirekte Objekt antwortet auf die Frage <b>wem?</b> Du brauchst es bei Verben wie geben, sagen, schreiben, schenken, erklären: <span class="es"><b>Le</b> escribo un mensaje.</span> — Ich schreibe <b>ihm/ihr</b> eine Nachricht.</p>
<h3>Die Formen</h3>
<table>
<thead><tr><th>Pronomen</th><th>Deutsch</th><th>zur Betonung / Klärung</th></tr></thead>
<tbody>
<tr><td><b>me</b></td><td>mir</td><td>a mí</td></tr>
<tr><td><b>te</b></td><td>dir</td><td>a ti</td></tr>
<tr><td><b>le</b></td><td>ihm, ihr, Ihnen</td><td>a él, a ella, a usted</td></tr>
<tr><td><b>nos</b></td><td>uns</td><td>a nosotros/-as</td></tr>
<tr><td><b>os</b></td><td>euch</td><td>a vosotros/-as</td></tr>
<tr><td><b>les</b></td><td>ihnen, Ihnen</td><td>a ellos, a ellas, a ustedes</td></tr>
</tbody>
</table>
<p><span class="es">me, te, nos, os</span> kennst du schon von den direkten Pronomen. Neu sind nur <b>le</b> und <b>les</b>. Sie gelten für Männer <b>und</b> Frauen.</p>
<h3>Stellung</h3>
<p>Wie bei allen Objektpronomen: vor dem konjugierten Verb oder angehängt an Infinitiv und Gerundio.</p>
<div class="ex">Le voy a decir la verdad. = Voy a decirle la verdad. — Ich werde ihm/ihr die Wahrheit sagen.</div>
<h3>Die Dopplung: le … a Ana</h3>
<p>Auch wenn die Person im Satz genannt wird, steht im Spanischen fast immer zusätzlich das Pronomen:</p>
<div class="ex"><b>Le</b> doy el libro <b>a Ana</b>. — Ich gebe Ana das Buch.</div>
<div class="ex"><b>Les</b> compro helados <b>a mis hijos</b>. — Ich kaufe meinen Kindern Eis.</div>
<p>Weil <span class="es">le</span> vieles heißen kann, klärst du mit <span class="es">a él, a ella, a usted</span>, wen du meinst: <span class="es">Le escribo a ella, no a él.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> „Ich gebe Ana das Buch" hat im Deutschen kein Pronomen. Im Spanischen klingt <i>Doy el libro a Ana</i> unvollständig — natürlich ist <span class="es"><b>Le</b> doy el libro a Ana</span>. Dieses doppelte <span class="es">le</span> vergessen deutsche Lerner fast immer. Zweite Falle: Im Deutschen unterscheiden wir ihm/ihr, im Spanischen nicht. Sag nicht <i>La doy el libro</i> für „ihr" — es heißt immer <span class="es">le</span>.</div>
<h3>Typische Verben mit indirektem Objekt</h3>
<ul>
<li><span class="es">dar</span> (geben), <span class="es">regalar</span> (schenken), <span class="es">prestar</span> (leihen), <span class="es">traer</span> (bringen), <span class="es">mandar</span> (schicken), <span class="es">comprar</span> (kaufen)</li>
<li><span class="es">decir</span> (sagen), <span class="es">contar</span> (erzählen), <span class="es">explicar</span> (erklären), <span class="es">escribir</span> (schreiben), <span class="es">enseñar</span> (zeigen, beibringen)</li>
<li><span class="es">preguntar</span> (fragen): Im Deutschen „Ich frage <b>ihn</b>", im Spanischen <span class="es"><b>Le</b> pregunto</span>.</li>
</ul>
<div class="tip"><b>Tipp:</b> Stell dir die Frage auf Deutsch: Wen oder was? → <span class="es">lo/la</span>. Wem? → <span class="es">le</span>. Auch im Restaurant mit usted: <span class="es">¿Le traigo la cuenta?</span> — Soll ich Ihnen die Rechnung bringen?</div>
`,
  items: [
    {"type":"mc","q":"___ escribo un correo a mi jefe.","choices":["Lo","Le","La","Les"],"correct":1,"explain":"Wem schreibe ich? Meinem Chef → indirektes Objekt Singular: le. Das le steht zusätzlich zu «a mi jefe»."},
    {"type":"mc","q":"¿Qué ___ regalas a tus padres por Navidad?","choices":["los","le","les","las"],"correct":2,"explain":"Wem schenkst du etwas? Den Eltern → Plural: les."},
    {"type":"mc","q":"Mi abuela siempre ___ cuenta historias a mi hermano y a mí.","choices":["les","os","me","nos"],"correct":3,"explain":"mi hermano y yo = wir. «uns» heißt nos."},
    {"type":"mc","q":"Welcher Satz ist richtig?","choices":["Lo doy el libro a Ana.","La doy el libro a Ana.","Le doy el libro a Ana."],"correct":2,"explain":"Ana ist das indirekte Objekt (wem?). Dafür steht le — egal ob Mann oder Frau."},
    {"type":"mc","q":"Señora García, ¿___ puedo hacer una pregunta?","choices":["te","le","la","os"],"correct":1,"explain":"Mit Señora García sprichst du per usted. «Ihnen» heißt le."},
    {"type":"mc","q":"Tengo sed. ¿___ traes un vaso de agua, por favor?","choices":["Te","Le","Me","Yo"],"correct":2,"explain":"Wem bringst du das Wasser? Mir → me."},
    {"type":"bucket","q":"le oder les? Welches Pronomen passt zu der Person?","buckets":["le","les"],"entries":[["a mi madre",0],["a mis amigos",1],["a usted",0],["a los niños",1],["a ustedes",1],["al profesor",0]],"explain":"Eine Person (auch usted) → le. Mehrere Personen (auch ustedes) → les."},
    {"type":"pairs","q":"Ordne das passende Pronomen zu.","pairs":[["a mí","me"],["a ti","te"],["a ella","le"],["a nosotros","nos"],["a vosotros","os"]],"explain":"a mí → me, a ti → te, a ella → le, a nosotros → nos, a vosotros → os."},
    {"type":"fill","q":"A mi hermana ___ compro flores por su cumpleaños.","answer":"le","explain":"a mi hermana ist eine Person → le. Die Dopplung (A mi hermana le …) ist im Spanischen normal."},
    {"type":"fill","q":"¿___ dices siempre la verdad a tus padres?","answer":"Les","explain":"a tus padres ist Plural → les."},
    {"type":"fill","q":"No entendemos el ejercicio. ¿___ explicas la regla otra vez?","answer":"Nos","explain":"Wir verstehen es nicht (entendemos) → erklär es «uns»: nos."},
    {"type":"fill","q":"Chicos, ¿tenéis hambre? ¿___ preparo un bocadillo?","answer":"Os","explain":"Du sprichst mehrere Personen mit vosotros an (tenéis). «euch» heißt os."},
    {"type":"fill","q":"Mi novio está en Chile. ___ escribo mensajes todos los días.","answer":"Le","explain":"Wem schreibe ich? Meinem Freund → le."},
    {"type":"fill","q":"¿Qué ___ pasa a ti? Estás muy serio.","answer":"te","explain":"a ti wird mit te gedoppelt: ¿Qué te pasa a ti?"},
    {"type":"fill","q":"Quiero aprender alemán. ¿___ enseñas algunas palabras?","answer":"Me","explain":"Ich will lernen → bring «mir» etwas bei: me."},
    {"type":"cloze","q":"—¿Qué {1} vas a regalar a tu madre?\n—{2} voy a comprar un libro. ¿Y tú a tus hermanos?\n—A ellos {3} voy a dar dinero.","answer":["le","Le","les"],"explain":"a tu madre → le (Singular). a ellos / a tus hermanos → les (Plural)."},
    {"type":"cloze","q":"—Perdone, ¿{1} puede decir dónde está la estación? No conozco la ciudad.\n—Claro, señor, ahora {2} enseño el camino en el mapa.","answer":["me","le"],"explain":"Sagen Sie «mir» → me. Die Antwort an einen Herrn per usted: «Ihnen» → le."},
    {"type":"cloze","q":"Mis abuelos viven lejos. Yo {1} escribo cartas y ellos {2} mandan fotos a mi hermano y a mí. A mi abuela también {3} gusta hablar por teléfono.","answer":["les","nos","le"],"explain":"a mis abuelos → les; a mi hermano y a mí → nos; a mi abuela → le."},
    {"type":"sort","q":"Ich gebe meinem Nachbarn die Schlüssel.","words":["Le","doy","las llaves","a mi vecino"],"answer":"Le doy las llaves a mi vecino|Le doy a mi vecino las llaves|A mi vecino le doy las llaves","explain":"Das le doppelt «a mi vecino» und steht direkt vor dem Verb."},
    {"type":"sort","q":"Kannst du mir deine Nummer geben?","words":["Me","puedes","dar","tu número"],"answer":"¿Me puedes dar tu número?","explain":"Das Pronomen steht vor dem konjugierten Verb: Me puedes dar. Möglich wäre auch: ¿Puedes darme tu número?"},
    {"type":"error","q":"Lo escribo una carta a mi abuelo.","bad":"Lo","answer":"Le","explain":"Der Großvater ist das indirekte Objekt (wem?) → le. Das direkte Objekt ist una carta."},
    {"type":"error","q":"Le compro helados a mis hijos.","bad":"Le","answer":"Les","explain":"a mis hijos ist Plural → les."},
    {"type":"error","q":"¿Qué les dices a tu madre cuando llegas tarde?","bad":"les","answer":"le","explain":"a tu madre ist eine Person → le."},
    {"type":"transform","instr":"Ersetze «a mis padres» durch ein Pronomen.","q":"Escribo un mensaje a mis padres.","answer":"Les escribo un mensaje|Yo les escribo un mensaje","explain":"a mis padres → les. Das Pronomen steht vor dem Verb."},
    {"type":"transform","instr":"Ändere die Person: nicht mehr «mir», sondern «uns».","q":"Mi tío me manda postales.","answer":"Mi tío nos manda postales","explain":"me (mir) → nos (uns). Die Stellung vor dem Verb bleibt gleich."},
    {"type":"transform","instr":"Hänge das Pronomen an den Infinitiv an.","q":"Le voy a decir la verdad.","answer":"Voy a decirle la verdad|Yo voy a decirle la verdad","explain":"Das Pronomen kann vor dem konjugierten Verb stehen oder am Infinitiv hängen: decirle."},
    {"type":"translate","q":"Ich gebe Ana das Buch.","answer":"Le doy el libro a Ana|A Ana le doy el libro|Yo le doy el libro a Ana|Le doy a Ana el libro|Doy el libro a Ana","explain":"Natürlich ist die Dopplung: Le doy el libro a Ana. Das le kündigt «a Ana» an."},
    {"type":"translate","q":"Kannst du mir deinen Stift leihen?","answer":"¿Me puedes prestar tu boli?|¿Puedes prestarme tu boli?|¿Me puedes prestar tu bolígrafo?|¿Puedes prestarme tu bolígrafo?|¿Me prestas tu boli?|¿Me prestas tu bolígrafo?|¿Me dejas tu boli?|¿Me dejas tu bolígrafo?|¿Me puedes dejar tu boli?|¿Puedes dejarme tu boli?|¿Me puedes dejar tu bolígrafo?|¿Puedes dejarme tu bolígrafo?|¿Me puedes prestar tu lápiz?|¿Puedes prestarme tu lápiz?|¿Me prestas tu lápiz?","hint":"leihen = prestar · Stift = el boli","explain":"«mir» → me. Es steht vor puedes oder am Infinitiv: prestarme."},
    {"type":"translate","q":"Ich frage ihn morgen.","answer":"Le pregunto mañana|Mañana le pregunto|Le voy a preguntar mañana|Voy a preguntarle mañana|Yo le pregunto mañana|Mañana le voy a preguntar|Mañana voy a preguntarle|Se lo pregunto mañana|Mañana se lo pregunto","explain":"Achtung: Im Deutschen «ich frage ihn» (wen?), im Spanischen preguntar a alguien → le."},
    {"type":"translate","q":"Was schenkst du deinen Eltern?","answer":"¿Qué les regalas a tus padres?|¿Qué regalas a tus padres?|¿Qué les vas a regalar a tus padres?|¿Qué vas a regalarles a tus padres?|¿Qué vas a regalar a tus padres?|¿Qué les regalas tú a tus padres?|¿A tus padres qué les regalas?","explain":"a tus padres ist Plural → les. Die Dopplung les … a tus padres ist der natürliche Satz."},
  ],
},
{
  id: "a2_se_lo",
  name: "Pronombres combinados",
  de: "Zwei Pronomen zusammen (me lo, se la …)",
  desc: "Te lo doy · Se lo digo · dámelo",
  area: "pronombres",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Oft ersetzt du gleich zwei Dinge: <b>wem</b> und <b>was</b>. <span class="es">—¿Me das tu número? —Sí, <b>te lo</b> doy.</span> (Ja, ich gebe sie dir.) Diese kurzen Antworten hörst du im Alltag ständig.</p>
<h3>Die Reihenfolge: erst die Person, dann die Sache</h3>
<p>Zuerst kommt das indirekte Pronomen (wem?), dann das direkte (was?). Beide stehen immer zusammen.</p>
<table>
<thead><tr><th>wem?</th><th>was?</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>me</td><td rowspan="5">lo · la · los · las</td><td>Me lo das. — Du gibst es mir.</td></tr>
<tr><td>te</td><td>Te la presto. — Ich leihe sie dir.</td></tr>
<tr><td><b>se</b> (statt le / les)</td><td>Se lo digo. — Ich sage es ihm / ihr / ihnen.</td></tr>
<tr><td>nos</td><td>Nos los traen. — Sie bringen sie uns.</td></tr>
<tr><td>os</td><td>Os las enseño. — Ich zeige sie euch.</td></tr>
</tbody>
</table>
<h3>le und les werden zu se</h3>
<p>Vor <span class="es">lo, la, los, las</span> heißt es nie <i>le lo</i> oder <i>les la</i>. Aus <span class="es">le</span> und <span class="es">les</span> wird <b>se</b>:</p>
<div class="ex">Le doy el libro a Carlos. → <b>Se lo</b> doy. — Ich gebe es ihm.</div>
<div class="ex">Les compro las flores a mis padres. → <b>Se las</b> compro. — Ich kaufe sie ihnen.</div>
<p>Dieses <span class="es">se</span> kann ihm, ihr, ihnen oder Ihnen heißen. Wenn es unklar ist, sagst du es dazu: <span class="es">Se lo doy <b>a ella</b>.</span></p>
<h3>Stellung</h3>
<ul>
<li><b>Vor dem konjugierten Verb:</b> <span class="es">Te lo explico. · No te lo explico.</span></li>
<li><b>Mit Infinitiv oder Gerundio:</b> ganz vorne oder beide hinten angehängt — nie getrennt.</li>
</ul>
<div class="ex">Te lo voy a dar. = Voy a dártelo. — Ich werde es dir geben.</div>
<div class="ex">Se lo estoy explicando. = Estoy explicándoselo. — Ich erkläre es ihm gerade.</div>
<p>Hängst du zwei Pronomen an einen Infinitiv, bekommt er einen <b>Akzent</b>: <span class="es">dártelo, comprármelo, decírselo</span>. So bleibt die Betonung an derselben Stelle.</p>
<p>Bei Aufforderungen hängen die Pronomen auch hinten: <span class="es"><b>Dámelo</b></span> (Gib es mir!), <span class="es"><b>Dímelo</b></span> (Sag es mir!). Merke dir diese zwei als feste Wendungen.</p>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen sagen wir „Ich gebe <b>es dir</b>" — erst die Sache, dann die Person. Im Spanischen ist es umgekehrt: <span class="es"><b>Te lo</b> doy</span>, wörtlich „dir es gebe ich". Der typische Fehler ist <i>Lo te doy</i>. Und: Beide Pronomen stehen vor dem Verb, nicht dahinter wie im Deutschen.</div>
<div class="tip"><b>Tipp:</b> Merksatz für die 3. Person: Zwei Pronomen mit <b>l</b> hintereinander gibt es nicht. Das erste wird immer zu <span class="es">se</span>: <span class="es">se lo, se la, se los, se las</span>.</div>
`,
  items: [
    {"type":"mc","q":"—¿Me das tu número?\n—Sí, ___ doy.","choices":["lo te","te la","te lo","se lo"],"correct":2,"explain":"Erst die Person (te), dann die Sache (el número → lo): te lo."},
    {"type":"mc","q":"—¿Le compras las flores a tu madre?\n—Sí, ___ compro.","choices":["le las","se las","las le","se los"],"correct":1,"explain":"le wird vor las zu se. las flores ist feminin Plural: se las."},
    {"type":"mc","q":"Wie sagst du: «Ich erkläre es euch»?","choices":["Lo os explico.","Os explico lo.","Se lo explico.","Os lo explico."],"correct":3,"explain":"Erst die Person (os), dann die Sache (lo), beide vor dem Verb: Os lo explico."},
    {"type":"mc","q":"Welcher Satz ist richtig?","choices":["Te voy a darlo.","Voy a dártelo.","Voy a te lo dar.","Voy a dar te lo."],"correct":1,"explain":"Beide Pronomen bleiben zusammen: entweder vor dem konjugierten Verb (Te lo voy a dar) oder angehängt (Voy a dártelo)."},
    {"type":"mc","q":"—¿Quién les cuenta el cuento a los niños?\n—___ cuenta su abuelo.","choices":["Les lo","Lo les","Se lo","Se los"],"correct":2,"explain":"les wird vor lo zu se. el cuento ist Singular, also lo: Se lo cuenta."},
    {"type":"mc","q":"Wofür steht «se» in dem Satz «Se lo digo a mis padres»?","choices":["für les (ihnen)","für lo (es)","für ein reflexives Verb (sich)"],"correct":0,"explain":"Dieses se ersetzt les, weil danach lo folgt. Es bedeutet hier «ihnen» (a mis padres)."},
    {"type":"mc","q":"Welche Schreibung ist richtig?","choices":["¿Puedes comprarmelo?","¿Puedes comprarmélo?","¿Puedes comprármelo?"],"correct":2,"explain":"Mit zwei angehängten Pronomen bekommt der Infinitiv einen Akzent auf der betonten Silbe: comprármelo.","tag":"ortografia"},
    {"type":"pairs","q":"Ordne die Kurzform mit zwei Pronomen zu.","pairs":[["Te doy el libro.","Te lo doy."],["Te doy la llave.","Te la doy."],["Le doy el libro.","Se lo doy."],["Le doy las llaves.","Se las doy."],["Me das los libros.","Me los das."]],"explain":"Das direkte Pronomen richtet sich nach der Sache (lo, la, los, las). le wird davor zu se."},
    {"type":"bucket","q":"Ist die Stellung der Pronomen richtig oder falsch?","buckets":["richtig","falsch"],"entries":[["Me lo das.",0],["Lo me das.",1],["Se la doy.",0],["Le la doy.",1],["Nos los traen.",0],["Te voy a darlo.",1]],"explain":"Richtig ist: Person vor Sache (me lo), se statt le vor lo/la, und beide Pronomen immer zusammen."},
    {"type":"fill","q":"—¿Me prestas tu bici?\n—Sí, ___ presto. (zwei Wörter)","answer":"te la","explain":"me wird in der Antwort zu te; la bici → la. Reihenfolge: te la."},
    {"type":"fill","q":"—¿Le das el dinero a Luis?\n—Sí, ___ doy mañana. (zwei Wörter)","answer":"se lo","explain":"le wird vor lo zu se; el dinero → lo: se lo."},
    {"type":"fill","q":"—¿Nos enseñas tus fotos?\n—Claro, ahora ___ enseño. (zwei Wörter)","answer":"os las","explain":"nos (uns) wird in der Antwort zu os (euch); las fotos → las: os las."},
    {"type":"fill","q":"—Papá, ¿me compras este helado?\n—No, no ___ compro. Vamos a comer ahora. (zwei Wörter)","answer":"te lo","explain":"me → te; el helado → lo. Das no steht vor beiden Pronomen: No te lo compro."},
    {"type":"fill","q":"—¿Quién os hace la comida?\n—___ hace nuestro padre. (zwei Wörter)","answer":"Nos la","explain":"os (euch) wird in der Antwort zu nos (uns); la comida → la: Nos la hace."},
    {"type":"fill","q":"—¿Les mandas las fotos a tus abuelos?\n—Sí, ___ mando por correo. (zwei Wörter)","answer":"se las","explain":"les wird vor las zu se; las fotos → las: se las."},
    {"type":"cloze","q":"—¿Me das la sal, por favor?\n—Sí, ahora {1} {2} doy.","answer":["te","la"],"explain":"Erst die Person (te), dann die Sache (la sal → la)."},
    {"type":"cloze","q":"—¿Le vas a contar el secreto a Marta?\n—No, no {1} {2} voy a contar.","answer":["se","lo"],"explain":"le wird vor lo zu se; el secreto → lo. Beide stehen zwischen no und dem Verb."},
    {"type":"cloze","q":"—Mamá, ¿nos lees este cuento?\n—Sí, {1} {2} leo después de cenar.","answer":["os","lo"],"explain":"nos (uns) → os (euch); el cuento → lo: os lo leo."},
    {"type":"sort","q":"Ich kann es dir nicht sagen.","words":["No","te","lo","puedo","decir"],"answer":"No te lo puedo decir","explain":"no + Person (te) + Sache (lo) + konjugiertes Verb + Infinitiv. Möglich wäre auch: No puedo decírtelo."},
    {"type":"sort","q":"Ich werde es meinem Chef erklären.","words":["Se","lo","voy a","explicar","a mi jefe"],"answer":"Se lo voy a explicar a mi jefe|A mi jefe se lo voy a explicar","explain":"se (= le) doppelt «a mi jefe». Beide Pronomen stehen zusammen vor voy."},
    {"type":"error","q":"¿El libro? Le lo doy mañana a Carlos.","bad":"Le","answer":"Se","explain":"le wird vor lo immer zu se: Se lo doy."},
    {"type":"error","q":"¿Las llaves? Te los doy ahora.","bad":"los","answer":"las","explain":"las llaves ist feminin Plural → las: Te las doy."},
    {"type":"error","q":"¿Tu regalo? Voy a dártela esta tarde.","bad":"dártela","answer":"dártelo","explain":"el regalo ist maskulin → lo: dártelo."},
    {"type":"transform","instr":"Ersetze «el libro» durch ein Pronomen.","q":"Te regalo el libro.","answer":"Te lo regalo|Yo te lo regalo","explain":"el libro → lo. Es steht nach te und vor dem Verb: Te lo regalo."},
    {"type":"transform","instr":"Ersetze beide Objekte durch Pronomen.","q":"Le escribo una carta a mi abuela.","answer":"Se la escribo|Yo se la escribo|Se la escribo a ella","explain":"una carta → la; le wird davor zu se: Se la escribo."},
    {"type":"transform","instr":"Hänge die Pronomen an den Infinitiv an.","q":"Me lo vas a explicar.","answer":"Vas a explicármelo|Tú vas a explicármelo","explain":"Beide Pronomen werden zusammen angehängt, der Infinitiv bekommt einen Akzent: explicármelo."},
    {"type":"translate","q":"Ich gebe es dir. (es = das Buch)","answer":"Te lo doy|Yo te lo doy","explain":"Umgekehrt zum Deutschen: erst te (dir), dann lo (es), beide vor dem Verb."},
    {"type":"translate","q":"Kannst du es mir erklären? (es = das Problem)","answer":"¿Me lo puedes explicar?|¿Puedes explicármelo?|¿Tú me lo puedes explicar?|¿Tú puedes explicármelo?","explain":"me lo steht vor puedes oder hängt am Infinitiv: explicármelo (mit Akzent)."},
    {"type":"translate","q":"Ich sage es ihm nicht.","answer":"No se lo digo|Yo no se lo digo|No se lo digo a él|No se lo voy a decir|No voy a decírselo|Yo no se lo digo a él","explain":"«ihm» wäre le, aber vor lo wird es zu se: No se lo digo."},
    {"type":"translate","q":"Sie schicken sie uns morgen. (sie = die Fotos)","answer":"Nos las mandan mañana|Mañana nos las mandan|Nos las envían mañana|Mañana nos las envían|Nos las van a mandar mañana|Van a mandárnoslas mañana|Ellos nos las mandan mañana|Ellas nos las mandan mañana|Nos las van a enviar mañana|Mañana nos las van a mandar|Mañana nos las van a enviar","hint":"schicken = mandar","explain":"Erst nos (uns), dann las (las fotos): Nos las mandan."},
  ],
},
{
  id: "a2_a_personal",
  name: "La preposición «a» personal",
  de: "Das «a» vor Personen",
  desc: "Veo la casa — Veo a María",
  area: "preposiciones",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wenn das direkte Objekt (wen?) eine <b>bestimmte Person</b> ist, steht im Spanischen davor ein kleines <span class="es">a</span>. Es wird nicht übersetzt, aber ohne es klingt der Satz falsch.</p>
<table>
<thead><tr><th>Sache → ohne a</th><th>Person → mit a</th></tr></thead>
<tbody>
<tr><td>Veo <b>la casa</b>.</td><td>Veo <b>a María</b>.</td></tr>
<tr><td>Espero <b>el autobús</b>.</td><td>Espero <b>a mi hermano</b>.</td></tr>
<tr><td>Busco <b>mis llaves</b>.</td><td>Busco <b>a mis hijos</b>.</td></tr>
<tr><td>¿<b>Qué</b> buscas?</td><td>¿<b>A quién</b> buscas?</td></tr>
</tbody>
</table>
<h3>Die Regeln</h3>
<ul>
<li><b>Bestimmte Personen:</b> <span class="es">Conozco a Ana. · Llamo a mis padres. · Ayudo a mi vecina.</span></li>
<li><b>a + el = al:</b> <span class="es">Veo al profesor.</span> (aber: <span class="es">a la profesora</span>)</li>
<li><b>Fragen nach Personen:</b> <span class="es">¿A quién esperas? · ¿A quiénes vas a invitar?</span></li>
<li><b>alguien und nadie:</b> <span class="es">¿Conoces a alguien aquí? — No, no conozco a nadie.</span></li>
<li><b>Haustiere</b>, die man lieb hat: <span class="es">Quiero mucho a mi perro.</span></li>
</ul>
<h3>Kein «a»</h3>
<ul>
<li>bei <b>Sachen</b>: <span class="es">Veo la tele.</span></li>
<li>nach <b>tener</b>: <span class="es">Tengo dos hermanos.</span></li>
<li>nach <b>hay</b>: <span class="es">Hay un médico en el hotel.</span></li>
<li>wenn du <b>irgendeine</b> Person suchst oder brauchst, keine bestimmte: <span class="es">Busco un camarero.</span> (irgendeinen) — aber: <span class="es">Busco al camarero.</span> (den Kellner, den ich meine)</li>
<li>vor dem <b>Subjekt</b>: <span class="es">María ve a Juan.</span> — María sieht, Juan wird gesehen.</li>
</ul>
<h3>Typische Verben</h3>
<p><span class="es">ver, conocer, llamar, esperar, buscar, visitar, ayudar, invitar, escuchar, entender, querer, llevar</span></p>
<div class="ex">Los domingos visito a mis abuelos y llevo a los niños al parque. — Sonntags besuche ich meine Großeltern und bringe die Kinder in den Park.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen gibt es dieses Wort nicht: „Ich sehe Maria" — fertig. Deshalb vergessen deutsche Lerner das <span class="es">a</span> fast immer: <i>Veo María</i> ist falsch, richtig ist <span class="es">Veo <b>a</b> María</span>. Zweite Falle: „Ich warte <b>auf</b> meine Freundin" heißt nicht <i>Espero por mi amiga</i> oder <i>en mi amiga</i>. <span class="es">esperar</span> hat ein direktes Objekt, und vor der Person steht nur das <span class="es">a</span>: <span class="es">Espero a mi amiga</span>.</div>
<div class="tip"><b>Tipp:</b> Wenn du die Person durch ein Pronomen ersetzt, fällt das <span class="es">a</span> weg: <span class="es">Veo a María → La veo.</span> Nur zur Betonung kommt es wieder: <span class="es">A María la veo todos los días.</span></div>
`,
  items: [
    {"type":"mc","q":"Los domingos visito ___ mis abuelos.","choices":["— (nichts)","a","al","de"],"correct":1,"explain":"mis abuelos sind bestimmte Personen und direktes Objekt → a."},
    {"type":"mc","q":"Tengo ___ dos hermanas.","choices":["a","a las","— (nichts)"],"correct":2,"explain":"Nach tener steht kein a, auch nicht bei Personen: Tengo dos hermanas."},
    {"type":"mc","q":"¿Conoces ___ profesor nuevo?","choices":["a el","al","el","a"],"correct":1,"explain":"a + el verschmilzt zu al: ¿Conoces al profesor nuevo?"},
    {"type":"mc","q":"—¿___ esperas?\n—A mi novia.","choices":["Quién","A qué","A quién","Qué"],"correct":2,"explain":"Wer nach einer Person als Objekt fragt, braucht das a schon in der Frage: ¿A quién esperas?"},
    {"type":"mc","q":"En esta fiesta no conozco ___ nadie.","choices":["— (nichts)","de","al","a"],"correct":3,"explain":"Auch vor nadie und alguien steht das a, wenn sie Objekt sind: No conozco a nadie."},
    {"type":"mc","q":"Estoy leyendo ___ libro muy bueno.","choices":["un","a un","al"],"correct":0,"explain":"Ein Buch ist eine Sache. Bei Sachen steht kein a."},
    {"type":"bucket","q":"Braucht das Objekt hier ein «a»?","buckets":["mit a","ohne a"],"entries":[["Veo ___ mi madre.",0],["Veo ___ la tele.",1],["Llamo ___ Carlos.",0],["Tengo ___ tres primos.",1],["Busco ___ mis llaves.",1],["Ayudo ___ mi vecina.",0]],"explain":"Bestimmte Personen als Objekt bekommen a (mi madre, Carlos, mi vecina). Sachen nicht — und nach tener steht nie a."},
    {"type":"bucket","q":"Was fehlt in der Lücke?","buckets":["a","al","— (nichts)"],"entries":[["Escucho ___ profesor.",1],["Escucho ___ la profesora.",0],["Escucho ___ música.",2],["Invito ___ mis amigos.",0],["Compro ___ pan.",2]],"explain":"Person → a. a + el → al (al profesor). Sachen (música, pan) stehen ohne a."},
    {"type":"fill","q":"¿Por qué no llamas ___ tu hermana?","answer":"a","explain":"tu hermana ist eine bestimmte Person und Objekt von llamar → a."},
    {"type":"fill","q":"Estamos esperando ___ señor García.","answer":"al","explain":"Man sagt el señor García (mit Artikel). Er ist eine bestimmte Person: a + el = al."},
    {"type":"fill","q":"No entiendo ___ mi jefe cuando habla rápido.","answer":"a","explain":"mi jefe ist eine Person und Objekt von entender → a."},
    {"type":"fill","q":"¿___ quién estás buscando?","answer":"A","explain":"Bei der Frage nach einer Person als Objekt steht a vor quién: ¿A quién …?"},
    {"type":"fill","q":"¿Ves ___ alguien en la calle?","answer":"a","explain":"alguien (jemand) ist eine Person → a alguien."},
    {"type":"fill","q":"Todos los días llevo ___ los niños al colegio.","answer":"a","explain":"los niños sind Personen und Objekt von llevar → a los niños. (a + los verschmilzt nicht.)"},
    {"type":"cloze","q":"—¿{1} quién vas a invitar a tu cumpleaños?\n—{2} mis compañeros de clase y {3} profesor de español.","answer":["A","A","al"],"explain":"Frage nach Personen: A quién. Antwort ebenfalls mit a: a mis compañeros, a + el = al profesor."},
    {"type":"cloze","q":"Los sábados visito {1} mi abuela y ayudo {2} abuelo en el jardín.","answer":["a","al"],"explain":"a mi abuela (Person). a + el abuelo = al abuelo."},
    {"type":"cloze","q":"—¿Conoces {1} alguien en Madrid?\n—No, no conozco {2} nadie. Pero quiero conocer {3} la gente de mi barrio.","answer":["a","a","a"],"explain":"Vor alguien, nadie und vor bestimmten Personen (la gente de mi barrio) steht das a."},
    {"type":"sort","q":"Mein Bruder kennt deine Freundin nicht.","words":["Mi hermano","no","conoce","a","tu novia"],"answer":"Mi hermano no conoce a tu novia","explain":"Das a steht direkt vor der Person, die Objekt ist: a tu novia."},
    {"type":"sort","q":"Wen rufst du gerade an?","words":["A","quién","estás","llamando"],"answer":"¿A quién estás llamando?","explain":"Das a steht ganz am Anfang, vor dem Fragewort quién."},
    {"type":"error","q":"Todos los días veo el profesor en la cafetería.","bad":"el","answer":"al","explain":"el profesor ist eine Person und direktes Objekt: a + el = al."},
    {"type":"error","q":"Espero al mi hermano en la estación.","bad":"al","answer":"a","explain":"al ist a + el. Vor mi steht kein Artikel, also nur a: a mi hermano."},
    {"type":"error","q":"Estoy esperando por mi amiga delante del cine.","bad":"por","answer":"a","explain":"«warten auf» hat im Spanischen keine eigene Präposition. Vor der Person steht nur das a: esperar a mi amiga."},
    {"type":"transform","instr":"Ersetze «la tele» durch «mi abuela».","q":"Veo la tele todos los días.","answer":"Veo a mi abuela todos los días|Yo veo a mi abuela todos los días|Todos los días veo a mi abuela","explain":"Aus der Sache wird eine Person — jetzt braucht das Objekt ein a."},
    {"type":"transform","instr":"Ersetze «la casa» durch «el médico».","q":"Estoy buscando la casa.","answer":"Estoy buscando al médico|Yo estoy buscando al médico","explain":"el médico ist eine bestimmte Person: a + el = al médico."},
    {"type":"transform","instr":"Frage nach der Person: Wen …? (tú)","q":"Espero a Lucía.","answer":"¿A quién esperas?|¿A quién esperas tú?|¿A quién estás esperando?","explain":"Nach einer Person als Objekt fragst du mit a quién."},
    {"type":"transform","instr":"Verneine den Satz mit «nadie».","q":"Conozco a alguien aquí.","answer":"No conozco a nadie aquí|Aquí no conozco a nadie|Yo no conozco a nadie aquí|No conozco aquí a nadie","explain":"alguien → nadie, das a bleibt. Steht nadie nach dem Verb, braucht der Satz zusätzlich no."},
    {"type":"translate","q":"Ich kenne deinen Bruder.","answer":"Conozco a tu hermano|Yo conozco a tu hermano","explain":"tu hermano ist eine bestimmte Person → a. Im Deutschen gibt es dafür kein Wort."},
    {"type":"translate","q":"Wir warten auf den Lehrer.","answer":"Esperamos al profesor|Estamos esperando al profesor|Nosotros esperamos al profesor|Nosotros estamos esperando al profesor|Esperamos al maestro|Estamos esperando al maestro","explain":"esperar braucht kein Wort für «auf». Vor der Person steht a, und a + el = al."},
    {"type":"translate","q":"Ich habe einen Bruder und zwei Schwestern.","answer":"Tengo un hermano y dos hermanas|Yo tengo un hermano y dos hermanas","explain":"Nach tener steht kein a, auch wenn es um Personen geht."},
    {"type":"translate","q":"Wen rufst du an?","answer":"¿A quién llamas?|¿A quién estás llamando?|¿A quién llamas tú?|¿A quién vas a llamar?","explain":"llamar hat eine Person als Objekt, deshalb beginnt die Frage mit a quién."},
  ],
},
{
  id: "a2_gustar_tipo",
  name: "Verbos como gustar",
  de: "Verben wie gustar (encantar, doler, parecer …)",
  desc: "Me encanta, me duele, me parece, me apetece",
  area: "pronombres",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du kennst schon <span class="es">Me gusta el café</span>. Viele andere Verben funktionieren genauso. Mit ihnen sagst du, was du liebst, was dich stört, was dir wehtut und wie du etwas findest.</p>
<h3>So ist der Satz gebaut</h3>
<p>Das, was gefällt oder wehtut, ist das <b>Subjekt</b>. Deshalb gibt es fast nur zwei Verbformen: Singular (auch bei Infinitiv) und Plural.</p>
<table>
<thead><tr><th>zur Betonung</th><th>Pronomen</th><th>Verb</th><th>Subjekt</th></tr></thead>
<tbody>
<tr><td>(A mí)</td><td>me</td><td rowspan="3">gust<b>a</b><br>encant<b>a</b><br>duel<b>e</b></td><td rowspan="3">el café<br>bailar<br>la cabeza</td></tr>
<tr><td>(A ti)</td><td>te</td></tr>
<tr><td>(A él / ella / usted)</td><td>le</td></tr>
<tr><td>(A nosotros)</td><td>nos</td><td rowspan="3">gust<b>an</b><br>encant<b>an</b><br>duel<b>en</b></td><td rowspan="3">los gatos<br>las fiestas<br>los pies</td></tr>
<tr><td>(A vosotros)</td><td>os</td></tr>
<tr><td>(A ellos / ellas / ustedes)</td><td>les</td></tr>
</tbody>
</table>
<h3>Die wichtigsten Verben</h3>
<ul>
<li><span class="es">encantar</span> — sehr gern mögen, lieben: <span class="es">Me encanta el mar.</span> (ohne <span class="es">mucho</span>!)</li>
<li><span class="es">interesar</span> — interessieren: <span class="es">¿Te interesa el arte?</span></li>
<li><span class="es">doler</span> (o → ue) — wehtun: <span class="es">Me duele la cabeza. · Me duelen los pies.</span></li>
<li><span class="es">parecer</span> + Adjektiv — finden: <span class="es">El libro me parece aburrido.</span></li>
<li><span class="es">molestar</span> — stören: <span class="es">Nos molesta el ruido.</span></li>
<li><span class="es">apetecer</span> — Lust haben auf: <span class="es">¿Os apetece un helado?</span></li>
<li><span class="es">quedar bien / mal</span> — gut / schlecht stehen (Kleidung): <span class="es">Esa camisa te queda muy bien.</span></li>
</ul>
<h3>Betonen und vergleichen: a mí, a ti, a Marta …</h3>
<p>Mit <span class="es">a</span> + Person sagst du genau, wer gemeint ist, oder stellst zwei Personen gegenüber. Das Pronomen bleibt trotzdem stehen:</p>
<div class="ex"><b>A mí me</b> encanta el fútbol, pero <b>a mi mujer</b> no <b>le</b> interesa. — Ich liebe Fußball, aber meine Frau interessiert er nicht.</div>
<p>Kurze Reaktionen: <span class="es">A mí también.</span> (Mir auch.) · <span class="es">A mí tampoco.</span> (Mir auch nicht.) · <span class="es">A mí sí.</span> · <span class="es">A mí no.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> „<b>Ich</b> mag Katzen" hat im Deutschen das Subjekt ich. Im Spanischen ist der Satz gebaut wie „Mir gefallen Katzen": <span class="es"><b>Me gustan</b> los gatos</span>. Typische Fehler: <i>Yo gusto los gatos</i>, <i>Yo me gusta</i> (richtig: <span class="es">A mí me gusta</span>) und <i>Me gusta los gatos</i> (richtig: <span class="es">gustan</span>, weil <span class="es">los gatos</span> Plural ist). Bei Körperteilen steht der Artikel, nicht das Possessiv: „Mein Kopf tut weh" → <span class="es">Me duele <b>la</b> cabeza</span>.</div>
<div class="tip"><b>Tipp:</b> Zwei oder mehr Infinitive zählen als Singular: <span class="es">Me gusta cantar y bailar.</span> Und nach einem Namen brauchst du immer <span class="es">a</span>: <span class="es"><b>A</b> Pedro le encanta cocinar.</span></div>
`,
  items: [
    {"type":"mc","q":"A mis padres ___ encanta viajar.","choices":["le","los","les","se"],"correct":2,"explain":"a mis padres ist Plural → les. Das Verb bleibt im Singular, weil viajar (Infinitiv) das Subjekt ist."},
    {"type":"mc","q":"Me ___ mucho los pies.","choices":["duele","duelen","duelo","dolen"],"correct":1,"explain":"los pies ist Plural und Subjekt → duelen. doler hat o → ue."},
    {"type":"mc","q":"¿Qué te ___ estos pantalones?","choices":["parece","pareces","parecen"],"correct":2,"explain":"estos pantalones ist Plural und Subjekt → parecen."},
    {"type":"mc","q":"—No me gusta el pescado.\n—___","choices":["A mí también.","Yo tampoco.","A mí tampoco.","Yo también."],"correct":2,"explain":"Bei Verben wie gustar reagierst du mit a mí, nicht mit yo. Nach einer Verneinung: tampoco."},
    {"type":"mc","q":"___ me interesa la historia, pero a mi hermano no.","choices":["Yo","A mí","Mi","A yo"],"correct":1,"explain":"Zur Betonung steht a mí vor me — nie yo. So entsteht der Gegensatz zu a mi hermano."},
    {"type":"mc","q":"A Lucía y a mí ___ molesta el ruido.","choices":["les","le","os","nos"],"correct":3,"explain":"Lucía y yo = wir → nos."},
    {"type":"mc","q":"Esa camisa ___ muy bien. ¡Estás muy guapo!","choices":["te quedas","tú quedas","te queda"],"correct":2,"explain":"quedar bien funktioniert wie gustar: Das Hemd (esa camisa) ist Subjekt → queda. Die Person steht als Pronomen: te."},
    {"type":"bucket","q":"«Me encanta …» oder «Me encantan …»?","buckets":["Me encanta …","Me encantan …"],"entries":[["los gatos",1],["bailar",0],["el chocolate",0],["tus zapatos",1],["cantar y bailar",0],["las películas de miedo",1]],"explain":"Singular oder Infinitiv → encanta. Plural → encantan. Auch mehrere Infinitive zählen als Singular."},
    {"type":"pairs","q":"Ordne die deutsche Bedeutung zu.","pairs":[["Me apetece un helado.","Ich habe Lust auf ein Eis."],["Me duele la espalda.","Mir tut der Rücken weh."],["Me molesta el humo.","Der Rauch stört mich."],["Me parece caro.","Ich finde es teuer."],["Me queda grande.","Es ist mir zu groß."]],"explain":"apetecer = Lust haben auf · doler = wehtun · molestar = stören · parecer = finden · quedar = stehen/passen (Kleidung).","tag":"lexico"},
    {"type":"fill","q":"A mi hermano le ___ (doler) la cabeza.","answer":"duele","explain":"la cabeza ist Singular und Subjekt → duele (o → ue)."},
    {"type":"fill","q":"¿Os ___ (apetecer) unas tapas?","answer":"apetecen","explain":"unas tapas ist Plural und Subjekt → apetecen."},
    {"type":"fill","q":"A nosotros nos ___ (encantar) los perros.","answer":"encantan","explain":"los perros ist Plural und Subjekt → encantan. Das Verb richtet sich nicht nach nosotros."},
    {"type":"fill","q":"A Carmen ___ interesa mucho el arte.","answer":"le","explain":"a Carmen = eine Person → le. Das Pronomen steht zusätzlich zum Namen."},
    {"type":"fill","q":"¿A vosotros ___ molesta la música?","answer":"os","explain":"a vosotros wird mit os gedoppelt."},
    {"type":"cloze","q":"—¿Qué te {1} (parecer) estos zapatos?\n—Me {2} (encantar), pero me {3} (quedar) pequeños.","answer":["parecen","encantan","quedan"],"explain":"Subjekt sind immer die Schuhe (Plural): parecen, encantan, quedan."},
    {"type":"cloze","q":"—¿Qué {1} pasa, Pablo?\n—{2} duele mucho el estómago.\n—¿Y a tu hermana?\n—A ella {3} duele la cabeza.","answer":["te","Me","le"],"explain":"Frage an Pablo: te. Er antwortet über sich: me. Über die Schwester (a ella): le."},
    {"type":"cloze","q":"A mí {1} encanta el fútbol, pero a mi mujer no {2} interesa nada. A nosotros dos {3} gusta mucho el cine.","answer":["me","le","nos"],"explain":"a mí → me; a mi mujer → le; a nosotros → nos. Das Pronomen steht immer, auch wenn die Person schon genannt ist."},
    {"type":"sort","q":"Meine Mutter liebt Blumen.","words":["A","mi madre","le","encantan","las flores"],"answer":"A mi madre le encantan las flores|Las flores le encantan a mi madre|Le encantan las flores a mi madre","explain":"a + Person, dann le, dann das Verb im Plural, weil las flores das Subjekt ist."},
    {"type":"sort","q":"Ich habe keine Lust, heute Abend auszugehen.","words":["No","me","apetece","salir","esta noche"],"answer":"No me apetece salir esta noche|Esta noche no me apetece salir","explain":"no + Pronomen + Verb. Der Infinitiv salir ist das Subjekt, deshalb apetece im Singular."},
    {"type":"error","q":"Me duele los ojos.","bad":"duele","answer":"duelen","explain":"los ojos ist Plural und Subjekt → duelen."},
    {"type":"error","q":"A Pedro lo encanta cocinar.","bad":"lo","answer":"le","explain":"Verben wie gustar stehen mit den indirekten Pronomen: le, nicht lo."},
    {"type":"error","q":"A mis hijos le interesan los animales.","bad":"le","answer":"les","explain":"a mis hijos ist Plural → les."},
    {"type":"error","q":"Hoy no voy a trabajar porque me duele mi cabeza.","bad":"mi","answer":"la","explain":"Bei Körperteilen steht der Artikel, nicht das Possessiv. Wem es wehtut, sagt schon das me: Me duele la cabeza.","tag":"articulo"},
    {"type":"transform","instr":"Ersetze «el libro» durch «los libros».","q":"Me interesa el libro.","answer":"Me interesan los libros|A mí me interesan los libros","explain":"Das Subjekt ist jetzt Plural, also muss auch das Verb in den Plural: interesan."},
    {"type":"transform","instr":"Ändere die Person: nicht «a mí», sondern «a mis amigos».","q":"A mí me encanta la playa.","answer":"A mis amigos les encanta la playa","explain":"a mis amigos → les. Das Verb bleibt encanta, weil la playa weiter das Subjekt ist."},
    {"type":"transform","instr":"Sag dasselbe mit «encantar».","q":"Me gusta muchísimo bailar.","answer":"Me encanta bailar|A mí me encanta bailar","explain":"encantar bedeutet schon «sehr gern mögen». Deshalb steht es ohne mucho/muchísimo."},
    {"type":"translate","q":"Mir tut der Kopf weh.","answer":"Me duele la cabeza|A mí me duele la cabeza","explain":"doler funktioniert wie gustar: me + duele + Körperteil mit Artikel."},
    {"type":"translate","q":"Hast du Lust auf einen Kaffee?","answer":"¿Te apetece un café?|¿A ti te apetece un café?|¿Te apetece tomar un café?|¿Te apetece un café a ti?","hint":"Lust haben auf = apetecer","explain":"apetecer: Der Kaffee ist das Subjekt, die Person steht als Pronomen: ¿Te apetece …?"},
    {"type":"translate","q":"Ich finde den Film langweilig.","answer":"La película me parece aburrida|Me parece aburrida la película|A mí la película me parece aburrida|A mí me parece aburrida la película|La peli me parece aburrida|Me parece aburrida la peli|La película me parece aburrida a mí","hint":"finden = parecer","explain":"parecer + Adjektiv: Der Film ist das Subjekt (parece), das Adjektiv richtet sich nach la película: aburrida."},
    {"type":"translate","q":"Meine Schwester liebt Katzen.","answer":"A mi hermana le encantan los gatos|Los gatos le encantan a mi hermana|Le encantan los gatos a mi hermana","explain":"Nicht «Mi hermana encanta …», sondern: A mi hermana le encantan los gatos. Das Verb steht im Plural wegen los gatos."},
  ],
},
{
  id: "a2_perfecto",
  name: "Pretérito perfecto",
  de: "Das Perfekt: he hablado",
  desc: "haber + Partizip · hoy, ya, todavía no, alguna vez",
  area: "tiempos",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit dem Pretérito perfecto sprichst du über Vergangenes, das noch mit <b>jetzt</b> verbunden ist: was heute oder diese Woche passiert ist, was du schon erledigt hast und was du im Leben schon einmal erlebt hast.</p>
<h3>Bildung: haber + Partizip</h3>
<table>
<thead><tr><th>Person</th><th>haber</th><th>Partizip</th></tr></thead>
<tbody>
<tr><td>yo</td><td><b>he</b></td><td rowspan="6">-ar → <b>-ado</b>: hablar → habl<b>ado</b><br>-er → <b>-ido</b>: comer → com<b>ido</b><br>-ir → <b>-ido</b>: vivir → viv<b>ido</b></td></tr>
<tr><td>tú</td><td><b>has</b></td></tr>
<tr><td>él / ella / usted</td><td><b>ha</b></td></tr>
<tr><td>nosotros</td><td><b>hemos</b></td></tr>
<tr><td>vosotros</td><td><b>habéis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b>han</b></td></tr>
</tbody>
</table>
<h3>Unregelmäßige Partizipien</h3>
<p><span class="es">hacer → <b>hecho</b> · decir → <b>dicho</b> · ver → <b>visto</b> · escribir → <b>escrito</b> · poner → <b>puesto</b> · abrir → <b>abierto</b> · volver → <b>vuelto</b> · romper → <b>roto</b></span></p>
<p>Mit Akzent schreibt man: <span class="es">leer → leído · oír → oído · traer → traído</span>.</p>
<h3>Signalwörter</h3>
<ul>
<li>Zeitraum, der noch nicht vorbei ist: <span class="es">hoy, esta mañana, esta semana, este mes, este año</span></li>
<li>Schon / noch nicht: <span class="es">ya, todavía no</span></li>
<li>Erfahrungen: <span class="es">alguna vez</span> (schon einmal), <span class="es">nunca</span> (noch nie), <span class="es">muchas veces</span></li>
</ul>
<div class="ex">¿Has estado alguna vez en México? — No, nunca he estado allí. — Bist du schon einmal in Mexiko gewesen? — Nein, ich bin noch nie dort gewesen.</div>
<h3>Drei feste Regeln</h3>
<ul>
<li><b>Immer haber.</b> Es gibt kein „sein-Perfekt": <span class="es">He ido</span> (Ich bin gegangen), <span class="es">Ha llegado</span> (Sie ist angekommen).</li>
<li><b>Das Partizip ändert sich nie:</b> <span class="es">Ana ha llegad<b>o</b>. · Las chicas han llegad<b>o</b>.</span></li>
<li><b>Nichts zwischen haber und Partizip.</b> <span class="es">no</span>, <span class="es">ya</span> und Pronomen stehen davor: <span class="es">No he comido. · Ya lo he visto. · Me he levantado tarde.</span></li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Im Deutschen steht das Partizip am Satzende: „Ich <b>habe</b> heute einen Film <b>gesehen</b>". Im Spanischen bleiben beide Teile zusammen: <span class="es">Hoy <b>he visto</b> una película</span>. Auch „noch nicht" darf nicht dazwischen: nicht <i>He todavía no comido</i>, sondern <span class="es">Todavía no he comido</span>. Zweite Falle: „haben" als Hilfsverb ist <span class="es">haber</span>, nie <span class="es">tener</span>. <i>Tengo comido</i> ist falsch. Und für „ich bin gegangen" brauchst du ebenfalls <span class="es">haber</span>: <span class="es">he ido</span>, nicht <i>soy ido</i>.</div>
<div class="tip"><b>Tipp:</b> <span class="es">ya</span> und <span class="es">todavía no</span> stehen vor <span class="es">haber</span> oder ganz am Ende: <span class="es">Ya he terminado. = He terminado ya.</span></div>
`,
  items: [
    {"type":"mc","q":"Hoy ___ mucho.","choices":["tengo trabajado","he trabajado","soy trabajado","he trabajando"],"correct":1,"explain":"Perfecto = haber + Partizip: he trabajado. Nicht tener, nicht ser, und nicht das Gerundio (-ando)."},
    {"type":"mc","q":"Wie heißt das Partizip von «escribir»?","choices":["escribido","escribito","escrito"],"correct":2,"explain":"escribir hat ein unregelmäßiges Partizip: escrito."},
    {"type":"mc","q":"Hoy mis padres ___ a casa muy tarde.","choices":["son vueltos","han volvido","han vuelto","están vuelto"],"correct":2,"explain":"Immer haber, auch bei Bewegung: han vuelto. Das Partizip von volver ist unregelmäßig: vuelto."},
    {"type":"mc","q":"Welcher Satz ist richtig?","choices":["No he todavía comido.","Todavía no he comido.","He no comido todavía."],"correct":1,"explain":"Zwischen haber und Partizip steht nichts. todavía no steht vor he (oder todavía am Satzende).","tag":"sintaxis"},
    {"type":"mc","q":"María ___ esta mañana a las seis.","choices":["ha se levantado","se ha levantada","es levantado","se ha levantado"],"correct":3,"explain":"Das Pronomen se steht vor haber. Das Partizip bleibt unverändert auf -o, auch bei einer Frau."},
    {"type":"mc","q":"¿___ alguna vez en México?","choices":["Eres estado","Has estado","Tienes estado","Has estando"],"correct":1,"explain":"Erfahrungen (alguna vez) stehen im Perfecto: has estado. Das Hilfsverb ist immer haber."},
    {"type":"bucket","q":"Ist das Partizip regelmäßig oder unregelmäßig?","buckets":["regelmäßig (-ado / -ido)","unregelmäßig"],"entries":[["comer",0],["hacer",1],["vivir",0],["ver",1],["abrir",1],["salir",0]],"explain":"comido, vivido, salido sind regelmäßig. Unregelmäßig sind hecho, visto, abierto."},
    {"type":"pairs","q":"Ordne dem Infinitiv das Partizip zu.","pairs":[["decir","dicho"],["poner","puesto"],["romper","roto"],["volver","vuelto"],["abrir","abierto"]],"explain":"Diese Partizipien sind unregelmäßig und müssen gelernt werden: dicho, puesto, roto, vuelto, abierto."},
    {"type":"fill","q":"Esta semana mi familia y yo ___ (comer) fuera dos veces.","answer":"hemos comido","explain":"mi familia y yo = nosotros → hemos + comido. «Esta semana» ist noch nicht vorbei → Perfecto."},
    {"type":"fill","q":"¿Ya ___ (hacer, tú) los deberes?","answer":"has hecho","explain":"tú → has; das Partizip von hacer ist unregelmäßig: hecho."},
    {"type":"fill","q":"Hoy no ___ (ver, yo) a Marta en la oficina.","answer":"he visto","explain":"yo → he; das Partizip von ver ist unregelmäßig: visto. no steht vor he."},
    {"type":"fill","q":"Este año mis amigos ___ (viajar) mucho.","answer":"han viajado","explain":"mis amigos → han; viajar → viajado."},
    {"type":"fill","q":"Chicos, ¿dónde ___ (poner, vosotros) las llaves?","answer":"habéis puesto","explain":"Chicos = vosotros → habéis; das Partizip von poner ist puesto."},
    {"type":"fill","q":"Esta mañana me ___ (duchar, yo) con agua fría.","answer":"he duchado","explain":"Bei reflexiven Verben steht das Pronomen vor haber: me he duchado."},
    {"type":"fill","q":"¡Mira! El niño ___ (romper) un vaso.","answer":"ha roto","explain":"el niño → ha; das Partizip von romper ist unregelmäßig: roto."},
    {"type":"cloze","q":"—¿{1} (estar, tú) alguna vez en Argentina?\n—No, nunca {2} (estar, yo) allí. Pero mi hermano {3} (ir) dos veces.","answer":["Has estado","he estado","ha ido"],"explain":"Erfahrungen im Leben (alguna vez, nunca, dos veces) stehen im Perfecto. Auch bei ir heißt es haber: ha ido."},
    {"type":"cloze","q":"—¿Ya {1} (abrir, vosotros) los regalos?\n—No, todavía no los {2} (abrir, nosotros).","answer":["habéis abierto","hemos abierto"],"explain":"abrir → abierto (unregelmäßig). ya und todavía no sind typische Signalwörter für das Perfecto."},
    {"type":"cloze","q":"Hoy {1} (ser) un día horrible: {2} (perder, yo) el autobús y mi jefe me {3} (decir) que trabajo poco.","answer":["ha sido","he perdido","ha dicho"],"explain":"hoy → Perfecto. ser → sido, perder → perdido, decir → dicho (unregelmäßig)."},
    {"type":"sort","q":"Ich habe deine Nachricht noch nicht gelesen.","words":["Todavía","no","he","leído","tu mensaje"],"answer":"Todavía no he leído tu mensaje|No he leído tu mensaje todavía|No he leído todavía tu mensaje","explain":"he und leído bleiben zusammen. todavía no steht davor oder todavía am Ende."},
    {"type":"sort","q":"Wir haben es schon gekauft.","words":["Ya","lo","hemos","comprado"],"answer":"Ya lo hemos comprado|Lo hemos comprado ya","explain":"Das Pronomen lo steht vor haber, nie zwischen haber und Partizip."},
    {"type":"error","q":"Hoy he escribido tres correos.","bad":"escribido","answer":"escrito","explain":"Das Partizip von escribir ist unregelmäßig: escrito."},
    {"type":"error","q":"Mis amigas han llegadas tarde.","bad":"llegadas","answer":"llegado","explain":"Mit haber ändert sich das Partizip nie. Es endet immer auf -o: han llegado."},
    {"type":"error","q":"Esta mañana soy ido al supermercado.","bad":"soy","answer":"he","explain":"Das spanische Perfekt bildet man immer mit haber, auch bei Bewegungsverben: he ido."},
    {"type":"transform","instr":"Setze den Satz ins Pretérito perfecto.","q":"Hoy como con mis compañeros.","answer":"Hoy he comido con mis compañeros|He comido hoy con mis compañeros|Hoy yo he comido con mis compañeros|He comido con mis compañeros hoy","explain":"como → he comido. haber und Partizip bleiben zusammen."},
    {"type":"transform","instr":"Setze den Satz ins Pretérito perfecto.","q":"Esta tarde vemos una película.","answer":"Esta tarde hemos visto una película|Hemos visto una película esta tarde|Esta tarde nosotros hemos visto una película","explain":"vemos → hemos visto. Das Partizip von ver ist unregelmäßig: visto."},
    {"type":"transform","instr":"Verneine den Satz mit «todavía no».","q":"Ya he hecho la compra.","answer":"Todavía no he hecho la compra|No he hecho la compra todavía|No he hecho todavía la compra","explain":"Das Gegenteil von ya ist todavía no. Es steht vor haber, nicht zwischen haber und Partizip."},
    {"type":"translate","q":"Ich habe heute viel gearbeitet.","answer":"Hoy he trabajado mucho|He trabajado mucho hoy|Yo he trabajado mucho hoy|Hoy yo he trabajado mucho","explain":"Anders als im Deutschen bleiben he und trabajado zusammen. mucho steht danach."},
    {"type":"translate","q":"Bist du schon einmal in Spanien gewesen?","answer":"¿Has estado alguna vez en España?|¿Alguna vez has estado en España?|¿Has estado en España alguna vez?|¿Has estado ya en España?|¿Ya has estado en España?|¿Ya has estado alguna vez en España?|¿Has estado ya alguna vez en España?|¿Tú has estado alguna vez en España?","explain":"«Bist … gewesen» → has estado. Im Spanischen immer mit haber, nie mit ser."},
    {"type":"translate","q":"Wir haben den Film noch nicht gesehen.","answer":"Todavía no hemos visto la película|No hemos visto la película todavía|Aún no hemos visto la película|No hemos visto todavía la película|No hemos visto la película aún|Todavía no hemos visto la peli|No hemos visto la peli todavía|Aún no hemos visto la peli","explain":"todavía no steht vor hemos. Das Partizip von ver ist visto."},
    {"type":"translate","q":"Sie ist heute spät nach Hause gekommen.","answer":"Hoy ha llegado tarde a casa|Ha llegado tarde a casa hoy|Hoy ha vuelto tarde a casa|Ella ha llegado tarde a casa hoy|Hoy ella ha llegado tarde a casa|Hoy ha venido tarde a casa|Ha vuelto tarde a casa hoy|Hoy ha llegado a casa tarde|Hoy ha vuelto a casa tarde|Ella hoy ha llegado tarde a casa|Hoy ella ha vuelto tarde a casa|Ella ha vuelto tarde a casa hoy","explain":"«ist gekommen» → ha llegado / ha vuelto. Immer mit haber, und das Partizip bleibt auf -o."},
  ],
},
{
  id: "a2_indefinido_reg",
  name: "Pretérito indefinido: verbos regulares",
  de: "Das Indefinido: regelmäßige Formen",
  desc: "hablé, comí, viví · ayer, la semana pasada, en 2020",
  area: "tiempos",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit dem Pretérito indefinido erzählst du, was in einem <b>abgeschlossenen Zeitraum</b> passiert ist: gestern, letzte Woche, 2020, vor zwei Jahren. Die Handlung ist vorbei und der Zeitraum auch.</p>
<h3>Bildung</h3>
<table>
<thead><tr><th>Person</th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead>
<tbody>
<tr><td>yo</td><td>habl<b>é</b></td><td>com<b>í</b></td><td>viv<b>í</b></td></tr>
<tr><td>tú</td><td>habl<b>aste</b></td><td>com<b>iste</b></td><td>viv<b>iste</b></td></tr>
<tr><td>él / ella / usted</td><td>habl<b>ó</b></td><td>com<b>ió</b></td><td>viv<b>ió</b></td></tr>
<tr><td>nosotros</td><td>habl<b>amos</b></td><td>com<b>imos</b></td><td>viv<b>imos</b></td></tr>
<tr><td>vosotros</td><td>habl<b>asteis</b></td><td>com<b>isteis</b></td><td>viv<b>isteis</b></td></tr>
<tr><td>ellos / ustedes</td><td>habl<b>aron</b></td><td>com<b>ieron</b></td><td>viv<b>ieron</b></td></tr>
</tbody>
</table>
<p>Verben auf -er und -ir haben dieselben Endungen. Verben auf -ar und -er mit Vokalwechsel im Presente sind hier ganz regelmäßig: <span class="es">pienso → pensé, vuelvo → volví</span>.</p>
<h3>Der Akzent entscheidet</h3>
<p>Die Formen für <span class="es">yo</span> und <span class="es">él/ella</span> sind auf der letzten Silbe betont und tragen einen Akzent: <span class="es">hablé, habló, comí, comió</span>. Ohne Akzent ist es ein anderes Wort: <span class="es">hablo</span> = ich spreche, <span class="es">habló</span> = er/sie sprach.</p>
<h3>Rechtschreibung in der yo-Form</h3>
<ul>
<li><b>-car → -qué:</b> <span class="es">buscar → busqué · tocar → toqué · sacar → saqué</span></li>
<li><b>-gar → -gué:</b> <span class="es">llegar → llegué · pagar → pagué · jugar → jugué</span></li>
<li><b>-zar → -cé:</b> <span class="es">empezar → empecé · almorzar → almorcé</span></li>
</ul>
<p>Nur die yo-Form ändert sich, damit die Aussprache gleich bleibt: <span class="es">llegué, llegaste, llegó …</span></p>
<p>Bei <span class="es">leer</span> und <span class="es">oír</span> wird das i zwischen zwei Vokalen zu <b>y</b>: <span class="es">leyó, leyeron · oyó, oyeron</span> (aber: <span class="es">leí, leíste, leímos</span>).</p>
<h3>Signalwörter</h3>
<p><span class="es">ayer, anoche, el lunes, la semana pasada, el año pasado, en 2020, hace dos años</span> (vor zwei Jahren)</p>
<div class="ex">Ayer cené con Marta y volví a casa a las once. — Gestern habe ich mit Marta zu Abend gegessen und bin um elf nach Hause gekommen.</div>
<div class="de"><b>Anders als im Deutschen:</b> Im gesprochenen Deutsch nehmen wir fast immer das Perfekt: „Gestern <b>habe</b> ich <b>gearbeitet</b>". Im Spanischen (Spanien) musst du unterscheiden: Ist der Zeitraum vorbei, steht das Indefinido — <span class="es">Ayer <b>trabajé</b></span>, nicht <i>Ayer he trabajado</i>. Das Perfecto bleibt für <span class="es">hoy, esta semana, ya, todavía no</span>. Außerdem: „vor zwei Jahren" heißt <span class="es"><b>hace</b> dos años</span> (nicht <i>antes dos años</i>), und vor Jahreszahlen steht <span class="es">en</span>: <span class="es"><b>en</b> 2020</span>.</div>
<div class="tip"><b>Tipp:</b> Bei <span class="es">nosotros</span> sind -ar- und -ir-Verben im Indefinido gleich wie im Presente: <span class="es">hablamos, vivimos</span>. Ob Gegenwart oder Vergangenheit gemeint ist, zeigt das Signalwort: <span class="es">Ayer hablamos con Luis.</span></div>
`,
  items: [
    {"type":"mc","q":"Ayer yo ___ con mi madre por teléfono.","choices":["habló","hablo","hablé","hablaste"],"correct":2,"explain":"ayer → Indefinido. Die yo-Form der -ar-Verben endet auf -é: hablé. (habló = er/sie sprach, hablo = ich spreche)"},
    {"type":"mc","q":"La semana pasada Carlos ___ un coche.","choices":["compro","compró","compré","compra"],"correct":1,"explain":"Carlos = él → -ó mit Akzent: compró. Ohne Akzent wäre es Presente (yo compro)."},
    {"type":"mc","q":"Chicos, ¿a qué hora ___ (volver, vosotros) a casa anoche?","choices":["volvisteis","volvistéis","volvieron","volvéis"],"correct":0,"explain":"Chicos = vosotros → -isteis, ohne Akzent: volvisteis. volver ist im Indefinido regelmäßig."},
    {"type":"mc","q":"Ayer yo ___ a casa muy tarde.","choices":["llegé","llegó","llego","llegué"],"correct":3,"explain":"Verben auf -gar schreiben die yo-Form mit -gué, damit das g hart bleibt: llegué.","tag":"ortografia"},
    {"type":"mc","q":"Anoche mi hijo ___ un cuento antes de dormir.","choices":["leió","leó","leyó","leí"],"correct":2,"explain":"Bei leer wird das i zwischen zwei Vokalen zu y: leyó, leyeron."},
    {"type":"mc","q":"En 2019 mis padres ___ una casa en la costa.","choices":["han comprado","compraron","compran"],"correct":1,"explain":"Eine Jahreszahl in der Vergangenheit ist ein abgeschlossener Zeitraum → Indefinido: compraron."},
    {"type":"bucket","q":"Welche Zeit passt zu der Zeitangabe?","buckets":["Pretérito perfecto","Pretérito indefinido"],"entries":[["ayer",1],["hoy",0],["la semana pasada",1],["esta semana",0],["en 2020",1],["todavía no",0]],"explain":"Abgeschlossener Zeitraum (ayer, la semana pasada, en 2020) → Indefinido. Zeitraum, der noch läuft (hoy, esta semana), und todavía no → Perfecto."},
    {"type":"pairs","q":"Ordne dem Infinitiv die yo-Form im Indefinido zu.","pairs":[["buscar","busqué"],["pagar","pagué"],["empezar","empecé"],["leer","leí"],["vivir","viví"]],"explain":"-car → -qué, -gar → -gué, -zar → -cé. Verben auf -er/-ir haben in der yo-Form -í."},
    {"type":"fill","q":"Ayer mis amigos y yo ___ (cenar) en un restaurante italiano.","answer":"cenamos","explain":"mis amigos y yo = nosotros → cenamos. Die Form ist gleich wie im Presente; ayer zeigt die Vergangenheit."},
    {"type":"fill","q":"El año pasado mi hermana ___ (vivir) seis meses en Lisboa.","answer":"vivió","explain":"mi hermana = ella → -ió mit Akzent: vivió."},
    {"type":"fill","q":"Anoche yo ___ (empezar) un libro nuevo.","answer":"empecé","explain":"Verben auf -zar schreiben die yo-Form mit -cé: empecé. Kein Vokalwechsel im Indefinido."},
    {"type":"fill","q":"¿En qué año ___ (nacer, tú)?","answer":"naciste","explain":"tú → -iste bei -er-Verben: naciste."},
    {"type":"fill","q":"El sábado pasado mis amigos ___ (salir) hasta las tres de la mañana.","answer":"salieron","explain":"mis amigos = ellos → -ieron: salieron."},
    {"type":"fill","q":"Ayer yo ___ (tocar) la guitarra dos horas.","answer":"toqué","explain":"Verben auf -car schreiben die yo-Form mit -qué: toqué."},
    {"type":"fill","q":"Hace dos años mis tíos ___ (vender) su piso.","answer":"vendieron","explain":"hace dos años = vor zwei Jahren → Indefinido. mis tíos = ellos → vendieron."},
    {"type":"cloze","q":"—¿Qué {1} (comer, vosotros) ayer?\n—{2} (comer, nosotros) pescado. Y yo {3} (beber) un vino muy bueno.","answer":["comisteis","Comimos","bebí"],"explain":"-er-Verben: vosotros -isteis, nosotros -imos, yo -í."},
    {"type":"cloze","q":"El lunes pasado me {1} (levantar, yo) a las seis, {2} (desayunar, yo) rápido y {3} (llegar, yo) al trabajo a las siete.","answer":["levanté","desayuné","llegué"],"explain":"yo-Form der -ar-Verben: -é. Bei llegar schreibt man -gué: llegué."},
    {"type":"cloze","q":"—¿{1} (estudiar, tú) mucho para el examen de ayer?\n—Sí, pero mi compañero no {2} (estudiar) nada y {3} (sacar) un diez.","answer":["Estudiaste","estudió","sacó"],"explain":"tú → -aste: estudiaste. él → -ó mit Akzent: estudió, sacó. (Nur die yo-Form von sacar ändert sich: saqué.)"},
    {"type":"sort","q":"Gestern bin ich nicht aus dem Haus gegangen.","words":["Ayer","no","salí","de casa"],"answer":"Ayer no salí de casa|No salí de casa ayer","explain":"salir → salí (yo). no steht direkt vor dem Verb."},
    {"type":"sort","q":"Vor zwei Jahren sind wir nach Kuba gereist.","words":["Hace","dos años","viajamos","a Cuba"],"answer":"Hace dos años viajamos a Cuba|Viajamos a Cuba hace dos años","explain":"«vor zwei Jahren» = hace dos años. hace steht vor der Zeitangabe."},
    {"type":"error","q":"Ayer yo jugé al tenis con Paula.","bad":"jugé","answer":"jugué","explain":"Verben auf -gar brauchen in der yo-Form ein u: jugué. Sonst würde man das g wie ein spanisches j sprechen.","tag":"ortografia"},
    {"type":"error","q":"Anoche Marta y yo cenaron en casa.","bad":"cenaron","answer":"cenamos","explain":"Marta y yo = nosotros → cenamos. cenaron wäre ellos."},
    {"type":"error","q":"Mi hermano leió el periódico ayer por la mañana.","bad":"leió","answer":"leyó","explain":"Zwischen zwei Vokalen wird das i zu y: leyó."},
    {"type":"transform","instr":"Setze den Satz ins Pretérito indefinido. Ersetze «hoy» durch «ayer».","q":"Hoy trabajo ocho horas.","answer":"Ayer trabajé ocho horas|Ayer yo trabajé ocho horas|Trabajé ocho horas ayer","explain":"trabajo → trabajé. Der Akzent auf dem -é ist wichtig."},
    {"type":"transform","instr":"Setze den Satz in die yo-Form.","q":"Ella llegó tarde y pagó la cena.","answer":"Yo llegué tarde y pagué la cena|Llegué tarde y pagué la cena","explain":"Bei -gar-Verben schreibt man die yo-Form mit -gué: llegué, pagué."},
    {"type":"transform","instr":"Setze den Satz ins Pretérito indefinido. Ersetze «esta semana» durch «la semana pasada».","q":"Esta semana hemos escrito muchos correos.","answer":"La semana pasada escribimos muchos correos|Escribimos muchos correos la semana pasada|La semana pasada nosotros escribimos muchos correos","explain":"esta semana → Perfecto, la semana pasada → Indefinido: escribimos."},
    {"type":"translate","q":"Gestern habe ich bis zehn Uhr gearbeitet.","answer":"Ayer trabajé hasta las diez|Yo ayer trabajé hasta las diez|Ayer yo trabajé hasta las diez|Trabajé hasta las diez ayer|Ayer trabajé hasta las diez de la noche","explain":"Deutsches Perfekt, aber mit ayer steht im Spanischen das Indefinido: trabajé."},
    {"type":"translate","q":"Vor zwei Jahren hat er ein Haus gekauft.","answer":"Hace dos años compró una casa|Compró una casa hace dos años|Hace dos años él compró una casa|Él compró una casa hace dos años|Hace dos años se compró una casa|Se compró una casa hace dos años","explain":"«vor zwei Jahren» = hace dos años → Indefinido: compró (mit Akzent)."},
    {"type":"translate","q":"Hast du letzte Woche Ana angerufen?","answer":"¿Llamaste a Ana la semana pasada?|¿La semana pasada llamaste a Ana?|¿Tú llamaste a Ana la semana pasada?|¿Llamaste la semana pasada a Ana?","explain":"la semana pasada → Indefinido: llamaste. Vor der Person steht das a: a Ana."},
    {"type":"translate","q":"Wir sind 2018 nach Peru gereist.","answer":"En 2018 viajamos a Perú|Viajamos a Perú en 2018|Nosotros viajamos a Perú en 2018|En 2018 nosotros viajamos a Perú|En 2018 viajamos al Perú|Viajamos al Perú en 2018","explain":"Vor der Jahreszahl steht en. Abgeschlossenes Jahr → Indefinido: viajamos."},
  ],
},
]);
