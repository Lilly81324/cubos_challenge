import { ServerResponse } from 'http';
import { readFileSync, openSync, closeSync, writeFileSync } from 'fs'
import { entry_list } from '../communication/util'

/**
 * Sends 500 Response to Client and complains that server is missing the database file
 */
function error_open_file(res: ServerResponse, error_msg: string): void {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        error_code: 500,
        error_msg: `Internal Server Error: ${error_msg}`
    }));

}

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
        fd = openSync('./content/database.json', 'r');
        raw_data = readFileSync(fd).toString();
    }
    catch (e) {
        console.log("Error: Failed to open database in reading mode");
        error_open_file(res, "Database file is missing or doesnt have read permissions");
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
        console.log("Error: Failed parsing database");
        error_open_file(res, "Database parsing has failed");
        return undefined;
    }
    return (entry_list);
}