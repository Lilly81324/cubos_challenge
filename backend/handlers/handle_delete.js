export function handle_delete(req, res) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        data: 'DELETE Request Response',
    }));
}
