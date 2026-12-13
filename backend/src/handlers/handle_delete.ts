import { IncomingMessage, ServerResponse } from 'http';
import { load_database } from '../util/load_database';
import { save_database } from '../util/save_database';
import { entry, delete_response, error_response } from '../util/packet_interfaces'

/**
 * Parses the id given in params as a number
 * 
 * @param url_id string that should be formatted like ":1234"
 * @param setId function to set the id from scope outside the function
 * @returns true if valid number and parsing success, othewise return false
 */
function verify_id(url_id: string, setId: (number) => void) {
    let id = -1;
    if (url_id.length < 2 || url_id[0] != ':')
        return (false);
    url_id = url_id.slice(1);
    id = Number(url_id);
    if (id != id || id == Infinity || id < 0)
        return (false);
    setId(id);
    return (true);
}

/**
 * Writes Error to SErver and Client that the id given in the url is malformed
 * 
 * @param res Response to write to
 * @param url_id Malformed id
 */
function error_malformed_id(res: ServerResponse, url_id: string) {
    console.log(`Nutzer hat ungültige ID angegeben: ${url_id}`);
    res.writeHead(400, { 'Content-Type': 'application/json' });
    const error_obj: error_response = {
        code: 400,
        message: `Fehlerhafte Eingave: Gegebene ID is ungültig: [${url_id}]`
    }
    res.end(JSON.stringify(error_obj));
}

/**
 * Writes Error to Server and Client that entry with given id is missing
 * 
 * @param res Response to write to
 * @param id if of the entry thats missing
 */
function error_missing_entry(res: ServerResponse, id: number) {
    console.log(`Nutzer hat versucht Eintrag mit nicht registierter ID ': ${id}' zu löschen`);
    res.writeHead(404, { 'Content-Type': 'application/json' });
    const error_obj: error_response = {
        code: 404,
        message: `Fehlender Eintrag: Der Eintrag mit der ID ${id} konnte nicht gefunden werden`
    }
    res.end(JSON.stringify(error_obj));
}

/**
 * Attempts to delete the entry with the given id from the database
 * 
 * @param req Request Listener to register events to
 * @param res Response Listener to write responses on
 * @param url_id the seperated id part of the url needed for identifying entry to delete
 */
export function handle_delete(req: IncomingMessage, res: ServerResponse, url_id: string ): void {
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    })
    req.on('end', () => {
        let id: number = 0;
        if (!verify_id(url_id, (num: number) => {id = num})) {
            error_malformed_id(res, url_id)
            return ;
        }
        const entry_list = load_database(res);
        if (!entry_list)
            return;
        const index = entry_list.entries.findIndex((entry: entry) => entry.id == id);
        if (index < 0) {
            error_missing_entry(res, id);
            return ;
        }

        entry_list.entries.splice(index, 1);
        if (!save_database(res, entry_list))
            return ;
        console.log(`DELETE Request durch Löschen von Eintrag #${id} erfüllt`);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const response_obj: delete_response = {
            message: "Eintrag erfolgreich gelöscht",
            id: id
        }
        res.end(JSON.stringify(response_obj));
    });
}
