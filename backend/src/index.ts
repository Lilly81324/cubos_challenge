import { createServer } from "http";
import { serve_homepage } from './handlers/serve_homepage';
import { serve_404 } from './handlers/serve_404';
import { handle_post } from './handlers/handle_post';
import { handle_get } from './handlers/handle_get';
import { handle_delete } from './handlers/handle_delete';
import { handle_invalid_method } from './handlers/handle_invalid_method';
import { IncomingMessage, ServerResponse } from "http";
import { handler } from './handlers/handle'

export function newIdGenerator(): number {
    highestId++;
    return (highestId)
}

const port = 3000

const server = createServer(handler)

// Need to update this based on existing data in db
export let highestId = -1

server.listen((port), () => {
    console.log("Server up");
})
