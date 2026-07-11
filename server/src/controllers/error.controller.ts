import { NextFunction, Request, Response } from "express";
import AppError from "../utils/appError";

const errorController = {
    globalErrorHandler: (err: any, req: Request, res: Response, next: NextFunction) => {
        console.log(err.name);
        if (err.name === 'TokenExpiredError') {
            res.clearCookie('token');
            res.clearCookie('jwt');
            err.statusCode = 401;
            err.message = 'Your token has expired! Please log in again.';
        }

        err.statusCode = err.statusCode || 500;
        err.status = err.status || 'error';

        console.log({
            statusCode: err.statusCode,
            status: err.status,
            message: err.message
        });

        res.status(err.statusCode).json({
            status: err.status,
            message: err.message
        });
    }
}

export default errorController;