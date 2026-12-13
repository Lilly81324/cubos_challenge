import { sendDeleteRequest } from './deleteEntry.js';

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
 * Creates button for deleting specific entry and returns it
 */
function generateEntryDeleteButton(entry_id, entry) {
    const deleteEntryButton = document.createElement("button");
    deleteEntryButton.classList.add("EntryDeleteButton");

    const svg = document.createElement("img");
    svg.style="height: 30px; width: 30px;"
    svg.src = "./svgbin_closed.svg";
    svg.alt = "X";
    deleteEntryButton.onmouseover = () => {
        svg.src = "./svgbin_open.svg";
    };
    deleteEntryButton.onmouseout = () => {
        svg.src = "./svgbin_closed.svg";
    };
    deleteEntryButton.onclick = () => {
        sendDeleteRequest(entry.id);
    }
    deleteEntryButton.appendChild(svg);

    return (deleteEntryButton);
}

/**
 * Creates and returns one Entry Container based on the given entry data
 * 
 * @param entry_id unique number used to give Container unique Id for identifying
 * @param entry Object holding entry data
 * @returns Created Entry Container Element
 */
export function createEntryElement(entry_id, entry) {
    const container = document.createElement("div");
    container.id = `entry${entry_id}`;
    container.classList.add("Entry");

    const header = document.createElement("div");
    header.classList.add("EntryHeader");
    container.appendChild(header);
    
    
    header.appendChild(generateEntryDeleteButton(entry_id, entry));

    const headerText = generateTextElement("h3", `#${entry.id}`, container);
    headerText.classList.add("EntryId");
    header.appendChild(headerText);

    const date_string = `${(new Date(entry.date * 1000)).toLocaleString('de-DE', {
        timezone: 'Europe/Berlin'
    })}`
    generateTextElement("h4", `Datum: ${date_string}`, container).classList.add("EntryText");
    generateTextElement("p", `Geladen: ${entry.total_charge} kWh`, container).classList.add("EntryText");
    generateTextElement("p", `Kosten: ${entry.cost} €`, container).classList.add("EntryText");
    generateTextElement("p", `Ladedauer: ${entry.charge_time} Stunden`, container).classList.add("EntryText");
    return (container);
}
