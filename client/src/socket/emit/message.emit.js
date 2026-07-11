import useSocket from "../useSocket";

export const sendMessage = (socket, data) => {
  socket.emit("send-message", data);
};
