import { IncomingMessage, ServerResponse } from 'http';

export function handle_delete(req: IncomingMessage, res: ServerResponse): void {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        data: 'DELETE Request Response',
    }));
}
