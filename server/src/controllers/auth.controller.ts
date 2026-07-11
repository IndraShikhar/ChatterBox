import { Request, Response, NextFunction } from "express";
import catchAsync from "../utils/catchAsync";
import prisma from "../utils/prisma";
import jwt from 'jsonwebtoken';
import Email from "../utils/email";
import crypto, { verify } from 'crypto'
import AppError from "../utils/appError";
import bcrypt from 'bcrypt'
import uploadToCloudinary from "../utils/uploadToCloudinary";
import { User } from "../generated/prisma/client";
import fs from 'fs'


const signToken = (id: string) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
}

const createSendToken = (user: User, statusCode: number, req: Request, res: Response) => {
    const token = signToken(user.id);
    const { password, ...safeUser } = user;
    res.cookie('jwt', token, {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        httpOnly: true,
        secure: true,
        sameSite: 'strict'
    })
    res.status(statusCode).json({
        status: "success",
        token,
        data: {
            user: safeUser
        },
    })
}

const authController = {
    registerUser: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { email, username, password } = req.body;
        const user = await prisma.user.create({
            data: {
                email,
                username,
                password
            },
            select: {
                id: true,
                email: true,
                username: true,
                displayName: true,
                created_at: true,
                updated_at: true
            }
        })

        const onboardingToken = crypto.randomBytes(32).toString('hex');

        await prisma.onboardingToken.create({
            data: {
                userId: user.id,
                token: onboardingToken
            }
        })

        const url = `${req.protocol}://${req.get('host')}/onboarding/${onboardingToken}`;
        await new Email(user).sendOnboardingEmail(url);

        res.cookie('onboardingToken', onboardingToken, {
            maxAge: 1000 * 60 * 60 * 24 * 7,
            httpOnly: true,
            secure: true,
            sameSite: 'strict'
        })

        // createSendToken(user, 201, req, res);
        res.status(201).json({
            status: 'success',
            message: 'User registered successfully',
            onboardingToken
        })
    }),

    verifyOnboardingToken: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const onboardingToken = req.params.token;
        const onboardingTokenDoc = await prisma.onboardingToken.findUnique({
            where: {
                token: onboardingToken
            }
        })
        if (!onboardingTokenDoc) {
            return next(new AppError('Invalid or expired onboarding token', 400));
        }
        res.status(200).json({
            status: 'success',
            message: 'Onboarding token verified successfully'
        })
    }),

    onboardUser: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const onboardingToken = req.params.token;
        const { displayName } = req.body;
        const onboardingTokenDoc = await prisma.onboardingToken.findUnique({
            where: {
                token: onboardingToken
            }
        })
        if (!onboardingTokenDoc) {
            return next(new AppError('Invalid or expired onboarding token', 400));
        }
        console.log(onboardingTokenDoc)
        try {
            let avatar_url = "https://res.cloudinary.com/dchx58w5f/image/upload/v1744535577/chatterbox/avatars/default_avatar_m03x8j.png"
            if (req.file) {
                const { secure_url } = await uploadToCloudinary(req.file, 'avatars');
                avatar_url = secure_url;
            }
            await prisma.user.update({
                where: {
                    id: onboardingTokenDoc.userId
                },
                data: {
                    displayName,
                    avatar_url
                }
            })
            await prisma.onboardingToken.delete({
                where: {
                    id: onboardingTokenDoc.id
                }
            })
        } catch (err) {
            return next(new AppError('Failed to onboard user', 500));
        } finally {
            if (req.file) {
                fs.unlink(req.file.path, (err) => {
                    if (err) {
                        console.error(err)
                    }
                })
            }
            res.status(200).json({
                status: 'success',
                message: 'Onboarding token received successfully'
            })
        }
    }),


    loginUser: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { username, password } = req.body;
        const user = await prisma.user.findUnique({
            where: {
                username
            }
        })

        if (!user || !(await bcrypt.compare(password, user?.password))) {
            return next(new AppError('Invalid credentials', 401));
        }

        createSendToken(user, 200, req, res);
    }),


    logoutUser: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        res.cookie('jwt', 'loggedout', {
            expires: new Date(Date.now() + 10 * 1000),
            httpOnly: true,
        })
        res.status(200).json({
            status: 'success',
            message: 'User logged out successfully'
        })
    }),


    refreshAccessToken: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        res.status(200).json({
            status: 'success',
            message: 'Access token refreshed successfully'
        })
    }),


    forgotPassword: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        res.status(200).json({
            status: 'success',
            message: 'Password reset link sent successfully'
        })
    }),


    resetPassword: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        res.status(200).json({
            status: 'success',
            message: 'Password reset successfully'
        })
    }),


    changePassword: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        res.status(200).json({
            status: 'success',
            message: 'Password changed successfully'
        })
    })
}

export default authController;
