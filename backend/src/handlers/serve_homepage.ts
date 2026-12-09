import { IncomingMessage, ServerResponse } from 'http';
/**
 * Hostet später die index.html von Teil 2
 */
export function serve_homepage(req: IncomingMessage, res: ServerResponse): void {
    res.writeHead(200);
    res.end("Page goes here");
}
