
/**
 * Hostet später die index.html von Teil 2
 */
export function serve_homepage(req, res) {
    res.writeHead(200);
    res.end("Page goes here");
}