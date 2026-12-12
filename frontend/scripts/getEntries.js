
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

/**
 * Sends a GET Request to the backend, and populates the Entry Section based on the Response
 */
export function getEntries() {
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
        console.log(`Received: ${data.entries.length} entries`);
        let doc_id = -1;
        const entry_container = document.getElementById("EntryContainer");
        while (entry_container.firstChild) {
            entry_container.removeChild(entry_container.lastChild);
        }
        for (const entry of data.entries) {
            doc_id++;
            entry_container.appendChild(createEntryElement(doc_id, entry));
        }
    });
}
