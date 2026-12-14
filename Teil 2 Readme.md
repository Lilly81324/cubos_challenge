# Teil 2
Eine Webseite aus html, CSS undund JS ohne Framework und ohne Build-Schritt.

# Wie starte ich das Projekt
Wird mit Backend gestartet, siehe "Teil 1 Readme.md" für Anleitung

# Was macht es
Das Frontend ist eine Webseite (http://localhost:3000/), die vom Backend gehostet wird.<br>
Durch die Webseite können Ladeprozessen einer E-Tankstellen eingesehen, eingetragen und gelöscht werden.<br>
Oben links ist ein Formular um einen neuen Eintrag hochzuladen, mit einem Knopf für das hochladen oder leeren des Formulars.<br>
Oben rechts ist ein weiteres Formular um einen bestehenden Eintrag per ID zu löschen, sowie ein Feld in dem Antworten vom Server geschrieben werden, wenn sie erhalten werden.<br>
In der Mitte ist ein Knopf der genutz werden kann, um die Einträge auf der Webseite neu zu laden und somit auf den neuesten Stand vom Server zu bekommen.<br>
Rechts davon steht das Datum und ein Timer der sagt, wann das letzte Mal die Einträge synchronisiert wurden.<br>
Unten ist ein Feld, auf dem die Einträge der Datenbank angezeigt werden.<br>
Jeder Eintrag hat einen Knopf um diesen zu Löschen.<br>
Falls zu viele Einträge für das Feld in der Datenbank sind, 
wird es möglich auf diesem zu scrollen um die restlichen Einträge zu sehen.<br>

# Wie habe ich diesen Teil des Projekts absolviert
Zuerst habe ich mit einer einfachen html Datei angefangen als Prototypen. [Quelle](https://github.com/Lilly81324/cubos_challenge/commit/7d71c28ef45a980a335f858665af3eb38ef18141)<br>
Danach habe ich sehr viel Probleme damit gehabt, 
eine CORS gerechte Anfrage rauszuschicken und zu empfangen.
Schliesslich habe ich jedoch herausgefunden, wie dies geht (mehr Details hierzu in Teil 1) und die Html Datei mit einem Skript darin per ``http-server`` zu hosten. [Quelle](https://github.com/Lilly81324/cubos_challenge/commit/745cbe0eb9d33296b6b28f384288b49a03cf6904)<br>
Danach habe ich mich um die Funktionalität des POST Knopfes gekümmert. [Quelle](https://github.com/Lilly81324/cubos_challenge/commit/58d75b2cb420467487c4ccbab6f4f9e39564f743) <br>
Nach sehr viel Überarbeiten der grafischen Elemente habe ich dann die Funktionalität geschafft, die Einträge in unbegrenzter Menge anzuzeigen. [Quelle](https://github.com/Lilly81324/cubos_challenge/commit/eaae5b478758a9940b74ca6deff9030498c6ef55) <br>
Und schliesslich habe ich auch die letzte erfragte Funktion mit dem Löschen von Einträgen per Knopf gelöst. [Quelle](https://github.com/Lilly81324/cubos_challenge/commit/36536c73462d978e95848dda1b18f52b0cc5d6ff) <br>
Sehr viel grafische Änderungen später habe ich dann auch noch einen Knopf zu jedem Eintrag hinzugefügt, er es ermöglicht den jeweiligen Eintrag direkt zu löschen. [Quelle](https://github.com/Lilly81324/cubos_challenge/commit/71e2ec9ce8e55a6a1bcdddd5aef243ae76c7bb29) <br>


# Cross-Origin-Resouce-Sharing (CORS)
Wenn ein Web Dokument eine Http Anfrage zu einem anderem Service macht,
kann es sein dass dieser Service nicht von dem gleichen "Ursprung" kommt.<br>
Sprich: Ein Dokument das auf localhost:3000/ von Prozess A gehostet ist,
und versucht ein Dokument auf localhost:3001/ (Prozess B) anzufragen, wird ein Problem mit CORS bekommen.<br>
Dies ist das Standardverhalten für Server aus Sicherheitsgründen.<br>

Um CORS zu lösen, muss eine "preflight" Anfrage zuerst zum Zielserver geschickt werden.<br>
Diese Anfrage besitzt die Http Methode OPTIONS und muss vom Server mit einer 200 OK HTTP Antwort beantwortet werden, um dem Anfrager zu informieren, dass die CORS Anfrage valide ist.<br>
Zudem muss der Server Antworten mit speziellen Headern markieren:<br>
1. Muss der "Access-Control-Allow-Origin" Header die Adresse des Anfragers beinhalten, oder einfach "*" sein um alle Anfragen als valide CORS Anfrager zu markieren.
2. Muss der "Access-Control-Allow-Headers" auf "Content-Type, Authorization, X-Requested-With" gesetzt sein, damit der Content-Type Header genutzt werden kann, um den Inhalt der Http Anfrage nutzbar und lesbar zu machen.<br>
3. Der "Access-Control-Allow-Methods" sollte aus einer Liste von Methoden bestehen, die der Anfrager eventuell benutzen möchte. Jedoch sind viele bereits standardweise erlaubt, weshalb dies nur für exotischere Methoden wichtig ist.<br>

Für dieses Projekt hat CORS eine große Rolle gespielt, als ich das Frontend mit einem anderen Service als das Backend gehostet habe.<br>
Ich habe in der Browser Konsole viele CORS Fehlernachrichten gesehen und obwohl Anfragen von Webseite an den Server kamen, kam die Antwort vom Server immer leer zurück.<br>
Ich habe dies dann gelöst indem ich die oben genannte Schritte eingehalten habe.<br>
Mein Server hatte bereits mehrere OPTIONS Anfragen bekommen, die ich dann mit 200 OK beantwortet habe, und dann diese sowohl alle Antworten mit den dementsprechenden Headern versehen habe.<br>
Schlussendlich habe ich das Projekt danach der Einfachheit halber umstrukturiert, wodurch Frontend und Backend aus dem gleichen Ursprung kommen,
da beide vom gleichen Server gehostet werden.<br>
Falls ich jedoch Nuxt durch einen anderen Service aufsetzen würde,
wäre CORS wieder in Effekt.<br>


# Wie habe ich meine Zeit verbracht
| Zeit (in h) | Topic                                   |
|-------------|-----------------------------------------|
| 1           | Planung Frontend                        |
| 3           | Http Server mit CORS aufgesetzt         |
| 3           | POST, DElETE Formulare und GET Einträge |
| 5           | Frontend Grafik                         |
| 3           | Display Grid mit fester Größe           |
| 4           | Grafische Überarbeitung                 |
| 1           | Löschen Knopf pro Eintrag               |
| 7           | Diverse kleine Verbesserungen           |
Insgesamt für Frontend: 27 Stunden
Quelle: Browser Suchverlauf und Git Commits

# Was habe ich gelernt
- Es wäre sehr viel besser die Webseite im Voraus ausgeplant zu haben.
    - Ich hätte im Voraus überlegen sollen, in welcher Sprache das Frontend und die systeminterne Sprache ist.
    - Ich hätte die Aufgabenstellung viel mehr mit Weitsicht betrachten sollen, vor allem was das Aufteilen des Frontends und Backends und das Hosten des Frontends angeht. Danach hätte ich direkt Fragen an den Auftraggeber schicken sollen, anstatt einfach anzufangen und dann später zu unpassender Zeit nachfragen zu müssen.
- Es ist sehr leicht sich im grafischen Design zu verlieren und es hilft sehr, sich ein Zeitlimit für eine Aufgabe oder ein Element zu setzen. Ansonsten ist es sehr einfach eine sehr simple Aufgabe viel zu komplizier zu machen, indem man grafisch übertreibt.
- Der Html Inspector im Browser ist unglaublich nützlich. Nicht nur ermöglicht er dir das Css und die Eigenschaften von Elementen anzusehen, sondern er erlaubt auch das nachvollziehen, warum ein Element grafisch ist wie es ist.
    - Sehr hilfreich zu Lernen war es, dass ich ein Element mit Linkslick auswählen konnte und dann in der Konsole dies isoliert mit console.log($0) mir angucken konnte.
- Für das Projekt habe ich gelernt eine minimale SVG Grafik zu erstellen, und wie man diese hochlädt, skaliert und auf der Webseite anzeigen kann.
- Ich habe viele CSS Properties und Style erlernt, die ich vorher nicht kannte, wie z.B. display: grid, was ich sehr oft auf der Webseite benutzt habe aufgrund der Modularität.

# Wo hing ich fest, wie habe ich es gelöst
- Ich hatte große Probleme damit, die Einträge auf der Webseite auf einer sinnvollen Art und Weise darzustellen.<br> 
Ein normales Div ist zwar nützlich, aber es stellt die Einträge alle untereinander dar.<br>
Schliesslich habe ich einen display: grid Design benutzt, welches mir erlaubt die Einträge in einem Gitter anzuzeigen, und was gut mit vielen Einträgen klar kommt, wenn man den Stil "overflow: auto" dem ganzen zuweist.<br>
Jedoch habe ich hier auch sehr viel Probleme mit gehabt, da ein Div mit den Elementen in sich skaliert, ist nie der Fall eingetreten, dass ein "overflow" passieren würde.<br>
Ich habe das ganze mit dem "max-height" Stil gelöst, aber auch nicht ganz wie ich wollte.<br>
Alle anderen Elemente haben deren Einheiten in Prozenten angegeben, um mit dem Skalieren der Website zu funktionieren.<br>
Allerdings funktioniert dies nicht für ein "display: grid" Design, da die ursprüngliche Größe des Elements nicht festgelegt ist, und somit "max-height: 1%" nichts tut.
Die Lösung mit der Ich mich am Ende zufrieden gegeben habe, ist es, die max-height in Pixeln anzugeben. [Quelle](https://github.com/Lilly81324/cubos_challenge/blob/main/frontend/public/styles.css#L92)<br>
- Ein weiteres Problem was ich hier hatte, welches ich in meinem letzen Projekt auch hatte, kommt davon, dass Frontend und Backend beide die gleichen Objekte für Kommunikation nutzen.<br> 
Jedoch müssen die Dateien sinnvollerweise in /frontend und /backend aufgeteilt werden.<br>
Das bedeutet, dass wenn der Server ein gewisses Interface zum Abschicken benutzt, welches das Frontend auch erwarten soll, zwei Kopien dieser Vorlage in den beiden Ordnern sein müssen.<br>
Dies führt schlussendlich dazu, das es möglich ist, dass eine Vorlage geändert wird, aber die andere nicht.<br>
Im letzten Projekt haben wir ein /shared Ordner benutzt, was aber hier nicht erlaubt war.<br>
Ich musste also gucken, dass ich extra vorsichtig bin, wenn ich Änderungen an diesen Dateien vornehme, auch wenn ich wirklich nicht zufrieden mit dieser Lösung bin. [Quelle](https://github.com/Lilly81324/cubos_challenge/blob/main/backend/src/util/packet_interfaces.ts)<br>
- Aus irgendeinem Grund ist es sehr schwer, mit html und CSS ein Element nur auf der Höhenachse zu zentrieren, und auf der Breitenachse rechts oder links orientiert zu machen.<br>
Meine Lösung bestand aus diversen Wegen das Problem zu umgehen, durch den Margin und Padding Stil und der Container und Font Größe. [Quelle](https://github.com/Lilly81324/cubos_challenge/blob/main/frontend/public/styles.css#L17)<br>

# Eine Funktion meiner Wahl
Meine Wahl: "frontend/public/scripts/postEntry.js -> postEntry()"
```
export function postEntry(event, form) {
```
Ich deklariere eine Funktion die als Argument das Event, was die Funktion aufrief, und das html Element des Post Formulars nimmt.<br><br>
```
event.preventDefault();
```
Durch diese Funktion wird das "normale" Verhalten des Events nicht aufgerufen.Hier wäre das eine Post Request an die url im "action" Feld des Formulars mit den Daten als Queries. Ich wollte die Daten jedoch als Json Format, weshalb ich dieses Verhalten selber schreiben muss<br><br>
```
var formData = new FormData(form);
```
Ich erstelle ein neues Objekt mit dem HTML Element des Formulars im Konstruktor, welches hilft um die Formular Daten in ein Objekt umzuwandeln.<br><br>
```
const obj = Object.fromEntries(formData);
```
Erstellt ein Javascript Object basiert auf dem eben erstellten Objekt.<br><br>
```
const wrapper_obj = { entry: obj };
```
Ich packe das gerade erstellte Objekt in ein weiteres Objekt, damit ich auf ein einzelnes Feld überprüfen kann.<br><br>
```
console.log("Versuche ", wrapper_obj, " auf Server hochzuladen...");
```
Drucke auf der Konsole das Objekt was wir erstellt haben aus.<br><br>
```
postButton.disabled = true;
```
Deaktiviert die Möglichkeit den Knopf zu drücken, der diese Funktion aufruft.<br><br>
```
postButton.innerHTML = "Lädt...";
```
Ändert den Text in dem eben genannten Knopf zu "Lädt..."<br><br>
```
fetch("http://localhost:3000/charging-sessions", {
```
Schickt Request an das Backend mit unten folgenden Daten<br><br>
```
mode: 'cors',
```
Markiert Request als Cross-Origin, was nicht mehr relevant ist. Das ist nur ein harmloses Legacy Überbleibsel.<br><br>
```
method: "post",
```
Http Methode wird auf POST gesetzt, was ändert wie das Backend diese Request verarbeitet, und versucht einen neuen Eintrag hochzuladen.<br><br>
```
headers: {"Content-Type": "application/json"},
```
Gibt an, das die Daten in der Request in JSON Format ausgelegt sind.<br><br>
```
body: JSON.stringify(wrapper_obj)})
```
Setzt den Inhalt der Request auf JSON formattierten Text der das Verpackungsobjekt von vorher beinhaltet.<br><br>
```
.then((response) => {
```
Fetch ist asynchron, weshalb wir das zurückgegebene Versprechen Objekt abwarten und dann die folgende Funktion mit der Http Antwort aufruft, sobald diese Antwort abgeschickt wird. (Oder sofort, falls Server offline ist)<br><br>
```
postButton.disabled = false;
```
Aktiviert die Möglichkeit den Knopf zu drücken, der diese Funktion aufruft.<br><br>
```
postButton.innerHTML = "Eintrag hochladen";
```
Setzt den Text auf dem POST Formular Abschicken Knopf auf "Eintrag hochladen".<br><br>
```
return (response.json());})
```
Die Funktion gibt ein Versprechen auf ein JSON Objekt zurück, welches den geparsten Inhalt der Http Antwort beinhaltet.<br><br>
```
.then((data) => {
```
Sobald das Versprechen angibt, dass das JSON Objekt aus dem Inhalt der Http Antwort erhalten wurde, ruft es die folgende Funktion mit diesem Objekt als Argument auf.<br><br>
```
handleResponseMessage(data);
```
Das JSON Antwort Objekt wird in eine Funktion gegeben, die auf der Konsole und der Webseite ausschreibt, ob das Hochladen erfolgreich oder fehlerhaft gewesen ist.<br><br>
```
getEntries();})
```
Ruft Funktion auf, die eine neue Anfrage für den letzten Stand der Einträge abschickt und dementsprechend die Webseite aktualisiert.<br><br>
```
.catch((e) => {onException();});}
```
Falls einer der vorherigen Schritte fehlgeschlagen ist, was zum Beispiel passiert, wenn der Server down ist, wird der Knopf um Beitrage zu Posten wieder auf klickbar gemacht, sein Text zurückgesetzt und dementsprechend werden Fehlernachrichten in der Konsole und der Webseite geschrieben.<br><br>
