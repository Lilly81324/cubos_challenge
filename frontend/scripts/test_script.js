import { getEntries } from './getEntries.js';
import { postEntry } from './postEntry.js';
import { deleteEntry } from './deleteEntry.js';

document.getElementById("getRequest").onclick = () => {
    getEntries()
}

document.getElementById("postForm").addEventListener("submit", function (event) {
    postEntry(event, this);
})

document.getElementById("deleteForm").addEventListener("submit", function (event) {
    deleteEntry(event, this);
})


getEntries()
