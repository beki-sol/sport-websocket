import WebSocket, { WebSocketServer } from 'ws';

const ws = new WebSocketServer({ port: 3000 });

ws.on("connection",(socket,request)=>{
    const ip=request.socket.remoteAddress;
    console.log(`the remote ip address: ${ip}`)

    socket.on('open',()=>{
        console.log(`user connected with ip address of ${ip}`)
    })

    socket.on("message",(stream,isBinary)=>{

        const message=stream.toString()
        console.log({stream})

        ws.clients.forEach((client)=>{
            if(client.readyState===WebSocket.OPEN && client!=socket) {
                client.send(message,{binary: isBinary})
            }
        })

       
    })

    socket.on("error",(err)=>{
        console.log(`Error: ${err.message}: ${ip}`);

    })

    socket.on('close',()=>{
        console.log('user disconnected');
    })


});

console.log("websocket running on ws://localhost:8080");

