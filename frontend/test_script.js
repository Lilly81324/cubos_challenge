console.log("Hello World")
const body = document.getElementById("body");
getEntries()


/*
<div class="Entry">
    <h2>Eintrag Nummer: </h2>
    <h3>Datum: </h3>
    <p>Geladen: </p>
    <p>Kosten:</p>
    <p>Ladedauer:</p>
</div>
*/

function generateTextElement(type, content, container) {
    const variable = document.createElement(type);
    variable.appendChild(document.createTextNode(content));
    container.appendChild(variable);
    return variable;
}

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

function getEntries() {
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
        entry_container = document.getElementById("EntryContainer");
        while (entry_container.firstChild) {
            entry_container.removeChild(entry_container.lastChild);
        }
        for (entry of data.entries) {
            doc_id++;
            entry_container.appendChild(createEntryElement(doc_id, entry));
        }
    });
}

document.getElementById("getRequest").onclick = () => {
    getEntries()
}

document.getElementById("postForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var formData = new FormData(this);
    const obj = Object.fromEntries(formData);
    console.log(obj);
    const wrapper_obj = {
        entry: obj
    };
    fetch("http://localhost:3000/charging-sessions", {
        mode: 'cors',
        method: "post",
        headers: {
                "Content-Type": "application/json"
        },
        body: JSON.stringify(wrapper_obj)
        })
        .then((response) => {console.log(response)});
})