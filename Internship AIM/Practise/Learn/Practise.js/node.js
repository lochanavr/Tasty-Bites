const http = require("http");

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-type", "text/plain");
    res.end("Welcome to learn Node.js");
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost.3000");
});