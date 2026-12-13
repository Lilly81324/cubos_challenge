import { handleResponseMessage } from './handleResponseMessage.js';

const getButton = document.getElementById("GetEntriesButton");

/**
 * Generates a text HTML Element and attaches it to given container
 * 
 * @param type Type of html element to create as string ("b", "h1", "h2", etc.)
 * @param content Content to write in the text element
 * @param container Element to attach this new node as a child to
 * @returns newly created element
 */
function generateTextElement(type, content, container) {
    const holder = document.createElement(type);
    holder.appendChild(document.createTextNode(content));
    container.appendChild(holder);
    return holder;
}

/**
 * Creates and returns one Entry Container based on the given entry data
 * 
 * @param entry_id unique number used to give Container unique Id for identifying
 * @param entry Object holding entry data
 * @returns Created Entry Container Element
 */
function createEntryElement(entry_id, entry) {
    const container = document.createElement("div");
    container.id = `entry${entry_id}`;
    container.classList.add("Entry");
    const header = generateTextElement("h2", `#${entry.id}`, container);
    header.classList.add("EntryId");
    const date_string = `${(new Date(entry.date * 1000)).toLocaleString('de-DE', {
        timezone: 'Europe/Berlin'
    })}`
    generateTextElement("h3", `Datum: ${date_string}`, container).classList.add("EntryText");
    generateTextElement("p", `Geladen: ${entry.total_charge} kWh`, container).classList.add("EntryText");
    generateTextElement("p", `Kosten: ${entry.cost} €`, container).classList.add("EntryText");
    generateTextElement("p", `Ladedauer: ${entry.charge_time} Stunden`, container).classList.add("EntryText");
    return (container);
}

export let lastRefresh = 0;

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
        (response) => {
            getButton.disabled = false;
            getButton.innerHTML = "Einträge neu laden ↻";
            return (response.json());
        }
    )
    .then((data) => {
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
        for (const entry of data.entries) {
            doc_id++;
            entry_list.appendChild(createEntryElement(doc_id, entry));
        }
        lastRefresh = Date.now();
        const elem = document.getElementById("LastEntryRefreshDate")
        elem.innerHTML = `Letzer Stand: \n${new Date(lastRefresh).toLocaleString('de-DE', {timezone: 'Europe/Berlin'})}`;
    });
}
