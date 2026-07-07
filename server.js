// 1. import http module
const http = require('http');

const todos = [
    {
        "createdAt": "2026-06-18T22:52:46.591Z",
        "title": "Buy Groceries",
        "description": "Buy the following groceries\n- milk\n- vegetables",
        "isDone": false,
        "id": "7"
    },
    {
        "createdAt": "2026-06-19T01:58:20.928Z",
        "title": "Attend the New Site Config Meeting",
        "description": "Meeting today at 8.30PM IST",
        "isDone": true,
        "id": "8"
    },
    {
        "createdAt": "2026-06-19T04:17:59.186Z",
        "title": "Amount Transfer to Auditor",
        "description": "Do an amount transfer for GST taxes to Auditor",
        "isDone": false,
        "id": "9"
    }
];

// 2. create a http server
const server = http.createServer((request, response) => {
    // set the response header
    response.setHeader('Content-Type', 'application/json');

    if (request.url === '/todos') {
        // root route
        if (request.method === 'GET') {
            response.write(JSON.stringify(todos));
            response.end();
        } else if (request.method === 'POST') {
            // parse the request body
            let body = "";

            request.on("data", (chunk) => {
                body += chunk.toString();
            });

            request.on("end", () => {
                try {
                    const data = JSON.parse(body);

                    // generate the new id
                    let id = parseInt(todos[todos.length - 1].id) + 1;

                    // let's create createdAt field
                    let createdAt = new Date().toISOString();

                    // create a new todo object with the data
                    const newTodo = {
                        createdAt: createdAt,
                        title: data.title,
                        description: data.description,
                        isDone: data.isDone,
                        id: id
                    }

                    todos.push(newTodo);
                    
                    response.write(JSON.stringify(newTodo));
                    response.end();
                } catch (error) {
                    response.write(400, {
                        message: "Invalid JSON body"
                    })
                    response.end();
                }
            });
        } else if (request.method === 'PUT') {
            response.write(JSON.stringify({ message: "PUT Todos!" }));
            response.end();
        } else if (request.method === 'DELETE') {
            response.write(JSON.stringify({ message: "DELETE Todos!" }));
            response.end();
        }
    } else {
        // users route
        response.writeHead(500, {
            'content-type': 'application/json'
        })
        response.write(JSON.stringify({ message: "Route Not Found!" }));
        response.end();
    }
});

// 3. run the http server
server
    .listen(3001, 'localhost', () => {
        console.log('Server is listening at http://localhost:3001');
    });

server
    .on("error", (error) => {
        if (error.code === 'EADDRINUSE') {
            console.log(`Port 3001 is already in use`);
        } else {
            console.log(`Failed to start the server`, error.message);
        }
    });