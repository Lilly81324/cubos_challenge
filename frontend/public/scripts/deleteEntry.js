import { getEntries } from './getEntries.js';
import { handleResponseMessage } from './handleResponseMessage.js'

const deleteButton = document.getElementById("DeleteSubmitButton")

export function sendDeleteRequest(id) {
    console.log("Schicke Anfrage Eintrag #", id, " zu löschen...");
    deleteButton.disabled = true;
    deleteButton.innerHTML = "Lädt...";
    fetch(`http://localhost:3000/charging-sessions/:${id}`, {
        mode: 'cors',
        method: "delete",
    })
    .then(
        (response) => {
            deleteButton.disabled = false;
            deleteButton.innerHTML = "Eintrag löschen";  
            return (response.json());
        }
    )
    .then((data) => {
        handleResponseMessage(data);
        getEntries();
    });
}

/**
 * Called on Delete Forms submit event, sends Delete Request to the backend to delete an entry
 * 
 * @param event event that this function is bound to
 * @param form html element containing relevant fata
 */
export function deleteEntry(event, form) {
    event.preventDefault();
    var formData = new FormData(form);
    const obj = Object.fromEntries(formData);
    sendDeleteRequest(obj.entry_id);
}
