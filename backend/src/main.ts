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


/**
 * Hosts Server on Port 3000
 * Go to http://localhost:3000 in your browser to see the webpage
 */
if (highestId <= -2) {
    console.log("Server wird nicht gestartet, da die Datenbank oder die Einträge darin fehlerhaft sind!");
}
else {
    server.listen((port), () => {
        console.log("Der Server ist gestartet");
    })
}
