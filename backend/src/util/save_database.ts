import { ServerResponse } from 'http';
import { readFileSync, openSync, closeSync, writeFileSync } from 'fs'
import { entry_list } from '../communication/util'
import { error_opening_file } from './error_opening_file'

/**
 * Writes entry list from memory to disk
 * 
 * @param res Response object to write to in case of failure
 * @param entry_list List to write to database
 * @returns wether storing was successfull or not
 */
export function save_database(res: ServerResponse, entry_list: entry_list): boolean {
    let fd: number = 0;
    try {
        fd = openSync('./content/database.json', 'w');
    }
    catch (e) {
        error_opening_file(res, "Database file is missing or doesnt have write permissions");
        return false;
    }
    writeFileSync(fd, JSON.stringify(entry_list, null, 4), 'utf8')
    closeSync(fd);
    return true;
}
