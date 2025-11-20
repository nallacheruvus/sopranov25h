const http=require('http');
const webSocketServer = require("websocket").server;
const server = http.createServer();
server.listen(9898);
const wsServer = new webSocketServer({
    httpServer: server
});
wsServer.on("request", (request) => {
    const connection = request.accept(null, request.origin);
    connection.on("message", (m) => {
        console.log("Received msg:", m.utf8Data);
        connection.sendUTF("Hello from Server waiting for you to greet");
    });
    connection.on("close", function (r, d) {
        console.log("Client disconnected!");
    });
});

