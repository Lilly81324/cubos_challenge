import { IncomingMessage, ServerResponse } from 'http';
import { readFileSync, openSync, closeSync, writeFileSync } from 'fs'

/**
 * Hostet später die index.html von Teil 2
 */
export function serve_page(req: IncomingMessage, res: ServerResponse): void {
    let raw_file_data: string = "";
    let status: number = 200;
    let path = "./frontend/public/index.html";
    try {
        if (!(req.url == "/" || req.url == "/index.html" || req.url == "/index"))
            path = `./frontend/public/${req.url}`;
        // Possible path escalation!
        const fd: number = openSync(path, 'r');
        raw_file_data = readFileSync(fd).toString();
        closeSync(fd);
    }
    catch (e) {
        try {
            status = 404;
            path = './frontend/public/404.html';
            const fd: number = openSync(path, 'r');
            raw_file_data = readFileSync(fd).toString();
            closeSync(fd);
        }
        catch (e) {
            raw_file_data = "<!DOCTYPE html><html><body><h1>Fehler 404: Fehlende Seite</h1></body></html>";
        }
    }
    let content_type = "text/plain";
    if (path.endsWith(".html"))
        content_type = "text/html";
    else if (path.endsWith(".css"))
        content_type = "text/css";
    else if (path.endsWith(".js"))
        content_type = "text/javascript";
    else if (path.endsWith(".svg"))
        content_type = "image/svg+xml";
    content_type += "; charset=UTF-8"
    console.log("Frontend schickt zurück: [", path, "] als [", content_type, "]")
    res.writeHead(status, {'Content-Type': content_type, });
    res.write(raw_file_data);
    res.end();
}
