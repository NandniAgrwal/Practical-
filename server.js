const http = require('http');
const fs = require ('fs');
const os = require('os');
const server = http.createServer((req, res) => {
    if(req.url === '/updateUser' && req.method === 'GET'){
        const time = new Date().toISOString() + "\n";
        fs.appendFileSync('visitors.log', time);
        res.end("User updated");

    }
     else if(req.url === '/saveLog' && req.method === 'GET'){
        const data = fs.readFileSync('visitors.log', 'utf-8');
        res.end(data);
    }
    else if(req.url === '/backup' && req.method === 'POST'){
        const data = fs.readFileSync('visitors.log');
        fs.writeFileSync('backup.log', data);
        res.end("Backup created");
    }
    else if(req.url === '/clearLog' && req.method === 'GET'){
        fs.writeFileSync('visitors.log', '');
        res.end("Log cleared");
    }
    else if(req.url === '/serverInfo' && req.method === 'GET'){
        const info = {
            platform: os.platform(),
            cpu: os.cpus().length,
            freeMemory:os.freemem()
        };
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(info));
    }
    else{
        res.end("Route not found");
    }
});
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
