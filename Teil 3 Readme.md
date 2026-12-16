# Teil 3
Ein Frontend mit Nuxt und Vue

# Wie starte ich das Projekt?
1. Öffne den ``frontend-nuxt`` Ordner im Terminal

2. Installiere Abhängigkeiten mit:

```bash
npm install
```
3. Starte das Projekt mit

```bash
npm run dev
```

4. Falls der Server nicht gestartet ist, befolge den Anweisungen in "Teil 1 Readme.md" um diesen zu starten.

5. Besuch https://localhost:3001

# Was macht es?

> Leider ist diese projekt aufgrund von Zeitdruch nur sehr minimal gehalten

Das Projekt startet ein Nuxt Projekt, was aus einer Webseite besteht.<br>
Auf dieser Webseite (https://localhost:3001) kannst du Einträge für Ladeprozesse einer E-Tankstelle einsehen.<br>
Die Webseite bietet die Möglichkeit an, bestehende Einträge zu löschen und existierende Einträge anzusehen.<br>
Es gibt außerdem auch noch einen Knopf um einen Beispiel-Eintrag hochzuladen,
allerdings ist dies aufgrund von Zeitdruck momentan nur einmal möglich
und es können keine Werte an diesem Beitrag geändert werden.<br>
Die Seite kann wiederholt neu geladen werden um den gleichen Eintrag mehrere male hochzuladen.<br>

# Was habe ich gelernt?
- Vue ist so ähnlich wie React, mit welchem ich bereits Erfahrung gesammelt habe.<br>
Es bietet sehr nützliche Element, wie die `v-for` oder `v-if` Eigenschaften für Elemente,
was hilft um Code und Frontend Elemente simpel zusammenarbeiten zu lassen.<br>
Anstatt über JS Funktionen manuell Elemente für die Einträge zu generieren und diese zur html hinzufügen,
konnte ich hier einfach einen `v-for` Loop benutzen und über einen Array iterieren lassen.<br>
Außerdem bietet Vue ähnlich wie React ``useStates`` an, die benutzt werden können,
um die Kommunikation zwischen Frontend Elementen sehr viel einfacher zu machen und 
State Management erlauben.<br>
Leider hatte ich Probleme, diese mit dem Serverside Rendering zusammen laufen zu lassen,
weshalb ich diese in dem Projekt leider nicht viel nutzen konnte.<br>
- Nuxt ist ein Framework, dass auf Vue aufbaut und sehr viele nützliche Funktionalitäten anbietet.<br>
Von einfach konfigurierbaren API Calls zu einem Backend Server, 
natürlicher CSS Integration bis hin zu Server Side Rendering bietet Nuxt alles an,
was man für modernes Web Development braucht.<br>
Es ist einfach zu benutzen, dadurch dass man Seiten mit Html nahen Code entwickeln kann,
ist aber zeitgleich auch sehr tiefgründig, was seine Features angeht.<br>
- Nuxt und Vue haben eine wunderbare Dokumentation auf deren Webseite.

# Wo hing ich fest, und wie habe ich es gelöst?
- Ich habe sehr viele Probleme dabei gehabt, useStates zu benutzen.<br>
Egal was ich probiert habe, 
aufgrund meines Unwissens über die genaue Funktionsweisen von Vue und Nuxt konnte ich diese Probleme nicht direkt lösen.<br>
Zum Beispiel: "A composable that requires access to the Nuxt instance was called outside of a plugin, Nuxt hook, Nuxt middleware, or Vue setup function. This is probably not a Nuxt bug."<br>
Stattdessen musste ich diese umgehen, indem ich mit `emit` und props gearbeitet habe.
- Aus irgendeinem Grund der mir noch nicht ganz klar ist,
konnte ich fie JS alert() Funktion nicht in einem Skript Tag direkt benutzen.<br>
Fehlernachricht: "alert is not defined"<br>
"Gelöst" habe ich das ganze dann, indem ich statt alert direkt aufzurufen,
eine Funktion definitert, die alert() aufruft und dann diese Funktion ausführen lassen,
wenn ein gewisses Event auf einem Element ausgeführt wird. [Quelle](https://github.com/Lilly81324/cubos_challenge/blob/bonus/frontend-nuxt/app/components/EntryList.vue#L24)<br>
- Ich hing außerdem sehr viel daran fest, zu Verstehen, was mancher Vue Syntax ist,
zum Beispiel beim Nutzen von useFetch() bin ich mir immer noch nicht ganz sicher,
was welcher Teil bedeutet.<br>
Schlussendlich habe ich verstanden, dass diese Funktion irgendwie Props zurückgibt, 
von denen manche einfach Funktionen sind und manche andere sind Referenzen, 
ähnlich wie die, die ich in React bereis benutzt habe.<br>

# Eine Funktion deiner Wahl, Zeile für Zeile erklärt.
```
export default async function postEntry(
```
Ich deklariere eine Funktion namens postEntry die asynchron ausgeführt wird
```
entry: postEntryType,
```
Diese nimmt 3 Argumente, ein Objekt, welches die Daten zum hochladen eines neuen Eintrags enthält,
```
emitReload: () => void,
```
eine Funktion die das aufrufende Element ein Event ausführen lässt, was dazu führt, dass die Einträge auf der Seite neu geladen werden,
```
emitPostFail: () => void) {
```
und eine Funktion die das aufrufende Element ein Event ausführen lässt, welches eine Fehlernachricht anzeigt.
```
const options = {
```
Ich erstelle ein Objekt, welches Optionen für das abschicken einer Http Request beinhaltet.
```
method: 'POST',
```
Die Http Request soll die POST Methode benutzen
```
body: JSON.stringify(entry)};
```
und der Inhalt der Request soll das der Funktion zugegebene Objekt mit den Daten für einen neuen Eintrag enthält.
```
const { data, status, error } = await useFetch("http://localhost:3000/charging-sessions", options);
```
Ich schicke die Http Request mit den eben erstellten Optionen an unser Backend, und warte ab, bis dieses antwortet,
ehe das Programm weiter Dinge ausführt.<br>
Die http Antwort wird in der Referenz namens "data" abgespeichert.<br>
Der Zustand der http Request wird als String in der Referenz "status" abgespeichert.<br>
Falls die Nachricht mit einem Http Status Code zurück kommt, der nicht mit 20 beginnt,
wird der Wert der Referenz "error" auf eine dementsprechene Nachricht gesetzt.
```
if (status.value == "success" && !error.value) emitReload();
```
Falls die Nachricht erfolgreich angekommen ist, und kein Fehler abgespeichert wurde, 
benutzen wir die der Funktion gegebene Funktion um ein Neu Laden der Einträge aufzurufen.<br>
```
else { emitPostFail(); }}
```
Ansonsten führen wir die der Funktion gegebene Funktion aus um eine Fehlernachricht dem Nutzer anzuzeigen.<br>


# Was würde ich als Nächstes machen um dieses Projekt zu beenden
Als allererstes muss ich noch viel mehr recherchieren, 
wie Nuxt und Vue ein Frontend starten.<br>
Zwischen Setup, Serverside Rendering, Hydration, etc.<br>
gibt es sehr viel was ich gerne über den Prozess von Datei zu Browser Html lernen muss.<br>
Ich denke danach werden sehr viele Fehlernachrichten und Features mehr Sinn ergeben.<br>
Danach muss ich mich daran setzten, Composables zu verstehen, vor allem useFetch,
und warum dieses bei mir nur einmal läuft.<br>
Wenn ich Composables verstanden habe, wäre der nächste Schritt useStates zu benutzen,
um Kommunikation zwischen verschiedenen Elementen zu ermöglichen.<br>
Ich denke hierbei vor allem daran, das gewisse Elemente Requests raussenden und somit auch die Antwort auf diese erhalten,
welche sie an ein zentrales Element schicken, dass die Antworten vom Server visuell ausschreibt.<br>
Das heißt, wenn der Post Knopf eine Antwort bekommt, die besagt dass gewisse eingegebene Daten falsch sind,
soll dieser eine useState variable auf die erhaltene Fehlernachricht setzen,
was das Nachrichten-Element zum neu rendern bringen soll, 
oder zumindest den Text in diesem auf die Fehlernachricht setzt.<br>
Da wäre dann auch die nächste Baustelle: Fehlernachrichten.<br>
Momentan schickt der Server Nachrichten mit Status Codes wie 400, 404 oder 500 raus,
welche im useFetch Call leider alle gleich behandelt werden.<br>
Erstens wird der Inhalt der Nachricht als undefiniert gesetzt und es kann der Fehlercode leider auch nicht aus dieser rausgelesen werden.<br>
Ich habe bereits im Internet mehrere Möglichkeiten gesehen, 
dies zu lösen, jedoch scheint das für neuere Versionen von Nuxt zu sein.<br>
[Quelle1](https://v5-3-0.vueuse.org/core/usefetch/#events) [Quelle 2](https://github.com/vueuse/vueuse/issues/553)<br>
Danach würde ich mich daran setzen Formulare in Vue zu recherchieren.<br>
Es scheint als müsste man ein Framework für das validieren dieser über npm installieren muss,
also wäre es sinnvoll, sich über die Unterschiede dieser zu informieren.<br>
Der nächste Schritt danach wäre die validierten Daten aus dem Fomular zu erhalten und in JSON umuzuwandeln,
damit diese dann mit der postEntry Funktion und dem PostForm Knopf diese Daten in dem Körper der POST Request an das Backend zu schicken.<br>
Hiernach würde ich mit den Kernfunktionen des Frontends fertig sein, 
und würde versuchen zu verstehen was in der Aufgabe mit "Alle API-Aufrufe liegen in einer eigenen Datei" gemeint ist.<br>
Zum Schluss hin würde ich mir Grenzfälle und Testbedingungen überlegen und diese auszuprobieren um zu Testen,
ob das Projekt unter gewissen Umständen Fehler aufweist.<br>
Diese sollten dann natürlich gelöst werden, und es sollten sinnvolle Fehlernachrichten für Grenzfälle ausgegeben werden.<br>
Zu guter letzt wäre außerdem noch eine grafische Überarbeitung der Seite sehr dringend nötig.<br>
