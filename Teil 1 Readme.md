# Teil 1
Ein kleiner HTTP-Server, der Ladevorgänge eines E-Autos verwaltet.

# Wie starte ich das Projekt
> Gleich zu Teil 2, muss nur einmal gemacht werden
1. In diesem Order, kompiliere das Projekt mit:
```bash
npm run build
```

2. Starte das Projekt mit:
```bash
npm run dev
```

3. Entweder benutze das Frontend über http://localhost:3000/ oder benutze `curl` requests. Siehe nächster Abschnitt für Beispiele

# Was macht es
Das Backend hostet einen Webserver lokal, und ermöglicht es,
Daten von E-Tankstellen-Ladeprozessen abzuspeichern.<br>
Durch den Endpoint /charging-sessions können durch curl manuell Einträge hinzugefügt,
angesehen und gelöscht werden.<br>
Zudem ist auf http://localhost:3000/ eine Website, 
die das Zugreifen auf die Datenbank erleichtert.<br>
Einträge können angefragt werden per GET Request zu `/charging-sessions`:
```bash
curl localhost:3000/charging-sessions
```
Einträge können hochgeladen werden per POST Request zu `/charging-sessions`:
```bash
curl --header "Content-Type: application/json"   --request POST   --data '{"entry": {"battery_size": 1000, "charge_before": 10, "charge_after": 60, "energy_cost": 5, "charging_speed": 50}}'   http://localhost:3000/charging-sessions
```
Einträge können gelöscht werden per DELETE Request zu `/charging-sessions/:id`,
wobei `id` mit der id von dem zu löschenden Beitrag ersetzt werden sollte:
```bash
curl localhost:3000/charging-sessions/:id -X DELETE
```
Siehe Datei "Helper.txt" für mehr Curl Commands um Grenzfälle zu testen.


# Wie habe ich diesen Teil des Projekts absolviert
Ich hatte bereits Erfahrung mit Typescript einen Backend Server zu entwickeln,
Daten anständig abzuspeichern,
und per Http mit einem Frontend zu kommunizieren.<br>
Dementspechend habe ich mir einen Plan gemacht, 
wie das Backend und die API Calls schlussendlich aussehen sollen
und mir eine Roadmap aus den gröbsten Etappen aufgeschrieben, 
in welchen Schritten ich das Backend in Angriff nehmen werde:
- [x] Setzte einen minimalen NodeJS Server auf
- [x] Füge die 3 unterschiedlichen Methoden als aufrufbare Endpunkte ein
- [x] Entwickle Funktionen um mit der Datenbank zu arbeiten
- [x] Entwickle die POST Methode um Einträge hinzuzufügen
- [x] Entwickle die GET MEthode um alle gespeicherten Einträge zu erhalten
- [x] Entwickle die DELETE Methode um einen gespeicherten Eintrag zu löschen
- [x] Erfinde Tests für Grenzfälle und entwickle Fehlernachrichten um diese zu handhaben
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/a9f6fc3282b5a519701f0b303c5bf2b1cb59e310)

Bevor ich mich dann an das Entwicklen gesetzt habe, 
habe ich aber zuerst mir überlegt, wie die Kommunikation von Daten zwischen Frontend und Backend aussehen
und sinnvolle Json-style Typescript Interfaces entwickelt,
die die Kommunikation einheitlich und verständlich machen.
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/b40a091da37ce7437a40aff5735a632e787297d8) 

Zuerst habe ich einen simplen NodeJS Server aufgesetzt, und diesen per Curl Commands getestet.
Anschliessend habe ich diesen basierend auf der Http Methode unterschiedliche Funktionen aufrufen lassen,
die unterschiedlich beantwortet werden und diese mit Curl Commands getestet.
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/5aa1fa12e60658f7fed93561c00e76f0c0df216d)

Als nächstes habe ich die Datenbank Json Datei erstellt um die Einträge permanent abzuspeichern.
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/eaf4b03407c07b5a4684b846a0e62cd563b8bd7e)

Doch damit ich dieses und die entwickelten Daten Interfaces richtig nutzen kann, 
musste ich das Backend zuerst in Typescript umschreiben.
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/63d55d7215a1ae44d28b115a4b4c1edf83364f0c)

Danach habe ich zuerst den Listener für POST Requests 
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/e1d22a3cd1583fac11d189d840a6a97c074a3909)

und dann für GET und DELETE Requests entwickelt.
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/09348c0f6c249f3808c5ccdcf0d80ce9a5b39d35)

Da ich nun fast fertig mit dem Backend war, habe ich mir Tests und Edge Cases überlegt,
um das existierende Backend mit Curl Commands zu testen,
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/72fb011afca0bfd30a3459ee17c4445dde66ad09)

und dann die Fehler die dadurch sichtbar wurden gelöst.
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/ecd82909c93e111d78e22e667604e851d714d6da)

