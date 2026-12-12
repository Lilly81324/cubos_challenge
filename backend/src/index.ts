import { createServer } from "http";
import { handler } from './handlers/handle'
import { get_highest_id } from './util/get_highest_id'

export function newIdGenerator(): number {
    highestId++;
    return (highestId)
}

const port = 3000

const server = createServer(handler)

// Need to update this based on existing data in db

export let highestId = get_highest_id();

server.listen((port), () => {
    console.log("Server up");
})
