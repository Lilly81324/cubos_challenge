import { createServer } from "http";
import { serve_homepage } from './handlers/serve_homepage';
import { serve_404 } from './handlers/serve_404';
import { handle_post } from './handlers/handle_post';
import { handle_get } from './handlers/handle_get';
import { handle_delete } from './handlers/handle_delete';
import { handle_invalid_method } from './handlers/handle_invalid_method';
import { IncomingMessage, ServerResponse } from "http";

export function newIdGenerator(): number {
    highestId++;
    return (highestId)
}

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


const port = 3000

const server = createServer(handler)

// Need to update this based on existing data in db
export let highestId = -1

server.listen((port), () => {
    console.log("Server up");
})
