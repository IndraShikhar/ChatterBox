import { Server, Socket } from "socket.io";
import socketStore from "./utils/socketStore";
import authMiddleware from "../middleware/auth.middleware";
import registerChatHandlers from "./handlers/chat.handler";

const socketHandler = (io: Server) => {
    // io.use(authMiddleware.protectSocket)

    io.on('connection', (socket: Socket) => {
        console.log('User Connected', socket.id);

        socketStore.addUser(socket.userId, socket.id);

        socket.on('join', (userId) => {
            console.log('User joined room', userId);
            socket.join(userId);
        })

        // register Handlers
        registerChatHandlers(io, socket);

        socket.on('disconnect', () => {
            console.log('User Disconnected', socket.id);
            socketStore.removeUser(socket.userId);
        })
    })
}

export default socketHandler;