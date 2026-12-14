
import { readFileSync, openSync, closeSync, writeFileSync } from 'fs'
import { entry_list } from './packet_interfaces'

/**
 * Opens the database and checks if the contents are valid
 * 
 * @param setErrorMessage Expects a function which is used to store error messages
 * @returns wrapper object containing all entries, or undefined in case of error
 */
export function open_database(
    setErrorMessage: (error_msg) => void
): entry_list | undefined {
    let fd: number = 0;
    let raw_data: string = "";

    // Open and read file
    try {
        fd = openSync('./backend/content/database.json', 'r');
        raw_data = readFileSync(fd).toString();
    }
    catch (e) {
        setErrorMessage("Fehler: Datenbank Datei fehlt oder ist nicht lesbar");
        return undefined;
    }
    closeSync(fd);

    // Verify parsablity
    let entry_list: entry_list = {entries: []}
    try {
        entry_list = JSON.parse(raw_data);
        if (!("entries" in entry_list) || !(Array.isArray(entry_list.entries)))
            throw "error"
    }
    catch (e) {
        setErrorMessage("Fehler: Parsen der Datenbank ist fehlgeschlagen");
        return undefined;
    }

    // Verify contents
    let pos = 0;
    let error_encountered = false;
    entry_list.entries.forEach((entry) => {
        if (entry.id == undefined || entry.date == undefined || entry.charge_time == undefined || entry.total_charge == undefined || entry.cost == undefined) {
            setErrorMessage(`Fehler: Datenbank hat ungültigen Eintrag #${entry.id} (Position ${pos})`);
            error_encountered = true;
        }
        pos++;
    })
    if (error_encountered)
        return (undefined)
    return (entry_list);
}
