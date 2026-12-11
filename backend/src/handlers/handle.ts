import { serve_homepage } from './serve_homepage';
import { serve_404 } from './serve_404';
import { handle_post } from './handle_post';
import { handle_get } from './handle_get';
import { handle_delete } from './handle_delete';
import { handle_invalid_method } from './handle_invalid_method';
import { IncomingMessage, ServerResponse } from "http";

function verify_url(url: string | undefined, method: string | undefined, setUrlId: (string) => void) {
    if (!url || !method)
        return false
    const url_list: Array<string> = url?.split('/', 4);
    if (url_list.length < 1)
        return false;
    if (url_list[0] != "")
        return false;
    if (url_list.length > 3)
        return false;
    // 2 or 3 urls
    if (url_list[1] != "charging-sessions")
        return false;
    // 2 or 3 urls to charging-sessions
    if (url_list.length == 2 && (method == "POST" || method == "GET")) {
        return (true)
    }
    if (method == "DELETE") {
        if (url_list.length == 3)
            setUrlId(url_list[2]);
        else
            setUrlId("");
        return true
    }
    return false
}

// Creating server with endpoints at / and /charging-sessions
export const handler = async (req: IncomingMessage, res: ServerResponse) => {
    console.log("Received ", req.method, " Request to ", req.url)

    // For CORS Compliance
    res.appendHeader("Access-Control-Allow-Origin", "*")
    res.appendHeader("Access-Control-Allow-Methods", "DELETE, POST, GET, OPTIONS")
    res.appendHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
    if (req.method == "OPTIONS") {
        res.writeHead(200);
        res.end();
        console.log("Created Options response");
        return
    }

    if (req.method == "GET" && req.url == "/") {
        serve_homepage(req, res);
        return ;
    }
    // Catch Unhandled urls
    let url_id = ""
    if (!verify_url(req.url, req.method, (newUrl: string) => {url_id = newUrl})) {
        console.log("Requests url is not registered to any functionality, serving 404 Page");
        serve_404(req, res);
        return ;
    }
    if (req.method == 'POST') {
        handle_post(req, res);
        return ;
    }
    else if (req.method == 'GET') {
        handle_get(req, res)
        return ;
    }
    else if (req.method == 'DELETE') {
        handle_delete(req, res, url_id)
        return ;
    }
    else {
        handle_invalid_method(req, res);
        return ;
    }
}
