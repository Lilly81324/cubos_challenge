import { IncomingMessage, ServerResponse } from 'http';
import { load_database } from '../util/load_database';
import { save_database } from '../util/save_database';
import { delete_response } from '../communication/response_objects'
import { entry } from '../communication/util'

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
    console.log("Inner Scope number: ", id);
    if (id != id || id == Infinity || id < 0)
        return (false);
    setId(id);
    return (true);
}

export function handle_delete(req: IncomingMessage, res: ServerResponse, url_id: string ): void {
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    })
    req.on('end', () => {
        console.log(req.url)
        console.log(`Received url id: ${url_id}`);
        // Parse & verify paylod
        // Get id from payload
        let id: number = 0;
        if (!verify_id(url_id, (num: number) => {id = num})) {
            console.log(`Client gave malformed id to delete: ${url_id}`);
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                error_code: 400,
                error_msg: `Invalid Data Error: Given id to delete is malformed: ${url_id}`
            }));
            return ;
        }
        console.log("Deleting number ", id);

        // Load Database
        const entry_list = load_database(res);
        if (!entry_list)
            return;

        // Try to find entry with matching id
        const index = entry_list.entries.findIndex((entry: entry) => entry.id == id);

        // If no such entry, 404
        if (index < 0) {
            console.log(`Client tried to delete entry with non-registered id: ${id}`);
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                error_code: 404,
                error_msg: `Missing Entry Error: The entry with the id ${url_id} could not be located`
            }));
            return ;
        }

        // Delete entry
        entry_list.entries.splice(index, 1);

        // Write Database
        if (!save_database(res, entry_list))
            return ;

        // Return success message
        console.log(`Handling DELETE Request by deleting entry with id ${id}`);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const response_obj: delete_response = {id: id}
        res.end(JSON.stringify(response_obj));
    });
}
