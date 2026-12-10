import { IncomingMessage, ServerResponse } from 'http';
import { readFileSync, openSync, closeSync, writeFileSync } from 'fs'
import { entry, post_entry, entry_list } from '../communication/util'
import { entry_calculator } from '../entry_calculator'
import { get_response } from '../communication/response_objects'

/**
 * Creates a minimal post_entry object
 */
function make_base_entry(): post_entry {
    return ({
        date: 0,
        battery_size: 0,
        charge_before: 0,
        charge_after: 0,
        energy_cost: 0,
        charging_speed: 0
    })
}

/**
 * Checks if given input value is defined, numeric and in bounds and returns true if valid
 * 
 * @param input value to test
 * @param fieldName name of the field to complain about
 * @param errorMsg string that will be filled with error message, or emptied if no error
 * @param min Minimum possible value for input
 * @param max Maximum possible value for input
 */
function inputCheck(
    input: any, 
    fieldName: string, 
    set_error: (msg: string) => void,
    min: number, 
    max: number) {
    if (input == undefined) {
        set_error(`Error: ${fieldName} is missing`);
        return false;
    }
    if (Number(input) != Number(input)) {
        set_error(`Error: ${fieldName} is not a valid number`);
        return false;
    }
    const num = Number(input);
    if (num < min) {
        set_error(`Error: ${fieldName} is too small`);
        return false;
    }
    if (num > max) {
        set_error(`Error: ${fieldName} is too large`);
        return false;
    }
    set_error("")
    return (true);
}

/**
 * Parses given string as json object and checks if its a valid entry for posting.
 * If its invalid, returns undefined
 * 
 * @param data string to parse
 * @param set_error function used to set an error message from an outer scope
 */
function parse_post_to_entry(data: string, set_error: (msg: string) => void): post_entry | undefined {
    const post = make_base_entry();
    
    const obj = JSON.parse(data);
    if (!obj || !obj.entry) {
        set_error("Error: Post is malformed or missing entry");
        return (undefined);
    }
    const e = obj.entry
    if (!inputCheck(e.battery_size, "Battery Capacity", set_error, 0, Infinity))
        return (undefined);
    if (!inputCheck(e.charge_before, "Charge Before", set_error, 0, 100))
        return (undefined);
    if (!inputCheck(e.charge_after, "Charge After", set_error, 0, 100))
        return (undefined);
    if (!inputCheck(e.energy_cost, "Energy Price", set_error, 0, Infinity))
        return (undefined);
    if (!inputCheck(e.charging_speed, "Charging Speed", set_error, 0, Infinity))
        return (undefined);
    post.battery_size = e.battery_size as number;
    post.charge_before = e.charge_before as number;
    post.charge_after = e.charge_after as number;
    post.energy_cost = e.energy_cost as number;
    post.charging_speed = e.charging_speed as number;
    if (post.charge_after < post.charge_before) {
        set_error("Error: Charge cannot decrease during charging process");
        return (post);
    }
    set_error("");
    return (post)
}

/**
 * Sends 400 Response to Client with the given error message string
 */
function error_invalid_data(res: ServerResponse, error_msg: string): void {
    console.log(`Invalid Post received: ${error_msg}`);
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        error_code: 400,
        error_msg: error_msg
    }));
}

/**
 * Sends 500 Response to Client and complains that server is missing the database file
 */
function error_open_file(res: ServerResponse, error_msg: string): void {
    console.warn("Error: Database file is missing. Please create one according to documentation.")
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        error_code: 500,
        error_msg: `Internal Server Error: ${error_msg}`
    }));

}

/**
 * Registers listener for post request, which will run async
 * Takes the given data and stores it as an entry in the database and sends that entry back to client
 * 
 * @param req Request listener object that came in
 * @param res Response listener object
 */
export function handle_post(req: IncomingMessage, res: ServerResponse): void {
    let body = '';
    req.on('data', chunk => {
        console.log("Received chunk data")
        body += chunk.toString();
    })
    req.on('end', () => {
        console.log("Finished reading: ", body)

        // Open file and load existing list to memory
        let fd = 0;
        try {
            fd = openSync('./content/database.json', 'r');
        }
        catch (e) {
            error_open_file(res, "Database file is missing or doesnt have read permissions");
            return ;
        }
        const raw_data = readFileSync(fd).toString();
        closeSync(fd);

        // Verify files contents 
        let entry_list: entry_list = {entries: []}
        try {
            entry_list = JSON.parse(raw_data);
            if (!("entries" in entry_list) || !(Array.isArray(entry_list.entries)))
                throw "error"
        }
        catch (e) {
            console.log("Error parsing database");
            error_open_file(res, "Database parsing has failed");
            return ;
        }

        // Parse given content into stored object
        let error_msg = "";
        let set_error = (msg: string) => {error_msg = msg};
        const post_entry: post_entry | undefined = parse_post_to_entry(body, set_error)
        if (!post_entry) {
            error_invalid_data(res, error_msg)
            return ;
        }

        // Transform Post to Entry
        const new_entry = entry_calculator(post_entry)

        // Add Entry to Array
        console.log("New Entry added: ", new_entry)
        entry_list.entries.push(new_entry);

        // Write Array to file
        try {
            fd = openSync('./content/database.json', 'w');
        }
        catch (e) {
            error_open_file(res, "Database file is missing or doesnt have write permissions");
            return ;
        }
        writeFileSync(fd, JSON.stringify(entry_list, null, 4), 'utf8')
        closeSync(fd);

        // Send single entry response
        const response_obj: get_response = {
            entry: new_entry
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response_obj));
    })
}
