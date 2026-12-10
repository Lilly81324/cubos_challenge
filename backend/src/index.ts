import { createServer } from "http";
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
