/* C1 — bisherige Themen (noch nicht überarbeitet, legacy:true). */
AK.add('C1', [
{
  id: "C1_subj_pluscuamp", legacy: true,
  name: "Subjuntivo pluscuamperfecto",
  de: "Konjunktiv Plusquamperfekt – hubiera comido",
  desc: "Typ-3-Konditional, ojalá, irreale Vergangenheit",
  area: "modo",
  article: `
<h3>Subjuntivo Pluscuamperfecto</h3>
<p>Der Subjunktiv der Vorvergangenheit: irreale, nicht eingetretene Vergangenheit, vor allem in Si-Sätzen (Typ III) und nach Vergangenheits-Auslösern.</p>
<h3>Bildung: Subj. Imperfecto von haber + Partizip</h3>
<table>
<thead><tr><th>haber</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>hubiera / hubieras / hubiera</td><td rowspan="2">hablado · comido · vivido</td></tr>
<tr><td>hubiéramos / hubierais / hubieran</td></tr>
</tbody>
</table>
<p>(auch -se: hubiese, hubieses …)</p>
<div class="ex"><i>Si <b>hubiera sabido</b>, habría venido. · Ojalá no <b>hubieras dicho</b> eso. · Esperaba que ya <b>hubieran llegado</b>.</i></div>
<div class="tip"><b>Kombi Typ III:</b> Si + hubiera + Partizip … habría + Partizip. (Reue/irreale Vergangenheit)</div>
`,
  items: [
    {"type":"mc","q":"\"Si ___ (saber) la verdad, te lo habría dicho.\"","choices":["supe","sabía","hubiera sabido","habría sabido"],"correct":2,"explain":"Typ 3: si+Subj.Pluscuamperfecto."},
    {"type":"fill","q":"\"Ojalá ___ (estudiar, yo) más de joven.\"","answer":"hubiera estudiado","explain":"ojalá + hubiera + Partizip."},
    {"type":"sort","words":["habría venido","si","me lo","hubieran dicho"],"answer":"si me lo hubieran dicho habría venido","explain":"si+hubieran dicho → habría venido."},
    {"type":"mc","q":"\"Me alegré de que todo ___ (salir) bien.\"","choices":["sale","salga","hubiera salido","habrá salido"],"correct":2,"explain":"Emotion Vergangenheit + que + früherer Bezug → Subj.Pluscuamp."},
    {"type":"translate","q":"Wenn ich früher gelernt hätte, hätte ich bestanden.","answer":"Si hubiera estudiado antes, habría aprobado","hint":"Typ 3","explain":"hubiera estudiado + habría aprobado."},
    {"type":"fill","q":"\"No pensaba que ella ___ (decir) eso.\"","answer":"hubiera dicho","explain":"no pensar que → Subj.Pluscuamp.: hubiera dicho."},
    {"type":"mc","q":"\"Aunque ___ (intentarlo) más, no habría podido.\"","choices":["intenta","intentara","hubiera intentado","intentaré"],"correct":2,"explain":"Konzessiv Vergangenheitsbezug → Subj.Pluscuamp."},
    {"type":"fill","q":"\"Era imposible que ___ (terminar) tan rápido.\"","answer":"hubiera terminado","explain":"imposible que(pasado) + anterior → hubiera terminado."},
    {"type":"sort","words":["nos","si","avisado","habríamos esperado","hubiera"],"answer":"si nos hubiera avisado habríamos esperado","explain":"si+hubiera avisado → habríamos esperado."},
    {"type":"translate","q":"Ich wünschte, ich wäre damals nicht gegangen.","answer":"Ojalá no hubiera ido entonces","hint":"ojalá+Subj.Pluscuamp., ir → ido","explain":"ojalá no hubiera ido."}
  ],
},
{
  id: "C1_voz_pasiva", legacy: true,
  name: "Voz pasiva",
  de: "Passiv – alle Formen",
  desc: "ser+Partizip / se pasivo / estar+Partizip",
  area: "verbo",
  article: `
<h3>Das vollständige Passiv</h3>
<p>Neben dem se-Passiv gibt es das echte Vorgangspassiv mit <b>ser + Partizip</b> (formell, oft schriftlich).</p>
<h3>Vorgangspassiv: ser + Partizip (+ por)</h3>
<p>Das Partizip <b>kongruiert</b> mit dem Subjekt:</p>
<div class="ex"><i>La novela <b>fue escrita</b> por García Márquez. · Los culpables <b>fueron detenidos</b>.</i></div>
<h3>Zustandspassiv: estar + Partizip</h3>
<p>Beschreibt das <b>Ergebnis</b>, nicht den Vorgang:</p>
<div class="ex"><i>La puerta <b>está cerrada</b>. (Zustand) vs. La puerta <b>fue cerrada</b> por el guardia. (Vorgang)</i></div>
<div class="tip"><b>Stil:</b> Im gesprochenen Spanisch bevorzugt man oft die <b>pasiva refleja</b> (se cerró la puerta) statt ser + Partizip.</div>
`,
  items: [
    {"type":"mc","q":"\"El libro ___ escrito por Cervantes.\"","choices":["es","fue","está","estará"],"correct":1,"explain":"Passiv abgeschl.Vergangenheit → fue+Partizip."},
    {"type":"fill","q":"Se-Passiv: \"___ (vender) pisos en esta zona.\"","answer":"Se venden","explain":"se venden(Pl.) wegen pisos."},
    {"type":"mc","q":"\"La puerta ___ abierta.\" (Zustand/Ergebnis)","choices":["fue","es","está","estará"],"correct":2,"explain":"Ergebnis einer Handlung → estar: está abierta."},
    {"type":"translate","q":"In Spanien wird Spanisch gesprochen.","answer":"En España se habla español","hint":"se-Passiv, español = Singular","explain":"se habla(Sg.) wegen español."},
    {"type":"sort","words":["fue","la obra","en 1605","publicada"],"answer":"la obra fue publicada en 1605","explain":"ser+Partizip: fue publicada(f.Sg. kongruiert)."},
    {"type":"mc","q":"ser-Passiv oder estar? \"Los libros ___ ordenados ya.\" (Zustand)","choices":["fueron","son","están","han sido"],"correct":2,"explain":"Ergebnis/Zustand → estar: están ordenados."},
    {"type":"fill","q":"\"En este país ___ (hablar) varios idiomas.\"","answer":"se hablan","explain":"se hablan(Pl.) wegen varios idiomas."},
    {"type":"mc","q":"Welcher Satz ist korrektes se-Pasivo?","choices":["Se construyeron nuevas casas.","Se construyó nuevas casas.","Se ha construido nuevas casas."],"correct":0,"explain":"nuevas casas(Pl.) → se construyeron(Pl.)."},
    {"type":"translate","q":"Das Projekt wurde vom Team abgeschlossen.","answer":"El proyecto fue terminado por el equipo","hint":"ser-Passiv mit por+Agens","explain":"fue terminado(m.Sg.) — Partizip kongruiert."},
    {"type":"sort","words":["se sirve","a las dos","la comida","aquí"],"answer":"aquí se sirve la comida a las dos","explain":"se sirve(Sg.) wegen la comida."}
  ],
},
{
  id: "C1_estilo_indirecto", legacy: true,
  name: "Estilo indirecto",
  de: "Indirekte Rede – mit Zeitverschiebung",
  desc: "Er sagte, dass... — Tempora verschieben sich rückwärts",
  area: "sintaxis",
  article: `
<h3>Indirekte Rede</h3>
<p>Bei der Wiedergabe von Aussagen verschieben sich Zeiten, Pronomen und Zeitangaben — besonders wenn das einleitende Verb in der Vergangenheit steht.</p>
<h3>Zeitenverschiebung</h3>
<table>
<thead><tr><th>direkte Rede</th><th>indirekt (Vergangenheit)</th></tr></thead>
<tbody>
<tr><td>Presente</td><td>Imperfecto</td></tr>
<tr><td>Indefinido / Perfecto</td><td>Pluscuamperfecto</td></tr>
<tr><td>Futuro</td><td>Condicional</td></tr>
<tr><td>Imperativ</td><td>que + Subj. Imperfecto</td></tr>
</tbody>
</table>
<div class="ex"><i>„Voy al cine" → Dijo que <b>iba</b> al cine.<br>„Vendré" → Dijo que <b>vendría</b>.<br>„Llama" → Me pidió que <b>llamara</b>.</i></div>
<div class="tip"><b>Auch anpassen:</b> hoy→aquel día, mañana→al día siguiente, aquí→allí, este→aquel.</div>
`,
  items: [
    {"type":"mc","q":"\"Estoy cansado\", dijo. → Dijo que ___.","choices":["está cansado","estaba cansado","ha estado cansado","esté cansado"],"correct":1,"explain":"Presente → Imperfecto in indir.Rede."},
    {"type":"fill","q":"\"Vendré mañana\", prometió. → Prometió que ___ al día siguiente.","answer":"vendría","explain":"Futuro → Condicional: vendría."},
    {"type":"mc","q":"\"¿Has comido?\", preguntó. → Preguntó si ___.","choices":["he comido","había comido","haya comido","coma"],"correct":1,"explain":"Pretérito Perfecto → Pluscuamperfecto."},
    {"type":"sort","words":["que","me dijo","tenía","hambre"],"answer":"me dijo que tenía hambre","explain":"tener Präsens → tenía(Imperfecto) in indir.Rede."},
    {"type":"translate","q":"Er fragte mich, ob ich Zeit hätte.","answer":"Me preguntó si tenía tiempo","hint":"Frage → si. Presente → Imperfecto","explain":"me preguntó si tenía tiempo."},
    {"type":"fill","q":"\"¡Ven aquí!\", ordenó. → Me ordenó que ___ allí.","answer":"fuera","explain":"Imperativo → que+Subj.Imperf.: fuera(ir)."},
    {"type":"mc","q":"\"Lo haré\", prometió. → Prometió que lo ___.","choices":["hace","haría","hará","hiciera"],"correct":1,"explain":"Futuro → Condicional en estilo indirecto."},
    {"type":"fill","q":"\"Hemos terminado\", dijeron. → Dijeron que ___.","answer":"habían terminado","explain":"han terminado → habían terminado."},
    {"type":"sort","words":["que","afirmó","la verdad","siempre","decía"],"answer":"afirmó que siempre decía la verdad","explain":"afirmó que... + Imperfecto(decía)."},
    {"type":"translate","q":"Sie bat mich, ihr zu helfen.","answer":"Me pidió que la ayudara","hint":"pedir que + Subj.Imperf.","explain":"pedir que → Subj.Imperf.: ayudara."}
  ],
},
{
  id: "C1_gerundio", legacy: true,
  name: "Gerundio avanzado",
  de: "Gerundium – fortgeschrittene Verwendung",
  desc: "Temporal/Kausal/Modal — KEIN Adjektiv/Nomen!",
  area: "verbo",
  article: `
<h3>Das Gerundio und seine Verwendungen</h3>
<p>Bildung: -ar → <b>-ando</b>, -er/-ir → <b>-iendo</b>. Unregelmäßig: <span class="es">leyendo, durmiendo, pidiendo, yendo</span>.</p>
<h3>Hauptverwendungen</h3>
<ul>
<li><b>Verlauf</b> (estar + gerundio): <span class="es">Estoy trabajando.</span></li>
<li><b>Gleichzeitigkeit / Art und Weise:</b> <span class="es">Salió corriendo. Aprendo escuchando música.</span></li>
<li><b>mit seguir/llevar/ir:</b> <span class="es">Sigue lloviendo. Llevo dos horas esperando.</span></li>
</ul>
<h3>Wann NICHT</h3>
<div class="tip"><b>Achtung:</b> Anders als im Englischen kann das Gerundio <b>nicht</b> als Substantiv oder Adjektiv stehen. Falsch: <span class="es">un libro interesando</span>. Richtig: <span class="es">un libro interesante</span>. „Rauchen ist schlecht" = <span class="es">Fumar es malo</span> (Infinitiv!).</div>
<div class="ex"><i>Estaba leyendo cuando llegaste. Pasó la tarde estudiando.</i></div>
`,
  items: [
    {"type":"mc","q":"Welche Verwendung des Gerundiums ist korrekt?","choices":["Una chica hablando español","Entró corriendo","Viendo es creyendo","El problema siendo difícil"],"correct":1,"explain":"entró corriendo = er kam hereingelaufen (modal). *Una chica hablando → que habla. *Viendo es creyendo ist im Spanischen falsch."},
    {"type":"fill","q":"\"___ más, aprobarás el examen.\"","answer":"Estudiando","explain":"Gerundium am Satzanfang = kausal/konditional: Wenn/indem du mehr lernst."},
    {"type":"translate","q":"Ich lebe seit drei Jahren hier.","answer":"Llevo tres años viviendo aquí","hint":"llevar + Gerundium für Zeitdauer","explain":"llevar + tiempo + Gerundium = seit X Zeit tun. Llevo tres años viviendo aquí."},
    {"type":"sort","words":["encontré","llorando","la","en","el","parque"],"answer":"La encontré llorando en el parque","explain":"Gerundium als gleichzeitige Handlung: ich fand sie, während sie weinte."},
    {"type":"mc","q":"\"Sigue ___ sin parar desde esta mañana.\"","choices":["llorar","llover","lloviendo","lloverá"],"correct":2,"explain":"seguir + Gerundium = weiterhin. seguir lloviendo = es regnet weiterhin."},
    {"type":"fill","q":"\"___ tan inteligente, no entiende lo básico.\"","answer":"Siendo","explain":"Gerundium konzessiv (= obwohl): Siendo tan inteligente = obwohl er so intelligent ist."},
    {"type":"translate","q":"Er arbeitet, indem er Musik hört.","answer":"Trabaja escuchando música","hint":"Gerundium modal: wie er etwas tut","explain":"Gerundium modal = auf welche Art und Weise. trabaja escuchando música."},
    {"type":"mc","q":"Welcher Satz ist FALSCH?","choices":["Lleva años estudiando","Saliendo de casa la vi","El chico corriendo es mi hermano","Entró silbando"],"correct":2,"explain":"*El chico corriendo es mi hermano ist falsch. Richtig: El chico que corre / que está corriendo. Gerundium ist kein Adjektiv!"},
    {"type":"sort","words":["continúa","el","proyecto","avanzando","bien"],"answer":"El proyecto continúa avanzando bien","explain":"continuar + Gerundium = weiterhin vorankommen."},
    {"type":"translate","q":"Als sie das Haus verließ, sah sie ihn.","answer":"Saliendo de casa lo vio","hint":"Gerundium temporal: gleichzeitig/kurz vorher","explain":"Gerundium temporal: beim Verlassen des Hauses = Saliendo de casa."}
  ],
},
{
  id: "C1_finales_temporales", legacy: true,
  name: "Finales y temporales",
  de: "Final- & Temporalsätze mit Konjunktiv",
  desc: "para que / cuando / hasta que / antes de que + Subj.",
  area: "modo",
  article: `
<h3>Final- und Temporalsätze</h3>
<p>Beide stehen oft im <b>Subjuntivo</b>, wenn sie sich auf Nicht-Erfülltes oder die Zukunft beziehen.</p>
<h3>Finalsätze (Zweck): para que, a fin de que</h3>
<p>Immer Subjuntivo (bei Subjektwechsel):</p>
<div class="ex"><i>Te lo explico <b>para que</b> lo <b>entiendas</b>. · (gleiches Subjekt: para + Infinitiv → para entenderlo)</i></div>
<h3>Temporalsätze: cuando, hasta que, en cuanto, antes de que</h3>
<table>
<thead><tr><th>Bezug</th><th>Modus</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>Zukunft</td><td>Subjuntivo</td><td>Cuando <b>llegues</b>, llámame.</td></tr>
<tr><td>Gewohnheit/Vergangenheit</td><td>Indikativ</td><td>Cuando <b>llego</b>, siempre como.</td></tr>
</tbody>
</table>
<div class="tip"><b>antes de que</b> verlangt <b>immer</b> Subjuntivo: <span class="es">Antes de que te vayas, dime la verdad.</span></div>
`,
  items: [
    {"type":"mc","q":"\"Lo explico ___ (entender, vosotros) mejor.\"","choices":["para que entendéis","para que entendáis","para que entenderéis","para entendáis"],"correct":1,"explain":"para que + immer Subjuntivo: para que entendáis."},
    {"type":"fill","q":"\"Llámame cuando ___ (llegar, tú).\"","answer":"llegues","explain":"Temporalsatz + Zukunft → Subjuntivo: cuando llegues."},
    {"type":"translate","q":"Warte, bis ich fertig bin.","answer":"Espera hasta que termine","hint":"hasta que + Zukunft → Subjuntivo","explain":"hasta que + Subjuntivo für Zukunft: hasta que termine."},
    {"type":"sort","words":["en","pueda","cuanto","te","llamo"],"answer":"En cuanto pueda te llamo","explain":"en cuanto + Subjuntivo = sobald ich kann. Zukunftsbezug → Subjuntivo."},
    {"type":"mc","q":"\"Siempre me llama cuando ___ (volver) a casa.\" (Gewohnheit)","choices":["vuelve","vuelva","volvería","volvió"],"correct":0,"explain":"Gewohnheit in der Gegenwart → Indicativo: cuando vuelve."},
    {"type":"fill","q":"\"Te lo digo antes de que ___ (irse, tú).\"","answer":"te vayas","explain":"antes de que + immer Subjuntivo, auch bei Gewohnheit."},
    {"type":"translate","q":"Sobald sie ankommt, beginnen wir.","answer":"Tan pronto como llegue, empezamos","hint":"tan pronto como + Subjuntivo","explain":"tan pronto como = sobald. Zukunft → Subjuntivo: llegue."},
    {"type":"mc","q":"\"Salí ___ (dejar) de llover.\"","choices":["después de que dejó","después de que deje","después de que dejara","para que deje"],"correct":0,"explain":"Vergangenheit → Indicativo: después de que dejó. Nur Zukunft verlangt Subjuntivo."},
    {"type":"sort","words":["para","que","estés","lo","hago","contento"],"answer":"Lo hago para que estés contento","explain":"para que + Subjuntivo = Finalsatz. Immer Subjuntivo."},
    {"type":"translate","q":"Ruf mich an, sobald du kannst.","answer":"Llámame en cuanto puedas","hint":"en cuanto + Subjuntivo","explain":"en cuanto + Subjuntivo für Zukunft: en cuanto puedas."}
  ],
},
{
  id: "C1_ser_estar_full", legacy: true,
  name: "Ser/Estar: lista completa",
  de: "Ser/Estar – Bedeutungswandel vollständige Liste",
  desc: "rico, vivo, muerto, malo, bueno, listo, seguro, nuevo...",
  area: "ser-estar",
  article: `
<h3>Ser/Estar — fortgeschrittene Fälle</h3>
<p>Über die Grundregeln hinaus gibt es feine Unterschiede.</p>
<h3>Ort: ser vs. estar</h3>
<ul>
<li><b>estar</b> für die Lage von Dingen/Personen: <span class="es">El museo está en el centro.</span></li>
<li><b>ser</b> für den Ort eines <b>Ereignisses</b>: <span class="es">La fiesta es en mi casa.</span></li>
</ul>
<h3>Passiv</h3>
<p><b>ser</b> + Partizip = Vorgang; <b>estar</b> + Partizip = Ergebnis/Zustand (siehe Passiv-Lektion).</p>
<h3>Feste Wendungen mit estar</h3>
<div class="ex"><i>estar de acuerdo, estar de viaje, estar de moda, estar a punto de, estar para + inf.</i></div>
<h3>Wertungen mit ser</h3>
<p>Unpersönliche Wertung: <span class="es">Es importante / necesario / posible que…</span> (+ Subjuntivo).</p>
<div class="tip"><b>Eindruck:</b> <span class="es">estar</span> drückt subjektive Wahrnehmung aus: <span class="es">La sopa está rica</span> (sie schmeckt mir) vs. <span class="es">es rica</span> (ist generell gut).</div>
`,
  items: [
    {"type":"mc","q":"\"Este pastel ___ riquísimo.\" (lecker)","choices":["es","está","fue","sea"],"correct":1,"explain":"estar rico = lecker (Zustand). ser rico = reich (Eigenschaft). Pastel lecker → está."},
    {"type":"fill","q":"\"Cuidado, ___ (estar/ser) listo el veneno.\" (bereit)","answer":"está","explain":"estar listo = bereit. ser listo = klug/clever."},
    {"type":"translate","q":"Er ist böse (moralisch), aber heute ist er krank.","answer":"Es malo pero hoy está malo","hint":"ser malo=böse, estar malo=krank","explain":"ser malo = moralisch schlecht. estar malo = körperlich krank."},
    {"type":"sort","words":["segura","está","de","que","tiene","razón","ella"],"answer":"Ella está segura de que tiene razón","explain":"estar seguro de = überzeugt sein. ser seguro = sicher (Ort/Objekt)."},
    {"type":"mc","q":"\"El apartamento ___ nuevo.\" (renoviert, wie neu)","choices":["es","está","sea","esté"],"correct":1,"explain":"estar nuevo = wie neu/renoviert. ser nuevo = brandneu (noch nie benutzt)."},
    {"type":"fill","q":"\"No te preocupes, ya ___ muerto.\" (gestorben sein, Zustand)","answer":"está","explain":"estar muerto = tot sein (Zustand nach dem Sterben). ser mortal = sterblich sein."},
    {"type":"translate","q":"Sie ist aufmerksam von Natur aus, aber heute ist sie besonders zugewandt.","answer":"Es atenta pero hoy está muy atenta","hint":"ser atento=aufmerksame Person, estar atento=gerade aufmerksam","explain":"ser atento = aufmerksamer Charakter. estar atento = im Moment aufmerksam."},
    {"type":"mc","q":"\"¿___ despierto? Son las 6.\" (wach, Zustand)","choices":["Eres","Estás","Seas","Estás siendo"],"correct":1,"explain":"estar despierto = wach sein (Zustand). ser despierto = aufgeweckt/schlau (Eigenschaft)."},
    {"type":"sort","words":["interesado","está","el","tema","en","muy"],"answer":"Está muy interesado en el tema","explain":"estar interesado = interessiert sein (Zustand/Reaktion). ser interesante = interessant sein (Eigenschaft)."},
    {"type":"translate","q":"Das Essen ist gut (qualitativ), aber heute schmeckt es besonders gut.","answer":"La comida es buena pero hoy está muy buena","hint":"ser bueno=qualitativ gut, estar bueno=lecker/schmackhaft","explain":"ser bueno = gute Qualität. estar bueno = lecker, gut schmecken."}
  ],
},
{
  id: "C1_subj_sustantivas", legacy: true,
  name: "Subjuntivo en oraciones sustantivas",
  de: "Konjunktiv in Substantivsätzen – que + Subj.",
  desc: "Wollen, Fühlen, Bewerten — vollständige Auslöser-Liste",
  area: "modo",
  article: `
<h3>Subjuntivo in Nebensätzen</h3>
<p>In Objektsätzen mit <b>que</b> entscheidet der Hauptsatz über Indikativ oder Subjuntivo.</p>
<h3>Subjuntivo-Auslöser</h3>
<ul>
<li><b>Wunsch/Wille:</b> querer, desear, esperar que…</li>
<li><b>Gefühl:</b> alegrarse de, sentir, temer que…</li>
<li><b>Wertung:</b> es bueno/importante/raro que…</li>
<li><b>Zweifel/Verneinung:</b> dudar que, no creer que, no es verdad que…</li>
</ul>
<h3>Indikativ-Auslöser</h3>
<p>Aussage/Gewissheit: <b>creer que, pensar que, es verdad que, saber que</b> (+ Indikativ).</p>
<table>
<thead><tr><th>bejaht</th><th>verneint</th></tr></thead>
<tbody>
<tr><td>Creo que <b>es</b> verdad.</td><td>No creo que <b>sea</b> verdad.</td></tr>
<tr><td>Es seguro que <b>viene</b>.</td><td>No es seguro que <b>venga</b>.</td></tr>
</tbody>
</table>
<div class="tip"><b>Schlüssel:</b> Verneinung von „Gewissheits-Verben" kippt oft in den Subjuntivo.</div>
`,
  items: [
    {"type":"mc","q":"\"Quiero ___ (venir, tú) a la fiesta.\"","choices":["vienes","vengas","vendrías","venías"],"correct":1,"explain":"querer que + verschiedene Subjekte → Subjuntivo: vengas."},
    {"type":"fill","q":"\"Me alegra que ___ (estar, tú) bien.\"","answer":"estés","explain":"Emotionsverben + que → Subjuntivo. estar→estés."},
    {"type":"translate","q":"Es ist wichtig, dass du täglich übst.","answer":"Es importante que practiques cada día","hint":"es importante que + Subjuntivo","explain":"Bewertungsausdrücke + que → Subjuntivo."},
    {"type":"sort","words":["que","no","creo","sepa","la","respuesta"],"answer":"No creo que sepa la respuesta","explain":"no creer que → Subjuntivo: sepa."},
    {"type":"mc","q":"\"Es probable que ___ (llover) mañana.\"","choices":["llueve","lloverá","llueva","llovía"],"correct":2,"explain":"es probable que → immer Subjuntivo. llover→llueva."},
    {"type":"fill","q":"\"Te recomiendo que ___ (leer) este libro.\"","answer":"leas","explain":"Verben der Empfehlung + que → Subjuntivo: leas."},
    {"type":"translate","q":"Ich zweifle daran, dass das stimmt.","answer":"Dudo que eso sea verdad","hint":"dudar que + Subjuntivo","explain":"dudar que → Subjuntivo. ser→sea."},
    {"type":"mc","q":"\"Es raro que no ___ (llamar, él) todavía.\"","choices":["ha llamado","llama","haya llamado","llamó"],"correct":2,"explain":"es raro que + Subjuntivo Perfecto: haya llamado."},
    {"type":"sort","words":["necesario","es","descanses","que","más"],"answer":"Es necesario que descanses más","explain":"es necesario que → Subjuntivo: descanses."},
    {"type":"translate","q":"Ich hoffe, dass du die Prüfung bestehst.","answer":"Espero que apruebes el examen","hint":"esperar que + Subjuntivo","explain":"esperar que → Subjuntivo: apruebes."}
  ],
},
]);
