import { getEntries } from './getEntries.js';
import { handleResponseMessage } from './handleResponseMessage.js'

export function postEntry(event, form) {
    event.preventDefault();
    var formData = new FormData(form);
    const obj = Object.fromEntries(formData);
    const wrapper_obj = {
        entry: obj
    };
    console.log("Versuche ", wrapper_obj, " auf Server hochzuladen...");
    fetch("http://localhost:3000/charging-sessions", {
        mode: 'cors',
        method: "post",
        headers: {
                "Content-Type": "application/json"
        },
        body: JSON.stringify(wrapper_obj)
        })
        .then((response) => response.json()
        )
        .then((data) => {
            handleResponseMessage(data);
            getEntries();
        });
}
