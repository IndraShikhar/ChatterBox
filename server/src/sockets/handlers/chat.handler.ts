import { Server, Socket } from "socket.io";

const registerChatHandlers = (io: Server, socket: Socket) => {
  // listen to the send-message event from client
  socket.on("send-message", (data) => {
    console.log("🟢 Message sent:", data);

    
  });
};

export default registerChatHandlers;
