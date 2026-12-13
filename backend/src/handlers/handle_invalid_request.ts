import { IncomingMessage, ServerResponse } from 'http';
import { error_response } from '../util/packet_interfaces';

export function handle_invalid_request(req: IncomingMessage, res: ServerResponse): void {
    console.log("Fehler: Request konnte nicht beantwortet werden. Url liegt Anfrage auf Endpoint nahe,",
        "aber Eingabe passt zu keiner angegebenen Methode: ", req.method, "zu", req.url);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const obj: error_response = {
        code: 500,
        message: "Fehler: Request konnte nicht beantwortet werden"
    }
    res.end(JSON.stringify(obj));
}