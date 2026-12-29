/* C2 — bisherige Themen (noch nicht überarbeitet, legacy:true). */
AK.add('C2', [
{
  id: "C2_perifrasis_adv", legacy: true,
  name: "Perífrasis verbales avanzadas",
  de: "Fortgeschrittene Verbumschreibungen",
  desc: "llevar/dejar de/volver a/ponerse a/echarse a...",
  area: "verbo",
  article: `
<h3>Fortgeschrittene Verbalperiphrasen</h3>
<p>Feine Aspekt- und Modalnuancen über das Grundrepertoire hinaus.</p>
<table>
<thead><tr><th>Periphrase</th><th>Nuance</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>llevar + gerundio</td><td>Dauer bis jetzt</td><td>Llevo años estudiando.</td></tr>
<tr><td>venir + gerundio</td><td>allmähliche Entwicklung</td><td>Vengo notando cambios.</td></tr>
<tr><td>andar + gerundio</td><td>wiederholt/zerstreut</td><td>Anda diciendo tonterías.</td></tr>
<tr><td>acabar + gerundio</td><td>schließlich enden mit</td><td>Acabó aceptando.</td></tr>
<tr><td>dejar de + inf.</td><td>aufhören</td><td>Dejé de fumar.</td></tr>
<tr><td>llegar a + inf.</td><td>es so weit bringen</td><td>Llegó a ser director.</td></tr>
<tr><td>ponerse a + inf.</td><td>plötzlich beginnen</td><td>Se puso a llorar.</td></tr>
<tr><td>estar por + inf.</td><td>kurz davor / geneigt</td><td>Estoy por irme.</td></tr>
</tbody>
</table>
<div class="ex"><i>Llevo media hora esperando y acabé yéndome.</i></div>
`,
  items: [
    {"type":"mc","q":"\"___ tres años viviendo en Barcelona.\"","choices":["Sigo","Llevo","Acabo de","Vuelvo a"],"correct":1,"explain":"llevar+gerundio = seit X Zeit tun."},
    {"type":"fill","q":"\"Después de tanto intentarlo, ___ (dejar) de intentarlo.\"","answer":"dejó de","explain":"dejar de+infinitivo = aufhören."},
    {"type":"sort","words":["a reír","se echó","de repente"],"answer":"se echó a reír de repente","explain":"echarse a+inf. = spontan anfangen(bei Emotion)."},
    {"type":"mc","q":"\"¿Todavía ___ esperando?\"","choices":["llevas","sigues","vuelves a","acabas de"],"correct":1,"explain":"seguir+gerundio = noch weiter machen."},
    {"type":"fill","q":"\"___ a leer ese libro que dejé.\" (wieder lesen)","answer":"Vuelvo a","explain":"volver a+infinitivo = wieder tun."},
    {"type":"mc","q":"\"___ llegar cuando me llamaste.\"","choices":["Seguía","Llevaba","Acababa de","Volvía a"],"correct":2,"explain":"acabar de+inf. = gerade erst getan haben."},
    {"type":"translate","q":"Er hörte endlich auf zu rauchen.","answer":"Por fin dejó de fumar","hint":"dejar de = aufhören","explain":"dejar de fumar."},
    {"type":"fill","q":"\"Al final ___ (acabar) por admitir que tenía razón.\"","answer":"acabó","explain":"acabar por+infinitivo."},
    {"type":"mc","q":"Welche Umschreibung bedeutet \"plötzlich anfangen(bei Emotion)\"?","choices":["volver a+inf.","llevar+gerundio","echarse a+inf.","acabar de+inf."],"correct":2,"explain":"echarse a+inf.: Se echó a llorar."},
    {"type":"sort","words":["se puso","sin motivo","a llorar"],"answer":"se puso a llorar sin motivo","explain":"ponerse a+inf. = absichtlich anfangen."}
  ],
},
{
  id: "C2_modalidad", legacy: true,
  name: "Modalidad epistémica y deóntica",
  de: "Modalität – Vermutung vs. Pflicht",
  desc: "deber de(Vermutung) ≠ deber(Pflicht) — soler/haber de",
  area: "modo",
  article: `
<h3>Modalität & Nuancen</h3>
<p>Sprecherhaltung — Wahrscheinlichkeit, Vermutung, Abschwächung — fein ausgedrückt.</p>
<h3>Vermutungsstufen</h3>
<table>
<thead><tr><th>Mittel</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Futuro</td><td>Vermutung Gegenwart</td><td>Serán las cinco.</td></tr>
<tr><td>Condicional</td><td>Vermutung Vergangenheit</td><td>Serían las cinco.</td></tr>
<tr><td>deber de + inf.</td><td>Schlussfolgerung</td><td>Debe de estar enfermo.</td></tr>
<tr><td>poder + inf.</td><td>Möglichkeit</td><td>Puede estar en casa.</td></tr>
</tbody>
</table>
<div class="tip"><b>Fein, aber wichtig:</b> <span class="es">deber + inf.</span> = Pflicht (debes ir), <span class="es">deber de + inf.</span> = Vermutung (debe de ser tarde).</div>
<h3>Abschwächung (Hedging)</h3>
<p><span class="es">Quizá(s)/tal vez + Subjuntivo</span>, <span class="es">a lo mejor + Indikativ</span>, <span class="es">no sé si…</span>, Condicional zur Höflichkeit.</p>
`,
  items: [
    {"type":"mc","q":"\"___ de ser tarde — oigo la cama.\" (Vermutung)","choices":["Debe","Debe de","Tiene que","Ha de"],"correct":1,"explain":"deber de + Infinitiv = Vermutung/Schätzung. deber (ohne de) = Verpflichtung."},
    {"type":"fill","q":"\"___ llamarla — es tu obligación.\" (Pflicht)","answer":"Debes","explain":"deber + Infinitiv = Verpflichtung. deber DE = Vermutung."},
    {"type":"translate","q":"Er pflegt spät anzukommen.","answer":"Suele llegar tarde","hint":"soler + Infinitiv für Gewohnheit","explain":"soler + Infinitiv = gewöhnlich/pflegen zu. Nur Presente und Imperfecto gebräuchlich."},
    {"type":"sort","words":["he","de","algo","decirte","importante"],"answer":"He de decirte algo importante","explain":"haber de + Infinitiv = formelle/literarische Verpflichtung. Selten, aber C2-Register."},
    {"type":"mc","q":"Welcher Satz drückt eine Vermutung aus?","choices":["Debes descansar más","Debe de estar cansado","Tienes que llamarla","Has de venir"],"correct":1,"explain":"debe DE estar = er ist vermutlich müde. Alle anderen = Verpflichtung."},
    {"type":"fill","q":"\"Antes ___ (soler) levantarme temprano, pero ya no.\"","answer":"solía","explain":"solía + Infinitiv = früher pflegte ich zu. Imperfecto von soler."},
    {"type":"translate","q":"Du musst unbedingt zum Arzt.","answer":"Tienes que ir al médico","hint":"tener que = starke Notwendigkeit","explain":"tener que + Infinitiv = starke persönliche Notwendigkeit/Müssen."},
    {"type":"mc","q":"\"No ___ entrar aquí.\" (Verbot/Möglichkeit)","choices":["debes de","puedes","sueles","has de"],"correct":1,"explain":"no poder = nicht dürfen/können. no poder entrar = du kannst/darfst nicht eintreten."},
    {"type":"sort","words":["debe","de","tener","razón","ella"],"answer":"Ella debe de tener razón","explain":"deber de + Infinitiv = sie hat vermutlich Recht (Schlussfolgerung)."},
    {"type":"translate","q":"Man muss die Regeln einhalten.","answer":"Hay que respetar las normas","hint":"hay que = unpersönliches Müssen","explain":"hay que + Infinitiv = man muss (unpersönlich). Ohne Subjekt."}
  ],
},
{
  id: "C2_conectores", legacy: true,
  name: "Conectores del discurso",
  de: "Diskurskonnektoren – formelles Register",
  desc: "no obstante / dado que / asimismo / por consiguiente...",
  area: "conectores",
  article: `
<h3>Diskursmarker & Konnektoren</h3>
<p>Sie strukturieren Texte und signalisieren Beziehungen zwischen Ideen — Schlüssel zu gehobenem Stil.</p>
<table>
<thead><tr><th>Funktion</th><th>Konnektoren</th></tr></thead>
<tbody>
<tr><td>Hinzufügen</td><td>además, asimismo, es más, por otra parte</td></tr>
<tr><td>Gegensatz</td><td>sin embargo, no obstante, en cambio, ahora bien</td></tr>
<tr><td>Ursache</td><td>debido a, ya que, puesto que, dado que</td></tr>
<tr><td>Folge</td><td>por lo tanto, por consiguiente, así que, de ahí que (+Subj.)</td></tr>
<tr><td>Beispiel</td><td>por ejemplo, en concreto, a saber</td></tr>
<tr><td>Schluss</td><td>en definitiva, en resumen, por último</td></tr>
</tbody>
</table>
<div class="ex"><i>El plan es ambicioso; <b>no obstante</b>, es viable. <b>Por consiguiente</b>, lo aprobaremos.</i></div>
<div class="tip"><b>de ahí que</b> und <b>de modo que</b> (Absicht) ziehen den <b>Subjuntivo</b> nach sich: <span class="es">de ahí que sea difícil.</span></div>
`,
  items: [
    {"type":"mc","q":"Welcher Konnektor drückt Gegensatz aus?","choices":["asimismo","no obstante","dado que","por tanto"],"correct":1,"explain":"no obstante = dennoch/nichtsdestotrotz(adversativ)."},
    {"type":"fill","q":"\"___ que no pudo asistir, le enviamos el acta.\"","answer":"Dado","explain":"Dado que = kausal."},
    {"type":"mc","q":"\"___, cabe destacar la importancia del tema.\"","choices":["No obstante","Dado que","Asimismo","Por consiguiente"],"correct":2,"explain":"asimismo = außerdem, desgleichen(additiv, formell)."},
    {"type":"translate","q":"Da sie nicht kam, begannen wir ohne sie.","answer":"Dado que no vino, empezamos sin ella","hint":"dado que = da","explain":"Dado que = kausal."},
    {"type":"fill","q":"\"El proyecto fue costoso; ___, los resultados fueron excelentes.\"","answer":"no obstante","explain":"no obstante = nichtsdestotrotz."},
    {"type":"mc","q":"Welcher Konnektor leitet eine Konsequenz ein?","choices":["sin embargo","a pesar de ello","por consiguiente","si bien"],"correct":2,"explain":"por consiguiente = folglich(konsekutiv)."},
    {"type":"fill","q":"\"___ sus méritos, no fue seleccionado.\"","answer":"A pesar de","explain":"a pesar de = trotz(+N/inf.)."},
    {"type":"mc","q":"\"___ parezca difícil, es posible lograrlo.\"","choices":["Si bien","Dado que","Por tanto","Asimismo"],"correct":0,"explain":"si bien = auch wenn/obwohl(konzessiv)."},
    {"type":"sort","words":["llegó tarde","con todo","trabajó","eficientemente"],"answer":"llegó tarde con todo trabajó eficientemente","explain":"con todo = dennoch/trotzdem(adversativ)."},
    {"type":"translate","q":"Folglich müssen wir die Strategie überdenken.","answer":"Por consiguiente, debemos reconsiderar la estrategia","hint":"por consiguiente = folglich","explain":"por consiguiente = konsekutiv, formell."}
  ],
},
{
  id: "C2_subj_complejo", legacy: true,
  name: "Subjuntivo en construcciones complejas",
  de: "Konjunktiv in komplexen Strukturen",
  desc: "de ahí que / quizás / no es que / como si — Register",
  area: "modo",
  article: `
<h3>Subjuntivo in komplexen Strukturen</h3>
<p>Über die Standardauslöser hinaus erscheint der Subjuntivo in festen und stilistischen Mustern.</p>
<h3>Reduplikative Konzessivformeln</h3>
<div class="ex"><i>Sea como sea (wie auch immer) · pase lo que pase (was auch passiert) · digan lo que digan (was sie auch sagen)</i></div>
<h3>Relativsätze mit unbestimmtem Bezug</h3>
<p>Wenn der Bezug nicht existiert oder unbekannt ist → Subjuntivo:</p>
<div class="ex"><i>Busco a alguien que <b>hable</b> ruso. (unbekannt) vs. Conozco a alguien que <b>habla</b> ruso. (bekannt)</i></div>
<h3>Weitere Muster</h3>
<ul>
<li><b>por + Adjektiv/Adverb + que:</b> <span class="es">por difícil que sea</span></li>
<li><b>el hecho de que:</b> <span class="es">El hecho de que lo sepas…</span></li>
<li><b>como si + Subj. Imperfecto:</b> <span class="es">Habla como si fuera experto.</span></li>
</ul>
`,
  items: [
    {"type":"mc","q":"\"De ahí ___ tan importante estudiar.\"","choices":["que es","que sea","que será","que era"],"correct":1,"explain":"de ahí que + immer Subjuntivo: de ahí que sea. Konsekutiv mit Subjuntivo."},
    {"type":"fill","q":"\"___ (quizás) venga mañana.\" (mehr Unsicherheit)","answer":"Quizás","explain":"quizás/tal vez + Subjuntivo = vielleicht (mehr Zweifel). + Indicativo = weniger Zweifel."},
    {"type":"translate","q":"Es ist nicht so, dass ich nicht helfen will.","answer":"No es que no quiera ayudar","hint":"no es que + Subjuntivo","explain":"no es que + Subjuntivo = verneinende Richtigstellung. Nicht weil... sondern..."},
    {"type":"sort","words":["como","si","supiera","todo","habla"],"answer":"Habla como si supiera todo","explain":"como si + Subjuntivo Imperfecto = als ob (immer Subjuntivo, immer Imperfecto/Pluscuamperfecto)."},
    {"type":"mc","q":"\"No llegó tarde ___ no quisiera venir, sino porque perdió el tren.\"","choices":["porque","no porque","de ahí que","aunque"],"correct":1,"explain":"no porque + Subjuntivo = Verneinung eines Grundes: nicht etwa weil er nicht wollte. Subjuntivo steht, weil der Grund als nicht-faktisch hingestellt wird."},
    {"type":"fill","q":"\"___ (tal vez) tengan razón, pero hay que comprobarlo.\"","answer":"Tal vez","explain":"tal vez + Subjuntivo = mehr Unsicherheit. tal vez + Indicativo = mehr Gewissheit."},
    {"type":"translate","q":"Daher ist es notwendig, sofort zu handeln.","answer":"De ahí que sea necesario actuar de inmediato","hint":"de ahí que + Subjuntivo","explain":"de ahí que = daher/deshalb. Immer Subjuntivo."},
    {"type":"mc","q":"\"Actuaba ___ supiera la solución.\" (als ob)","choices":["como si","de ahí que","quizás","no es que"],"correct":0,"explain":"como si + Subjuntivo Imperfecto/Pluscuamperfecto = als ob. Immer Subjuntivo."},
    {"type":"sort","words":["no","que","es","cansada","esté","solo"],"answer":"No es que esté cansada solo","explain":"no es que + Subjuntivo = richtigstellende Verneinung."},
    {"type":"translate","q":"Vielleicht hat er recht.","answer":"Quizás tenga razón","hint":"quizás + Subjuntivo für Ungewissheit","explain":"quizás + Subjuntivo = Ungewissheit. quizás tiene razón = mehr Gewissheit."}
  ],
},
{
  id: "C2_registro", legacy: true,
  name: "Registro y léxico avanzado",
  de: "Sprachregister & fortgeschrittener Wortschatz",
  desc: "Kollokationen, Idiome, formell vs. informell",
  area: "lexico",
  article: `
<h3>Register: formell vs. informell</h3>
<p>Auf C2-Niveau passt man Wortwahl, Grammatik und Anrede bewusst an die Situation an.</p>
<h3>Anrede</h3>
<ul>
<li>informell: <b>tú/vosotros</b>, Umgangssprache, Verkürzungen</li>
<li>formell: <b>usted/ustedes</b>, vollständige Sätze, höfliches Condicional</li>
</ul>
<h3>Lexikalische Unterschiede</h3>
<table>
<thead><tr><th>informell</th><th>formell/gehoben</th></tr></thead>
<tbody>
<tr><td>pero</td><td>no obstante / sin embargo</td></tr>
<tr><td>así que</td><td>por consiguiente</td></tr>
<tr><td>un montón de</td><td>una gran cantidad de</td></tr>
<tr><td>pillar</td><td>comprender / captar</td></tr>
</tbody>
</table>
<div class="tip"><b>Höflichkeit:</b> Condicional & Imperfecto de cortesía mildern: <span class="es">¿Podría ayudarle? / Quería pedirle un favor.</span></div>
<h3>Schriftlich vs. mündlich</h3>
<p>Schriftlich: Passiv, Nominalstil, komplexe Konnektoren. Mündlich: muletillas (<span class="es">o sea, bueno, pues</span>), Ellipsen, kürzere Sätze.</p>
`,
  items: [
    {"type":"mc","q":"Welcher Ausdruck bedeutet \"man muss betonen\"?","choices":["hay que subrayar","cabe destacar","se puede notar","es necesario ver"],"correct":1,"explain":"cabe destacar = es ist angebracht zu betonen (formell). Typischer akademischer Konnektor."},
    {"type":"fill","q":"\"___ hincapié en la importancia del diálogo.\"","answer":"Hizo","explain":"hacer hincapié en = Nachdruck legen auf / betonen. Kollokation."},
    {"type":"translate","q":"Das Projekt wurde erfolgreich durchgeführt.","answer":"El proyecto se llevó a cabo con éxito","hint":"llevar a cabo = durchführen","explain":"llevar a cabo = durchführen/ausführen. Formelle Kollokation."},
    {"type":"sort","words":["cuenta","hay","tener","que","en","los","riesgos"],"answer":"Hay que tener en cuenta los riesgos","explain":"tener en cuenta = berücksichtigen/beachten. Sehr häufige formelle Kollokation."},
    {"type":"mc","q":"\"___ decir que el proyecto fue un fracaso.\" (Es erübrigt sich)","choices":["Cabe","Huelga","Hay que","Se puede"],"correct":1,"explain":"huelga decir = es erübrigt sich zu sagen / selbstverständlich. Sehr formell."},
    {"type":"fill","q":"\"En ___ de lo acordado, procederemos mañana.\"","answer":"virtud","explain":"en virtud de = aufgrund von / kraft. Formelles juristisch-administratives Register."},
    {"type":"translate","q":"Es sei darauf hingewiesen, dass die Ergebnisse positiv sind.","answer":"Cabe señalar que los resultados son positivos","hint":"cabe señalar = es sei darauf hingewiesen","explain":"cabe señalar = formeller Einleitungsausdruck. Wörtlich: es passt/gebührt darauf hinzuweisen."},
    {"type":"mc","q":"Welche Kollokation bedeutet \"ans Licht bringen / aufzeigen\"?","choices":["llevar a cabo","poner de manifiesto","tener en cuenta","dar en el clavo"],"correct":1,"explain":"poner de manifiesto = aufzeigen/deutlich machen. dar en el clavo = den Nagel auf den Kopf treffen."},
    {"type":"sort","words":["sacar","a","quiero","este","colación","tema"],"answer":"Quiero sacar a colación este tema","explain":"sacar a colación = zur Sprache bringen. Formelle Redewendung."},
    {"type":"translate","q":"Sie ist über die Situation informiert.","answer":"Está al tanto de la situación","hint":"estar al tanto de = informiert sein über","explain":"estar al tanto de = auf dem Laufenden sein / informiert sein. Idiom."}
  ],
},
{
  id: "C2_nominalizacion", legacy: true,
  name: "Nominalización",
  de: "Nominalisierung – el hecho de que / la llegada",
  desc: "Verben als Nomen — formeller Stil",
  area: "sintaxis",
  article: `
<h3>Nominalisierung</h3>
<p>Verbale oder adjektivische Inhalte werden in <b>Substantive</b> umgewandelt — typisch für formellen, dichten Stil (Verwaltung, Wissenschaft, Presse).</p>
<h3>Typische Bildungen</h3>
<table>
<thead><tr><th>Verb/Adjektiv</th><th>Nomen</th></tr></thead>
<tbody>
<tr><td>construir</td><td>la construcción</td></tr>
<tr><td>llegar</td><td>la llegada</td></tr>
<tr><td>desarrollar</td><td>el desarrollo</td></tr>
<tr><td>posible</td><td>la posibilidad</td></tr>
<tr><td>profundo</td><td>la profundidad</td></tr>
</tbody>
</table>
<h3>Effekt im Satz</h3>
<div class="ex"><i>Verbal: <i>Cuando llegó el presidente, todos aplaudieron.</i><br>Nominal: <b>La llegada del presidente</b> provocó aplausos.</i></div>
<div class="tip"><b>Stil:</b> Nominalstil wirkt distanziert und verdichtet — sparsam einsetzen, sonst schwerfällig.</div>
<h3>Substantivierter Infinitiv & lo</h3>
<p><span class="es">el deber, el saber</span>; mit <b>lo</b> + Adjektiv: <span class="es">lo importante, lo difícil de la tarea</span>.</p>
`,
  items: [
    {"type":"mc","q":"Welche Nominalisierung ist korrekt?","choices":["el llegar tarde es malo","el llegando tarde es malo","lo llegar tarde es malo","llegando tarde es malo"],"correct":0,"explain":"Infinitiv als Subjekt-Nomen: el+Infinitiv. el llegar tarde = das Zu-spät-Kommen."},
    {"type":"fill","q":"Nominalisiere: \"crecer\" → \"el ___ de la población\"","answer":"crecimiento","explain":"Suffixe: -miento(crecer→crecimiento), -ción(llegar→llegada), -ura(abrir→apertura)."},
    {"type":"translate","q":"Der Umstand, dass er nicht kam, besorgt mich.","answer":"El hecho de que no haya venido me preocupa","hint":"el hecho de que + Subjuntivo","explain":"el hecho de que + Subjuntivo = formelle Nominalisierung."},
    {"type":"sort","words":["lo","es","participar","esencial"],"answer":"Lo esencial es participar","explain":"lo+Adjektiv = das Wesentliche – neutrale Nominalisierung."},
    {"type":"mc","q":"\"___ de la empresa fue anunciada ayer.\" (Ankunft)","choices":["El llegar","La llegada","Lo llegado","Llegando"],"correct":1,"explain":"llegar → la llegada (Suffix -ada)."},
    {"type":"fill","q":"Formell: \"abrieron el mercado\" → \"la ___ del mercado\"","answer":"apertura","explain":"abrir → la apertura. Unregelmäßig: abrir/apertura, cubrir/cobertura."},
    {"type":"translate","q":"Das Altern der Bevölkerung ist eine Herausforderung.","answer":"El envejecimiento de la población es un reto social","hint":"envejecer → envejecimiento","explain":"envejecer → el envejecimiento (-miento für Prozesse)."},
    {"type":"mc","q":"Welcher Satz ist am formellsten?","choices":["Es importante aprender idiomas","Aprender idiomas es importante","El aprendizaje de idiomas resulta fundamental","Hay que aprender idiomas"],"correct":2,"explain":"el aprendizaje = Nominalisierung. resulta fundamental = formeller als es importante."},
    {"type":"sort","words":["la","fue","muy","negociación","compleja"],"answer":"La negociación fue muy compleja","explain":"negociar → la negociación (-ción Suffix)."},
    {"type":"translate","q":"Die Tatsache, dass die Preise steigen, kann man nicht ignorieren.","answer":"El hecho de que los precios suban no se puede ignorar","hint":"el hecho de que + Subjuntivo (suban)","explain":"el hecho de que + Subjuntivo als formelles Satzsubjekt."}
  ],
},
{
  id: "C2_inversion_sintactica", legacy: true,
  name: "Inversión sintáctica y topicalización",
  de: "Syntaktische Inversion & Topikalisierung",
  desc: "Satzstellung für Betonung und literarischen Stil",
  area: "sintaxis",
  article: `
<h3>Inversion & markierte Wortstellung</h3>
<p>Die spanische Wortstellung ist flexibel. Abweichungen von Subjekt–Verb–Objekt setzen <b>Betonungen</b> und stilistische Akzente.</p>
<h3>Voranstellung zur Hervorhebung</h3>
<div class="ex"><i>Neutral: <i>No entiendo eso.</i> → Markiert: <b>Eso</b> no lo entiendo.</i></div>
<p>Wird ein Objekt vorangestellt, steht oft ein <b>resümierendes Pronomen</b>: <span class="es">A María la vi ayer.</span></p>
<h3>Subjekt nach dem Verb</h3>
<ul>
<li>Nach Adverbien/Ergänzungen: <span class="es">Aquí vive Juan. Llegó el momento.</span></li>
<li>In Fragesätzen: <span class="es">¿Qué dijo tu hermano?</span></li>
<li>Nach Redewiedergabe: <span class="es">—No sé —dijo ella.</span></li>
</ul>
<h3>Emphase mit ser</h3>
<p>Spaltsätze heben Elemente hervor: <span class="es">Fue ayer cuando lo supe. Es a ti a quien busco.</span></p>
<div class="tip"><b>Stil:</b> Markierte Stellung ist ausdrucksstark, aber bewusst dosieren — Standard bleibt SVO.</div>
`,
  items: [
    {"type":"mc","q":"Welcher Satz zeigt literarische Inversion?","choices":["El presidente habló","Habló el presidente","El presidente ha hablado","Ha hablado el presidente"],"correct":1,"explain":"Habló el presidente = Verb vor Subjekt – literarische/journalistische Inversion."},
    {"type":"fill","q":"Topikalisierung: \"No conozco a ese hombre.\" → \"___ no lo conozco.\"","answer":"A ese hombre","explain":"Linke Dislokatierung: Thema vorne + Pronomen (lo) zur Wiederaufnahme."},
    {"type":"translate","q":"Übersetze mit Topikalisierung: \"Dieses Buch habe ich schon gelesen.\"","answer":"Este libro ya lo he leído","hint":"Objekt vorne + Pronomen lo","explain":"Topikalisierung: este libro nach vorne, lo als Pronomen zur Wiederaufnahme."},
    {"type":"sort","words":["la","dijo","ministra","necesario","que","era","actuar"],"answer":"Dijo la ministra que era necesario actuar","explain":"Verb vor Subjekt in Zitatkonstruktionen – Standard in Journalismus und Literatur."},
    {"type":"mc","q":"\"___ ella lo que le esperaba.\" – Literarische Inversion","choices":["Poco sabía","Sabía poco","Poco sabe","Poco ha sabido"],"correct":0,"explain":"Poco sabía ella = stilistische Inversion. Dramatischer Effekt in der Literatur."},
    {"type":"fill","q":"Rechtsdislokatierung: \"___, me encanta.\" (Barcelona)","answer":"Barcelona, me encanta","explain":"Rechtsdislokatierung: Hauptsatz zuerst, Thema angehängt. Häufig im gesprochenen Spanisch."},
    {"type":"translate","q":"Übersetze literarisch: \"Nie hätte sie gedacht, dass es so enden würde.\"","answer":"Nunca habría pensado que acabaría así","hint":"Nunca am Satzanfang für stilistische Wirkung","explain":"Nunca vorne für Betonung. Optional mit Inversion: Nunca habría pensado ella..."},
    {"type":"mc","q":"Was ist ein Spaltsatz (cleft sentence)?","choices":["ser el que/quien","estar que","lo que es","el hecho de"],"correct":0,"explain":"Spaltsatz: Es ella quien lo sabe / Fue en Barcelona donde lo conocí. Struktur: ser+Fokus+que/quien/donde."},
    {"type":"sort","words":["fue","donde","Barcelona","en","lo","conocí"],"answer":"Fue en Barcelona donde lo conocí","explain":"Spaltsatz (cleft) mit fue...donde für Ortsbetonung."},
    {"type":"translate","q":"Übersetze als Spaltsatz: \"Sie ist es, die die Wahrheit kennt.\"","answer":"Es ella quien conoce la verdad","hint":"Es+Fokus+quien+Verb","explain":"Spaltsatz: Es+Nom+quien(Personen)/que(Sachen)+Verb."}
  ],
},
]);
