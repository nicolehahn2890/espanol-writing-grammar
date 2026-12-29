/* A2 — Teil 3: Präpositionen, ser/estar mit Adjektiven, se impersonal, Adverbien, Relativsätze, Konnektoren, betonte Possessiva. */
AK.add('A2', [
{
  id: "a2_por_para",
  name: "Por y para",
  de: "por und para: die Grundwerte",
  desc: "Grund oder Ziel? Zwei Wörter für das deutsche «für»",
  area: "preposiciones",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Im Deutschen sagst du fast immer «für». Im Spanischen musst du dich entscheiden: <b>por</b> oder <b>para</b>. Die beiden Wörter sind nicht austauschbar. Eine einfache Grundidee hilft dir:</p>
<ul>
<li><b>para</b> schaut nach vorn: auf ein <b>Ziel</b> (wozu? für wen? wohin? bis wann?).</li>
<li><b>por</b> schaut zurück oder auf den Weg: auf den <b>Grund</b>, den Weg, das Mittel, den Tausch.</li>
</ul>
<h3>para — das Ziel</h3>
<table>
<thead><tr><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Zweck (um zu)</td><td><span class="es">Estudio <b>para</b> aprender.</span></td></tr>
<tr><td>Empfänger</td><td><span class="es">El regalo es <b>para</b> ti.</span></td></tr>
<tr><td>Richtung, Ziel</td><td><span class="es">El tren sale <b>para</b> Madrid.</span></td></tr>
<tr><td>Frist (bis)</td><td><span class="es">Es <b>para</b> el lunes.</span></td></tr>
<tr><td>Meinung</td><td><span class="es"><b>Para</b> mí, es fácil.</span></td></tr>
</tbody>
</table>
<div class="ex">Necesito gafas <b>para</b> leer. — Ich brauche eine Brille zum Lesen.</div>
<h3>por — Grund, Weg, Mittel, Tausch</h3>
<table>
<thead><tr><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Grund (wegen)</td><td><span class="es">No salimos <b>por</b> la lluvia.</span></td></tr>
<tr><td>Tageszeit</td><td><span class="es"><b>por</b> la mañana, <b>por</b> la tarde</span></td></tr>
<tr><td>Weg (durch, über)</td><td><span class="es">Paseo <b>por</b> el parque.</span></td></tr>
<tr><td>Mittel</td><td><span class="es">Hablamos <b>por</b> teléfono.</span></td></tr>
<tr><td>Tausch, Preis</td><td><span class="es">Lo compré <b>por</b> diez euros.</span></td></tr>
<tr><td>Dank</td><td><span class="es">Gracias <b>por</b> tu ayuda.</span></td></tr>
</tbody>
</table>
<div class="ex">Pasamos <b>por</b> Córdoba <b>para</b> llegar a Sevilla. — Wir fahren über Córdoba, um nach Sevilla zu kommen.</div>
<p>Auch eine Dauer kann mit <b>por</b> stehen: <span class="es">por unos días</span> (für ein paar Tage).</p>
<div class="de"><b>Anders als im Deutschen:</b> «für» ist nicht immer <span class="es">para</span>. Nach <span class="es">gracias</span> steht immer <b>por</b>: <span class="es">Gracias por el café</span>. Auch beim Preis heißt es <b>por</b>: <span class="es">Pagué veinte euros por el libro</span>. Und «um zu» ist immer <b>para</b> + Infinitiv, nie <span class="es">por</span>: <span class="es">Voy al gimnasio para estar en forma</span>.</div>
<h3>Fragen</h3>
<ul>
<li><span class="es">¿<b>Por qué</b>?</span> fragt nach dem Grund (warum?). Antwort: <span class="es">porque …</span></li>
<li><span class="es">¿<b>Para qué</b>?</span> fragt nach dem Zweck (wozu?). Antwort: <span class="es">para …</span></li>
</ul>
<h3>Stolperfallen</h3>
<ul>
<li>Nach <span class="es">por</span> und <span class="es">para</span> stehen <span class="es">mí</span> und <span class="es">ti</span>: <span class="es">para mí, por ti</span>. Nie <span class="es">para yo</span>.</li>
<li>Viele feste Wendungen haben <b>por</b>. Lern sie als Ganzes: <span class="es">por favor</span> (bitte), <span class="es">por ejemplo</span> (zum Beispiel), <span class="es">por fin</span> (endlich), <span class="es">por supuesto</span> (natürlich), <span class="es">por eso</span> (deshalb).</li>
<li>Mit <b>para</b> merkst du dir: <span class="es">para siempre</span> (für immer) und <span class="es">para llevar</span> (zum Mitnehmen).</li>
<li>Es gibt keine Verschmelzung mit dem Artikel: <span class="es">por el parque, para el lunes</span>. Nur <span class="es">a</span> und <span class="es">de</span> verschmelzen (<span class="es">al, del</span>).</li>
</ul>
<div class="tip"><b>Tipp:</b> Frag dich: Ist es der <b>Grund</b> (er war schon vorher da) oder das <b>Ziel</b> (es kommt erst noch)? <span class="es">Lo hago por ti</span> = deinetwegen. <span class="es">Lo hago para ti</span> = du bekommst es.</div>
`,
  items: [
    {type:"mc", q:"Este regalo es ___ ti. ¡Feliz cumpleaños!", choices:["por","para","a"], correct:1, explain:"Der Empfänger steht mit para: Das Geschenk geht an dich."},
    {type:"mc", q:"Muchas gracias ___ tu ayuda.", choices:["para","por","de"], correct:1, explain:"Nach gracias steht immer por. Du nennst den Grund für den Dank."},
    {type:"mc", q:"Tengo que terminar el trabajo ___ el viernes.", choices:["por","en","para"], correct:2, explain:"Eine Frist (bis spätestens Freitag) steht mit para."},
    {type:"mc", q:"Para ir a la estación, tienes que pasar ___ el centro.", choices:["por","para","a"], correct:0, explain:"Der Weg durch etwas hindurch steht mit por: pasar por el centro."},
    {type:"mc", q:"Pagué veinte euros ___ esta camiseta.", choices:["para","por","con"], correct:1, explain:"Tausch und Preis stehen mit por: Geld gegen Ware."},
    {type:"mc", q:"Wie sagst du: «Meiner Meinung nach ist es zu teuer»?", choices:["Por mí, es demasiado caro.","Para mí, es demasiado caro.","A mí, es demasiado caro."], correct:1, explain:"Eine Meinung leitest du mit para ein: para mí = für mich, meiner Meinung nach."},
    {type:"mc", q:"Estudio español ___ hablar con mi familia de Sevilla.", choices:["por","para","a"], correct:1, explain:"Zweck (um zu) ist immer para + Infinitiv."},
    {type:"bucket", q:"por oder para? Sortiere nach dem Wort, das in die Lücke gehört.", buckets:["por","para"], entries:[["Gracias ___ todo.",0],["Un café ___ llevar.",1],["Te llamo ___ teléfono.",0],["___ la mañana trabajo.",0],["Una mesa ___ dos personas.",1],["Gafas ___ leer.",1]], explain:"por: Dank, Mittel, Tageszeit. para: Zweck und Empfänger (zum Mitnehmen, für zwei Personen, zum Lesen)."},
    {type:"pairs", q:"Welche Bedeutung passt zu welchem Satz?", pairs:[["Zweck","Ahorro para viajar."],["Grund","Cerrado por vacaciones."],["Empfänger","Una carta para Ana."],["Mittel","Lo envío por correo."],["Frist","Es para mañana."]], explain:"para steht für Zweck, Empfänger und Frist. por steht für Grund und Mittel."},
    {type:"fill", q:"Estas flores son ___ mi madre: hoy es su cumpleaños.", answer:"para", explain:"Die Mutter bekommt die Blumen. Der Empfänger steht mit para."},
    {type:"fill", q:"Ayer no salimos de casa ___ la lluvia.", answer:"por", explain:"Der Regen ist der Grund. Grund (wegen) steht mit por."},
    {type:"fill", q:"¿___ qué sirve este botón? —Sirve para encender la luz.", answer:"Para", explain:"¿Para qué? fragt nach dem Zweck (wozu?). Die Antwort beginnt auch mit para."},
    {type:"fill", q:"Hablo con mis padres ___ teléfono todas las semanas.", answer:"por", explain:"Das Mittel der Kommunikation steht mit por: por teléfono, por correo."},
    {type:"fill", q:"Cambié mi bicicleta vieja ___ una nueva.", answer:"por", explain:"Tausch (eins gegen das andere) steht mit por."},
    {type:"fill", q:"—¿___ qué no viniste ayer? —Porque estaba enfermo.", answer:"Por", explain:"¿Por qué? fragt nach dem Grund (warum?). Die Antwort mit porque zeigt das."},
    {type:"cloze", q:"—¿{1} quién es este paquete?\n—Es {2} ti. ¡Y gracias {3} la invitación!", answer:["Para","para","por"], explain:"Empfänger: para quién, para ti. Nach gracias steht immer por."},
    {type:"cloze", q:"Voy a Sevilla en tren. El tren pasa {1} Córdoba. Viajo {2} ver a mis abuelos: tengo un regalo {3} ellos.", answer:["por","para","para"], explain:"Weg über einen Ort: por. Zweck (um zu sehen) und Empfänger (für sie): para."},
    {type:"cloze", q:"—¿Cuánto pagaste {1} el móvil?\n—Trescientos euros. Lo pedí {2} teléfono; es {3} mi hermana.", answer:["por","por","para"], explain:"Preis und Mittel stehen mit por. Die Schwester bekommt das Handy: para."},
    {type:"sort", q:"Ich lerne Spanisch, um in Spanien zu arbeiten.", words:["Estudio","español","para","trabajar","en","España"], answer:"Estudio español para trabajar en España|Para trabajar en España estudio español", explain:"Zweck: para + Infinitiv. Der Infinitiv steht direkt nach para, nicht am Satzende."},
    {type:"sort", q:"Ich rufe dich nachmittags an.", words:["Te","llamo","por","teléfono","por","la tarde"], answer:"Te llamo por teléfono por la tarde|Te llamo por la tarde por teléfono", explain:"Zweimal por: das Mittel (por teléfono) und die Tageszeit (por la tarde)."},
    {type:"error", q:"Muchas gracias para tu ayuda.", bad:"para", answer:"por", explain:"Deutsch «danke für» verführt zu para. Nach gracias steht aber immer por."},
    {type:"error", q:"Este libro es por mi hermano, mañana es su cumpleaños.", bad:"por", answer:"para", explain:"Der Bruder bekommt das Buch. Der Empfänger steht mit para."},
    {type:"error", q:"Voy al gimnasio por estar en forma.", bad:"por", answer:"para", explain:"«um zu» ist ein Zweck und heißt immer para + Infinitiv."},
    {type:"transform", instr:"Verbinde die beiden Sätze mit para + Infinitiv.", q:"Voy al mercado. Quiero comprar fruta.", answer:"Voy al mercado para comprar fruta", explain:"Der Zweck (um Obst zu kaufen) wird mit para + Infinitiv angeschlossen."},
    {type:"transform", instr:"Ersetze «a causa de» (= wegen) durch die passende kurze Präposition.", q:"No salimos a causa del frío.", answer:"No salimos por el frío", explain:"Der Grund steht mit por: por el frío = wegen der Kälte."},
    {type:"transform", instr:"Antworte mit einem ganzen Satz: Das Geschenk ist für Marta.", q:"¿Para quién es el regalo?", answer:"El regalo es para Marta|Es para Marta", explain:"Auf ¿para quién? antwortest du mit para + Person (Empfänger)."},
    {type:"translate", q:"Danke für den Kaffee.", answer:"Gracias por el café|Muchas gracias por el café", explain:"gracias por: Nach gracias steht nie para."},
    {type:"translate", q:"Wir fahren durch das Zentrum.", answer:"Pasamos por el centro|Vamos por el centro|Nosotros pasamos por el centro|Nosotros vamos por el centro", explain:"Der Weg durch einen Ort hindurch steht mit por."},
    {type:"translate", q:"Für mich ist Spanisch nicht schwer.", answer:"Para mí, el español no es difícil|El español no es difícil para mí|Para mí no es difícil el español", explain:"Meinung: para mí. Sprachen als Subjekt haben den Artikel: el español."},
    {type:"translate", q:"Ich brauche den Text für morgen.", answer:"Necesito el texto para mañana|Yo necesito el texto para mañana", explain:"Eine Frist (bis morgen) steht mit para."},
  ],
},
{
  id: "a2_preposiciones_tiempo",
  name: "Preposiciones de tiempo y lugar",
  de: "Zeit- und Ortsangaben mit Präpositionen",
  desc: "desde hace, hace, dentro de, a las tres, el lunes",
  area: "preposiciones",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Wann? Seit wann? Wie lange? Wohin? Für diese Fragen brauchst du kleine Wörter wie <span class="es">a, en, de, desde, hasta</span>. Viele davon sind anders als im Deutschen. Hier lernst du die wichtigsten festen Muster.</p>
<h3>Wann? Uhrzeit, Tag, Monat, Jahr</h3>
<table>
<thead><tr><th>Angabe</th><th>Muster</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Uhrzeit</td><td><b>a</b> las …</td><td><span class="es">a las tres, a la una</span></td></tr>
<tr><td>Tageszeit</td><td><b>por</b> la …</td><td><span class="es">por la mañana, por la noche</span></td></tr>
<tr><td>Tag</td><td><b>el</b> / <b>los</b> (keine Präposition)</td><td><span class="es">el lunes, los sábados</span></td></tr>
<tr><td>Monat, Jahreszeit, Jahr</td><td><b>en</b></td><td><span class="es">en mayo, en verano, en 2020</span></td></tr>
</tbody>
</table>
<div class="ex">El lunes tengo clase a las nueve. — Am Montag habe ich um neun Unterricht.</div>
<h3>Seit, vor, in, während</h3>
<table>
<thead><tr><th>Spanisch</th><th>Deutsch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>desde</b> + Zeitpunkt</td><td>seit</td><td><span class="es">desde 2020, desde ayer</span></td></tr>
<tr><td><b>desde hace</b> + Zeitraum</td><td>seit</td><td><span class="es">desde hace dos años</span></td></tr>
<tr><td><b>hace</b> + Zeitraum</td><td>vor</td><td><span class="es">hace dos años</span></td></tr>
<tr><td><b>dentro de</b> + Zeitraum</td><td>in</td><td><span class="es">dentro de dos años</span></td></tr>
<tr><td><b>durante</b></td><td>während, … lang</td><td><span class="es">durante dos años</span></td></tr>
<tr><td><b>de … a</b> / <b>desde … hasta</b></td><td>von … bis</td><td><span class="es">de nueve a cinco</span></td></tr>
</tbody>
</table>
<div class="ex">Vivo aquí <b>desde hace</b> tres años. Llegué <b>hace</b> tres años. — Ich wohne seit drei Jahren hier. Ich bin vor drei Jahren gekommen.</div>
<p>Mit <span class="es">desde … hasta</span> steht bei Uhrzeiten der Artikel: <span class="es">desde las nueve hasta las cinco</span>. Statt <span class="es">dentro de</span> hörst du im Alltag auch <span class="es">en</span>: <span class="es">Vuelvo en cinco minutos</span>.</p>
<h3>Orte: a, en, de</h3>
<ul>
<li><b>a</b> = wohin? <span class="es">Voy a Madrid. Voy al cine.</span></li>
<li><b>en</b> = wo? <span class="es">Estoy en Madrid. Vivo en España.</span></li>
<li><b>de</b> = woher? <span class="es">Soy de Viena. Salgo del trabajo.</span></li>
</ul>
<p>Denk an die Verschmelzung: <span class="es">a + el = al</span>, <span class="es">de + el = del</span>.</p>
<div class="de"><b>Anders als im Deutschen:</b> «am Montag» hat im Spanischen keine Präposition: <span class="es">el lunes</span>, nie <span class="es">en el lunes</span>. «Vor zwei Jahren» heißt <span class="es">hace dos años</span>, nicht <span class="es">antes dos años</span>. «Seit drei Jahren» braucht <b>desde hace</b>, nicht nur <span class="es">desde</span>. Und «nach Madrid» und «in Madrid» sind zwei Wörter: <span class="es">a Madrid</span> (Ziel), <span class="es">en Madrid</span> (Ort).</div>
<h3>Stolperfallen</h3>
<ul>
<li>Das Datum steht wie der Wochentag nur mit Artikel: <span class="es">el 3 de mayo</span>, nicht <span class="es">en el 3 de mayo</span>.</li>
<li>Uhrzeit und Tageszeit zusammen: <span class="es">a las ocho <b>de</b> la mañana</span>. Ohne Uhrzeit: <span class="es"><b>por</b> la mañana</span>.</li>
<li>«Zu Hause» und «nach Hause»: <span class="es">Estoy <b>en</b> casa. Voy <b>a</b> casa.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Nach <span class="es">desde hace</span> steht das Verb im Presente, weil es noch andauert: <span class="es">Estudio español desde hace un año</span>. Nach <span class="es">hace</span> (vor) steht meistens das Indefinido: <span class="es">Empecé hace un año</span>.</div>
`,
  items: [
    {type:"mc", q:"La clase empieza ___ las nueve.", choices:["a","en","por"], correct:0, explain:"Die Uhrzeit steht immer mit a: a las nueve."},
    {type:"mc", q:"Wie sagst du: «Am Montag habe ich Spanischunterricht»?", choices:["En el lunes tengo clase de español.","El lunes tengo clase de español.","Al lunes tengo clase de español."], correct:1, explain:"Wochentage stehen nur mit dem Artikel, ohne Präposition: el lunes."},
    {type:"mc", q:"Vivo en Madrid ___ tres años.", choices:["desde","desde hace","dentro de"], correct:1, explain:"«Seit» + Zeitraum (drei Jahre) heißt desde hace. Nur desde steht vor einem Zeitpunkt (desde 2021)."},
    {type:"mc", q:"Llegué a España ___ dos meses.", choices:["hace","desde","antes"], correct:0, explain:"«Vor zwei Monaten» heißt hace dos meses. antes bedeutet «vorher» und steht nicht vor einem Zeitraum."},
    {type:"mc", q:"El tren sale ___ diez minutos. ¡Corre!", choices:["hace","desde","dentro de"], correct:2, explain:"Etwas passiert erst noch: dentro de + Zeitraum = in zehn Minuten."},
    {type:"mc", q:"Mi cumpleaños es ___ agosto.", choices:["a","en","el"], correct:1, explain:"Monate, Jahreszeiten und Jahre stehen mit en: en agosto."},
    {type:"mc", q:"Este fin de semana voy ___ Valencia.", choices:["en","a","de"], correct:1, explain:"Das Ziel einer Bewegung steht mit a: ir a Valencia. en sagt nur, wo du schon bist."},
    {type:"bucket", q:"Was steht im Spanischen vor der Zeitangabe?", buckets:["a","en","keine Präposition"], entries:[["um acht Uhr",0],["im Sommer",1],["am Dienstag",2],["im Jahr 2020",1],["um Mitternacht",0],["am Wochenende",2]], explain:"Uhrzeit: a (a las ocho, a medianoche). Jahreszeit und Jahr: en. Tage und Wochenende nur mit Artikel: el martes, el fin de semana."},
    {type:"pairs", q:"Was gehört zusammen?", pairs:[["seit zwei Jahren","desde hace dos años"],["vor zwei Jahren","hace dos años"],["in zwei Jahren","dentro de dos años"],["zwei Jahre lang","durante dos años"],["seit 2020","desde 2020"]], explain:"desde + Zeitpunkt, desde hace + Zeitraum, hace = vor, dentro de = in, durante = während/lang."},
    {type:"fill", q:"Vivo en este piso ___ enero y todavía no conozco a mis vecinos.", answer:"desde", explain:"Januar ist ein Zeitpunkt, und das Wohnen dauert noch an: desde enero = seit Januar."},
    {type:"fill", q:"La tienda abre de diez ___ dos.", answer:"a", explain:"von … bis: de … a. Ohne Artikel vor der Uhrzeit."},
    {type:"fill", q:"Nos conocimos ___ cinco años en una fiesta.", answer:"hace", explain:"Ein Zeitraum zurück in die Vergangenheit: hace cinco años = vor fünf Jahren."},
    {type:"fill", q:"Mi hermana nació ___ 1995.", answer:"en", explain:"Jahreszahlen stehen mit en."},
    {type:"fill", q:"De 2015 a 2017 viví en Londres, o sea, viví allí ___ dos años.", answer:"durante|por", explain:"Eine Dauer von … bis: durante dos años = zwei Jahre lang."},
    {type:"fill", q:"Salgo ___ casa a las siete y media y llego a la oficina a las ocho.", answer:"de", explain:"Der Ausgangspunkt steht mit de: salir de casa."},
    {type:"cloze", q:"—¿{1} qué hora abre el museo?\n—Abre {2} diez {3} seis.", answer:["A","de","a"], explain:"Uhrzeit: ¿a qué hora? Öffnungszeiten ohne Artikel: de diez a seis."},
    {type:"cloze", q:"Llegué a Granada {1} tres semanas. {2} entonces vivo con una familia española. {3} dos meses vuelvo a Alemania.", answer:["hace","Desde","Dentro de|En"], explain:"hace = vor (Vergangenheit), desde entonces = seitdem, dentro de = in (Zukunft)."},
    {type:"cloze", q:"Normalmente trabajo {1} lunes {2} viernes. {3} sábados juego al fútbol.", answer:["de","a","Los"], explain:"von Montag bis Freitag: de lunes a viernes. «Samstags» ist los sábados, ohne Präposition."},
    {type:"sort", q:"Ich wohne seit einem Jahr in Sevilla.", words:["Vivo","en","Sevilla","desde","hace","un año"], answer:"Vivo en Sevilla desde hace un año|Vivo desde hace un año en Sevilla|Desde hace un año vivo en Sevilla", explain:"seit + Zeitraum = desde hace. Das Verb steht im Presente."},
    {type:"sort", q:"Am Samstagabend gehen wir ins Kino.", words:["El","sábado","por","la noche","vamos","al","cine"], answer:"El sábado por la noche vamos al cine|Vamos al cine el sábado por la noche", explain:"Tag ohne Präposition (el sábado), Tageszeit mit por (por la noche), Ziel mit a (al cine)."},
    {type:"error", q:"Tengo una cita con el médico en lunes.", bad:"en", answer:"el", explain:"Vor Wochentagen steht keine Präposition, nur der Artikel: el lunes."},
    {type:"error", q:"Empecé a estudiar español antes dos años.", bad:"antes", answer:"hace", explain:"«Vor zwei Jahren» heißt hace dos años. antes allein bedeutet «früher, vorher»."},
    {type:"error", q:"Mañana voy en Madrid para ver a mi hermana.", bad:"en", answer:"a", explain:"Bei Bewegung zu einem Ziel steht a: ir a Madrid. en gibt nur den Ort an."},
    {type:"error", q:"La película empieza en las ocho.", bad:"en", answer:"a", explain:"Uhrzeiten stehen mit a: a las ocho."},
    {type:"transform", instr:"Sag dasselbe in einem Satz mit desde hace.", q:"Empecé a trabajar aquí hace dos años y todavía trabajo aquí.", answer:"Trabajo aquí desde hace dos años|Desde hace dos años trabajo aquí", explain:"Etwas hat vor zwei Jahren begonnen und dauert an: Presente + desde hace dos años."},
    {type:"transform", instr:"Sag dasselbe mit de … a.", q:"La farmacia abre desde las nueve hasta las dos.", answer:"La farmacia abre de nueve a dos|La farmacia abre de las nueve a las dos", explain:"de … a ist die kurze Form von desde … hasta. Der Artikel fällt dabei meistens weg."},
    {type:"transform", instr:"Die Reise ist schon vorbei: Setze den Satz ins Indefinido und ersetze dentro de (in) durch hace (vor).", q:"Dentro de un mes voy a Perú.", answer:"Hace un mes fui a Perú|Fui a Perú hace un mes", explain:"hace + Zeitraum blickt zurück, deshalb steht das Verb im Indefinido: fui."},
    {type:"translate", q:"Ich wohne seit fünf Jahren in Berlin.", answer:"Vivo en Berlín desde hace cinco años|Vivo desde hace cinco años en Berlín|Desde hace cinco años vivo en Berlín|Yo vivo en Berlín desde hace cinco años|Hace cinco años que vivo en Berlín", explain:"seit + Zeitraum = desde hace, Verb im Presente (nicht im Perfecto)."},
    {type:"translate", q:"Am Samstag gehen wir ins Kino.", answer:"El sábado vamos al cine|Vamos al cine el sábado|El sábado nosotros vamos al cine|Nosotros vamos al cine el sábado|Este sábado vamos al cine", explain:"Wochentag ohne Präposition: el sábado. Ziel: a + el = al cine."},
    {type:"translate", q:"Der Kurs beginnt in zwei Wochen.", answer:"El curso empieza dentro de dos semanas|El curso empieza en dos semanas|El curso comienza dentro de dos semanas|El curso comienza en dos semanas|Dentro de dos semanas empieza el curso|Dentro de dos semanas comienza el curso", explain:"«in» + Zeitraum (Zukunft) = dentro de."},
  ],
},
{
  id: "a2_ser_estar_adj",
  name: "Ser y estar con adjetivos",
  de: "ser und estar mit Adjektiven",
  desc: "Eigenschaft oder Zustand: es nervioso / está nervioso",
  area: "ser-estar",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du kennst schon die Grundregel: <span class="es">ser</span> für Identität, <span class="es">estar</span> für Ort und Befinden. Jetzt geht es um <b>Adjektive</b>. Hier entscheidet das Verb über die Bedeutung:</p>
<ul>
<li><b>ser</b> + Adjektiv = <b>Eigenschaft</b>. So ist jemand oder etwas. Das gehört zu ihm.</li>
<li><b>estar</b> + Adjektiv = <b>Zustand</b>. So ist es gerade, oder so ist es geworden.</li>
</ul>
<div class="ex">Pablo <b>es</b> nervioso. — Pablo ist ein nervöser Mensch.<br>Pablo <b>está</b> nervioso. — Pablo ist (gerade) nervös.</div>
<h3>Nur ser, nur estar</h3>
<table>
<thead><tr><th>nur mit ser</th><th>nur mit estar</th></tr></thead>
<tbody>
<tr><td><span class="es">inteligente, importante, posible, necesario, fácil, difícil</span></td><td><span class="es">contento, cansado, enfermo, enfadado, roto, abierto, cerrado, lleno, vacío</span></td></tr>
</tbody>
</table>
<p>Bei den Wörtern rechts siehst du ein <b>Ergebnis</b>: Jemand ist müde geworden, etwas ist kaputtgegangen, jemand hat die Tür geöffnet.</p>
<div class="ex">La tienda <b>está</b> cerrada. Mi móvil <b>está</b> roto. — Der Laden ist zu. Mein Handy ist kaputt.</div>
<h3>Das Verb ändert die Bedeutung</h3>
<table>
<thead><tr><th>Adjektiv</th><th>mit ser</th><th>mit estar</th></tr></thead>
<tbody>
<tr><td><span class="es">aburrido</span></td><td>langweilig</td><td>gelangweilt</td></tr>
<tr><td><span class="es">listo</span></td><td>schlau</td><td>fertig, bereit</td></tr>
<tr><td><span class="es">rico</span></td><td>reich</td><td>lecker</td></tr>
<tr><td><span class="es">malo</span></td><td>schlecht, böse</td><td>krank; schlecht (Essen)</td></tr>
<tr><td><span class="es">bueno</span></td><td>gut (Qualität, Charakter)</td><td>lecker</td></tr>
</tbody>
</table>
<p>Beim Essen sagst du mit <span class="es">estar</span>, wie es dir gerade schmeckt: <span class="es">¡Qué rica está la sopa!</span></p>
<h3>bien und mal</h3>
<p><span class="es">bien</span> und <span class="es">mal</span> stehen immer mit <b>estar</b>, nie mit ser: <span class="es">Está bien.</span> (Das ist gut so. / In Ordnung.) <span class="es">Eso está mal.</span> (Das ist falsch.)</p>
<h3>Veranstaltungen: ser</h3>
<p>Wo etwas <b>stattfindet</b>, sagst du mit <b>ser</b>: <span class="es">La fiesta es en mi casa. El concierto es en el parque.</span> Wo ein Ding oder eine Person ist, bleibt bei estar: <span class="es">El parque está en el centro.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Deutsch hat nur «sein». Darum sagen deutsche Lerner oft <span class="es">Soy cansado</span> oder <span class="es">Es roto</span>. Richtig ist <span class="es">Estoy cansado</span> und <span class="es">Está roto</span>. Auch «Das ist gut» ist eine Falle: <span class="es">Está bien</span>, nicht <span class="es">Es bien</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Die Regel «für immer = ser, kurz = estar» stimmt nicht immer. <span class="es">Está muerto</span> (er ist tot) und <span class="es">Está casado</span> (er ist verheiratet) stehen mit estar, weil es Ergebnisse sind.</li>
<li><span class="es">Es guapa</span> = Sie ist hübsch. <span class="es">Hoy está muy guapa</span> = Heute sieht sie besonders gut aus.</li>
</ul>
<div class="tip"><b>Tipp:</b> Frag dich: Beschreibe ich, <b>wie jemand ist</b> (ser), oder <b>wie es ihm gerade geht</b> (estar)? Kannst du im Deutschen «gerade» oder «heute» einsetzen, passt meistens estar.</div>
`,
  items: [
    {type:"mc", q:"Hoy Marta ___ muy cansada porque trabajó doce horas.", choices:["es","está","tiene"], correct:1, explain:"Müde ist ein Zustand von heute. cansado steht immer mit estar."},
    {type:"mc", q:"Mi hermano ___ muy inteligente: siempre saca buenas notas.", choices:["es","está","hay"], correct:0, explain:"Intelligenz ist eine Eigenschaft der Person. inteligente steht nur mit ser."},
    {type:"mc", q:"¡Qué rica ___ esta paella! ¿La hiciste tú?", choices:["es","está","hay"], correct:1, explain:"Du sagst, wie dir das Essen gerade schmeckt: estar rico = lecker sein."},
    {type:"mc", q:"Esta película ___ muy aburrida: no pasa nada interesante.", choices:["es","está","estoy"], correct:0, explain:"Der Film selbst ist langweilig, das ist seine Eigenschaft: ser aburrido."},
    {type:"mc", q:"No tengo nada que hacer: ___ aburrido.", choices:["soy","estoy","tengo"], correct:1, explain:"Du langweilst dich gerade: estar aburrido = gelangweilt sein. ser aburrido heißt: ein Langweiler sein."},
    {type:"mc", q:"El concierto ___ en el parque.", choices:["está","es","hay"], correct:1, explain:"Ein Konzert ist eine Veranstaltung. Wo etwas stattfindet, sagst du mit ser."},
    {type:"mc", q:"Wie sagst du: «Das ist gut so / in Ordnung»?", choices:["Es bien.","Está bien.","Hay bien."], correct:1, explain:"bien und mal stehen immer mit estar, nie mit ser."},
    {type:"bucket", q:"Steht dieses Adjektiv nur mit ser oder nur mit estar?", buckets:["nur ser","nur estar"], entries:[["inteligente",0],["contento",1],["importante",0],["roto",1],["enfermo",1],["posible",0]], explain:"Feste Eigenschaften und Bewertungen (inteligente, importante, posible) stehen mit ser. Zustände und Ergebnisse (contento, roto, enfermo) mit estar."},
    {type:"pairs", q:"Was bedeutet der Satz?", pairs:[["Es listo.","Er ist schlau."],["Está listo.","Er ist fertig."],["Es rico.","Er ist reich."],["Está rico.","Es schmeckt lecker."],["Está malo.","Er ist krank."]], explain:"Bei listo, rico und malo ändert das Verb die Bedeutung: ser = Eigenschaft, estar = Zustand."},
    {type:"fill", q:"La puerta ___ abierta, puedes entrar.", answer:"está", explain:"Offen ist ein Zustand (das Ergebnis von abrir). abierto steht mit estar."},
    {type:"fill", q:"Mis vecinos ___ muy simpáticos, siempre me ayudan.", answer:"son", explain:"Sympathisch ist eine Eigenschaft der Nachbarn: ser, 3. Person Plural."},
    {type:"fill", q:"No puedo ir a clase: ___ enfermo y tengo fiebre.", answer:"estoy", explain:"Krank ist ein Zustand. enfermo steht immer mit estar."},
    {type:"fill", q:"Este ejercicio ___ muy fácil, ¿verdad?", answer:"es", explain:"fácil und difícil beschreiben, wie etwas ist: immer mit ser."},
    {type:"fill", q:"La sopa ___ fría. ¿Puedes calentarla?", answer:"está", explain:"Die Suppe ist kalt geworden, das ist ihr Zustand im Moment: estar."},
    {type:"fill", q:"Normalmente Pablo es muy tranquilo, pero hoy ___ nervioso por el examen.", answer:"está", explain:"Heute ist es anders als sonst: ein Zustand, also estar nervioso."},
    {type:"cloze", q:"—¿Qué te pasa? ¿{1} enfadada?\n—No, solo {2} cansada. Mi trabajo {3} muy difícil.", answer:["Estás","estoy","es"], explain:"enfadado und cansado sind Zustände: estar. difícil ist eine Eigenschaft der Arbeit: ser."},
    {type:"cloze", q:"Mi abuela {1} muy simpática. Hoy {2} muy contenta porque la fiesta de su cumpleaños {3} en nuestro jardín.", answer:["es","está","es"], explain:"simpático: Eigenschaft (ser). contento: Zustand (estar). Die Party findet statt: ser."},
    {type:"cloze", q:"—Camarero, la sopa {1} fría.\n—Lo siento. El cocinero {2} nuevo y hoy {3} muy nervioso.", answer:["está","es","está"], explain:"Kalt und nervös sind Zustände von jetzt: estar. Neu sein ist eine Eigenschaft: ser."},
    {type:"sort", q:"Der Laden ist sonntags geschlossen.", words:["La","tienda","está","cerrada","los","domingos"], answer:"La tienda está cerrada los domingos|Los domingos la tienda está cerrada|Los domingos está cerrada la tienda", explain:"cerrado ist ein Zustand (Ergebnis von cerrar) und steht mit estar."},
    {type:"sort", q:"Die Party ist bei meinen Großeltern.", words:["La fiesta","es","en","casa","de","mis","abuelos"], answer:"La fiesta es en casa de mis abuelos", explain:"Eine Veranstaltung findet statt: ser + Ort."},
    {type:"error", q:"Hoy soy muy cansado, quiero dormir.", bad:"soy", answer:"estoy", explain:"Deutsch «ich bin müde» verführt zu ser. Müde ist ein Zustand: estoy cansado."},
    {type:"error", q:"Mi móvil es roto y no puedo llamar.", bad:"es", answer:"está", explain:"Kaputt ist ein Ergebnis-Zustand. roto steht immer mit estar."},
    {type:"error", q:"Tu idea está muy importante para el proyecto.", bad:"está", answer:"es", explain:"importante ist eine Bewertung, kein Zustand. Es steht nur mit ser."},
    {type:"error", q:"La reunión está en la sala dos.", bad:"está", answer:"es", explain:"Eine Besprechung ist eine Veranstaltung. Wo sie stattfindet, sagst du mit ser."},
    {type:"transform", instr:"Sag dasselbe mit dem Adjektiv rico.", q:"Luis tiene mucho dinero.", answer:"Luis es rico|Luis es muy rico", explain:"Reich sein ist eine Eigenschaft: ser rico. estar rico würde «lecker sein» bedeuten."},
    {type:"transform", instr:"Sag dasselbe mit dem Adjektiv aburrido.", q:"Me aburro en esta clase.", answer:"Estoy aburrido en esta clase|Estoy aburrida en esta clase|Yo estoy aburrido en esta clase|Yo estoy aburrida en esta clase", explain:"Sich langweilen ist ein Zustand: estar aburrido. Mit ser wärst du selbst langweilig."},
    {type:"transform", instr:"Setze den Satz in den Plural.", q:"El niño está contento y es muy simpático.", answer:"Los niños están contentos y son muy simpáticos", explain:"estar contento (Zustand) und ser simpático (Eigenschaft) bleiben, nur die Formen wechseln in den Plural."},
    {type:"translate", q:"Das Essen schmeckt sehr lecker.", hint:"Essen = la comida", answer:"La comida está muy rica|La comida está muy buena|La comida está riquísima|La comida está buenísima", explain:"Wie das Essen gerade schmeckt, sagst du mit estar: estar rico / estar bueno."},
    {type:"translate", q:"Die Party ist bei mir zu Hause.", answer:"La fiesta es en mi casa", explain:"Veranstaltungen finden mit ser statt, auch wenn ein Ort folgt."},
    {type:"translate", q:"Das Fenster ist kaputt.", answer:"La ventana está rota", explain:"roto steht mit estar und passt sich an: la ventana → rota."},
  ],
},
{
  id: "a2_se_impersonal",
  name: "Se impersonal",
  de: "Unpersönliches «man»: se + 3. Person",
  desc: "se habla español, se venden pisos, no se puede",
  area: "verbo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Oft ist nicht wichtig, <b>wer</b> etwas tut. Im Deutschen sagst du dann «man»: Hier spricht man Spanisch. Im Spanischen gibt es kein eigenes Wort für «man». Du nimmst <b>se</b> + Verb in der <b>3. Person</b>. So redest du über Regeln, Gewohnheiten und Sprache, und so verstehst du Schilder.</p>
<div class="ex">Aquí <b>se habla</b> español. — Hier spricht man Spanisch.<br>En España <b>se cena</b> tarde. — In Spanien isst man spät zu Abend.</div>
<h3>Bildung: Singular oder Plural?</h3>
<table>
<thead><tr><th>Was folgt?</th><th>Verb</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Substantiv im Singular</td><td>3. Person Singular</td><td><span class="es">Se <b>vende</b> piso.</span></td></tr>
<tr><td>Substantiv im Plural</td><td>3. Person Plural</td><td><span class="es">Se <b>venden</b> pisos.</span></td></tr>
<tr><td>kein Substantiv</td><td>3. Person Singular</td><td><span class="es">Aquí se <b>vive</b> bien.</span></td></tr>
<tr><td>Infinitiv</td><td>3. Person Singular</td><td><span class="es">Se <b>puede</b> entrar.</span></td></tr>
</tbody>
</table>
<p>Das Verb richtet sich also nach dem Substantiv, das dahinter steht: <span class="es">Se come mucha fruta</span>, aber <span class="es">Se comen muchas naranjas</span>.</p>
<h3>Wichtige Wendungen</h3>
<ul>
<li><span class="es">¿Cómo <b>se dice</b> «Tisch» en español?</span> — Wie sagt man «Tisch» auf Spanisch?</li>
<li><span class="es">¿Cómo <b>se escribe</b> tu apellido?</span> — Wie schreibt man deinen Nachnamen?</li>
<li><span class="es"><b>Se puede</b> pagar con tarjeta.</span> — Man kann mit Karte zahlen.</li>
<li><span class="es">Aquí <b>no se puede</b> fumar.</span> — Hier darf man nicht rauchen.</li>
<li>Schilder: <span class="es">Se alquila piso. Se busca camarero. Se venden coches.</span></li>
</ul>
<p>Die Verneinung <span class="es">no</span> steht <b>vor</b> se: <span class="es">No se puede</span>, nie <span class="es">Se no puede</span>.</p>
<h3>hay que + Infinitiv = man muss</h3>
<p>Für «man muss» gibt es eine feste Form, die sich nie ändert: <b>hay que</b> + Infinitiv.</p>
<div class="ex"><b>Hay que</b> estudiar mucho. — Man muss viel lernen.<br>No <b>hay que</b> pagar. — Man muss nicht zahlen.</div>
<h3>Nicht verwechseln: reflexives se</h3>
<p>Bei reflexiven Verben gehört <span class="es">se</span> zu einer bestimmten Person: <span class="es">Ana <b>se levanta</b> a las seis</span> (Ana steht auf). Beim unpersönlichen se gibt es keine bestimmte Person: <span class="es">En este bar <b>se come</b> bien</span> (man isst gut).</p>
<div class="de"><b>Anders als im Deutschen:</b> «man» ist kein Wort, das du übersetzen kannst. <span class="es">Hombre dice</span> für «man sagt» ist falsch, denn <span class="es">hombre</span> bedeutet nur «Mann». Sag <span class="es">se dice</span>. Die zweite Falle: Im Deutschen steht nach «man» immer der Singular (man verkauft Wohnungen). Im Spanischen steht vor einem Plural das Verb im Plural: <span class="es">Se venden pisos</span>, nicht <span class="es">Se vende pisos</span>.</div>
<div class="tip"><b>Tipp:</b> Auf die Frage <span class="es">¿Se puede?</span> (Darf man? / Darf ich?) antwortest du einfach <span class="es">Sí, se puede</span> oder <span class="es">No, no se puede</span>.</div>
`,
  items: [
    {type:"mc", q:"En España ___ muy tarde.", choices:["se cena","se cenan","cena se"], correct:0, explain:"Ohne Substantiv steht das Verb im Singular, und se steht vor dem Verb: se cena."},
    {type:"mc", q:"En esta tienda ___ zapatos italianos.", choices:["se vende","se venden","venden se"], correct:1, explain:"zapatos ist Plural, also steht auch das Verb im Plural: se venden."},
    {type:"mc", q:"Wie fragst du: «Wie sagt man das auf Spanisch?»", choices:["¿Cómo dice hombre esto en español?","¿Cómo se dice esto en español?","¿Cómo dice se esto en español?"], correct:1, explain:"«man sagt» = se dice. se steht vor dem Verb, und hombre bedeutet nur «Mann»."},
    {type:"mc", q:"Aquí no ___ fumar.", choices:["se puede","se pueden","puede se"], correct:0, explain:"Vor einem Infinitiv steht das Verb im Singular: no se puede fumar."},
    {type:"mc", q:"Para aprender un idioma, ___ practicar mucho.", choices:["hay que","hay de","se hay que"], correct:0, explain:"«man muss» = hay que + Infinitiv. Die Form ändert sich nie und braucht kein se."},
    {type:"mc", q:"In welchem Satz bedeutet se «man»?", choices:["Mi hermana se ducha por la mañana.","En este bar se come muy bien.","Mi vecino se llama Pedro."], correct:1, explain:"In «se come bien» gibt es keine bestimmte Person: man isst gut. In den anderen Sätzen ist se reflexiv und gehört zum Subjekt."},
    {type:"mc", q:"En Suiza ___ cuatro idiomas.", choices:["se habla","se hablan","hablan se"], correct:1, explain:"cuatro idiomas ist Plural, also se hablan."},
    {type:"bucket", q:"Bedeutet se hier «man» oder ist es reflexiv (sich)?", buckets:["man","reflexiv"], entries:[["Aquí se habla alemán.",0],["Marta se levanta a las seis.",1],["¿Cómo se escribe tu nombre?",0],["Los niños se lavan las manos.",1],["No se puede aparcar aquí.",0],["Mi padre se afeita cada día.",1]], explain:"Reflexiv: Eine bestimmte Person tut etwas an sich selbst (Marta, los niños, mi padre). Unpersönlich: Es gibt keine bestimmte Person."},
    {type:"pairs", q:"Was steht auf dem Schild?", pairs:[["Se alquila piso","Wohnung zu vermieten"],["Se vende coche","Auto zu verkaufen"],["Se busca camarero","Kellner gesucht"],["No se admiten perros","Hunde nicht erlaubt"],["Se habla alemán","Hier spricht man Deutsch"]], explain:"Schilder nutzen se + 3. Person. Vor einem Plural (perros) steht das Verb im Plural: se admiten."},
    {type:"fill", q:"En Argentina ___ mucha carne. (comer)", answer:"se come", explain:"mucha carne ist Singular: se come."},
    {type:"fill", q:"En este mercado ___ frutas muy buenas. (vender)", answer:"se venden", explain:"frutas ist Plural, also Verb im Plural: se venden."},
    {type:"fill", q:"¿Cómo ___ tu apellido? ¿Con b o con v? (escribir)", answer:"se escribe", explain:"«Wie schreibt man …?» = ¿Cómo se escribe …? Der Nachname ist Singular."},
    {type:"fill", q:"En este pueblo ___ muy bien: hay sol y la gente es simpática. (vivir)", answer:"se vive", explain:"Ohne Substantiv steht das Verb immer im Singular: se vive bien = man lebt gut."},
    {type:"fill", q:"En la biblioteca no ___ hablar por teléfono. (poder)", answer:"se puede", explain:"Vor einem Infinitiv: Singular. no steht vor se: no se puede."},
    {type:"fill", q:"Para entrar en el museo hay ___ comprar una entrada.", answer:"que", explain:"«man muss» = hay que + Infinitiv."},
    {type:"cloze", q:"—Perdone, ¿{1} puede pagar con tarjeta?\n—No, lo siento. Aquí solo {2} aceptan billetes y monedas. {3} que ir al banco.", answer:["se","se","Hay"], explain:"se puede + Infinitiv (Singular), se aceptan + Plural, hay que + Infinitiv (man muss)."},
    {type:"cloze", q:"—¿Cómo {1} dice «danke» en español?\n—Se {2} «gracias». (decir)\n—¿Y cómo se {3}? (escribir)", answer:["se","dice","escribe"], explain:"se dice = man sagt, se escribe = man schreibt. Immer 3. Person Singular."},
    {type:"cloze", q:"En mi país {1} (desayunar) temprano. Normalmente {2} (tomar) café y {3} (comer) tostadas.", answer:["se desayuna","se toma","se comen"], explain:"Ohne Substantiv und vor Singular (café): Singular. Vor Plural (tostadas): se comen."},
    {type:"sort", q:"In diesem Restaurant isst man sehr gut.", words:["En","este","restaurante","se","come","muy","bien"], answer:"En este restaurante se come muy bien|Se come muy bien en este restaurante", explain:"se steht direkt vor dem Verb: se come."},
    {type:"sort", q:"Hier darf man nicht parken.", words:["Aquí","no","se","puede","aparcar"], answer:"Aquí no se puede aparcar|No se puede aparcar aquí", explain:"Reihenfolge: no + se + Verb + Infinitiv."},
    {type:"error", q:"En esta tienda se vende libros antiguos.", bad:"vende", answer:"venden", explain:"libros ist Plural. Anders als nach «man» im Deutschen steht das Verb hier im Plural: se venden."},
    {type:"error", q:"¿Cómo hombre dice «gracias» en alemán?", bad:"hombre", answer:"se", explain:"«man» wird nicht mit hombre übersetzt. Unpersönlich heißt es se dice."},
    {type:"error", q:"En mi casa se desayunan muy temprano.", bad:"desayunan", answer:"desayuna", explain:"Es folgt kein Substantiv im Plural, also Singular: se cena."},
    {type:"error", q:"Hay de estudiar mucho para este examen.", bad:"de", answer:"que", explain:"Die feste Form für «man muss» ist hay que + Infinitiv."},
    {type:"transform", instr:"Sag es unpersönlich mit se («man»).", q:"En España la gente come mucho pescado.", answer:"En España se come mucho pescado|Se come mucho pescado en España", explain:"la gente come → se come. pescado ist Singular, das Verb bleibt im Singular."},
    {type:"transform", instr:"Sag es unpersönlich mit se («man»).", q:"Aquí venden bicicletas de segunda mano.", answer:"Aquí se venden bicicletas de segunda mano|Se venden bicicletas de segunda mano aquí", explain:"bicicletas ist Plural, also se venden."},
    {type:"transform", instr:"Sag dasselbe mit hay que.", q:"Es necesario reservar una mesa.", answer:"Hay que reservar una mesa|Hay que reservar mesa", explain:"es necesario + Infinitiv = hay que + Infinitiv (man muss)."},
    {type:"translate", q:"Hier spricht man Spanisch.", answer:"Aquí se habla español|Se habla español aquí|Aquí se habla castellano", explain:"«man spricht» = se habla. español ist Singular."},
    {type:"translate", q:"Wie schreibt man das?", answer:"¿Cómo se escribe eso?|¿Cómo se escribe esto?|¿Cómo se escribe?", explain:"«man schreibt» = se escribe."},
    {type:"translate", q:"Man muss viel Wasser trinken.", answer:"Hay que beber mucha agua|Hay que tomar mucha agua|Se tiene que beber mucha agua|Se debe beber mucha agua", explain:"«man muss» = hay que + Infinitiv. agua ist feminin: mucha agua."},
  ],
},
{
  id: "a2_adverbios",
  name: "Los adverbios",
  de: "Adverbien: wie, wann, wie oft?",
  desc: "-mente, bien/mal, ya, todavía, a menudo, tampoco",
  area: "sintaxis",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Adverbien sagen, <b>wie</b>, <b>wann</b> oder <b>wie oft</b> etwas passiert. Sie gehören zum Verb und ändern ihre Form nie: kein Maskulin, kein Feminin, kein Plural.</p>
<h3>Adverbien auf -mente</h3>
<p>Nimm die <b>feminine Form</b> des Adjektivs und häng <b>-mente</b> an. Das entspricht oft dem deutschen «-weise» oder einfach dem Adjektiv.</p>
<table>
<thead><tr><th>Adjektiv</th><th>feminin</th><th>Adverb</th></tr></thead>
<tbody>
<tr><td><span class="es">rápido</span></td><td><span class="es">rápida</span></td><td><span class="es"><b>rápidamente</b></span></td></tr>
<tr><td><span class="es">tranquilo</span></td><td><span class="es">tranquila</span></td><td><span class="es"><b>tranquilamente</b></span></td></tr>
<tr><td><span class="es">fácil</span></td><td><span class="es">fácil</span></td><td><span class="es"><b>fácilmente</b></span></td></tr>
<tr><td><span class="es">normal</span></td><td><span class="es">normal</span></td><td><span class="es"><b>normalmente</b></span></td></tr>
</tbody>
</table>
<p>Hat das Adjektiv einen Akzent, <b>bleibt</b> er: <span class="es">fácil → fácilmente</span>.</p>
<h3>bien / mal und bueno / malo</h3>
<p><span class="es">bueno</span> und <span class="es">malo</span> sind Adjektive. Sie beschreiben ein <b>Substantiv</b>. <span class="es">bien</span> und <span class="es">mal</span> sind Adverbien. Sie beschreiben ein <b>Verb</b>.</p>
<div class="ex">Es un cocinero muy <b>bueno</b>. Cocina muy <b>bien</b>. — Er ist ein sehr guter Koch. Er kocht sehr gut.</div>
<h3>ya, todavía, ya no, todavía no</h3>
<table>
<thead><tr><th>Spanisch</th><th>Deutsch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>ya</b></td><td>schon</td><td><span class="es">Ya he comido.</span></td></tr>
<tr><td><b>todavía</b> / <b>aún</b></td><td>noch</td><td><span class="es">Todavía vivo aquí.</span></td></tr>
<tr><td><b>ya no</b></td><td>nicht mehr</td><td><span class="es">Ya no fumo.</span></td></tr>
<tr><td><b>todavía no</b></td><td>noch nicht</td><td><span class="es">Todavía no lo sé.</span></td></tr>
</tbody>
</table>
<h3>Wie oft?</h3>
<p><span class="es">siempre</span> (immer) · <span class="es">casi siempre</span> (fast immer) · <span class="es">normalmente</span> · <span class="es">a menudo</span> (oft) · <span class="es">a veces</span> (manchmal) · <span class="es">casi nunca</span> (fast nie) · <span class="es">nunca</span> (nie)</p>
<p>Steht <span class="es">nunca</span> hinter dem Verb, brauchst du zusätzlich <span class="es">no</span>: <span class="es"><b>Nunca</b> voy</span> = <span class="es"><b>No</b> voy <b>nunca</b></span>.</p>
<h3>también und tampoco</h3>
<p>Auf einen positiven Satz antwortest du mit <b>también</b> (auch). Auf einen negativen Satz mit <b>tampoco</b> (auch nicht).</p>
<div class="ex">—Tengo hambre. —Yo <b>también</b>.<br>—No tengo hambre. —Yo <b>tampoco</b>.<br>—No me gusta el café. —A mí <b>tampoco</b>.</div>
<div class="de"><b>Anders als im Deutschen:</b> «gut» ist im Deutschen Adjektiv und Adverb. Im Spanischen musst du trennen: <span class="es">Hablas <b>bien</b></span> (nicht <span class="es">bueno</span>). «Nicht mehr» heißt <span class="es">ya no</span>, nicht <span class="es">no más</span>. Und «auch nicht» ist ein einziges Wort: <span class="es">tampoco</span>, nie <span class="es">también no</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><b>muy</b> steht vor Adjektiven und Adverbien: <span class="es">muy bien, muy rápidamente</span>. <b>mucho</b> steht allein beim Verb: <span class="es">Trabaja mucho.</span> Nie <span class="es">muy mucho</span>.</li>
<li>Das Adverb steht meistens direkt <b>nach dem Verb</b>, nicht am Satzende wie oft im Deutschen: <span class="es">Hablas <b>bien</b> español.</span></li>
<li>Für «langsam» sagen Spanier im Alltag meistens <span class="es">despacio</span>: <span class="es">Habla más despacio, por favor.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> <span class="es">ya no</span> und <span class="es">todavía no</span> stehen zusammen vor dem Verb: <span class="es">Ya no trabajo allí. Todavía no he terminado.</span></div>
`,
  items: [
    {type:"mc", q:"Mi abuela cocina muy ___.", choices:["bueno","bien","buena"], correct:1, explain:"Das Wort beschreibt das Verb cocinar (wie kocht sie?). Dafür brauchst du das Adverb bien."},
    {type:"mc", q:"Welches Adverb gehört zu «fácil»?", choices:["fácilmente","fácilamente","facilemente"], correct:0, explain:"fácil hat keine eigene feminine Form. Du hängst -mente direkt an, der Akzent bleibt."},
    {type:"mc", q:"—No me gusta el fútbol. —A mí ___.", choices:["también","tampoco","también no"], correct:1, explain:"Auf einen negativen Satz antwortest du mit tampoco (auch nicht). «también no» gibt es nicht."},
    {type:"mc", q:"Antes fumaba, pero ___ fumo.", choices:["ya no","no más","todavía no"], correct:0, explain:"Etwas war früher so und ist jetzt vorbei: ya no = nicht mehr."},
    {type:"mc", q:"—¿Has terminado los deberes? —No, ___. Necesito diez minutos más.", choices:["todavía no","ya no","tampoco"], correct:0, explain:"Es ist noch nicht passiert, kommt aber noch: todavía no = noch nicht."},
    {type:"mc", q:"Voy al gimnasio cuatro veces por semana, o sea, voy ___.", choices:["a menudo","casi nunca","nunca"], correct:0, explain:"Viermal pro Woche ist oft: a menudo."},
    {type:"mc", q:"Tu español es muy ___.", choices:["bien","bueno","buenamente"], correct:1, explain:"Hier beschreibst du ein Substantiv (tu español) mit ser. Dafür brauchst du das Adjektiv bueno."},
    {type:"bucket", q:"Wie oft? Sortiere die Ausdrücke.", buckets:["häufig","selten oder nie"], entries:[["siempre",0],["a menudo",0],["casi siempre",0],["casi nunca",1],["nunca",1],["pocas veces",1]], explain:"siempre, casi siempre und a menudo bedeuten immer, fast immer, oft. casi nunca, nunca und pocas veces bedeuten fast nie, nie, selten."},
    {type:"pairs", q:"Was bedeutet das?", pairs:[["ya","schon"],["todavía","noch"],["ya no","nicht mehr"],["todavía no","noch nicht"],["tampoco","auch nicht"]], explain:"ya und todavía drehen ihre Bedeutung mit no: ya no = nicht mehr, todavía no = noch nicht."},
    {type:"fill", q:"Puedes hacerlo ___, no es difícil. (fácil)", answer:"fácilmente", explain:"Adverb = Adjektiv + -mente. Der Akzent von fácil bleibt."},
    {type:"fill", q:"Solo voy al teatro una vez al año: no voy casi ___.", answer:"nunca", explain:"casi nunca = fast nie. Weil es hinter dem Verb steht, braucht der Satz zusätzlich no."},
    {type:"fill", q:"Ella canta muy ___; no me gusta nada escucharla.", answer:"mal", explain:"Wie singt sie? Das Verb wird mit dem Adverb mal beschrieben, nicht mit malo."},
    {type:"fill", q:"—Yo hablo inglés. —Yo ___; lo aprendí en el colegio.", answer:"también", explain:"Zustimmung zu einem positiven Satz: también (auch)."},
    {type:"fill", q:"—¿Quieres comer algo? —No, gracias, ___ he comido.", answer:"ya", explain:"ya = schon. Es steht vor dem Verb: ya he comido."},
    {type:"fill", q:"Mi abuelo tiene 90 años, pero ___ trabaja en su jardín todos los días.", answer:"todavía|aún", explain:"Etwas dauert immer noch an: todavía (oder aún) = noch."},
    {type:"cloze", q:"—¿Todavía vives en Múnich?\n—No, {1} no. Ahora vivo en Hamburgo.\n—¿Y tu hermana?\n—Ella {2} vive allí, con mis padres.", answer:["ya","todavía|aún"], explain:"ya no = nicht mehr (das ist vorbei). todavía = noch (das dauert an)."},
    {type:"cloze", q:"—Me encanta el cine.\n—A mí {1}. Pero no me gusta el teatro.\n—A mí {2}. Es aburrido.", answer:["también","tampoco"], explain:"Nach einem positiven Satz: también. Nach einem negativen Satz: tampoco."},
    {type:"cloze", q:"Carlos es un cocinero muy {1}. Cocina muy {2}. Pero yo cocino muy {3}: ¡siempre quemo todo!", answer:["bueno","bien","mal"], explain:"bueno beschreibt das Substantiv cocinero. bien und mal beschreiben das Verb cocinar."},
    {type:"sort", q:"Ich gehe fast nie ins Kino.", words:["Casi","nunca","voy","al","cine"], answer:"Casi nunca voy al cine", explain:"Steht casi nunca vor dem Verb, brauchst du kein no."},
    {type:"sort", q:"Ich habe diesen Film noch nicht gesehen.", words:["Todavía","no","he","visto","esa","película"], answer:"Todavía no he visto esa película|No he visto esa película todavía|No he visto todavía esa película", explain:"todavía no steht zusammen vor dem Verb. haber und Partizip werden nie getrennt."},
    {type:"error", q:"Mi hermana habla inglés muy bueno.", bad:"bueno", answer:"bien", explain:"Wie spricht sie? Das Verb braucht das Adverb bien. bueno passt nur zu Substantiven."},
    {type:"error", q:"—No tengo coche. —Yo también.", bad:"también", answer:"tampoco", explain:"Der erste Satz ist negativ. «Ich auch nicht» heißt yo tampoco."},
    {type:"error", q:"El tiempo pasa muy rápidomente.", bad:"rápidomente", answer:"rápidamente", explain:"-mente hängt an der femininen Form: rápida + mente."},
    {type:"transform", instr:"Ersetze «de forma clara» durch ein Adverb auf -mente.", q:"Ella habla de forma clara.", answer:"Ella habla claramente|Habla claramente", explain:"claro → feminin clara → claramente."},
    {type:"transform", instr:"Das ist vorbei. Sag, dass du es nicht mehr tust.", q:"Todavía trabajo en ese banco.", answer:"Ya no trabajo en ese banco|Yo ya no trabajo en ese banco", explain:"Das Gegenteil von todavía (noch) ist ya no (nicht mehr)."},
    {type:"transform", instr:"Du hast es noch nicht getan. Verneine den Satz.", q:"Ya he comprado los billetes.", answer:"Todavía no he comprado los billetes|Aún no he comprado los billetes|No he comprado los billetes todavía|No he comprado todavía los billetes|No he comprado los billetes aún", explain:"Das Gegenteil von ya (schon) ist todavía no (noch nicht)."},
    {type:"translate", q:"Du sprichst sehr gut Spanisch.", answer:"Hablas muy bien español|Hablas español muy bien|Tú hablas muy bien español|Tú hablas español muy bien|Hablas muy bien el español", explain:"«gut» beschreibt hier das Verb sprechen, also bien."},
    {type:"translate", q:"Ich wohne nicht mehr in Köln.", hint:"Köln = Colonia", answer:"Ya no vivo en Colonia|Yo ya no vivo en Colonia", explain:"«nicht mehr» = ya no, vor dem Verb."},
    {type:"translate", q:"—No tengo tiempo. —Ich auch nicht.", answer:"Yo tampoco|Yo tampoco tengo tiempo|Tampoco yo", explain:"«auch nicht» = tampoco. Es antwortet auf einen negativen Satz."},
    {type:"translate", q:"Wir gehen oft ins Kino.", answer:"Vamos a menudo al cine|Vamos al cine a menudo|A menudo vamos al cine|Nosotros vamos a menudo al cine|Nosotros vamos al cine a menudo|Vamos muchas veces al cine|Vamos al cine muchas veces|Vamos con frecuencia al cine|Vamos al cine con frecuencia", explain:"«oft» = a menudo. Es kann vor oder nach dem Verb stehen."},
  ],
},
{
  id: "a2_relativos",
  name: "Oraciones de relativo: que y donde",
  de: "Relativsätze mit que und donde",
  desc: "el libro que leo, la ciudad donde vivo, lo que",
  area: "sintaxis",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit einem Relativsatz sagst du genauer, <b>welche</b> Person oder Sache du meinst: das Buch, <b>das ich lese</b>; die Frau, <b>die hier wohnt</b>. So machst du aus zwei kurzen Sätzen einen längeren und klingst viel flüssiger.</p>
<div class="ex">Tengo un amigo. Mi amigo vive en Lima. → Tengo un amigo <b>que</b> vive en Lima.</div>
<h3>que — für alles</h3>
<p>Das Deutsche hat «der, die, das, den, dem …». Das Spanische hat für Personen und Sachen, Singular und Plural nur ein Wort: <b>que</b>. Es ändert sich nie.</p>
<table>
<thead><tr><th></th><th>Beispiel</th><th>Deutsch</th></tr></thead>
<tbody>
<tr><td>Person</td><td><span class="es">la chica <b>que</b> vive aquí</span></td><td>das Mädchen, das hier wohnt</td></tr>
<tr><td>Sache</td><td><span class="es">el libro <b>que</b> leo</span></td><td>das Buch, das ich lese</td></tr>
<tr><td>Plural</td><td><span class="es">los zapatos <b>que</b> compré</span></td><td>die Schuhe, die ich gekauft habe</td></tr>
</tbody>
</table>
<h3>donde — für Orte</h3>
<p>Geht es um einen Ort, an dem etwas passiert, nimmst du <b>donde</b> (wo, in dem). Als Relativwort hat es <b>keinen Akzent</b>. Den Akzent hat nur das Fragewort <span class="es">¿dónde?</span>.</p>
<div class="ex">Esta es la ciudad <b>donde</b> vivo. — Das ist die Stadt, in der ich wohne.</div>
<p>Aber Achtung: Ist der Ort Subjekt oder Objekt des Relativsatzes, bleibt es bei que: <span class="es">la casa <b>que</b> compré</span> (das Haus, das ich gekauft habe), <span class="es">la casa <b>donde</b> vivo</span> (das Haus, in dem ich wohne).</p>
<h3>lo que — das, was</h3>
<p>Gibt es kein Substantiv, auf das sich der Relativsatz bezieht, brauchst du <b>lo que</b>.</p>
<div class="ex">No entiendo <b>lo que</b> dices. — Ich verstehe nicht, was du sagst.<br><b>Lo que</b> más me gusta es el mar. — Was mir am besten gefällt, ist das Meer.</div>
<h3>Mit Präposition (erster Einstieg)</h3>
<p>Die Präposition steht immer <b>vor</b> dem Relativwort. Bei Personen sagst du <b>quien</b>, bei Sachen <b>el que / la que</b>:</p>
<ul>
<li><span class="es">la amiga <b>con quien</b> vivo</span> — die Freundin, mit der ich wohne</li>
<li><span class="es">el barrio <b>en el que</b> vivo</span> — das Viertel, in dem ich wohne (= <span class="es">donde vivo</span>)</li>
</ul>
<div class="de"><b>Anders als im Deutschen:</b> Vor dem Relativsatz steht im Spanischen <b>kein Komma</b>: <span class="es">El libro que leo es bueno</span>. Das Verb rückt auch nicht ans Ende: <span class="es">la chica que <b>vive</b> aquí</span>. Und «was» ist nicht einfach <span class="es">que</span>: «Ich verstehe nicht, was du sagst» heißt <span class="es">No entiendo <b>lo que</b> dices</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">quien</span> steht nur nach einer Präposition. Ohne Präposition heißt es auch bei Personen <span class="es">que</span>: <span class="es">el chico <b>que</b> trabaja aquí</span>.</li>
<li>«alles, was» heißt <span class="es">todo <b>lo que</b></span>: <span class="es">Todo lo que dices es verdad.</span></li>
</ul>
<div class="tip"><b>Tipp:</b> Falls du Englisch kannst: Dort fällt das Relativwort oft weg (the book I read). Im Spanischen darf <span class="es">que</span> <b>nie</b> wegfallen: <span class="es">el libro que leo</span>.</div>
`,
  items: [
    {type:"mc", q:"La chica ___ vive aquí es mi prima.", choices:["que","quien","donde"], correct:0, explain:"Für Personen und Sachen ohne Präposition nimmst du que."},
    {type:"mc", q:"Este es el pueblo ___ nací.", choices:["que","donde","lo que"], correct:1, explain:"Der Ort, an dem etwas passiert ist: donde."},
    {type:"mc", q:"No entiendo ___ dices.", choices:["que","lo que","donde"], correct:1, explain:"Es gibt kein Substantiv davor. «das, was» = lo que."},
    {type:"mc", q:"Welcher Satz ist richtig?", choices:["El libro que compré ayer es caro.","El libro compré ayer es caro.","El libro que ayer compré caro es."], correct:0, explain:"que darf nie wegfallen, und das Verb steht nicht am Satzende."},
    {type:"mc", q:"La amiga con ___ vivo es de Chile.", choices:["que","quien","donde"], correct:1, explain:"Nach einer Präposition steht bei Personen quien: con quien."},
    {type:"mc", q:"___ más me gusta de España es la comida.", choices:["Que","Lo que","Donde"], correct:1, explain:"«Was mir am besten gefällt» hat kein Bezugswort, also lo que."},
    {type:"mc", q:"Esa es la tienda ___ venden pan alemán.", choices:["donde","que","lo que"], correct:0, explain:"Im Laden wird Brot verkauft: Der Laden ist der Ort, also donde."},
    {type:"bucket", q:"que oder donde? Sortiere nach dem Wort, das in die Lücke gehört.", buckets:["que","donde"], entries:[["la casa ___ vivo",1],["la casa ___ compré",0],["el bar ___ desayunamos",1],["el bar ___ está en la plaza",0],["la ciudad ___ más me gusta",0],["la ciudad ___ trabajo",1]], explain:"donde = der Ort, an dem etwas passiert (ich wohne, wir frühstücken, ich arbeite). que, wenn der Ort Subjekt oder Objekt ist (ich kaufte das Haus, die Bar liegt am Platz)."},
    {type:"pairs", q:"Was gehört zusammen?", pairs:[["das Buch, das ich lese","el libro que leo"],["das, was ich lese","lo que leo"],["der Ort, wo ich lese","el lugar donde leo"],["die Frau, die liest","la mujer que lee"],["die Frau, mit der ich lese","la mujer con quien leo"]], explain:"que für Personen und Sachen, donde für Orte, lo que ohne Bezugswort, con quien für Personen nach Präposition."},
    {type:"fill", q:"El chico ___ trabaja en la panadería es muy simpático.", answer:"que", explain:"Eine Person ohne Präposition: que."},
    {type:"fill", q:"Vivo en un barrio ___ hay muchos bares.", answer:"donde|en el que", explain:"In dem Viertel gibt es Bars: ein Ort, also donde (oder en el que)."},
    {type:"fill", q:"¿Me das el bolígrafo ___ está en la mesa?", answer:"que", explain:"Eine Sache als Subjekt des Relativsatzes: que."},
    {type:"fill", q:"El hotel ___ dormimos el año pasado era muy barato.", answer:"donde|en el que", explain:"Im Hotel haben wir geschlafen: ein Ort, also donde (oder en el que)."},
    {type:"fill", q:"Marta es la compañera con ___ comparto piso.", answer:"quien|la que", explain:"Nach einer Präposition steht bei Personen quien (oder la que)."},
    {type:"fill", q:"Un café con leche: eso es exactamente ___ necesito ahora.", answer:"lo que", explain:"«das, was ich brauche»: ohne Bezugswort steht lo que."},
    {type:"cloze", q:"—¿Quién es el chico {1} está con Laura?\n—Es el amigo con {2} comparte piso.\n—¿Viven en la calle {3} está el mercado?", answer:["que","quien|el que","donde|en la que"], explain:"Person ohne Präposition: que. Person nach Präposition: con quien. Ort: donde."},
    {type:"cloze", q:"Te cuento {1} hice ayer: fui al restaurante {2} trabaja mi primo y comí una paella {3} estaba riquísima.", answer:["lo que","donde|en el que","que"], explain:"«was ich gemacht habe»: lo que. Der Ort, an dem der Cousin arbeitet: donde. Die Paella als Subjekt: que."},
    {type:"cloze", q:"Tengo un piso {1} tiene terraza. Está en una calle {2} no hay mucho tráfico. {3} más me gusta es la luz.", answer:["que","donde|en la que","Lo que"], explain:"Sache als Subjekt: que. Ort: donde. «Was mir am besten gefällt»: lo que."},
    {type:"sort", q:"Das Buch, das ich gerade lese, ist sehr interessant.", words:["El","libro","que","estoy","leyendo","es","muy","interesante"], answer:"El libro que estoy leyendo es muy interesante", explain:"Der Relativsatz steht direkt hinter dem Substantiv, ohne Komma: el libro que estoy leyendo."},
    {type:"sort", q:"Das ist die Stadt, in der mein Vater geboren ist.", words:["Esta","es","la","ciudad","donde","nació","mi","padre"], answer:"Esta es la ciudad donde nació mi padre|Esta es la ciudad donde mi padre nació", explain:"donde leitet den Ort ein. Das Subjekt steht im Relativsatz oft hinter dem Verb."},
    {type:"error", q:"La mujer quien vive enfrente es médica.", bad:"quien", answer:"que", explain:"Ohne Präposition steht auch bei Personen que. quien brauchst du erst nach con, de, a …"},
    {type:"error", q:"Todo que dices es verdad.", bad:"que", answer:"lo que", explain:"«alles, was» heißt todo lo que. Ein einfaches que reicht hier nicht."},
    {type:"error", q:"El pueblo que vivo es muy pequeño.", bad:"que", answer:"donde|en el que", explain:"Du wohnst in dem Dorf: Es ist ein Ort, also donde (oder en el que)."},
    {type:"transform", instr:"Verbinde die beiden Sätze mit que.", q:"Tengo un amigo. Mi amigo vive en Lima.", answer:"Tengo un amigo que vive en Lima", explain:"que ersetzt mi amigo und verbindet die Sätze ohne Komma."},
    {type:"transform", instr:"Verbinde die beiden Sätze mit donde.", q:"Este es el parque. En el parque juego al fútbol.", answer:"Este es el parque donde juego al fútbol", explain:"donde ersetzt «en el parque»: der Ort, an dem ich spiele."},
    {type:"transform", instr:"Sag dasselbe und beginne mit Lo que.", q:"Quiero dormir.", answer:"Lo que quiero es dormir", explain:"Lo que quiero es … = Was ich will, ist … So betonst du den Wunsch."},
    {type:"translate", q:"Der Mann, der dort arbeitet, ist mein Onkel.", answer:"El hombre que trabaja allí es mi tío|El hombre que trabaja ahí es mi tío|El señor que trabaja allí es mi tío|El señor que trabaja ahí es mi tío", explain:"Person ohne Präposition: que. Kein Komma, und das Verb steht direkt nach que."},
    {type:"translate", q:"Das ist das Buch, das ich suche.", answer:"Este es el libro que busco|Ese es el libro que busco|Es el libro que busco|Este es el libro que estoy buscando|Ese es el libro que estoy buscando|Es el libro que estoy buscando", explain:"que steht für «das» und darf nicht wegfallen."},
    {type:"translate", q:"Ich verstehe nicht, was du sagst.", answer:"No entiendo lo que dices|No comprendo lo que dices|Yo no entiendo lo que dices|No entiendo lo que estás diciendo|No entiendo qué dices", explain:"«was» ohne Bezugswort = lo que."},
    {type:"translate", q:"Das ist die Stadt, in der ich wohne.", answer:"Esta es la ciudad donde vivo|Esa es la ciudad donde vivo|Es la ciudad donde vivo|Esta es la ciudad en la que vivo|Esa es la ciudad en la que vivo|Es la ciudad en la que vivo|Esta es la ciudad en que vivo", explain:"Für den Ort nimmst du donde (oder en la que)."},
  ],
},
{
  id: "a2_conectores",
  name: "Conectores básicos",
  de: "Sätze verbinden",
  desc: "cuando, porque, como, por eso, pero, sino, aunque, si",
  area: "conectores",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Mit kurzen Hauptsätzen kommst du weit. Aber erst mit Verbindungswörtern (Konnektoren) kannst du erzählen und begründen: <b>weil</b>, <b>deshalb</b>, <b>aber</b>, <b>wenn</b>, <b>obwohl</b>. Die gute Nachricht: Im Spanischen bleibt die Wortstellung nach diesen Wörtern normal.</p>
<h3>Die wichtigsten Konnektoren</h3>
<table>
<thead><tr><th>Funktion</th><th>Spanisch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Zeit</td><td><b>cuando</b> (als, wenn), <b>mientras</b> (während)</td><td><span class="es">Cuando era pequeño, vivía aquí.</span></td></tr>
<tr><td>Grund</td><td><b>porque</b> (weil), <b>como</b> (da)</td><td><span class="es">No salgo porque llueve.</span></td></tr>
<tr><td>Folge</td><td><b>por eso</b> (deshalb), <b>así que</b> (also)</td><td><span class="es">Llueve, por eso no salgo.</span></td></tr>
<tr><td>Gegensatz</td><td><b>pero</b> (aber), <b>sino</b> (sondern), <b>aunque</b> (obwohl)</td><td><span class="es">Aunque llueve, salgo.</span></td></tr>
<tr><td>Bedingung</td><td><b>si</b> (wenn, falls)</td><td><span class="es">Si tengo tiempo, te llamo.</span></td></tr>
</tbody>
</table>
<h3>porque oder como?</h3>
<p><b>porque</b> steht in der <b>Mitte</b>: erst die Folge, dann der Grund. <b>como</b> steht am <b>Satzanfang</b>: erst der Grund, dann die Folge.</p>
<div class="ex">No fui <b>porque</b> estaba enfermo. = <b>Como</b> estaba enfermo, no fui.</div>
<h3>pero oder sino?</h3>
<p><b>sino</b> korrigiert nach einer Verneinung: nicht A, <b>sondern</b> B. <b>pero</b> fügt nur etwas hinzu.</p>
<div class="ex">No es español, <b>sino</b> mexicano. — Es caro, <b>pero</b> muy bueno.</div>
<h3>si + Presente</h3>
<p>Für eine reale Bedingung steht nach <span class="es">si</span> das <b>Presente</b>. Im anderen Satzteil steht Presente, Imperativ oder <span class="es">ir a</span> + Infinitiv: <span class="es">Si quieres, vamos al cine. Si tienes frío, cierra la ventana.</span></p>
<h3>Reihenfolge erzählen</h3>
<p><span class="es">primero</span> (zuerst) · <span class="es">luego / después</span> (dann, danach) · <span class="es">al final</span> (am Ende)</p>
<p><b>antes de</b> und <b>después de</b> stehen mit dem <b>Infinitiv</b>: <span class="es">Antes de comer, me lavo las manos. Después de cenar, leo un poco.</span></p>
<div class="de"><b>Anders als im Deutschen:</b> Im deutschen Nebensatz wandert das Verb ans Ende (weil ich krank <b>bin</b>). Im Spanischen bleibt es vorn: <span class="es">porque <b>estoy</b> enfermo</span>. Bei «bevor ich esse» oder «nachdem ich gegessen habe» baust du keinen Nebensatz, sondern nimmst den Infinitiv: <span class="es">antes de comer, después de comer</span>. Und das deutsche «wenn» hat zwei Übersetzungen: <span class="es">cuando</span> (zeitlich, immer wenn) und <span class="es">si</span> (falls).</div>
<h3>Stolperfallen</h3>
<ul>
<li><span class="es">aunque</span> steht hier mit dem normalen Indikativ, weil es um eine Tatsache geht: <span class="es">Aunque <b>estoy</b> cansado, salgo.</span></li>
<li><span class="es">si</span> (wenn, falls) hat keinen Akzent. <span class="es">sí</span> mit Akzent bedeutet «ja».</li>
<li><span class="es">por eso</span> sind zwei Wörter, <span class="es">así que</span> auch.</li>
</ul>
<div class="tip"><b>Tipp:</b> <span class="es">porque</span> (weil) schreibst du zusammen und ohne Akzent. Die Frage <span class="es">¿por qué?</span> (warum?) schreibst du getrennt und mit Akzent.</div>
`,
  items: [
    {type:"mc", q:"No voy a la fiesta ___ estoy enfermo.", choices:["porque","por eso","aunque"], correct:0, explain:"Der zweite Satzteil nennt den Grund: porque = weil."},
    {type:"mc", q:"___ no tenía dinero, no compré nada.", choices:["Como","Así que","Pero"], correct:0, explain:"Der Grund steht am Satzanfang, dafür nimmst du como (da)."},
    {type:"mc", q:"No es español, ___ mexicano.", choices:["pero","sino","aunque"], correct:1, explain:"Nach einer Verneinung wird korrigiert (nicht A, sondern B): sino."},
    {type:"mc", q:"Estoy cansada, ___ voy a terminar el trabajo.", choices:["pero","sino","porque"], correct:0, explain:"Ein einfacher Gegensatz ohne Korrektur: pero = aber."},
    {type:"mc", q:"___ llueve mañana, nos quedamos en casa.", choices:["Si","Cuando","Sino"], correct:0, explain:"Eine Bedingung (falls es regnet): si + Presente."},
    {type:"mc", q:"Antes de ___, me lavo las manos.", choices:["comer","como","comiendo"], correct:0, explain:"Nach antes de und después de steht der Infinitiv."},
    {type:"mc", q:"___ hace frío, Luis sale sin abrigo.", choices:["Aunque","Porque","Así que"], correct:0, explain:"Es ist kalt, und trotzdem geht er ohne Mantel: aunque = obwohl."},
    {type:"bucket", q:"Was drückt der Konnektor aus?", buckets:["Grund","Folge","Gegensatz"], entries:[["porque",0],["como (am Satzanfang)",0],["por eso",1],["así que",1],["pero",2],["aunque",2]], explain:"porque und como nennen den Grund. por eso und así que nennen die Folge. pero und aunque zeigen einen Gegensatz."},
    {type:"pairs", q:"Was gehört zusammen?", pairs:[["bevor ich ausgehe","antes de salir"],["nach dem Essen","después de comer"],["während ich koche","mientras cocino"],["falls ich Zeit habe","si tengo tiempo"],["obwohl ich müde bin","aunque estoy cansado"]], explain:"antes de / después de + Infinitiv. mientras, si und aunque stehen mit einem konjugierten Verb."},
    {type:"fill", q:"No tengo coche, ___ eso voy en bici.", answer:"por", explain:"por eso = deshalb. Es leitet die Folge ein."},
    {type:"fill", q:"___ era pequeño, vivía en un pueblo.", answer:"Cuando", explain:"cuando = als (zeitlich). Mit dem Imperfecto beschreibst du die Zeit damals."},
    {type:"fill", q:"No quiero té, ___ café.", answer:"sino", explain:"Nach der Verneinung folgt die Korrektur: sino = sondern."},
    {type:"fill", q:"Después de ___, vemos una película. (cenar)", answer:"cenar", explain:"Nach después de steht der Infinitiv, kein konjugiertes Verb."},
    {type:"fill", q:"___ el sábado hace sol, vamos a la playa.", answer:"Si", explain:"Bedingung: si + Presente = falls die Sonne scheint."},
    {type:"fill", q:"Hoy no puedo salir ___ tengo mucho trabajo.", answer:"porque", explain:"Der Grund steht in der Satzmitte: porque = weil."},
    {type:"cloze", q:"{1} me ducho, {2} desayuno y al {3} salgo de casa.", answer:["Primero","luego|después","final"], explain:"Reihenfolge: primero (zuerst), luego / después (dann), al final (am Ende)."},
    {type:"cloze", q:"—¿Por qué no viniste ayer?\n—{1} estaba enferma. Tenía fiebre, {2} que me quedé en la cama.\n—¿Y hoy?\n—Estoy mejor, {3} todavía me duele la cabeza.", answer:["Porque","así","pero|aunque"], explain:"Auf ¿por qué? antwortest du mit porque. así que nennt die Folge. pero zeigt den Gegensatz."},
    {type:"cloze", q:"{1} llegué a casa, mi hermano veía la tele. {2} él veía la tele, yo preparé la cena. Después de {3}, fuimos a dormir. (cenar)", answer:["Cuando","Mientras|Como","cenar"], explain:"cuando = als (Zeitpunkt), mientras = während (zwei Dinge gleichzeitig), después de + Infinitiv."},
    {type:"sort", q:"Da ich keinen Hunger hatte, habe ich nicht zu Abend gegessen.", words:["Como","no","tenía","hambre","no","cené"], answer:"Como no tenía hambre no cené", explain:"como steht am Satzanfang mit dem Grund, danach kommt die Folge."},
    {type:"sort", q:"Vor dem Schlafen lese ich immer ein bisschen.", words:["Antes","de","dormir","siempre","leo","un poco"], answer:"Antes de dormir siempre leo un poco|Antes de dormir leo siempre un poco", explain:"antes de + Infinitiv: antes de dormir."},
    {type:"error", q:"No es mi hermano, pero mi primo.", bad:"pero", answer:"sino", explain:"«nicht …, sondern …» ist eine Korrektur nach einer Verneinung: sino."},
    {type:"error", q:"Antes de salgo, apago la luz.", bad:"salgo", answer:"salir", explain:"Nach antes de steht der Infinitiv, kein Nebensatz wie im Deutschen (bevor ich gehe)."},
    {type:"error", q:"Tengo hambre, sino no tengo tiempo para comer.", bad:"sino", answer:"pero", explain:"Hier wird nichts korrigiert, es ist ein einfaches «aber»: pero."},
    {type:"transform", instr:"Verbinde die beiden Sätze mit porque.", q:"No salgo. Llueve.", answer:"No salgo porque llueve", explain:"porque leitet den Grund ein. Das Verb bleibt direkt hinter porque."},
    {type:"transform", instr:"Sag dasselbe, aber beginne den Satz mit Como.", q:"No fui a trabajar porque estaba enfermo.", answer:"Como estaba enfermo, no fui a trabajar", explain:"Steht der Grund am Satzanfang, nimmst du como statt porque."},
    {type:"transform", instr:"Sag dasselbe in einem Satz mit antes de + Infinitiv.", q:"Primero me ducho. Luego desayuno.", answer:"Me ducho antes de desayunar|Antes de desayunar me ducho|Yo me ducho antes de desayunar", explain:"Die spätere Handlung steht im Infinitiv nach antes de."},
    {type:"translate", q:"Ich lerne Spanisch, weil ich in Spanien arbeiten will.", answer:"Estudio español porque quiero trabajar en España|Aprendo español porque quiero trabajar en España|Yo estudio español porque quiero trabajar en España|Yo aprendo español porque quiero trabajar en España", explain:"porque + konjugiertes Verb direkt danach: porque quiero. Das Verb wandert nicht ans Ende."},
    {type:"translate", q:"Wenn du willst, gehen wir ins Kino.", answer:"Si quieres, vamos al cine|Si tú quieres, vamos al cine|Vamos al cine si quieres|Si quieres, nosotros vamos al cine", explain:"Bedingung: si + Presente. Dieses «wenn» bedeutet «falls»."},
    {type:"translate", q:"Nach dem Essen trinke ich einen Kaffee.", answer:"Después de comer tomo un café|Después de comer bebo un café|Después de comer me tomo un café|Tomo un café después de comer|Bebo un café después de comer|Después de la comida tomo un café|Después de comer, yo tomo un café", explain:"después de + Infinitiv: después de comer."},
    {type:"translate", q:"Ich trinke keinen Tee, sondern Kaffee.", answer:"No bebo té, sino café|No tomo té, sino café|Yo no bebo té, sino café|Yo no tomo té, sino café", explain:"Korrektur nach Verneinung: sino."},
  ],
},
{
  id: "a2_posesivos_tonicos",
  name: "Posesivos tónicos y formas cortas",
  de: "Betonte Possessiva, Kurzformen und lo + Adjektiv",
  desc: "es mío, un amigo mío, el mío · buen, gran, primer · lo bueno",
  area: "sustantivo-adjetivo",
  article: `
<h3>Wofür brauchst du das?</h3>
<p>Du kennst <span class="es">mi, tu, su</span> vor dem Substantiv. Für «Das ist <b>meins</b>», «ein Freund <b>von mir</b>» oder «<b>meiner</b> ist größer» brauchst du die <b>betonten</b> Formen. Dazu lernst du hier zwei kleine Besonderheiten: Adjektive, die vor dem Substantiv kürzer werden, und <span class="es">lo</span> + Adjektiv.</p>
<h3>Betonte Possessiva</h3>
<table>
<thead><tr><th>Besitzer</th><th>maskulin</th><th>feminin</th></tr></thead>
<tbody>
<tr><td>yo</td><td><span class="es">mío, míos</span></td><td><span class="es">mía, mías</span></td></tr>
<tr><td>tú</td><td><span class="es">tuyo, tuyos</span></td><td><span class="es">tuya, tuyas</span></td></tr>
<tr><td>él, ella, usted</td><td><span class="es">suyo, suyos</span></td><td><span class="es">suya, suyas</span></td></tr>
<tr><td>nosotros</td><td><span class="es">nuestro, nuestros</span></td><td><span class="es">nuestra, nuestras</span></td></tr>
<tr><td>vosotros</td><td><span class="es">vuestro, vuestros</span></td><td><span class="es">vuestra, vuestras</span></td></tr>
<tr><td>ellos, ellas, ustedes</td><td><span class="es">suyo, suyos</span></td><td><span class="es">suya, suyas</span></td></tr>
</tbody>
</table>
<p>Die Form richtet sich nach der <b>Sache</b>, nicht nach dem Besitzer: <span class="es">La bici es <b>mía</b></span> sagt auch ein Mann.</p>
<ul>
<li>Nach <span class="es">ser</span>: <span class="es">Este libro es <b>mío</b>.</span> — Dieses Buch gehört mir.</li>
<li>Nach dem Substantiv: <span class="es">un amigo <b>mío</b></span> — ein Freund von mir.</li>
<li>Mit Artikel statt Substantiv: <span class="es">Mi coche es viejo. <b>El tuyo</b> es nuevo.</span> — Deiner ist neu.</li>
</ul>
<h3>Kurzformen vor dem Substantiv</h3>
<p>Einige Adjektive verlieren vor einem <b>maskulinen Substantiv im Singular</b> das -o:</p>
<table>
<thead><tr><th>Vollform</th><th>Kurzform</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><span class="es">bueno</span></td><td><b>buen</b></td><td><span class="es">un buen día</span></td></tr>
<tr><td><span class="es">malo</span></td><td><b>mal</b></td><td><span class="es">mal tiempo</span></td></tr>
<tr><td><span class="es">primero, tercero</span></td><td><b>primer, tercer</b></td><td><span class="es">el primer piso</span></td></tr>
<tr><td><span class="es">alguno, ninguno</span></td><td><b>algún, ningún</b></td><td><span class="es">ningún problema</span></td></tr>
</tbody>
</table>
<p>Vor femininen Wörtern und nach dem Substantiv bleibt die Vollform: <span class="es">una buena idea, la primera vez, un día bueno</span>.</p>
<p><span class="es">grande</span> wird vor <b>jedem</b> Substantiv im Singular zu <b>gran</b> und bedeutet dann «großartig»: <span class="es">un gran hombre, una gran ciudad</span>.</p>
<h3>lo + Adjektiv</h3>
<p>Mit dem neutralen <b>lo</b> machst du aus einem Adjektiv eine Idee: <span class="es">lo bueno</span> (das Gute), <span class="es">lo malo</span> (das Schlechte), <span class="es">lo importante</span> (das Wichtige), <span class="es">lo mejor</span> (das Beste).</p>
<div class="ex"><b>Lo mejor</b> del viaje fue la comida. — Das Beste an der Reise war das Essen.</div>
<div class="de"><b>Anders als im Deutschen:</b> «ein Freund von mir» ist nicht <span class="es">un amigo de mí</span>, sondern <span class="es">un amigo <b>mío</b></span>. Bei «Das ist meins» steht nach ser kein Artikel: <span class="es">Es mío</span>. Und «das Gute» ist nicht <span class="es">el bueno</span> (das wäre «der Gute», eine Person), sondern <span class="es"><b>lo</b> bueno</span>.</div>
<h3>Stolperfallen</h3>
<ul>
<li>Auf <span class="es">¿De quién es?</span> (Wem gehört das?) antwortest du mit <span class="es">Es mío</span> oder <span class="es">Es de Ana</span>.</li>
<li><span class="es">algún</span> und <span class="es">ningún</span> bekommen in der Kurzform einen Akzent.</li>
</ul>
<div class="tip"><b>Tipp:</b> <span class="es">suyo</span> kann «seins, ihres, Ihres» bedeuten. Ist das unklar, sag einfach <span class="es">de él, de ella, de usted</span>: <span class="es">El coche es de ella.</span></div>
`,
  items: [
    {type:"mc", q:"—¿De quién es este paraguas? —Es ___.", choices:["mi","mío","el mi"], correct:1, explain:"Nach ser steht die betonte Form ohne Substantiv: es mío. mi braucht immer ein Substantiv dahinter."},
    {type:"mc", q:"Hoy hace muy ___ tiempo, no salgo.", choices:["mal","malo","mala"], correct:0, explain:"Vor einem maskulinen Substantiv im Singular wird malo zu mal: mal tiempo."},
    {type:"mc", q:"Vivo en el ___ piso.", choices:["tercero","tercer","tercera"], correct:1, explain:"tercero verliert vor einem maskulinen Substantiv im Singular das -o: el tercer piso."},
    {type:"mc", q:"Ayer vino un amigo ___ de Alemania.", choices:["mío","mi","de mí"], correct:0, explain:"«ein Freund von mir» = un amigo mío. Die betonte Form steht nach dem Substantiv."},
    {type:"mc", q:"Mi coche es muy viejo. ¿Cómo es ___?", choices:["el tuyo","tuyo","el tu"], correct:0, explain:"Statt «tu coche» sagst du el tuyo: Artikel + betonte Form ersetzen das Substantiv."},
    {type:"mc", q:"___ importante es estar sano.", choices:["El","Lo","La"], correct:1, explain:"«das Wichtige» ist eine Idee, keine Person oder Sache: neutrales lo + Adjektiv."},
    {type:"mc", q:"Es la ___ vez que visito Sevilla.", choices:["primer","primera","primero"], correct:1, explain:"vez ist feminin. Die Kurzform primer gibt es nur vor maskulinen Substantiven."},
    {type:"bucket", q:"Kurzform oder Vollform? Setze das Wort in Klammern im Kopf ein.", buckets:["Kurzform","Vollform"], entries:[["un ___ día (bueno)",0],["una ___ idea (bueno)",1],["el ___ piso (primero)",0],["la ___ semana (primero)",1],["Este vino es muy ___. (bueno)",1],["No tengo ___ problema. (ninguno)",0]], explain:"Die Kurzform steht nur direkt vor einem maskulinen Substantiv im Singular: buen día, primer piso, ningún problema. Sonst bleibt die Vollform: buena idea, primera semana, es bueno."},
    {type:"pairs", q:"Ersetze das Substantiv: Was passt zusammen?", pairs:[["mi libro","el mío"],["tus llaves","las tuyas"],["nuestra casa","la nuestra"],["su coche","el suyo"],["vuestros hijos","los vuestros"]], explain:"Artikel und betonte Form richten sich nach dem Substantiv, das sie ersetzen: las llaves → las tuyas."},
    {type:"fill", q:"Estas llaves son de Ana y Luis: son ___.", answer:"suyas", explain:"Besitzer: sie (3. Person) → suyo. Die Form richtet sich nach las llaves: suyas."},
    {type:"fill", q:"Pablo, mi bici está rota. ¿Me prestas la ___?", answer:"tuya", explain:"Du sprichst Pablo mit tú an, und la bici ist feminin: la tuya."},
    {type:"fill", q:"Picasso fue un ___ pintor. (grande)", answer:"gran", explain:"grande wird vor einem Substantiv im Singular zu gran und bedeutet «großartig»."},
    {type:"fill", q:"¿Tienes ___ libro en español para mí? (alguno)", answer:"algún", explain:"alguno verliert vor einem maskulinen Substantiv im Singular das -o und bekommt einen Akzent: algún."},
    {type:"fill", q:"___ mejor de este hotel es el desayuno.", answer:"Lo", explain:"«das Beste» = lo mejor. Neutrales lo + Adjektiv."},
    {type:"fill", q:"Marzo es el ___ mes del año. (tercero)", answer:"tercer", explain:"Vor dem maskulinen Substantiv mes: Kurzform tercer."},
    {type:"cloze", q:"—¿Este móvil es {1}, Marta?\n—No, no es {2}. El {3} es negro.", answer:["tuyo","mío","mío"], explain:"Die Frage geht an Marta (tú): tuyo. Sie antwortet über sich: mío. Mit Artikel ersetzt el mío das Substantiv."},
    {type:"cloze", q:"Hoy es un {1} día: es mi {2} día de vacaciones y hace muy {3} tiempo. (bueno, primero, bueno)", answer:["buen","primer","buen"], explain:"día und tiempo sind maskulin Singular. Direkt davor stehen die Kurzformen buen und primer."},
    {type:"cloze", q:"{1} bueno de mi barrio es que es tranquilo. {2} malo es que no hay {3} supermercado. (ninguno)", answer:["Lo","Lo","ningún"], explain:"lo bueno / lo malo = das Gute / das Schlechte. ninguno wird vor supermercado zu ningún."},
    {type:"sort", q:"Ein Freund von mir wohnt in Valencia.", words:["Un","amigo","mío","vive","en","Valencia"], answer:"Un amigo mío vive en Valencia", explain:"Die betonte Form steht direkt hinter dem Substantiv: un amigo mío."},
    {type:"sort", q:"Das Beste an der Reise war das Essen.", words:["Lo","mejor","del","viaje","fue","la comida"], answer:"Lo mejor del viaje fue la comida|La comida fue lo mejor del viaje", explain:"lo mejor de … = das Beste an …"},
    {type:"error", q:"Ayer vi a una amiga mi en el mercado.", bad:"mi", answer:"mía", explain:"Nach dem Substantiv steht die betonte Form, angepasst an amiga: una amiga mía."},
    {type:"error", q:"Es un bueno restaurante, pero es caro.", bad:"bueno", answer:"buen", explain:"Vor einem maskulinen Substantiv im Singular wird bueno zu buen."},
    {type:"error", q:"El importante es participar.", bad:"El", answer:"Lo", explain:"«das Wichtige» ist eine Idee: neutrales lo. el importante wäre «der Wichtige»."},
    {type:"error", q:"Hoy es el primero día del curso.", bad:"primero", answer:"primer", explain:"Vor día (maskulin Singular) steht die Kurzform primer."},
    {type:"transform", instr:"Ersetze das zweite «casa» durch ein Possessivpronomen mit Artikel.", q:"Mi casa es pequeña, pero tu casa es grande.", answer:"Mi casa es pequeña, pero la tuya es grande", explain:"tu casa → la tuya. Der Artikel und die Endung richten sich nach casa (feminin)."},
    {type:"transform", instr:"Stelle das Adjektiv vor das Substantiv.", q:"Es un chico bueno.", answer:"Es un buen chico", explain:"Vor dem maskulinen Substantiv im Singular wird bueno zu buen."},
    {type:"transform", instr:"Sag dasselbe mit ser + betontem Possessivum. Beginne mit Estos zapatos.", q:"Estos son mis zapatos.", answer:"Estos zapatos son míos", explain:"Nach ser steht die betonte Form ohne Artikel. zapatos ist maskulin Plural: míos."},
    {type:"translate", q:"Dieses Buch ist meins.", answer:"Este libro es mío|Ese libro es mío", explain:"Nach ser steht die betonte Form ohne Artikel: es mío."},
    {type:"translate", q:"Eine Freundin von mir wohnt in Madrid.", answer:"Una amiga mía vive en Madrid", explain:"«von mir» = betonte Form nach dem Substantiv: una amiga mía. Nicht «de mí»."},
    {type:"translate", q:"Das Wichtige ist die Gesundheit.", hint:"Gesundheit = la salud", answer:"Lo importante es la salud", explain:"«das Wichtige» = lo importante (neutrales lo + Adjektiv)."},
  ],
},
]);
