import { serve_page } from '../util/serve_page';
import { handle_post } from './handle_post';
import { handle_get } from './handle_get';
import { handle_delete } from './handle_delete';
import { handle_invalid_request } from './handle_invalid_request';
import { IncomingMessage, ServerResponse } from "http";
import { error_response } from '../util/packet_interfaces'

/**
 * Checks if a url contains ".." to try and cheese the path to escape the file system for frontend files
 */
function check_malicious_url(url: string): boolean {
    const list = url.split("/");
    let malicious = false;
    list.forEach((subpath: string) => {
        if (subpath == "..")
            malicious = true;
    })
    return (malicious);
}

/**
 * Used to get the id for Delete Requests
 * 
 * @returns the id as string, or empty string, if not valid Delete Request
 */
function get_url_id(url: string | undefined, method: string | undefined): string {
    if (!url || !method)
        return ""
    const url_list: Array<string> = url.split('/', 4);
    if (method == "DELETE" && url_list.length == 3)
        return (url_list[2]);
    return "";
}

// Creating server with endpoints at / and /charging-sessions
export const handler = async (req: IncomingMessage, res: ServerResponse) => {
    console.log("Anfrage erhalten: ", req.method, " Request auf ", req.url)

    // For CORS Compliance [No longer needed]
    res.appendHeader("Access-Control-Allow-Origin", "*")
    res.appendHeader("Access-Control-Allow-Methods", "DELETE, POST, GET, OPTIONS")
    res.appendHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
    if (req.method == "OPTIONS") {
        res.writeHead(200);
        res.end();
        console.log("Created Options response");
        return
    }

    // Check for .. in url, assume its malicious. This should get properly reworked, but is good enough for now
    if (req.url && check_malicious_url(req.url)) {

        res.writeHead(403, { 'Content-Type': 'application/json' });
        const error_obj: error_response = {
            code: 403,
            message: `Verboten: ".." in URL ist nicht erlaubt`
        }
        res.end(JSON.stringify(error_obj));
        console.log(`Fehler 403 Verboten: Nutzer hat versucht Pfadsystem zu entkommen: ${req.url}`)
        return ;
    }

    if ((req.method == "GET" || req.method == "HEAD")
        && req.url 
        && !(req.url.startsWith("/charging-sessions"))) {
        serve_page(req, res);
        return ;
    }
    // Catch Unhandled urls
    const url_id = get_url_id(req.url, req.method);
    const url_is_endpoint = (req?.url == "/charging-sessions" || req?.url == "/charging-sessions/")
    const url_starts_as_endpoint = req.url?.startsWith("/charging-sessions");
    if (req.method == 'POST' && url_is_endpoint) {
        handle_post(req, res);
        return ;
    }
    else if (req.method == 'GET' && url_is_endpoint) {
        handle_get(req, res)
        return ;
    }
    else if (req.method == 'DELETE' && req.url && url_starts_as_endpoint) {
        // if charging-sessions/
        let url_id = ""
        let delete_length = ("/charging.sessions").length + 1;
        if (req.url != "/charging-sessions")
            url_id = req.url.substring(req.url.indexOf("/charging-sessions/") + delete_length);
        handle_delete(req, res, url_id)
        return ;
    }
    else {
        handle_invalid_request(req, res);
        return ;
    }
}