Nach all dem war das Backend fast fertig und ich habe mich auf das Frontend fokussiert,
und nur selten Änderungen im Backend gemacht, wenn ich Fehler gefunden habe.
Zum Beispiel wurde noch nicht der Inhalt der Datenbank überprüft und der Server hat selbst trotz fehlerhafter Datenbank gestartet.
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/00020b7e4946689c789a082b7e36c408c6cdf382)


# Wie habe ich meine Zeit verbracht
| Zeit (in h) | Topic                                         |
|-------------|-----------------------------------------------|
| 2           | Planung Backend                               |
| 3           | Minimaler Node Server                         |
| 2           | Server zu Typescript porten                   |
| 4           | POST Methode                                  |
| 4           | DELTE und GET Methoden                        |
| 4           | Tests und Grenzfälle                          |
| 5           | Server Umstrukturierung um Frontend zu hosten |
| 2           | Verbesserung der Datenbank Interaktionen      |
Insgesamt für Backend: 27 Stunden
Quelle: Browser Suchverlauf und Git Commits


# Was habe ich gelernt
- Dass ich mehr im Voraus planen muss und meinen Plan kleinschrittiger und detailierter ausschreiben sollte. 
    - Ich hätte sehr viel Zeit ersparen können, wenn ich den Prototypen vom Server direkt in Typescript geschrieben hätte.
    - Ähnlich zu dem hatte ich mir keinen anfänglichen Plan gemacht, wie ich das Frontend hosten würde,
weshalb ich sehr viel Zeit nutzen musste um den Server zu ändern,
dass der Server auch Zugriff auf die Dateien vom Frontend hat, und all diese anbieten kann.
    - Dafür war es sehr hilfreich, dass ich bereits die Kommmunikations-Interfaces entwickelt habe, was mir wiederum Zeit erspart hat.
    - Trotzdem würde ich sagen dass ich durch das Planen sehr viel Arbeit und Reworks ersparen kann. 
- Es gibt 2 Arten von Javascript: CommonJS und ECMAScriptModules.
CommonJS die simplere Variante, und geht nur synchron, weshalb es für Server zwar gut ist,
aber nicht für Interaktionen mit Browsern.<br>
ECMA hingegen ist quasi die weitere Entwicklung von Javascript, 
benötigt aber ein paar Änderungen damit man es nutzen kann.<br>
Dieser Unterschied war bei mir relevant, da ich mein http module durch require("http") erhalten habe,
und später dann andere Dateien mit import {} importiert habe.<br>
Dies hat einen Fehler aufgeworden hat, da require() von CJS und import {} von ECMA sind.


