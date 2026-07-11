import { promisify } from "node:util";
import { Socket } from "socket.io";

const authMiddleware = {
    async protectSocket(socket: Socket, next: Function) {
        try {
            const token = socket.handshake.auth.token;
            if (!token) {
                return next(new Error('Authentication error'));
            }

            const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
            socket.userId = decoded.id;
            next()
        } catch (err) {
            console.log(err);
        }
    }
}

export default authMiddleware;
