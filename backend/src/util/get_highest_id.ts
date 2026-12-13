import { readFileSync, openSync, closeSync } from 'fs'
import { entry_list, entry } from './packet_interfaces'

/**
 * Loads Database from disk and returns highest stored id
 * 
 * @returns highest id found in database
 */
export function get_highest_id(): number {
    // Open file and load existing list to memory
    let fd = 0;
    let raw_data = ""
    try {
        fd = openSync('./backend/content/database.json', 'r');
        raw_data = readFileSync(fd).toString();
    }
    catch (e) {
        console.log("Error: Failed to open database in reading mode while scanning for ids");
        return -1;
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
        console.log("Error: Failed parsing database while scanning for ids");
        return -1;
    }
    let id = -1;
    entry_list.entries.forEach((entry: entry) => {
        id = entry.id > id ? entry.id : id;
    })
    console.log("Parsed Database and found the highest id to be ", id);
    return (id);
}