import { getEntries } from './getEntries.js';
import { handleResponseMessage } from './handleResponseMessage.js'

export function deleteEntry(event, form) {
    event.preventDefault();
    var formData = new FormData(form);
    const obj = Object.fromEntries(formData);
    console.log("Schicke Anfrage Eintrag #", obj.delete_id, " zu löschen...");
    fetch(`http://localhost:3000/charging-sessions/:${obj.delete_id}`, {
        mode: 'cors',
        method: "delete",
        })
        .then(
            (response) => response.json()
        )
        .then((data) => {
            handleResponseMessage(data);
            getEntries();
        });
}
