import { IncomingMessage, ServerResponse } from 'http';
import { load_database } from '../util/load_database';
import { entry_list, get_all_response } from '../util/packet_interfaces';

export function handle_get(req: IncomingMessage, res: ServerResponse): void {
    const entry_list: entry_list | undefined = load_database(res);
    if (!entry_list)
        return ;
    const response_obj: get_all_response = {
        entries: entry_list.entries
    }
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(response_obj));
    console.log("GET Request wurde durch Senden der Datenbank erfüllt");
}
