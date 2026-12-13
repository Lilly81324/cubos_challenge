import { createServer } from "http";
import { handler } from './handlers/handle'
import { get_highest_id } from './util/get_highest_id'

const port = 3000;

const server = createServer(handler);

export let highestId = get_highest_id();

export function newIdGenerator(): number {
    highestId++;
    return (highestId)
}

server.listen((port), () => {
    console.log("Der Server ist gestartet");
})
