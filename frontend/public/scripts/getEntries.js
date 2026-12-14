import { handleResponseMessage } from './handleResponseMessage.js';
import { createEntryElement } from './createEntryElement.js';

const getButton = document.getElementById("GetEntriesButton");
const entry_list = document.getElementById("EntryList");

export let lastRefresh = 0;

function onException() {
    getButton.disabled = false;
    getButton.innerHTML = "Einträge neu laden ↻";
    while (entry_list.firstChild) {
        entry_list.removeChild(entry_list.lastChild);
    }
    const holder = document.createElement("h2");
    holder.appendChild(document.createTextNode("Fehler beim Laden der Einträge"));
    entry_list.appendChild(holder);
    const message = "Fehler 444: Keine Antwort vom Server";
    console.log(message);
    document.getElementById("ResponseField").innerHTML = message;
}

/**
 * Sends a GET Request to the backend, and populates the Entry Section based on the Response
 */
export function getEntries() {
    let error = false;
    console.log("Versuche lokale Einträge durch Anfrage an Datenserver zu aktualisieren...");
    getButton.disabled = true;
    getButton.innerHTML = "Lädt...";
    fetch("http://localhost:3000/charging-sessions", {
        mode: 'cors',
        method: "get",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(
        (response) => response.json()
    )
    .then((data) => {
        getButton.disabled = false;
        getButton.innerHTML = "Einträge neu laden ↻";
        error = handleResponseMessage(data);
        if (!error)
            console.log(`${data.entries.length} Einträge erhalten`);
        let doc_id = -1;
        const entry_list = document.getElementById("EntryList");
        while (entry_list.firstChild) {
            entry_list.removeChild(entry_list.lastChild);
        }
        if (error) {
            const holder = document.createElement("h2");
            holder.appendChild(document.createTextNode("Fehler beim Laden der Einträge"));
            entry_list.appendChild(holder);
            return ;
        }
        if (data.entries.length == 0) {
            const holder = document.createElement("h2");
            holder.appendChild(document.createTextNode("Keine Einträge in Datenbank"));
            entry_list.appendChild(holder);
        }
        for (const entry of data.entries) {
            doc_id++;
            entry_list.appendChild(createEntryElement(doc_id, entry));
        }
        lastRefresh = Date.now();
        const elem = document.getElementById("LastEntryRefreshDate")
        elem.innerHTML = `Letzer Stand: \n${new Date(lastRefresh).toLocaleString('de-DE', {timezone: 'Europe/Berlin'})}`;
    })
    .catch((e) => {
        onException()
    });
}
