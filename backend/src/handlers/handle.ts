import { serve_homepage } from './serve_homepage';
import { serve_404 } from './serve_404';
import { handle_post } from './handle_post';
import { handle_get } from './handle_get';
import { handle_delete } from './handle_delete';
import { handle_invalid_method } from './handle_invalid_method';
import { IncomingMessage, ServerResponse } from "http";

// Creating server with endpoints at / and /charging-sessions
export const handler = async (req: IncomingMessage, res: ServerResponse) => {
    console.log("Received ", req.method, " Request to ", req.url)
    if (req.method == "GET" && req.url == "/") {
        serve_homepage(req, res);
        return ;
    }
    if (req.url != '/charging-sessions') {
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
        handle_delete(req, res)
        return ;
    }
    else {
        handle_invalid_method(req, res);
        return ;
    }
}
