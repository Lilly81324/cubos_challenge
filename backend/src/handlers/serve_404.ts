import { IncomingMessage, ServerResponse } from 'http';
/**
 * For Requests to unserved endpoints return 404
 */
export function serve_404(req: IncomingMessage, res: ServerResponse): void {
    res.writeHead(404);
    res.end("Fehler 404: Nichts ist auf diesem Endpunkt gehostet");
}
