http = require('http');
const server = http.createServer((req,res) => {
    if (req.url === '/') {
        res.end("Hello World");
    }else if (req.url === '/about') {
        res.end("About Us");
    }
})
server.listen(5000);