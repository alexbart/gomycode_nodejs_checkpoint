// Import HTTP module
const http = require("http");

// Create server
const server = http.createServer((req, res) => {

    // Set response header
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    // Send response
    res.end("<h1>Hello Node!!!!</h1>\n");

});

// Run server on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});