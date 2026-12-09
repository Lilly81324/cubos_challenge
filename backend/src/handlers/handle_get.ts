import { IncomingMessage, ServerResponse } from 'http';
import fs from 'fs'

export function handle_get(req: IncomingMessage, res: ServerResponse): void {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        data: 'GET Request Response',
    }));

    const raw_data = fs.readFileSync('./content/database.json', { encoding: 'utf8', flag: 'r' });
    const object = JSON.parse(raw_data)
    console.log("Read: ", object)
}