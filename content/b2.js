/* B2 — bisherige Themen (noch nicht überarbeitet, legacy:true). */
AK.add('B2', [
{
  id: "B2_futuro_perf", legacy: true,
  name: "Futuro perfecto",
  de: "Futur II – vollendete Zukunft & Vermutung",
  desc: "habré comido — bis dann fertig / Vermutung über Verg.",
  area: "tiempos",
  article: `
<h3>Das Futuro perfecto (Futur II)</h3>
<p>Drückt eine Handlung aus, die <b>bis zu einem Zukunftspunkt abgeschlossen</b> sein wird — oder eine <b>Vermutung über die Vergangenheit</b>.</p>
<h3>Bildung: Futuro von haber + Partizip</h3>
<table>
<thead><tr><th>haber (Futuro)</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>habré / habrás / habrá</td><td rowspan="2">hablado · comido · vivido</td></tr>
<tr><td>habremos / habréis / habrán</td></tr>
</tbody>
</table>
<div class="ex"><i>Para mañana ya <b>habré terminado</b> el proyecto. · ¿Dónde está? — <b>Habrá perdido</b> el tren. (Vermutung)</i></div>
<div class="tip"><b>Signalwörter:</b> <span class="es">para entonces, dentro de un año, cuando llegues</span> — alles, was einen künftigen Bezugspunkt setzt.</div>
`,
  items: [
    {"type":"mc","q":"\"Para las ocho ya ___ terminado.\"","choices":["he","habre","haria","hubiera"],"correct":1,"explain":"Der Futuro perfecto wird mit habre + Partizip gebildet."},
    {"type":"fill","q":"Completa: \"Cuando llegues, nosotros ya ___ (salir).\"","answer":"habremos salido","explain":"Eine Handlung wird vor einem Zeitpunkt in der Zukunft abgeschlossen sein."},
    {"type":"mc","q":"Welche Form drueckt Vermutung ueber die Vergangenheit aus?","choices":["Habra llegado ya.","Llegaria ya.","Hubiera llegado ya.","Llega ya."],"correct":0,"explain":"Habra llegado kann bedeuten: Er wird wohl schon angekommen sein."},
    {"type":"fill","q":"Completa: \"Ellos ___ (hacer) todo antes del viernes.\"","answer":"habran hecho","explain":"haben im Futuro + Partizip: habran hecho."},
    {"type":"sort","words":["para mayo","habre","el proyecto","terminado"],"answer":"para mayo habre terminado el proyecto","explain":"para + Zeitpunkt signalisiert oft den Futuro perfecto."},
    {"type":"translate","q":"Uebersetze: \"Bis morgen werden wir die Antwort gefunden haben.\"","answer":"Para manana habremos encontrado la respuesta","hint":"habremos + participio","explain":"habremos encontrado = wir werden gefunden haben."},
    {"type":"mc","q":"\"Para el viernes ya ___ (terminar, nosotros) el informe.\"","choices":["hemos terminado","habíamos terminado","habremos terminado","terminaremos"],"correct":2,"explain":"Bis Freitag abgeschlossen → Futuro perfecto: habremos terminado."},
    {"type":"fill","q":"\"¿A estas horas ya ___ (llegar, él)?\"","answer":"habrá llegado","explain":"habrá llegado = Er wird wohl schon angekommen sein."},
    {"type":"mc","q":"Welcher Satz ist eine Vermutung über die Vergangenheit?","choices":["Habrán salido ya.","Saldrán mañana.","Hubieran salido.","Salen a las cinco."],"correct":0,"explain":"habrán salido = Sie werden wohl schon gegangen sein."},
    {"type":"translate","q":"Bis morgen werden wir die Antwort gefunden haben.","answer":"Para mañana habremos encontrado la respuesta","hint":"habremos + encontrado","explain":"habremos encontrado = wir werden gefunden haben."}
  ],
},
{
  id: "B2_cond_perf", legacy: true,
  name: "Condicional perfecto",
  de: "Konditional Perfekt – hätte gemacht",
  desc: "habría comido — Typ-3-Konditional, Vorwürfe, Vermutung",
  area: "tiempos",
  article: `
<h3>Das Condicional perfecto (Konditional II)</h3>
<p>Deutsch „hätte … getan / wäre … gewesen". Verwendung: <b>irreale Vergangenheit</b>, höfliche Vermutung, nicht erfüllte Bedingungen.</p>
<h3>Bildung: Condicional von haber + Partizip</h3>
<table>
<thead><tr><th>haber (Condicional)</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>habría / habrías / habría</td><td rowspan="2">hablado · comido · vivido</td></tr>
<tr><td>habríamos / habríais / habrían</td></tr>
</tbody>
</table>
<div class="ex"><i>Yo <b>habría ido</b>, pero no tenía tiempo. · Con más dinero, <b>habríamos viajado</b> más.</i></div>
<div class="tip"><b>Typischer Partner:</b> der Si-Satz Typ III: <span class="es">Si hubiera estudiado, habría aprobado.</span></div>
`,
  items: [
    {"type":"mc","q":"\"Si me hubieras llamado, yo te ___ ayudado.\"","choices":["habria","haria","hubiera","he"],"correct":0,"explain":"Der Condicional perfecto lautet habria + Partizip."},
    {"type":"fill","q":"Completa: \"Nosotros ___ (ir) contigo, pero no pudimos.\"","answer":"habriamos ido","explain":"habriamos ido = wir waeren mitgegangen."},
    {"type":"mc","q":"Welche Aussage ist ein Vorwurf?","choices":["Habria podido avisarme.","Ha podido avisarme.","Podria avisarme ahora.","Hubiera avisarme."],"correct":0,"explain":"Der Condicional perfecto wird oft fuer Vorwuerfe verwendet."},
    {"type":"fill","q":"Completa: \"Ellos ___ (decir) la verdad si hubieran querido.\"","answer":"habrian dicho","explain":"habrian dicho = sie haetten gesagt."},
    {"type":"sort","words":["lo","habria","hecho","mejor"],"answer":"lo habria hecho mejor","explain":"Der Condicional perfecto beschreibt eine nicht eingetretene Handlung in der Vergangenheit."},
    {"type":"translate","q":"Uebersetze: \"Ohne deine Hilfe haette ich es nicht geschafft.\"","answer":"Sin tu ayuda no lo habria logrado","hint":"Condicional perfecto","explain":"no lo habria logrado = ich haette es nicht geschafft."},
    {"type":"mc","q":"\"Si me hubieras llamado, yo ___ (ir).\"","choices":["habría ido","hubiera ido","habrá ido","había ido"],"correct":0,"explain":"Typ-3-Folgesatz → Condicional perfecto: habría ido."},
    {"type":"fill","q":"\"¿___ (poder, tú) avisarme con tiempo?\"","answer":"Habrías podido","explain":"Habrías podido = Du hättest es gekonnt."},
    {"type":"mc","q":"Condicional perfecto von decir?","choices":["habría decido","habría dicho","hubiera dicho","habrá dicho"],"correct":1,"explain":"decir → Partizip: dicho. habría dicho."},
    {"type":"translate","q":"Ohne ihn wären wir nicht erfolgreich gewesen.","answer":"Sin él no habríamos tenido éxito","hint":"tener éxito = Erfolg haben","explain":"habríamos tenido = wir hätten gehabt."}
  ],
},
{
  id: "B2_subjuntivo_imp", legacy: true,
  name: "Subjuntivo imperfecto",
  de: "Konjunktiv Imperfekt – hablara/hablase",
  desc: "Typ-2-Konditional, höfliche Bitten, Vergangenheits-Konj.",
  area: "modo",
  article: `
<h3>Subjuntivo Imperfecto</h3>
<p>Der Subjuntivo der Vergangenheit. Verwendung: nach Vergangenheits-Auslösern, in Höflichkeit und in irrealen Bedingungssätzen.</p>
<h3>Bildung</h3>
<p>Von der <b>3. Person Plural des Indefinido</b> (ellos), Endung -ron weg, dann -ra ODER -se anhängen (beide korrekt):</p>
<table>
<thead><tr><th>Verb</th><th>ellos (Indef.)</th><th>Subj. Imperf.</th></tr></thead>
<tbody>
<tr><td>hablar</td><td>habla<b>ron</b></td><td>hablara / hablase</td></tr>
<tr><td>comer</td><td>comie<b>ron</b></td><td>comiera / comiese</td></tr>
<tr><td>tener</td><td>tuvie<b>ron</b></td><td>tuviera / tuviese</td></tr>
<tr><td>ser/ir</td><td>fue<b>ron</b></td><td>fuera / fuese</td></tr>
</tbody>
</table>
<div class="ex"><i>Quería que vinieras. · Ojalá tuviera más tiempo. · Si fuera rico, viajaría.</i></div>
<div class="tip"><b>Merke:</b> Die -ra- und -se-Formen sind gleichwertig; -ra ist im Alltag häufiger.</div>
`,
  items: [
    {"type":"mc","q":"\"Si ___ (tener) dinero, viajaría por el mundo.\"","choices":["tengo","tuve","tuviera","tendré"],"correct":2,"explain":"Typ 2: si+Subj.Imperfecto. tener: tuviera."},
    {"type":"fill","q":"\"Quería que tú ___ (venir) a la fiesta.\"","answer":"vinieras","explain":"venir Subj.Imperf.: viniera/vinieras/viniera..."},
    {"type":"mc","q":"\"___ un café, por favor.\" (höfliche Bitte)","choices":["Quiero","Quería","Quisiera","Querré"],"correct":2,"explain":"quisiera = höfliche Form(Subj.Imperf. von querer)."},
    {"type":"fill","q":"\"Si ella ___ (estudiar) más, sacaría mejores notas.\"","answer":"estudiara","explain":"-ar Subj.Imperf.: estudiara/estudiaras..."},
    {"type":"sort","words":["si","lo haría","fuera","yo","tú"],"answer":"yo lo haría si fuera tú","explain":"Typ 2: Condicional + si + Subj.Imperf. ser: fuera."},
    {"type":"mc","q":"\"Le pedí que ___ (hablar) más claro.\"","choices":["habla","hable","hablara","hablaría"],"correct":2,"explain":"pedir que Vergangenheit → Subj.Imperf.: hablara."},
    {"type":"translate","q":"Wenn ich Zeit hätte, würde ich mehr lesen.","answer":"Si tuviera tiempo, leería más","hint":"Typ 2","explain":"tener Subj.Imperf.: tuviera."},
    {"type":"fill","q":"\"Ojalá ___ (poder, yo) estar allí.\"","answer":"pudiera","explain":"poder Subj.Imperf.: pudiera/pudieras..."},
    {"type":"mc","q":"\"Habló como si ___ (saber) todo.\"","choices":["sabe","sabrá","supiera","sepa"],"correct":2,"explain":"como si → immer Subj.Imperf.: supiera(saber)."},
    {"type":"sort","words":["si","lo hubiera","sabido","habría","venido"],"answer":"si lo hubiera sabido habría venido","explain":"Typ 3: si+Subj.Pluscuamp. → Cond.Perfecto."}
  ],
},
{
  id: "B2_subjuntivo_perf", legacy: true,
  name: "Subjuntivo perfecto",
  de: "Konjunktiv Perfekt – haya comido",
  desc: "Zweifel oder Emotion über abgeschlossene Vergangenheit",
  area: "modo",
  article: `
<h3>Subjuntivo Perfecto</h3>
<p>Drückt im Subjunktiv eine <b>abgeschlossene</b> Handlung mit Bezug zur Gegenwart aus — nach typischen Subjunktiv-Auslösern.</p>
<h3>Bildung: Subjuntivo von haber + Partizip</h3>
<table>
<thead><tr><th>haber (Subj.)</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>haya / hayas / haya</td><td rowspan="2">hablado · comido · vivido</td></tr>
<tr><td>hayamos / hayáis / hayan</td></tr>
</tbody>
</table>
<div class="ex"><i>Espero que <b>hayas llegado</b> bien. · Me alegro de que <b>haya aprobado</b>. · Es posible que ya <b>hayan salido</b>.</i></div>
<div class="tip"><b>Merke:</b> Wie das Perfecto, nur im Subjunktiv: Auslöser im Hauptsatz (esperar que, alegrarse de que…) + abgeschlossene Handlung.</div>
`,
  items: [
    {"type":"mc","q":"\"Me alegra que ___ venido.\"","choices":["has","hayas","hubieras","habras"],"correct":1,"explain":"Der Subjuntivo perfecto lautet haya/hayas/haya... + Partizip."},
    {"type":"fill","q":"Completa: \"Espero que ___ (descansar) bien.\"","answer":"hayas descansado","explain":"Nach espero que verwendet man hier den Subjuntivo perfecto."},
    {"type":"mc","q":"Welche Form ist korrekt?","choices":["No creo que han llegado.","No creo que hayan llegado.","No creo que llegaron.","No creo que habrian llegado."],"correct":1,"explain":"Bei Zweifel in der Gegenwart ueber etwas Abgeschlossenes nutzt man hayan llegado."},
    {"type":"fill","q":"Completa: \"Es una pena que no ___ (poder) venir.\"","answer":"hayas podido","explain":"haya/hayas + Partizip: hayas podido."},
    {"type":"sort","words":["ojala","te haya","ido","bien"],"answer":"ojala te haya ido bien","explain":"Ojala kann mit dem Subjuntivo perfecto verwendet werden."},
    {"type":"translate","q":"Uebersetze: \"Ich freue mich, dass ihr angekommen seid.\"","answer":"Me alegra que hayais llegado","hint":"vosotros + subjuntivo perfecto","explain":"hayais llegado = dass ihr angekommen seid."},
    {"type":"mc","q":"\"Dudo que ___ (llegar) a tiempo.\"","choices":["han llegado","hayan llegado","hubieran llegado","habrán llegado"],"correct":1,"explain":"dudar que + abgeschlossen → Subjuntivo perfecto: hayan llegado."},
    {"type":"fill","q":"\"Nos alegramos de que todo ___ (salir) bien.\"","answer":"haya salido","explain":"alegrarse de que → haya salido."},
    {"type":"mc","q":"\"No creo que ellos ___ (ver) la película ya.\"","choices":["han visto","hayan visto","hubieran visto","habrán visto"],"correct":1,"explain":"no creer que(Gegenwart) + abgeschlossen → hayan visto."},
    {"type":"translate","q":"Ich hoffe, dass du gut geschlafen hast.","answer":"Espero que hayas dormido bien","hint":"esperar que + hayas + Partizip","explain":"dormir → dormido. hayas dormido."}
  ],
},
{
  id: "B2_condicionales", legacy: true,
  name: "Oraciones condicionales",
  de: "Konditionalsätze – alle Typen",
  desc: "Typ 1(real), 2(irreal Geg.), 3(irreal Verg.)",
  area: "sintaxis",
  article: `
<h3>Die drei Bedingungstypen</h3>
<p>Si-Sätze drücken Bedingungen aus — von real bis irreal.</p>
<table>
<thead><tr><th>Typ</th><th>Si-Satz</th><th>Hauptsatz</th></tr></thead>
<tbody>
<tr><td>I real</td><td>si + Presente</td><td>Presente / Futuro / Imperativ</td></tr>
<tr><td>II irreal (Gegenwart)</td><td>si + Subj. Imperfecto</td><td>Condicional simple</td></tr>
<tr><td>III irreal (Vergangenheit)</td><td>si + Subj. Pluscuamperfecto</td><td>Condicional perfecto</td></tr>
</tbody>
</table>
<div class="ex"><i>I: Si tengo tiempo, voy.<br>II: Si tuviera tiempo, iría.<br>III: Si hubiera tenido tiempo, habría ido.</i></div>
<div class="tip"><b>Wichtig:</b> Nach <b>si</b> steht <b>nie</b> das Presente de Subjuntivo und nie das Condicional — sondern Presente (Typ I) bzw. Subjuntivo Imperfecto/Pluscuamperfecto (Typ II/III).</div>
`,
  items: [
    {"type":"mc","q":"Typ 1: \"Si ___ mañana, te aviso.\"","choices":["voy","iría","fuera","fui"],"correct":0,"explain":"Typ 1 real: si+Presente → Futuro/Presente."},
    {"type":"fill","q":"Typ 2: \"Si ___ (poder) elegir, viviría en Italia.\"","answer":"pudiera","explain":"Typ 2: si+Subj.Imperf. poder: pudiera."},
    {"type":"mc","q":"Typ 3: \"Si hubiera estudiado más, ___.\"","choices":["aprobaría","habría aprobado","aprobara","habré aprobado"],"correct":1,"explain":"Typ 3: si+hubiera+Partz. → habría+Partz."},
    {"type":"sort","words":["dinero","si","tuviera","compraría","más","ese coche"],"answer":"si tuviera más dinero compraría ese coche","explain":"Typ 2: si+tuviera → compraría."},
    {"type":"translate","q":"Wenn es regnet, bleibe ich zu Hause.","answer":"Si llueve, me quedo en casa","hint":"Typ 1: si+Presente","explain":"Typ 1 mit realer Bedingung."},
    {"type":"mc","q":"\"Si ___ (llover) más, los campos estarían verdes.\" (irreal Gegenwart)","choices":["llueve","lloviera","hubiera llovido","lloverá"],"correct":1,"explain":"Irreale Gegenwart = Typ 2: si+lloviera."},
    {"type":"fill","q":"Typ 3: \"Si ___ (llegar) antes, habrías visto el espectáculo.\"","answer":"hubieras llegado","explain":"hubiera/hubieras + Partizip."},
    {"type":"mc","q":"Welcher Satz ist ein gemischter Konditional?","choices":["Si llueve, me mojo.","Si hubiera llegado antes, estaría aquí ahora.","Si tuviera dinero, viajaría."],"correct":1,"explain":"Gemischt: Bedingung Vergangenheit(hubiera) + Folge Gegenwart(estaría)."},
    {"type":"translate","q":"Wenn ich du wäre, würde ich sie anrufen.","answer":"Si fuera tú, la llamaría","hint":"ser → fuera, Typ 2","explain":"ser Subj.Imperf.: fuera. + Condicional: llamaría."}
  ],
},
{
  id: "B2_imperativo_pron", legacy: true,
  name: "Imperativo con pronombres",
  de: "Imperativ mit Pronomen – Stellung",
  desc: "¡Dímelo! vs. ¡No me lo digas! — Reihenfolge",
  area: "pronombres",
  article: `
<h3>Imperativ mit Pronomen</h3>
<p>Objekt- und Reflexivpronomen verhalten sich je nach affirmativ/negativ unterschiedlich.</p>
<h3>Affirmativ → angehängt</h3>
<p>Pronomen werden <b>an das Verb gehängt</b> (oft mit Akzent zur Betonung):</p>
<div class="ex"><i>Dímelo. (Sag es mir.) · Dáselo. · Levántate. · Cómpralos.</i></div>
<h3>Negativ → davor</h3>
<p>Pronomen stehen <b>getrennt vor</b> dem Verb (Subjuntiv):</p>
<div class="ex"><i>No me lo digas. · No se lo des. · No te levantes. · No los compres.</i></div>
<h3>Reihenfolge der Pronomen</h3>
<p>Immer <b>indirekt vor direkt</b> (me/te/se/nos/os + lo/la/los/las). <b>le/les → se</b> vor lo/la: <span class="es">le lo → se lo</span>.</p>
<div class="tip"><b>Akzent:</b> Beim Anhängen verschiebt sich die Betonung — daher meist ein Akzent: <span class="es">da → dámelo</span>.</div>
`,
  items: [
    {"type":"mc","q":"Welche Form ist korrekt?","choices":["Dame lo.","Damelo.","Me lo da.","Da me lo."],"correct":1,"explain":"Im bejahten Imperativ werden die Pronomen angehaengt: damelo."},
    {"type":"fill","q":"Completa: \"No ___ (decir) la verdad.\"","answer":"me la digas","explain":"Beim negativen Imperativ stehen die Pronomen vor dem Verb."},
    {"type":"mc","q":"Welche Reihenfolge ist korrekt?","choices":["lo me das","me lo das","das me lo","me das lo"],"correct":1,"explain":"Die normale Reihenfolge ist indirektes + direktes Objekt: me lo."},
    {"type":"fill","q":"Completa: \"___ (comprar, tu) para manana.\"","answer":"compraselo","explain":"cómpraselo / compraselo haengt die Pronomen an das Verb."},
    {"type":"sort","words":["no","se","lo","digas"],"answer":"no se lo digas","explain":"le/les wird vor lo/la/los/las zu se."},
    {"type":"translate","q":"Uebersetze: \"Erklaer es mir bitte.\"","answer":"Explicamelo por favor","hint":"bejahter Imperativ","explain":"Der bejahte Imperativ haengt die Pronomen an: explicamelo."},
    {"type":"mc","q":"\"Erkläre es ihr!\" — welche Form ist korrekt?","choices":["Explícaselo.","Explícalelo.","Explícasela.","Explícalosela."],"correct":0,"explain":"le + lo → se + lo. Bejahter Imperativ: explícaselo."},
    {"type":"fill","q":"\"No ___ todo.\" (mir, es) — negativer Imperativ","answer":"me lo traigas","explain":"Neg. Imperativ + Pronomen davor: no me lo traigas."},
    {"type":"mc","q":"\"Sag es mir!\" — bejahter Imperativ?","choices":["dímelo","me lo di","lo me di","dimelo"],"correct":0,"explain":"di(Imperativ decir) + me + lo = dímelo (Akzent auf di)."},
    {"type":"sort","words":["no","a tu amigo","se lo","cuentes"],"answer":"no se lo cuentes a tu amigo","explain":"le(=se) + lo vor neg. Imperativ: no se lo cuentes."}
  ],
},
{
  id: "B2_relativos", legacy: true,
  name: "Pronombres relativos",
  de: "Relativpronomen – que/quien/el cual/cuyo",
  desc: "Alle Formen richtig einsetzen",
  area: "pronombres",
  article: `
<h3>Relativpronomen</h3>
<p>Sie verbinden Sätze und beziehen sich auf ein vorher genanntes Wort.</p>
<table>
<thead><tr><th>Pronomen</th><th>Gebrauch</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td><b>que</b></td><td>allgemein (Person/Sache)</td><td>El libro que leo.</td></tr>
<tr><td><b>quien/quienes</b></td><td>nur Personen, nach Präp.</td><td>La chica con quien hablo.</td></tr>
<tr><td><b>el/la que, los/las que</b></td><td>betont, nach Präp.</td><td>La casa en la que vivo.</td></tr>
<tr><td><b>el/la cual</b></td><td>formell, schriftlich</td><td>El motivo por el cual vine.</td></tr>
<tr><td><b>cuyo/a/os/as</b></td><td>dessen/deren (Besitz)</td><td>El autor cuyo libro leí.</td></tr>
<tr><td><b>donde</b></td><td>Ort</td><td>La ciudad donde nací.</td></tr>
</tbody>
</table>
<div class="tip"><b>cuyo</b> richtet sich nach dem <b>Besitz</b>, nicht nach dem Besitzer: <span class="es">la mujer cuyos hijos…</span></div>
<div class="ex"><i>El profesor que enseña español es de Madrid. La razón por la que estudio es clara.</i></div>
`,
  items: [
    {"type":"mc","q":"Welche Form ist korrekt? \"La chica con ___ hablo es medica.\"","choices":["que","quien","cuyo","cual"],"correct":1,"explain":"Nach einer Praeposition und bei Personen ist quien sehr haeufig."},
    {"type":"fill","q":"Completa: \"El libro ___ lei ayer era excelente.\"","answer":"que","explain":"que ist das haeufigste Relativpronomen."},
    {"type":"mc","q":"Welche Form ist possessiv?","choices":["que","quien","cuyo","el cual"],"correct":2,"explain":"cuyo/cuya/cuyos/cuyas bedeutet dessen/deren."},
    {"type":"fill","q":"Completa: \"La autora ___ novela gano el premio vive aqui.\"","answer":"cuya","explain":"cuya stimmt mit novela ueberein."},
    {"type":"sort","words":["el hotel","del que","te hable","ayer"],"answer":"el hotel del que te hable ayer","explain":"Nach de verwendet man oft del que/del cual."},
    {"type":"translate","q":"Uebersetze: \"Das ist der Mann, dessen Sohn in meiner Klasse ist.\"","answer":"Ese es el hombre cuyo hijo esta en mi clase","hint":"cuyo + Nomen","explain":"cuyo verbindet Besitz mit dem folgenden Nomen."},
    {"type":"mc","q":"\"La ciudad ___ vengo es muy bonita.\"","choices":["que","de que","de la que","de quien"],"correct":2,"explain":"venir de + ciudad(f.) → de la que."},
    {"type":"fill","q":"\"El profesor ___ libro leímos es muy conocido.\"","answer":"cuyo","explain":"cuyo kongruiert mit libro(m.Sg.)."},
    {"type":"mc","q":"\"La empresa para ___ trabajas parece interesante.\"","choices":["que","quien","la cual","el que"],"correct":2,"explain":"para + empresa(f.) → la cual."},
    {"type":"translate","q":"Das Hotel, in dem wir wohnten, war sehr schön.","answer":"El hotel en el que vivíamos era muy bonito","hint":"en el que = in dem (maskulin)","explain":"en el que nach hotel(m.)."}
  ],
},
{
  id: "B2_concesivas", legacy: true,
  name: "Oraciones concesivas",
  de: "Konzessivsätze – obwohl / auch wenn",
  desc: "aunque + Ind.(Tatsache) vs. Subj.(hypothetisch)",
  area: "conectores",
  article: `
<h3>Konzessivsätze: aunque</h3>
<p><b>aunque</b> (obwohl / auch wenn) kann mit <b>Indikativ</b> oder <b>Subjuntivo</b> stehen — mit Bedeutungsunterschied.</p>
<table>
<thead><tr><th>Modus</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Indikativ</td><td>Tatsache (obwohl)</td><td>Aunque <b>llueve</b>, salgo. (Es regnet tatsächlich.)</td></tr>
<tr><td>Subjuntivo</td><td>Annahme/Einräumung (auch wenn)</td><td>Aunque <b>llueva</b>, saldré. (Selbst wenn es regnen sollte.)</td></tr>
</tbody>
</table>
<h3>Weitere Konzessiv-Konnektoren</h3>
<p><b>a pesar de (que), pese a (que), por más/mucho que, aun cuando</b>.</p>
<div class="ex"><i>A pesar de que estaba cansado, terminó. Por mucho que lo intentes, es difícil.</i></div>
<div class="tip"><b>Faustregel:</b> Bekannte Tatsache → Indikativ. Hypothese/Zugeständnis über Unbekanntes → Subjuntivo.</div>
`,
  items: [
    {"type":"mc","q":"Welche Form ist hypothetisch?","choices":["Aunque llueve, salgo.","Aunque llueva, saldre.","Aunque llovio, salgo.","Aunque ha llovido, saldre."],"correct":1,"explain":"Aunque + Subjuntivo beschreibt hier eine hypothetische Bedingung."},
    {"type":"fill","q":"Completa: \"___ sea dificil, quiero intentarlo.\"","answer":"Aunque","explain":"aunque + Subjuntivo = auch wenn, selbst wenn."},
    {"type":"mc","q":"Welche Alternative bedeutet \"trotzdem\"?","choices":["a pesar de","aun asi","dado que","de ahi que"],"correct":1,"explain":"aun asi bedeutet trotzdem/dennoch."},
    {"type":"fill","q":"Completa: \"___ estudiar mucho, no aprobo.\"","answer":"A pesar de","explain":"A pesar de + Infinitiv oder Nomen bedeutet trotz."},
    {"type":"sort","words":["aunque","tenia fiebre","fue","a trabajar"],"answer":"aunque tenia fiebre fue a trabajar","explain":"Bei einer bekannten Tatsache steht oft der Indikativ nach aunque."},
    {"type":"translate","q":"Uebersetze: \"Auch wenn sie nein sagt, werde ich es versuchen.\"","answer":"Aunque diga que no, lo intentare","hint":"auch wenn + Subjuntivo","explain":"Der hypothetische oder noch offene Fall nutzt den Subjuntivo."},
    {"type":"mc","q":"\"___ hace mucho frío, saldremos a pasear.\"","choices":["Aunque","Dado que","Para que","Porque"],"correct":0,"explain":"aunque = obwohl/auch wenn."},
    {"type":"fill","q":"\"___ la dificultad del examen, lo aprobó.\"","answer":"A pesar de","explain":"a pesar de + Nomen."},
    {"type":"mc","q":"\"Por más que ___ (estudiar), no lo entiendo.\"","choices":["estudio","estudie","estudiaré","estudiaba"],"correct":1,"explain":"por más que → immer Subjuntivo: estudie."},
    {"type":"translate","q":"Obwohl er krank war, kam er zur Arbeit.","answer":"Aunque estaba enfermo, vino a trabajar","hint":"Tatsache → Indicativo","explain":"bekannte Tatsache → aunque + Indicativo."}
  ],
},
{
  id: "B2_pasiva_refleja", legacy: true,
  name: "Pasiva refleja y pasiva con ser",
  de: "Passiv – se vende / fue construido",
  desc: "se+Verb vs. ser+Partizip — wann welches Passiv?",
  area: "verbo",
  article: `
<h3>Reflexivpassiv & unpersönliche Sätze</h3>
<p>Statt des klassischen Passivs nutzt das Spanische sehr oft Konstruktionen mit <b>se</b>.</p>
<h3>Pasiva refleja (se + Verb + Subjekt)</h3>
<p>Das Verb richtet sich nach dem Sachsubjekt (Sg./Pl.):</p>
<div class="ex"><i>Se vende <b>casa</b>. · Se venden <b>pisos</b>. · Aquí se hablan varios idiomas.</i></div>
<h3>Unpersönliches se (se + Verb 3. Sg.)</h3>
<p>Allgemeingültig, ohne konkretes Subjekt — deutsch „man":</p>
<div class="ex"><i>Se come bien aquí. · ¿Cómo se dice esto en español? · No se puede fumar.</i></div>
<div class="tip"><b>Unterschied:</b> Pasiva refleja hat ein Sachsubjekt (kongruentes Verb); das unpersönliche se steht immer im Singular und meint Personen-„man".</div>
`,
  items: [
    {"type":"mc","q":"Welcher Satz benutzt die Pasiva refleja korrekt?","choices":["Se vende pisos","Se venden pisos","Se vendido pisos","Se ha vendido"],"correct":1,"explain":"Pasiva refleja: se + Verb kongruiert mit Subjekt. pisos (Pl.) → se venden."},
    {"type":"fill","q":"\"En España ___ (hablar) español y otras lenguas.\"","answer":"se habla","explain":"se habla = es wird gesprochen. Singular als Gesamtkonzept."},
    {"type":"translate","q":"Das Buch wurde von García Márquez geschrieben.","answer":"El libro fue escrito por García Márquez","hint":"Handlungsträger bekannt → Pasiva con ser + por","explain":"Mit bekanntem Handlungsträger → Pasiva con ser: fue escrito por..."},
    {"type":"sort","words":["se","aquí","idiomas","tres","hablan"],"answer":"Aquí se hablan tres idiomas","explain":"Drei Sprachen (Pl.) → se hablan (Pl.)."},
    {"type":"mc","q":"\"La tienda ___ cerrada los domingos.\" – Zustandspassiv","choices":["es","fue","está","se está"],"correct":2,"explain":"estar+Partizip = Zustandspassiv (Resultat). está cerrada = ist geschlossen."},
    {"type":"fill","q":"\"___ (construir) nuevas casas en el barrio.\"","answer":"Se construyen","explain":"Pasiva refleja: Verb im Plural wenn Subjekt plural."},
    {"type":"translate","q":"In diesem Restaurant wird kein Fleisch serviert.","answer":"En este restaurante no se sirve carne","hint":"carne = Sg. → no se sirve","explain":"Pasiva refleja verneinend: no se sirve."},
    {"type":"mc","q":"\"El puente ___ por los romanos.\" – Welche Form?","choices":["se construyó","fue construido","estaba construido","se construye"],"correct":1,"explain":"Handlungsträger los romanos → Pasiva con ser: fue construido por los romanos."},
    {"type":"sort","words":["se","el","firmó","contrato","ayer"],"answer":"El contrato se firmó ayer","explain":"el contrato (Sg.) → se firmó (Sg.)."},
    {"type":"translate","q":"Hier wird Englisch und Spanisch gesprochen.","answer":"Aquí se hablan inglés y español","hint":"zwei Sprachen → se hablan (Pl.)","explain":"Mehrere koordinierte Subjekte → Verb im Plural."}
  ],
},
]);
