import { ServerResponse } from 'http';
import { readFileSync, openSync, closeSync, writeFileSync } from 'fs'
import { entry_list } from './packet_interfaces'
import { error_opening_file } from './error_opening_file'
import { open_database } from './open_database'

/**
 * Loads Database from disk to memory and returns it as object
 * 
 * @param res Response to fill out with error message in case of failure
 * @returns entry_list object if opening and parsing succesfull, otherwise returns undefined
 */
export function load_database(res: ServerResponse): undefined | entry_list {
    let error_msg = "";
    const entry_list: entry_list | undefined = open_database((error: string) => {
        error_msg = error
    });
    if (!entry_list) {
        console.log(error_msg);
        error_opening_file(res, error_msg);
        return ({entries: []})
    }
    return (entry_list);
}