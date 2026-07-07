// 1. import http module
const http = require('http');

// 2. create a http server
const server = http.createServer((request, response) => {
    response.end('Hello World!');
});

// 3. run the http server
server
    .listen(3002, 'localhost', () => {
        console.log('Server is listening at http://localhost:3002');
    });