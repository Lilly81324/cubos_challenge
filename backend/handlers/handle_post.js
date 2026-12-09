/**
 * Registers listeners to the Request, which will run async
 * 
 * @param req Request listener object that came in
 * @param res Response listener object
 */
export function handle_post(req, res) {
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
}
