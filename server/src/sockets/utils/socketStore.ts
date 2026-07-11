const socketStore = {
    userSocketMap: new Map<string, string>(),

    addUser: (userId: string, socketId: string) => {
        socketStore.userSocketMap.set(userId, socketId);
    },

    removeUser: (userId: string) => {
        socketStore.userSocketMap.delete(userId);
    },

    getUser: (userId: string) => {
        return socketStore.userSocketMap.get(userId);
    },

    getAllUsers: () => {
        return socketStore.userSocketMap;
    },
}

export default socketStore