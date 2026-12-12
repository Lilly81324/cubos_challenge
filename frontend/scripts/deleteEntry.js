import { getEntries } from './getEntries.js';

export function deleteEntry(event, form) {
    event.preventDefault();
    var formData = new FormData(form);
    const obj = Object.fromEntries(formData);
    console.log("Attempting to delete entry #", obj.delete_id, " to server");
    fetch(`http://localhost:3000/charging-sessions/:${obj.delete_id}`, {
        mode: 'cors',
        method: "delete",
        })
        .then(
            (response) => response.json()
        )
        .then((data) => {
            document.getElementById("DeleteResponse").innerHTML = `${data.message} #${data.id}`;
            console.log("Succesfully deleted entry", data.id, " to server");
            getEntries();
        });
}
