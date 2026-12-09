import { IncomingMessage, ServerResponse } from 'http';

export function handle_invalid_method(req: IncomingMessage, res: ServerResponse): void {
    console.log("Error: Unhandled Method");
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        data: 'Invalid Method Response',
    }));
}