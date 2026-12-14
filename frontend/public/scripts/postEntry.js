import { getEntries } from './getEntries.js';
import { handleResponseMessage } from './handleResponseMessage.js'

const postButton = document.getElementById("PostSubmitButtons");

function onException() {
    postButton.disabled = false;
    postButton.innerHTML = "Eintrag hochladen";
    const message = "Fehler 444: Keine Antwort vom Server";
    console.log(message);
    document.getElementById("ResponseField").innerHTML = message;
}

/**
 * Called on Post Forms submit event, sends Post Request to the backend to post a new entry
 * 
 * @param event event that this function is bound to
 * @param form html element containing relevant fata
 */
export function postEntry(event, form) {
    event.preventDefault();
    var formData = new FormData(form);
    const obj = Object.fromEntries(formData);
    const wrapper_obj = {
        entry: obj
    };
    console.log("Versuche ", wrapper_obj, " auf Server hochzuladen...");
    postButton.disabled = true;
    postButton.innerHTML = "Lädt...";
    fetch("http://localhost:3000/charging-sessions", {
        mode: 'cors',
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(wrapper_obj)
        })
        .then((response) => {
            postButton.disabled = false;
            postButton.innerHTML = "Eintrag hochladen";
            return (response.json());
        }
        )
        .then((data) => {
            handleResponseMessage(data);
            getEntries();
        })
        .catch((e) => {
            onException();
        });
}
