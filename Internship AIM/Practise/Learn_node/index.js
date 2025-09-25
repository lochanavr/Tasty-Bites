/*const http = require('http');
http.createServer((req, res) => {
    res.write("Hello Lochana!");
    res.end("");
}).listen(3300);
console.log("Server started successfully on the port 3000");*/

/*/ Import the http module
const http = require("http");

// Create a server
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Welcome to the Node.js Tutorial");
});

// Listen on port 3000
server.listen(3000, () => {
    console.log(
        "Server is running on http://localhost:3000");
});*/


const http = require("http");

const server = http.createServer((req, res) => {
  // Do nothing here for browser
  console.log("Request received"); // terminal output only
  res.statusCode = 204;            // No Content
  res.end();                       // Empty response
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
