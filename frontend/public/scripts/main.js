import { getEntries, lastRefresh } from './getEntries.js';
import { postEntry } from './postEntry.js';
import { deleteEntry } from './deleteEntry.js';

document.getElementById("GetEntriesButton").onclick = () => {
    getEntries()
}

document.getElementById("postForm").addEventListener("submit", function (event) {
    postEntry(event, this);
})

document.getElementById("deleteForm").addEventListener("submit", function (event) {
    deleteEntry(event, this);
})


getEntries()
const entryTimer=setInterval(() => {
    const date_diff = Math.round((Date.now() - lastRefresh) / 1000);
    let displayString = "vor: ";
    if (date_diff <= 60)
        displayString += `${date_diff} Sekunden`
    else if (date_diff > 60)
        displayString += `${Math.floor(date_diff / 60)} Minuten`
    else
        displayString += `${Math.floor(date_diff / 3600)} Stunden`
    document.getElementById("LastEntryRefreshTimer").innerHTML = displayString;
},1000);