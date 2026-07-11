import { Request, Response, NextFunction } from "express";
import catchAsync from "../utils/catchAsync";
import AppError from "../utils/appError";
import { promisify } from "node:util";
import jwt from "jsonwebtoken";
import prisma from "../utils/prisma";

const authMiddleware = {
    protect: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        let token;

        // console.log(req.headers.authorization);

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }
        // else if (req.cookies.jwt) {
        //     token = req.cookies.jwt
        // }
        if (!token) {
            return next(new AppError('You are not logged in! Please log in to get access to your account', 401));
        }

        const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
        const user = await prisma.user.findUnique({
            where: {
                id: decoded.id
            }
        })
        if (!user) {
            return next(new AppError('The user belonging to this token no longer exists', 401));
        }

        req.user = user;
        next();
    })
}

export default authMiddleware;