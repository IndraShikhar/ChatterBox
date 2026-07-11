import { Server } from "socket.io";
import socketHandler from "../sockets";

let io: Server;

export const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO not initialized");
    }
    return io;
}

const initSocket = (server: any) => {
    io = new Server(server, {
        cors: {
            origin: ["http://localhost:3000", "http://localhost:3001"],
            credentials: true,
            methods: ["GET", "POST", "PUT", "DELETE"],
            allowedHeaders: ["Content-Type", "Authorization"],
        }
    })

    socketHandler(io);
}

export default initSocket;