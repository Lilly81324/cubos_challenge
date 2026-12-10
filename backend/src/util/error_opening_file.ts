import { ServerResponse } from 'http'

export function error_opening_file(res: ServerResponse, error_msg: string): void {
    console.log(`Error: Database could not be opened: ${error_msg}`)
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        error_code: 500,
        error_msg: `Internal Server Error: ${error_msg}`
    }));

}