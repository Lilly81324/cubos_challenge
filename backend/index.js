const http = require("http")

/**
 * Registers listeners to the Request, which will run async
 * 
 * @param req Request listener object that came in
 * @param res Response listener object
 */
function handle_post(req, res) {
    let body = '';
    req.on('data', chunk => {
        console.log("Received chunk data")
        body += chunk.toString();
    })
    req.on('end', () => {
        console.log("Finished reading: ", body)

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            data: 'POST Request Response',
        }));
    })
    // After registering listener functions we return to regular control flow
}

let server_reading = false;

// Creating server 
const server = http.createServer((req, res) => {

    console.log("Received ", req.method, " Request")
    if (req.method == 'POST') {
        handle_post(req, res)
    }
    else if (req.method == 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            data: 'GET Request Response',
        }));
    }
    else if (req.method == 'DELETE') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            data: 'DELETE Request Response',
        }));
    }
    else {
        console.log("Error: Unhandled Method");
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            data: 'Invalid Method Response',
        }));
    }
})

server.listen((3000), () => {
    console.log("Server up");
})
