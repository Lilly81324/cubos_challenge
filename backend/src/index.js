import { serve_homepage } from './handlers/serve_homepage.js';
import { serve_404 } from './handlers/serve_404.js';
import { handle_post } from './handlers/handle_post.js';
import { handle_get } from './handlers/handle_get.js';
import { handle_delete } from './handlers/handle_delete.js';
import { handle_invalid_method } from './handlers/handle_invalid_method.js';

import { createRequire } from "module";
const require = createRequire(import.meta.url);
const http = require("http")

// Creating server with endpoints at / and /charging-sessions
const server = http.createServer((req, res) => {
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
})

server.listen((3000), () => {
    console.log("Server up");
})
