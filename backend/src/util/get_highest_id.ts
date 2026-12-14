import { readFileSync, openSync, closeSync } from 'fs'
import { entry_list, entry } from './packet_interfaces';
import { open_database } from './open_database';

/**
 * Loads Database from disk and returns highest stored id
 * 
 * @returns -2 in case of error, otherwise highest id found in database
 * @warning May return -1 as lowest number, in case no entries are found,
 *          so dont check return value for negativeness!
 */
export function get_highest_id(): number {
    // Open file and load existing list to memory
    let error_msg = "";
    const entry_list: entry_list | undefined = open_database((error: string) => {
        error_msg = error
    });
    if (!entry_list) {
        console.log(error_msg);
        return (-2);
    }
    let id = -1;
    entry_list.entries.forEach((entry: entry) => {
        id = entry.id > id ? entry.id : id;
    })
    console.log("Parsed Database and found the highest id to be ", id);
    return (id);
}