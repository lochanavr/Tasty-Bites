/*const http = require('http');
const server = http.createServer((req, res) => {
    console.log(200, {'Content-type':'text\plain'});
    res.end("Hello from server");
});
server.listen(3000, () => console.log('Server on 3000'));*/


const http = require('http');

const server = http.createServer((req, res) => {
  console.log(`Method: ${req.method} URL: ${req.url}`);
  res.statusCode = "Hello world"; // No Content
  res.end(); // end quickly
});

server.listen(3000, () => console.log('Server on 3000'));
