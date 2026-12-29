/* B1 — bisherige Themen (noch nicht überarbeitet, legacy:true). */
AK.add('B1', [
{
  id: "B1_pluscuamperfecto", legacy: true,
  name: "Pretérito Pluscuamperfecto",
  de: "Plusquamperfekt – Vorvergangenheit",
  desc: "había comido — was DAVOR schon passiert war",
  area: "tiempos",
  article: `
<h3>Die Vorvergangenheit</h3>
<p>Das <b>Pluscuamperfecto</b> beschreibt etwas, das <b>vor</b> einem anderen Vergangenheitsmoment schon passiert war (deutsch: „hatte … getan").</p>
<h3>Bildung: Imperfecto von haber + Partizip</h3>
<table>
<thead><tr><th>haber (Imperfecto)</th><th>+ Partizip</th></tr></thead>
<tbody>
<tr><td>había / habías / había</td><td rowspan="2">hablado · comido · vivido</td></tr>
<tr><td>habíamos / habíais / habían</td></tr>
</tbody>
</table>
<div class="ex"><i>Cuando llegué, la película ya <b>había empezado</b>. · Nunca había probado el sushi antes de ese día.</i></div>
<div class="tip"><b>Signalwörter:</b> <span class="es">ya, todavía no, antes, nunca (… antes)</span> — sie betonen die Vorzeitigkeit.</div>
`,
  items: [
    {"type":"mc","q":"\"Cuando llegué, ella ya ___ (comer).\"","choices":["comió","comía","había comido","ha comido"],"correct":2,"explain":"Pluscuamperfecto: Handlung VOR dem Ankommen."},
    {"type":"fill","q":"\"No ___ (estar, yo) nunca en Japón antes de ese viaje.\"","answer":"había estado","explain":"había + estado(Partizip von estar)."},
    {"type":"sort","words":["ya","se habían","cuando llegamos","ido","todos"],"answer":"cuando llegamos todos ya se habían ido","explain":"ya + Pluscuamperfecto: ya se habían ido."},
    {"type":"mc","q":"\"Todavía no ___ (terminar) cuando llegó el jefe.\"","choices":["terminó","había terminado","terminaba","ha terminado"],"correct":1,"explain":"todavía no + Pluscuamperf. für unabgeschlossene Vorhandlung."},
    {"type":"translate","q":"Er hatte noch nie Flamenco gesehen.","answer":"Nunca había visto el flamenco","hint":"ver → visto","explain":"nunca + Pluscuamperfecto: nunca había visto."},
    {"type":"fill","q":"\"Me di cuenta de que ___ (olvidar, yo) las llaves.\"","answer":"había olvidado","explain":"había olvidado: ich hatte die Schlüssel vergessen(davor)."},
    {"type":"mc","q":"\"Cuando la llamé, ya ___ (salir) de casa.\"","choices":["salió","salía","había salido","ha salido"],"correct":2,"explain":"Abgeschlossen VOR dem Anruf → Pluscuamperfecto."},
    {"type":"fill","q":"\"Los estudiantes ___ (estudiar) toda la noche antes del examen.\"","answer":"habían estudiado","explain":"habían + estudiado."},
    {"type":"mc","q":"Welcher Satz nutzt Pluscuamperfecto korrekt?","choices":["Cuando llegué, ella comió ya.","Cuando llegué, ella ya había comido.","Cuando llegué, ella ya ha comido."],"correct":1,"explain":"ya + Pluscuamperfecto für Handlung vor Vergangenheitspunkt."},
    {"type":"translate","q":"Wir hatten das Essen bestellt, bevor er ankam.","answer":"Habíamos pedido la comida antes de que él llegara","hint":"antes de que + Subj.","explain":"habíamos pedido + antes de que llegara."}
  ],
},
{
  id: "B1_futuro", legacy: true,
  name: "Futuro simple",
  de: "Zukunft einfach – hablaré/comeré",
  desc: "Pläne, Versprechen, Vermutungen in der Gegenwart",
  area: "tiempos",
  article: `
<h3>Das Futuro simple</h3>
<p>Drückt <b>Zukunft, Versprechen</b> und <b>Vermutungen über die Gegenwart</b> aus.</p>
<h3>Bildung: Infinitiv + Endung</h3>
<p>Für alle drei Gruppen gleich — die Endung wird an den <b>ganzen Infinitiv</b> gehängt:</p>
<table>
<thead><tr><th>Person</th><th>Endung</th><th>hablar</th></tr></thead>
<tbody>
<tr><td>yo</td><td>-é</td><td>hablaré</td></tr>
<tr><td>tú</td><td>-ás</td><td>hablarás</td></tr>
<tr><td>él/ella</td><td>-á</td><td>hablará</td></tr>
<tr><td>nosotros</td><td>-emos</td><td>hablaremos</td></tr>
<tr><td>vosotros</td><td>-éis</td><td>hablaréis</td></tr>
<tr><td>ellos</td><td>-án</td><td>hablarán</td></tr>
</tbody>
</table>
<h3>Unregelmäßige Stämme</h3>
<div class="ex"><i>tener→<b>tendr-</b> · poner→pondr- · salir→saldr- · venir→vendr- · poder→podr- · hacer→<b>har-</b> · decir→<b>dir-</b> · querer→querr- · saber→sabr-</i></div>
<h3>Vermutung in der Gegenwart</h3>
<p><span class="es">¿Qué hora será?</span> (Wie spät mag es wohl sein?) · <span class="es">Estará en casa.</span> (Er wird wohl zu Hause sein.)</p>
`,
  items: [
    {"type":"mc","q":"\"Manana yo ___ (llamar) a mi abuela.\"","choices":["llamo","llamaria","llamare","llame"],"correct":2,"explain":"Der Futuro simple verwendet die Endung direkt am Infinitiv: llamare."},
    {"type":"fill","q":"Completa: \"Nosotros ___ (salir) temprano.\"","answer":"saldremos","explain":"salir hat den Stamm saldr-: saldremos."},
    {"type":"mc","q":"Welche Vermutung in der Gegenwart ist korrekt?","choices":["Donde estara Juan?","Donde estaba Juan?","Donde esta Juan ayer?","Donde estaria Juan manana?"],"correct":0,"explain":"Der Futuro kann auch Vermutung in der Gegenwart ausdruecken: Dónde estará Juan?"},
    {"type":"fill","q":"Completa: \"Te lo ___ (decir) manana.\"","answer":"dire","explain":"decir bildet den Stamm dir-: dire."},
    {"type":"sort","words":["cuando","llegue","te","a casa","llamare"],"answer":"cuando llegue a casa te llamare","explain":"Im Hauptsatz steht hier Futuro: te llamare."},
    {"type":"translate","q":"Uebersetze: \"In zwei Jahren werden wir in Spanien leben.\"","answer":"En dos anos viviremos en Espana","hint":"vivir im Futuro","explain":"viviremos = wir werden leben."},
    {"type":"mc","q":"\"Ellos ___ (tener) que esperar hasta mañana.\"","choices":["tiendrán","tendrán","tendréis","tenrán"],"correct":1,"explain":"tener Futuro: tendr- + -án = tendrán."},
    {"type":"fill","q":"\"¿Quién ___ (venir) a la fiesta?\"","answer":"vendrá","explain":"venir: vendr- + -á = vendrá."},
    {"type":"mc","q":"\"¿Cuántos años ___ ella?\" (Vermutung Gegenwart)","choices":["tiene","tendrá","tuvo","ha tenido"],"correct":1,"explain":"Futuro für Gegenwartsvermutung: tendrá = sie mag wohl ... Jahre alt sein."},
    {"type":"translate","q":"Nächstes Jahr werden wir in Spanien wohnen.","answer":"El año que viene viviremos en España","hint":"vivir Futuro: vivir-","explain":"viviremos = wir werden wohnen."}
  ],
},
{
  id: "B1_condicional", legacy: true,
  name: "Condicional simple",
  de: "Konditional – würde…/hätte…",
  desc: "Höflichkeit, Ratschläge, irreale Gegenwart",
  area: "tiempos",
  article: `
<h3>Das Condicional simple</h3>
<p>Entspricht dem deutschen „würde / könnte / hätte gern". Verwendung: <b>Höflichkeit, Ratschläge, irreale Gegenwart, Vermutung über Vergangenheit</b>.</p>
<h3>Bildung: Infinitiv + -ía-Endungen</h3>
<table>
<thead><tr><th>Person</th><th>Endung</th><th>hablar</th></tr></thead>
<tbody>
<tr><td>yo / él</td><td>-ía</td><td>hablaría</td></tr>
<tr><td>tú</td><td>-ías</td><td>hablarías</td></tr>
<tr><td>nosotros</td><td>-íamos</td><td>hablaríamos</td></tr>
<tr><td>vosotros</td><td>-íais</td><td>hablaríais</td></tr>
<tr><td>ellos</td><td>-ían</td><td>hablarían</td></tr>
</tbody>
</table>
<p>Die <b>unregelmäßigen Stämme sind dieselben wie im Futuro</b> (tendr-, har-, dir-, podr-…).</p>
<div class="ex"><i>¿Podrías ayudarme? · Yo en tu lugar estudiaría más. · Me gustaría un café.</i></div>
<div class="tip"><b>Merke:</b> Futuro-Stamm + Imperfecto-Endung (-ía) = Condicional. Wer das Futuro kann, kann auch das Condicional.</div>
`,
  items: [
    {"type":"mc","q":"\"Yo ___ viajar mas, pero no tengo tiempo.\"","choices":["viajare","viajaria","viaje","viajaba"],"correct":1,"explain":"Der Condicional beschreibt hier einen Wunsch oder eine hypothetische Situation."},
    {"type":"fill","q":"Completa: \"Nosotros ___ (poder) ayudarte.\"","answer":"podriamos","explain":"poder verwendet den Stamm podr-: podriamos."},
    {"type":"mc","q":"Welche Form ist eine hoefliche Bitte?","choices":["Me ayudas?","Me ayudarias?","Me ayudas manana ayer?","Ayudame usted?"],"correct":1,"explain":"Der Condicional klingt als Bitte hoefflicher: Me ayudarias?"},
    {"type":"fill","q":"Completa: \"Ella dijo que ___ (venir) mas tarde.\"","answer":"vendria","explain":"venir bildet vendr-: vendria."},
    {"type":"sort","words":["yo","si fuera tu","lo haria"],"answer":"yo lo haria si fuera tu","explain":"Typisch ist die Kombination Condicional + si + Subjuntivo."},
    {"type":"translate","q":"Uebersetze: \"Ich moechte in einer kleineren Stadt wohnen.\"","answer":"Me gustaria vivir en una ciudad mas pequena","hint":"gustaria + infinitivo","explain":"Me gustaria ist eine sehr haeufige Form des Condicional."},
    {"type":"mc","q":"\"¿___ (poder, tú) ayudarme con esto?\"","choices":["Puedes","Podrías","Pudiste","Podrás"],"correct":1,"explain":"Höfliche Bitte → Condicional: podrías."},
    {"type":"fill","q":"\"Si fuera rico, ___ (comprar) una casa grande.\"","answer":"compraría","explain":"comprar Condicional: compraría."},
    {"type":"mc","q":"Welcher Stamm ist falsch?","choices":["poder → podr-","hacer → har-","querer → querr-","comer → comedr-"],"correct":3,"explain":"comer ist regelmäßig: comería. Nur 12 Verben haben unregelmäßige Stämme."},
    {"type":"translate","q":"Sie sollten mehr schlafen.","answer":"Deberían dormir más","hint":"deber Condicional → deberían","explain":"deber Condicional: deberían."}
  ],
},
{
  id: "B1_subjuntivo_pres", legacy: true,
  name: "Subjuntivo presente",
  de: "Konjunktiv Präsens",
  desc: "hable/coma — Wünsche, Zweifel, Emotionen, Empfehlungen",
  area: "modo",
  article: `
<h3>Was ist der Subjuntivo?</h3>
<p>Der <b>Subjuntivo</b> ist kein Tempus, sondern ein <b>Modus</b>. Er steht für Wünsche, Zweifel, Gefühle, Wertungen und Empfehlungen — meist im Nebensatz nach <b>que</b>.</p>
<h3>Bildung</h3>
<p>Vom <b>yo</b>-Stamm des Presente, dann „getauschte" Endungen (-ar bekommt e-, -er/-ir bekommt a-):</p>
<table>
<thead><tr><th>Person</th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead>
<tbody>
<tr><td>yo</td><td>hable</td><td>coma</td><td>viva</td></tr>
<tr><td>tú</td><td>hables</td><td>comas</td><td>vivas</td></tr>
<tr><td>él</td><td>hable</td><td>coma</td><td>viva</td></tr>
<tr><td>nosotros</td><td>hablemos</td><td>comamos</td><td>vivamos</td></tr>
<tr><td>ellos</td><td>hablen</td><td>coman</td><td>vivan</td></tr>
</tbody>
</table>
<h3>Wichtige unregelmäßige</h3>
<div class="ex"><i>ser→sea · estar→esté · ir→vaya · haber→haya · saber→sepa · dar→dé</i></div>
<h3>Typische Auslöser</h3>
<p><b>Querer que, esperar que, ojalá, es importante que, dudar que, no creer que, para que, cuando</b> (Zukunft).</p>
<div class="ex"><i>Quiero que vengas. Ojalá llueva. Es importante que estudies. No creo que sea verdad.</i></div>
`,
  items: [
    {"type":"mc","q":"\"Quiero que tú ___ (venir) mañana.\"","choices":["vienes","vendrás","vengas","ven"],"correct":2,"explain":"querer que → Subjuntivo. venir: venga/vengas/venga..."},
    {"type":"fill","q":"\"Es importante que vosotros ___ (estudiar).\"","answer":"estudiéis","explain":"-ar Subj. 2.Pl.: -éis → estudiéis."},
    {"type":"mc","q":"\"Espero que él ___ (estar) bien.\"","choices":["está","estará","estuviera","esté"],"correct":3,"explain":"esperar que → Subjuntivo. estar: esté/estés/esté..."},
    {"type":"fill","q":"\"No creo que eso ___ (ser) verdad.\"","answer":"sea","explain":"ser Subj.: sea/seas/sea/seamos/seáis/sean."},
    {"type":"sort","words":["quiero","que","conmigo","vengas","tú"],"answer":"quiero que tú vengas conmigo","explain":"querer que + Subjuntivo Präsens."},
    {"type":"mc","q":"\"Me alegra que ___ (hacer) buen tiempo.\"","choices":["hace","hacía","haga","hará"],"correct":2,"explain":"Emotion + que → Subj. hacer: haga/hagas..."},
    {"type":"translate","q":"Es ist nötig, dass du kommst.","answer":"Es necesario que vengas","hint":"es necesario que + Subj.","explain":"vengas = Subj. von venir."},
    {"type":"fill","q":"\"Ojalá ___ (tener, nosotros) más tiempo.\"","answer":"tengamos","explain":"ojalá → Subj.: tengamos(tener)."},
    {"type":"mc","q":"\"Busco un piso que ___ (tener) terraza.\" (noch unbekannt)","choices":["tiene","tenga","tendrá","tuviera"],"correct":1,"explain":"Indefiniter Relativsatz(Objekt unbekannt) → Subj.: tenga."},
    {"type":"sort","words":["no creo","llegue","a tiempo","que","ella"],"answer":"no creo que ella llegue a tiempo","explain":"no creer que → Subj.: llegue."}
  ],
},
{
  id: "B1_imperativo", legacy: true,
  name: "Imperativo afirmativo y negativo",
  de: "Imperativ – Befehle & Verbote",
  desc: "Habla/Ven/Haz — No hables/No lo hagas",
  area: "modo",
  article: `
<h3>Befehle und Aufforderungen</h3>
<p>Der <b>Imperativo</b> drückt Befehle, Bitten und Ratschläge aus. Affirmativ und negativ werden unterschiedlich gebildet.</p>
<h3>Affirmativ</h3>
<table>
<thead><tr><th>Person</th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead>
<tbody>
<tr><td>tú</td><td>habla</td><td>come</td><td>vive</td></tr>
<tr><td>usted</td><td>hable</td><td>coma</td><td>viva</td></tr>
<tr><td>vosotros</td><td>hablad</td><td>comed</td><td>vivid</td></tr>
<tr><td>ustedes</td><td>hablen</td><td>coman</td><td>vivan</td></tr>
</tbody>
</table>
<p>Unregelmäßige tú-Formen: <span class="es">di (decir), haz (hacer), ve (ir), pon (poner), sal (salir), sé (ser), ten (tener), ven (venir)</span>.</p>
<h3>Negativ = Subjuntivo</h3>
<p>Die Verneinung nutzt den Subjuntivo: <span class="es">No hables. No comas. No vengas.</span></p>
<div class="ex"><i>¡Habla más despacio! · ¡Ven aquí! · No hables tan rápido. · Haz la tarea.</i></div>
`,
  items: [
    {"type":"mc","q":"Welche Form ist ein bejahter Imperativ fuer tu?","choices":["Hablas mas despacio.","Habla mas despacio.","Hable mas despacio.","Hablas despacio!"],"correct":1,"explain":"Der bejahte tu-Imperativ von hablar ist habla."},
    {"type":"fill","q":"Completa: \"No ___ (comer) tanto azucar.\"","answer":"comas","explain":"Der negative Imperativ fuer tu verwendet den Subjuntivo: no comas."},
    {"type":"mc","q":"Welche unregelmaessige Form ist korrekt?","choices":["Haz la tarea.","Hace la tarea.","Haga la tarea tu.","Has la tarea."],"correct":0,"explain":"hacer hat den unregelmaessigen Imperativ haz."},
    {"type":"fill","q":"Completa: \"___ (venir, tu) aqui ahora.\"","answer":"ven","explain":"venir bildet den unregelmaessigen Imperativ ven."},
    {"type":"sort","words":["no","me","digas","eso"],"answer":"no me digas eso","explain":"Beim negativen Imperativ stehen die Pronomen vor dem Verb."},
    {"type":"translate","q":"Uebersetze: \"Seid ruhig und hoert zu!\"","answer":"Estad tranquilos y escuchad","hint":"vosotros-Imperativ","explain":"Im vosotros-Imperativ endet das Verb oft auf -d: escuchad."},
    {"type":"mc","q":"Imperativ \"tú\" von salir?","choices":["sale","salga","sal","sals"],"correct":2,"explain":"salir hat den unregelmäßigen Imperativ: sal."},
    {"type":"fill","q":"\"___ (Escuchar, tú) bien!\"","answer":"Escucha","explain":"-ar Imperativ tú: 3. Sing. Presente → escucha."},
    {"type":"mc","q":"Negativer Imperativ \"ir\" für tú?","choices":["no va","no vaya","no ve","no vayas"],"correct":3,"explain":"Neg. Imperativ = Subjuntivo Präsens tú-Form: no vayas."},
    {"type":"sort","words":["todo","dímelo","por favor"],"answer":"dímelo todo por favor","explain":"Bejahter Imperativ + Pronomen angehängt: dímelo."}
  ],
},
{
  id: "B1_ser_estar_adv", legacy: true,
  name: "Ser/Estar cambios semánticos",
  de: "Ser/Estar – Bedeutungsunterschiede",
  desc: "ser aburrido ≠ estar aburrido — Vollständige Liste",
  area: "ser-estar",
  article: `
<h3>Bedeutungswechsel ser/estar</h3>
<p>Viele Adjektive ändern je nach <b>ser</b> oder <b>estar</b> die Bedeutung. ser = Eigenschaft/Wesen, estar = Zustand/Eindruck.</p>
<table>
<thead><tr><th>Adjektiv</th><th>ser (Eigenschaft)</th><th>estar (Zustand)</th></tr></thead>
<tbody>
<tr><td>aburrido</td><td>langweilig</td><td>gelangweilt</td></tr>
<tr><td>listo</td><td>schlau</td><td>fertig/bereit</td></tr>
<tr><td>rico</td><td>reich</td><td>lecker</td></tr>
<tr><td>malo</td><td>schlecht/böse</td><td>krank</td></tr>
<tr><td>bueno</td><td>gut</td><td>gesund/lecker</td></tr>
<tr><td>verde</td><td>grün (Farbe)</td><td>unreif</td></tr>
<tr><td>vivo</td><td>lebhaft</td><td>am Leben</td></tr>
<tr><td>orgulloso</td><td>hochmütig</td><td>stolz (auf)</td></tr>
</tbody>
</table>
<div class="ex"><i>Juan es aburrido. (er ist langweilig) ≠ Juan está aburrido. (er langweilt sich)</i></div>
<div class="tip"><b>Merke:</b> Bei <b>estar</b> schwingt oft „im Moment / anders als erwartet" mit: <span class="es">¡Qué guapa estás hoy!</span></div>
`,
  items: [
    {"type":"mc","q":"Welche Bedeutung ist korrekt? \"Juan es aburrido.\"","choices":["Juan ist gelangweilt.","Juan ist langweilig.","Juan ist muede.","Juan ist bereit."],"correct":1,"explain":"ser aburrido beschreibt eine Eigenschaft: langweilig."},
    {"type":"fill","q":"Completa: \"Hoy Juan ___ aburrido.\"","answer":"esta","explain":"estar aburrido bedeutet gelangweilt sein."},
    {"type":"mc","q":"Welche Aussage bedeutet \"das Essen schmeckt lecker\"?","choices":["La comida es rica.","La comida esta rica.","La comida es lista.","La comida esta segura."],"correct":1,"explain":"estar rico beschreibt den aktuellen Geschmack: lecker."},
    {"type":"fill","q":"Completa: \"Mi hermana ya ___ lista para salir.\"","answer":"esta","explain":"estar listo bedeutet bereit sein."},
    {"type":"sort","words":["es","muy","listo","tu hermano"],"answer":"tu hermano es muy listo","explain":"ser listo bedeutet klug sein."},
    {"type":"translate","q":"Uebersetze: \"Mein Grossvater lebt noch.\"","answer":"Mi abuelo esta vivo","hint":"vivo mit estar","explain":"estar vivo beschreibt den Zustand, am Leben zu sein."},
    {"type":"mc","q":"Was bedeutet \"El niño es muy vivo\"?","choices":["Das Kind lebt gerade.","Das Kind ist sehr aufgeweckt/lebhaft.","Das Kind ist gerade aktiv.","Das Kind ist wach."],"correct":1,"explain":"ser vivo = lebhaft/aufgeweckt (Charaktereigenschaft)."},
    {"type":"fill","q":"\"Este pescado ___ bueno.\" (es schmeckt lecker)","answer":"está","explain":"estar bueno = lecker schmecken (aktueller Zustand)."},
    {"type":"mc","q":"Was bedeutet \"María está muerta\"?","choices":["María ist tot als Charakter.","María ist gestorben.","María ist sehr müde.","María fühlt sich tot."],"correct":1,"explain":"estar muerto = gestorben sein."},
    {"type":"translate","q":"Er ist überzeugt, dass das stimmt.","answer":"Está seguro de que es verdad","hint":"überzeugt sein → estar seguro","explain":"estar seguro = überzeugt sein. ser seguro = (Ort) ist sicher."}
  ],
},
{
  id: "B1_perifrasis", legacy: true,
  name: "Perífrasis verbales",
  de: "Verbale Umschreibungen",
  desc: "estar+gerundio — ir a — acabar de — tener que",
  area: "verbo",
  article: `
<h3>Verbale Umschreibungen</h3>
<p><b>Perífrasis</b> = Hilfsverb + Verbform (Infinitiv, Gerundium oder Partizip). Sie verleihen Nuancen wie Verlauf, Beginn oder Pflicht.</p>
<table>
<thead><tr><th>Periphrase</th><th>Bedeutung</th><th>Beispiel</th></tr></thead>
<tbody>
<tr><td>estar + gerundio</td><td>gerade dabei sein</td><td>Estoy comiendo.</td></tr>
<tr><td>ir a + inf.</td><td>nahe Zukunft</td><td>Voy a salir.</td></tr>
<tr><td>acabar de + inf.</td><td>gerade eben getan</td><td>Acabo de llegar.</td></tr>
<tr><td>volver a + inf.</td><td>wieder tun</td><td>Vuelvo a empezar.</td></tr>
<tr><td>tener que + inf.</td><td>müssen</td><td>Tengo que estudiar.</td></tr>
<tr><td>hay que + inf.</td><td>man muss (unpers.)</td><td>Hay que trabajar.</td></tr>
<tr><td>empezar a + inf.</td><td>anfangen zu</td><td>Empecé a leer.</td></tr>
<tr><td>seguir + gerundio</td><td>weiterhin tun</td><td>Sigo estudiando.</td></tr>
</tbody>
</table>
<div class="ex"><i>Acabo de comer, así que no tengo hambre. Estoy aprendiendo español y voy a seguir practicando.</i></div>
`,
  items: [
    {"type":"mc","q":"Welche Umschreibung drueckt eine nahe Zukunft aus?","choices":["estar + gerundio","ir a + infinitivo","volver a + infinitivo","acabar de + infinitivo"],"correct":1,"explain":"ir a + infinitivo drueckt oft die nahe Zukunft aus."},
    {"type":"fill","q":"Completa: \"Ahora mismo ___ (estudiar) para el examen.\"","answer":"estoy estudiando","explain":"estar + gerundio beschreibt eine laufende Handlung."},
    {"type":"mc","q":"Welche Form bedeutet \"gerade erst gemacht haben\"?","choices":["voy a comer","acabo de comer","suelo comer","dejo de comer"],"correct":1,"explain":"acabar de + infinitivo bedeutet: gerade erst etwas getan haben."},
    {"type":"fill","q":"Completa: \"Manana ___ (ir) a visitar a mis abuelos.\"","answer":"voy a","explain":"voy a visitar = ich werde besuchen / ich habe vor zu besuchen."},
    {"type":"sort","words":["volver","voy","a","a","intentarlo"],"answer":"voy a volver a intentarlo","explain":"volver a + infinitivo bedeutet etwas wieder tun."},
    {"type":"translate","q":"Uebersetze: \"Ich pflege sonntags spaet aufzustehen.\"","answer":"Suelo levantarme tarde los domingos","hint":"soler + infinitivo","explain":"soler + infinitivo beschreibt Gewohnheiten."},
    {"type":"mc","q":"Welche Umschreibung drückt eine Gewohnheit aus?","choices":["ir a+inf.","soler+inf.","acabar de+inf.","tener que+inf."],"correct":1,"explain":"soler+inf. = Gewohnheit: suelo levantarme temprano."},
    {"type":"fill","q":"\"Ella ___ (dejar) de fumar hace dos años.\"","answer":"dejó de","explain":"dejar de+inf. = aufhören zu tun."},
    {"type":"mc","q":"Was bedeutet \"Lleva tres horas esperando\"?","choices":["Er wartete drei Stunden.","Er wartet seit drei Stunden.","Er wird drei Stunden warten.","Er fängt gerade an."],"correct":1,"explain":"llevar+gerundio = seit X Zeit tun (andauernd)."},
    {"type":"sort","words":["voy a","hablar","del problema","con ella"],"answer":"voy a hablar del problema con ella","explain":"ir a+inf. = nahe Zukunft: voy a hablar."}
  ],
},
{
  id: "B1_indef_vs_imperf", legacy: true,
  name: "Indefinido vs. Imperfecto",
  de: "Einfache vs. unvollendete Vergangenheit – der Unterschied",
  desc: "Abgeschlossen vs. Hintergrund — ayer comí / siempre comía",
  area: "tiempos",
  article: `
<h3>Der Kernunterschied</h3>
<p>Beide sind Vergangenheit — aber mit anderer Sichtweise:</p>
<table>
<thead><tr><th>Indefinido</th><th>Imperfecto</th></tr></thead>
<tbody>
<tr><td>abgeschlossene Handlung</td><td>andauernd / Hintergrund</td></tr>
<tr><td>Schnappschuss</td><td>laufender Film</td></tr>
<tr><td>einmalig, mit Zeitpunkt</td><td>Gewohnheit, Wiederholung</td></tr>
<tr><td>ayer, el lunes, en 2010</td><td>siempre, todos los días, antes</td></tr>
</tbody>
</table>
<h3>Das Zusammenspiel</h3>
<p>Oft im selben Satz: der <b>Imperfecto</b> liefert den Hintergrund, der <b>Indefinido</b> das einbrechende Ereignis.</p>
<div class="ex"><i>Mientras <b>dormía</b> (Hintergrund), <b>sonó</b> (Ereignis) el teléfono.</i></div>
<ul>
<li><span class="es">Ayer comí paella.</span> (einmal, abgeschlossen → Indefinido)</li>
<li><span class="es">De niño comía paella todos los domingos.</span> (Gewohnheit → Imperfecto)</li>
</ul>
<div class="tip"><b>Tipp:</b> „Was geschah?" → Indefinido. „Wie war es / was war gerade los?" → Imperfecto.</div>
`,
  items: [
    {"type":"mc","q":"\"Cuando era niña, ___ (vivir) en Berlín.\"","choices":["viví","vivía","he vivido","vivo"],"correct":1,"explain":"Imperfecto für Zustände in der Kindheit. cuando era niña = Hintergrund → Imperfecto."},
    {"type":"fill","q":"\"Ayer ___ (llamar) a mi madre.\" (einmaliges Ereignis)","answer":"llamé","explain":"ayer + abgeschlossene Handlung → Indefinido: llamé."},
    {"type":"translate","q":"Während sie kochte, hörte sie Musik.","answer":"Mientras cocinaba, escuchaba música","hint":"zwei gleichzeitige Hintergrundhandlungen → beide Imperfecto","explain":"Gleichzeitige andauernde Handlungen → beide Imperfecto."},
    {"type":"sort","words":["leía","sonó","cuando","el","teléfono"],"answer":"Leía cuando sonó el teléfono","explain":"Imperfecto(Hintergrund) + cuando + Indefinido(Unterbrechung)."},
    {"type":"mc","q":"\"De niño, ___ (jugar) al fútbol todos los días.\"","choices":["jugué","jugaba","he jugado","jugaré"],"correct":1,"explain":"todos los días + de niño = Gewohnheit → Imperfecto: jugaba."},
    {"type":"fill","q":"\"El año pasado ___ (ir) a España tres veces.\"","answer":"fui","explain":"el año pasado → Indefinido."},
    {"type":"translate","q":"Früher hatte sie langes Haar, aber letztes Jahr schnitt sie es ab.","answer":"Antes tenía el pelo largo pero el año pasado se lo cortó","hint":"tenía=Beschreibung(Imperf.), se lo cortó=Ereignis(Indef.)","explain":"Beschreibung → Imperfecto. Einmaliges Ereignis → Indefinido."},
    {"type":"mc","q":"\"El martes ___ a Juan en el mercado.\" (zufällige Begegnung)","choices":["veía","vi","veo","había visto"],"correct":1,"explain":"el martes + einmaliges Ereignis → Indefinido: vi."},
    {"type":"sort","words":["siempre","cuando","cuando","llovía","era","niña","se","quedaba","en","casa"],"answer":"Cuando era niña siempre se quedaba en casa cuando llovía","explain":"era + llovía + se quedaba = alles Imperfecto (Beschreibung + Gewohnheit)."},
    {"type":"translate","q":"Er saß am Tisch, als plötzlich das Licht ausging.","answer":"Estaba sentado a la mesa cuando de repente se apagó la luz","hint":"estaba sentado=Hintergrund, se apagó=Ereignis","explain":"estaba+Partizip = Zustandsbeschreibung (Imperfecto). de repente + Ereignis → Indefinido."}
  ],
},
]);
