import { getEntries } from './getEntries.js';
import { handleResponseMessage } from './handleResponseMessage.js'

const deleteButton = document.getElementById("DeleteSubmitButton")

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
    console.log("Schicke Anfrage Eintrag #", obj.delete_id, " zu löschen...");
    deleteButton.disabled = true;
    deleteButton.innerHTML = "Lädt...";
    fetch(`http://localhost:3000/charging-sessions/:${obj.delete_id}`, {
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
