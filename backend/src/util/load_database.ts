import { ServerResponse } from 'http';
import { readFileSync, openSync, closeSync, writeFileSync } from 'fs'
import { entry_list } from './packet_interfaces'
import { error_opening_file } from './error_opening_file'

/**
 * Loads Database from disk to memory and returns it as object
 * 
 * @param res Response to fill out with error message in case of failure
 * @returns entry_list object if opening and parsing succesfull, otherwise returns undefined
 */
export function load_database(res: ServerResponse): undefined | entry_list {
    // Open file and load existing list to memory
    let fd = 0;
    let raw_data = ""
    try {
        fd = openSync('./backend/content/database.json', 'r');
        raw_data = readFileSync(fd).toString();
    }
    catch (e) {
        console.log("Fehler: Datenbank Datei fehlt oder ist nicht lesbar");
        error_opening_file(res, "Datenbank Datei fehlt oder ist nicht lesbar");
        return undefined;
    }
    closeSync(fd);

    // Verify files contents 
    let entry_list: entry_list = {entries: []}
    try {
        entry_list = JSON.parse(raw_data);
        if (!("entries" in entry_list) || !(Array.isArray(entry_list.entries)))
            throw "error"
    }
    catch (e) {
        console.log("Fehler: Parsen der Datenbank ist fehlgeschlagen");
        error_opening_file(res, "Parsen der Datenbank ist fehlgeschlagen");
        return undefined;
    }
    return (entry_list);
}