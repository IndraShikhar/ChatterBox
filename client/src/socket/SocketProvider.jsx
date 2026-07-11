// "use client";

// import { useEffect } from "react";
// import { useSelector } from "react-redux";
// import socket from "@/lib/socket";

// export default function SocketProvider() {
//   const user = useSelector((state) => state.user);

//   useEffect(() => {
//     if (!user) return;

//     if (!socket.connected) {
//       console.log("Socket connecting..................");
//       socket.connect();
//     }

//     socket.on("connect", () => {
//       console.log("Socket connected:", socket.id);
//       socket.emit("join", user.id);
//     });

//     socket.on("connect_error", (err) => {
//       console.log("Socket error:", err.message);
//     });

//     return () => {
//       socket.off("connect");
//       socket.off("connect_error");
//       socket.disconnect();
//     };
//   }, [user]);

//   return null;
// }

"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import socket from "@/lib/socket";

// Event registration
// import { registerChatEvents } from "./events/chat.events";
import { registerMessageEvents } from "./events/message.events";
// import { registerPresenceEvents } from "./events/presence.events";
// import { registerTypingEvents } from "./events/typing.events";

export const SocketContext = createContext(null);

export default function SocketProvider({ children }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const [connected, setConnected] = useState(socket.connected);

  useEffect(() => {
    socket.connect();

    const handleConnect = () => {
      setConnected(true);
      console.log("🟢 Socket Connected");
      console.log("my Socket id ->", socket.id);
      socket.emit("join", user.id);
    };

    const handleDisconnect = () => {
      setConnected(false);
      console.log("🔴 Socket Disconnected");
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);

    // Register all feature listeners
    // registerChatEvents(socket, dispatch);
    registerMessageEvents(socket, dispatch);
    // registerPresenceEvents(socket, dispatch);
    // registerTypingEvents(socket, dispatch);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);

      // Remove every listener registered by feature files
      socket.removeAllListeners();

      socket.disconnect();
    };
  }, [dispatch]);

  const value = useMemo(
    () => ({
      socket,
      connected,
    }),
    [connected],
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
}
