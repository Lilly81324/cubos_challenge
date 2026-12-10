import { ServerResponse } from 'http'
import { error_response } from './packet_interfaces'

export function error_opening_file(res: ServerResponse, error_msg: string): void {
    console.log(`Error: Database could not be opened: ${error_msg}`)
    res.writeHead(500, { 'Content-Type': 'application/json' });
    const error_obj: error_response = {
        code: 500,
        message: `Internal Server Error: ${error_msg}`
    }
    res.end(JSON.stringify(error_obj));

}