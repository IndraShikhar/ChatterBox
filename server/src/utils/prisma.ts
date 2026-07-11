import { PrismaClient } from "../generated/prisma/client";

import bcrypt from 'bcrypt';

const globalForPrisma = globalThis as unknown as {
    prisma?: PrismaClient;
};

const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        // log: ["query", "error", "warn"],
    }).$extends({
        query: {
            user: {
                async create({ args, query }) {
                    if (args.data.password) {
                        args.data.password = await bcrypt.hash(args.data.password, 12)
                    }
                    return query(args);
                }
            }
        }
    });;

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

export default prisma;