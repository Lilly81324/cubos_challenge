import { IncomingMessage, ServerResponse } from 'http';
import { load_database } from '../util/load_database';
import { entry_list } from '../communication/util';
import { get_all_response } from '../communication/response_objects';
import fs from 'fs';

export function handle_get(req: IncomingMessage, res: ServerResponse): void {
    
    const entry_list: entry_list | undefined = load_database(res);
    if (!entry_list)
        return ;
    const response_obj: get_all_response = {
        entries: entry_list.entries
    }
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(response_obj));
    console.log("Handled GET Request by sending copy of database");
}