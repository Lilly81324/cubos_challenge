import { IncomingMessage, ServerResponse } from 'http';
import { post_entry, entry_list, post_request, get_response } from '../util/packet_interfaces'
import { entry_calculator } from '../util/entry_calculator'
import { load_database } from '../util/load_database'
import { save_database } from '../util/save_database'
import { error_response } from '../util/packet_interfaces'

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
        set_error(`Eingabefeld ${fieldName} fehlt`);
        return false;
    }
    if (Number(input) != Number(input)) {
        set_error(`Eingabefeld ${fieldName} ist keine gültige Zahl`);
        return false;
    }
    const num = Number(input);
    if (num < min) {
        set_error(`Eingabefeld ${fieldName} ist zu klein`);
        return false;
    }
    if (num > max) {
        set_error(`Eingabefeld ${fieldName} ist zu groß`);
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
    const post = {
        date: 0,
        battery_size: 0,
        charge_before: 0,
        charge_after: 0,
        energy_cost: 0,
        charging_speed: 0
    }
    let obj: post_request;
    try {
        obj = JSON.parse(data);
    }
    catch (e) {
        set_error("Die eingegebenen Werte sind nicht in JSON Format");
        return (undefined);
    }
    if (!obj || !obj.entry) {
        set_error("Die eingegebenen Werte sind falsch oder ungültig");
        return (undefined);
    }
    const e = obj.entry
    if (!inputCheck(e.battery_size, "Akkugröße", set_error, 0, Infinity))
        return (undefined);
    if (!inputCheck(e.charge_before, "Ladestand vorher", set_error, 0, 100))
        return (undefined);
    if (!inputCheck(e.charge_after, "Ladestand nacher", set_error, 0, 100))
        return (undefined);
    if (!inputCheck(e.energy_cost, "Strompreis", set_error, 0, Infinity))
        return (undefined);
    if (!inputCheck(e.charging_speed, "Ladeleistung", set_error, 0, Infinity))
        return (undefined);
    post.battery_size = e.battery_size as number;
    post.charge_before = e.charge_before as number;
    post.charge_after = e.charge_after as number;
    post.energy_cost = e.energy_cost as number;
    post.charging_speed = e.charging_speed as number;
    if (post.charge_after < post.charge_before) {
        set_error("Ladung darf sich während des Ladens nicht verringern");
        return (undefined);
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
    const error_obj: error_response = {
        code: 400,
        message: `Fehlerhafte Eingabe: ${error_msg}`
    }
    res.end(JSON.stringify(error_obj));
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
        body += chunk.toString();
    })
    req.on('end', () => {

        // Load Database from file
        const entry_list: undefined | entry_list = load_database(res);
        if (!entry_list)
            return ;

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
        entry_list.entries.push(new_entry);
        
        // Write Array to file
        if (!save_database(res, entry_list))
            return ;
        
        // Send single entry response
        console.log("POST Request wurde behandelt und ein neuer Eintrag #", new_entry.id, "wurde hinzugefügt")
        const response_obj: get_response = {
            entry: new_entry
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response_obj));
    })
}
