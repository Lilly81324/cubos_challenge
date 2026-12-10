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
    var errorMsg = "";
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
 * Registers listeners to the Request, which will run async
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

        // ToDo: Check for file existing
        let fd = openSync('./content/database.json', 'r');
        const raw_data = readFileSync(fd).toString();
        closeSync(fd);
        // ToDo: This also needs proper error handling!!
        const entry_list : entry_list = JSON.parse(raw_data);

        let error_msg = "";
        let set_error = (msg: string) => {error_msg = msg};
        const post_entry: post_entry | undefined = parse_post_to_entry(body, set_error)
        console.log("Outer Scoper err msg: ", error_msg)
        if (!post_entry) {
            console.log(`Invalid Post received: ${error_msg}`);
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                error_code: 400,
                error_msg: error_msg
            }));
            return ;
        }

        // Transform Post to Entry
        const new_entry = entry_calculator(post_entry)

        // Add Entry to Array
        console.log("List: ", entry_list);
        console.log("New Enty: ", new_entry)
        entry_list.entries.push(new_entry);

        // Write Array to file
        fd = openSync('./content/database.json', 'w');
        writeFileSync(fd, JSON.stringify(entry_list, null, 4), 'utf8')
        closeSync(fd);

        // Send single response
        const response_obj: get_response = {
            entry: new_entry
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response_obj));
    })
}
