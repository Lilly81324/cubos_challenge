import { IncomingMessage, ServerResponse } from 'http';
/**
 * For Requests to unserved endpoints return 404
 */
export function serve_404(req: IncomingMessage, res: ServerResponse): void {
    res.writeHead(404);
    res.end("Nothing to serve on this endpoint");
}