# Wo hing ich fest, wie habe ich es gelöst
- Als ich mit dem Frontend angefangen habe, hatte ich zuerst lediglich die Datei im Browser geöffnet,
und Kommunikation mit dem Backend hat nicht funktionert.<br>
Anfragen gingen zwar rein in den Server, aber was der Server zurück schickt, kam immer als leere Http Response an,
und hat einen CORS Fehler in der Konsole geschrieben.<br>
Da ich mir nicht sicher war, ob es von der Aufgabe erlaubt war,
das Frontend zu hosten und ich noch auf eine Antwort auf meine Mail gewartet habe,
habe ich die Datei weiterhin lokal gelassen.<br>
Da der Request Body leer war, und der Content-Type Header gefehlt hatte, habe ich vermutet, dass ich diesen Header benötige.<br>
Als erstes bin ich auf diesen [Post](https://stackoverflow.com/questions/48413050/missing-headers-in-fetch-response) getroffen,
der besagt, dass man mit `access-control-expose-headers` gewisse Header für CORS Requests erlauben kann.<br>
Aber das ganze hat mich nur verwirrt, weil der Post auf einen anderen [Post](https://stackoverflow.com/questions/43344819/reading-response-headers-with-fetch-api/44816592#44816592)
verlinkt, welcher sagt, dass der Content-Type Header in CORS Requests erlaubt ist.<br>
Und den mode: no-cors Heder hinzuzufügen hat nur plaintext als body erlaubt, wie auch in diesem [POST](https://stackoverflow.com/questions/78177191/javascript-fetch-unable-to-set-content-type-header-to-application-json) erklärt.<br>
Schliesslich bin ich dann auf diesen [Post](https://stackoverflow.com/questions/48362093/cors-request-blocked-in-locally-opened-html-file) gestolpert, der besagt, dass CORS Requests nicht möglich sind für lokale Dateien.<br>
Das ganze ergibt natürlich Sinn, dass ein Server nicht direkt mit einer lokalen Datei kommunizieren kann.<br>
Selbst wenn die Datei in einem Browser ist, gibt es ja keinen Port über den Kommunikation möglich wäre.<br>
Also habe ich das frontend per ```http-server``` gehostet.<br> 
Dies hat jedoch auch einen CORS Fehler aufgeworfen, weshalb ich mich dann noch mehr über CORS informiert habe.<br>
Schlussendlich habe ich herausgefunden, dass ich die OPTIONS Requests zum Server mit 200 OK beantworten muss,
um das Frontend zu informieren, dass CORS überhaupt möglich ist.<br>
Außerdem muss ich die 3 (eigentlich nur 2, weil wir nur bereits erlaubt Http Methoden benutzen) Header von diesem [POST](https://stackoverflow.com/questions/53298478/has-been-blocked-by-cors-policy-response-to-preflight-request-doesn-t-pass-acce/53304135#53304135) im Server zu jeder Antwort hinzufügen.<br>
Am Ende ergibt das alles Sinn. Frontend und Backend sind in unterschiedlichen "Origins",
weshalb das Frontend testet ob Kommunikation möglich ist, was der Server bejaht und dann das Frontend per Header informiert, dass CORS und gewisse Header erlaubt sind.<br>
Da ich aber jetzt Frontend und Backend vom gleichen Service hoste, wäre es keine "Cross-Origin" Request mehr,
weshalb das ganze sinnlos ist, es sei denn ich setze das Nuxt Frontend wieder mit einem anderen Service auf.<br>
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/745cbe0eb9d33296b6b28f384288b49a03cf6904)


- Ich habe sehr viel Zeit damit verbracht, den Server so zu konfigurieren, 
dass er Anfragen an die richtige Stelle geschickt wurden.<br>
Dies lag vor allem an der besonderen Art und Weise in der die Aufgabenstellung DELETE Requests erwartet hatte.<br>
Dadurch das die id als ein extra Teil der URL angegeben ist, anstatt in dem Body von der Request, oder als query,
konnte ich nicht einfach sagen "/charging-sessions" gehen alle ans backend,
sondern musste die URL aufteilen, für die id durchsuchen und gucken, dass nichts nach dieser kommt.<br>
Zudem dürfen die anderen 2 Methoden nur die exakte "/charging-sessions" url erhalten,
aber Delete muss besonders gehandhabt werden.<br>
Hätte ich das ganze im voraus besser geplant hätte ich bestimmt viel Zeit sparen können,
aber so bin ich durch viel Überarbeiten zu einem System gekommen,
dass sehr robust die Anfragen beantwortet und Fehlernachrichten ausgibt.<br>
[Quelle](https://github.com/Lilly81324/cubos_challenge/commit/4ad3f79e7cab8f8457824676d840ea197168f7f8)


- Nachdem ich mein Frontend selbst gehostet habe, war das Frontend leider total falsch konfiguriert.<br>
Das lag daran, dass ich die Mime-Types der css, js, html und svg Dateien nicht im Content-Type Header gesetzt hatte.<br>
Man würde denken dass ich diesen Fehler nur einmal begehen würde, 
aber ich bin ganze drei mal darüber gestolpert fast für jeden Dateitypen den ich benutze.<br>
[Quelle](https://github.com/Lilly81324/cubos_challenge/blame/main/backend/src/util/serve_page.ts)

- In einigen Fällen bin ich darüber gestolpert, dass ich eine Funktion haben wollte,
die, um Code nicht zu wiederholen, 2 Dinge zurückgeben musste.<br>
Zum Beispiel eine Funktion die einen boolean zurückgibt, ob ein Fehler vorliegt oder nicht,
und falls ja, einen string mit einer speziellen Nachricht zurückgibt.<br>
In Rücksicht könnte man lediglich einen leeren String oder einen gefüllten String zurück geben,
oder ein Objekt mit Feldern für boolean und string zurückgeben.<br>
Ursprünglich hatte ich gedacht, dass ich eine string variable im Caller definiere und diese dann in die Funktion als Parameter gebe,
wo die Variable gesetzt wird, und dann auch im Caller gesetzt ist.<br>
Aber das ganze funktioniert nicht, und im Gegensatz zu C wo die Lösung ein Pointer wäre,
habe ich hier eine Funktion um die Nachricht zu setzen als Parameter der Funktion gegeben.<br>
[Quelle](https://github.com/Lilly81324/cubos_challenge/blob/221b5a26bb45ffb2c8c821376c99376262e29a4a/backend/src/util/open_database.ts#L26)
- Wie bereits in dem vorherigen Abschnitt erwähnt, hatte ich Probleme damit, require() und import zu benutzen,
da diese von zwei verschiedenen Javaskript Standards sind. <br>
Ich habe aber herausgefunden, dass ich mit ```import { createRequire } from "module"; const require = createRequire(import.meta.url); const http = require("http")``` require auch in ESM nutzen kann.<br>

# Eine Funktion Zeile für Zeile erklärt
Ausgewählte Funktion: backend/src/handlers/handle_post.ts -> handle_post()

```
export function handle_post(req: IncomingMessage, res: ServerResponse): void {
```
Ich deklariere eine Funktion die ein Listener Objekt für eine Http Request und Response erhält.<br><br>
```
let body = '';
```
Ich erstelle eine Variable die einen leeren String hält.
Dies mache ich hier, damit ich Zugriff auf diese in den beiden Funktionen die ich erstellen werde, Zugriff habe.
Diese Datei wird den Körper der konmmenden Http Request aufbewahren.<br><br>
```
req.on('data', chunk => {
```
Ich registriere eine Funktion zu dem 'data' Event des Request Listeners. 
Dies bedeutet, dass wenn der Request Listener sagt dass neue Daten der Request erhalten wurde.
Diese Funktion nimmt diese Daten als Argument.<br><br>
```
body += chunk.toString();})
```
Wir konvertieren die neu erhaltenen Daten der Http Request zu einem String und fügen diese hinten an den Rest der bereits erhaltenen Daten.<br><br>
```

req.on('end', () => {
```
Ich registriere eine Funktion zu dem 'end' Event des Request Listeners.
Dies bedeutet, dass wenn der Request Listener sagt, dass die Request fertig gelesen wurde.
Die Funktion wird also ausgführt, wenn die ganze Request erhalten und gelesen wurde.<br><br>
```
const entry_list: undefined | entry_list = load_database(res);
```
Ich versuche die Datenbank Datei zu öffnen und speichere das Ergebnis der Operation in einer Variable ab.
Diese ist undefined, wenn die Operation fehlschlägt, und sonst ist sie das Objekt aus der Datenbank.<br><br>
```
if (!entry_list) return ;
```
Falls das Auslesen der Datenbank fehlgeschlagen ist, wird der restliche Code nicht mehr ausgeführt.<br><br>
```
let error_msg = "";
```
Ich erstelle eine string variable die leer ist, um diese später eventuell mit einer Fehlernachricht zu befüllen.<br><br>
```
let set_error = (msg: string) => {error_msg = msg};
```
Ich erstelle eine Funktion die einen string als Argument nimmt, und die vorherige Fehlernachricht auf den Wert dieser setzt.<br><br>
```
const post_entry: post_entry | undefined = parse_post_to_entry(body, set_error)
```
Ich führe eine Funktion aus, die die Daten der Request und die Funktion um Fehlernachrichten zu setzen erhält, und das Ergebnis in einer Variable abspeichert.
Diese ist undefined, wenn die Operation fehlschlägt, und sonst ist sie ein Objekt das die Daten von dem zu speicherenden Eintrag enthält.<br><br>
```
if (!post_entry) { error_invalid_data(res, error_msg); return ; }
```
Falls die vorherige Operation fehlgeschlagen ist, führe eine Funktion aus, die den Http Response Listener nutzt um den spezifischen Fehler in die Response zu schreiben.<br><br>
```
const new_entry = entry_calculator(post_entry)
```
Ich berechne einen neuen Eintrag basierend auf den erhaltenen Daten, und speichere diesen in einer Variable.<br><br>
```
entry_list.entries.push(new_entry);
```
Der neu erstellte Eintrag wird hinten an der Liste an Einträgen abgespeichert.<br><br>
```
if (!save_database(res, entry_list)) return ;
```
Ich führe eine Funktion aus, die die momentane Liste an Einträgen versucht abzuspeichern, und falls diese Operation fehlschlägt führt es den restlichen Code nicht mehr aus.<br><br>
```
console.log("POST Request wurde druch hinzufügen von neuem Eintrag #", new_entry.id, " erfüllt")
```
Es wird eine Nachricht in die Serverkonsole geschrieben, die besagt dass ein neuer Eintrag erfolgreich abgespeichert wurde.<br><br>
```
const response_obj: get_response = { entry: new_entry }
```
Ich erstelle ein Objekt, dass die Daten von dem gespeicherten Eintrag beinhaltet.<br><br>
```
res.writeHead(200, { 'Content-Type': 'application/json' });
```
Ich führen ein Event auf dem Response Listener aus und setzen deb Http Status Code auf den Wert 200, der besagt, dass die Request erfolgreich war.
Zudem setze ich einen Header in der Http Response, der besagt das was der Inhalt im Json Format ist.<br><br>
```
res.end(JSON.stringify(response_obj));})}
```
Ich wandle das Objekt was die Daten von dem gespeichertem Eintrag enthält in einen string um.
Ich führe ein weiteres Event aus, was den Inhalt der Http Response auf den eben genannten string setzt.
Schliesslich führt dieses Event dazu, dass die Http Response an den Kunden, der die Request geschickt hat, gesendet wird.<br><br>
