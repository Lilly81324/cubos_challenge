# cubos_challenge
A repo for solving tasks to prove my ability to code as part of an application to Cubos Wolfsburg

# Wie starte ich das Projekt
Ich habe mir einen mehrschrittigen Plan gemacht, in dem ich mir zuerst überlege,
wie die das Program aussehen wird, dann eine grundlegende Struktur aufbaue,
und diese dann verfeinere.

13. 05:00 eep time
13. 04:00 started working on readme
 break
13. 03:00 finished with db handling
13. 02:00 started on better database handling
13. 01:00 finished svg and single deletion, worked on robuster frontend, catching server down
13. 22:00 Started working on single entry deletion button
13. 21:00 Started working on svg
13. 19:00 worked on buttons clickable
13. 16:00 started mime content types
13.  15:00 started looking into alternate hosting methods like http server
12. 04:00 bedtime
12. 03:00 big visual rework
12. 23:00 Added DElete functionality
12. 22:00 went from entries and did more general frontend shit
12. 19:00 gave up on fixed grid size, focussed on child nodes for entries
Laptop V
12. 17:00 overflow and fixed grid size
12. 16:00 gave up on tsc
    break 
12. 12:00 mostly done with frontend visuals
12. 11:00 started trying to get tsc working
11. 00:00 eep time
11. 16:00 started working on frontend
Laptop ^^
11. 3:00 - bedtime
11. 02:00 - first prototype form done
11. 01:00 - solved CORS issue, started working on forms for frontend
10. 24:00 - started setting up nginx for hosting
10. 23:00 - first trouble with cors
10. 22:00 - backend done, frontend started
10. 18:00 - done with DELETE
10. 17:00 - started reworking delete to work as subject demands
10. 14:00 - continued coding
10. 03:00 - done with POST
10. 02:00 - bedtime
9. 23:00 - finished port, started working on interfaces
9. 21:00 - done with js prototype, started typescript port
9. 18:00 - planning finished
9. 15:00 - started planning, mostly just writing ts interfaces
Source: Search and commit history

# Was macht es
Dieses Projekt hostet einen Webserver lokal, und ermöglicht es,
Daten von E-Tankstellen-Ladeprozessen abzuspeichern.
Durch den Endpoint /charging-sessions können durch curl manuell Einträge hinzugefügt,
angesehen und gelöscht werden.
Zudem ist auf http:localhost:3000/ eine Website, 
die das Zugreifen auf die "Datenbank" erleichtert, gehostet.


# Was habe ich gelernt
- Planning. Planning. Planning.
    - Started out in JS cause of Node for backend, had to switch to Typescript which sucked
    - Started out with specific packet types, then got rid of it, then it was usefull again
    - Choosing different languages and then having to rewrite all output in german was really dumb
    - Should have asked more about subject at the start rather then way into the project and during the weekend
    - Should have put time limit on certain tasks so I would focus on more important stuff rather then designing shit like spending 4 hours on getting svg to work
- ESM standards
- $0 Inspector is incredible for frontend debugging
- Minimale SVG Grafiken erstellen
- Das E-Tankstellen anscheinend per Monat bezahlen, statt per kwh
- May new interesting css properties I never cared for

# Wo hing ich fest, wie habe ich es gelöst
<ToDo: Später mit den notes die ich hinterlasse ausfüllen>
- CORS
- URL Handling and self hosting
    - Content Type and Mime Types
- Limiting a display grid container in size
- Shared File Issue
- Placing elements the way I wanted with the styles I wanted
- Centering html elements only on one axis

# Eine Funktion Zeile für Zeile erklärt
<ToDo>

Interesting things to yap about:
- How important it is to more carefully plan out a project in advance,
- Trouble with CORS during 2 service setup
- Problem with url handling for delete, which would definitely cascade in a bigger project

- Learning different ESM standards
- Trouble centering html elements on one axis but not the other
- Trouble with scaling




- Initial Trouble with asynchronicity
- Learnt about the way typescript compiles
    - dist and js files
    - not compiling while tsbuild was there
- Laptop cant compile the same code as on PC. Tried to update node and ended up with 30 vulnerabilities in npm audit