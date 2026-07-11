import catchAsync from "../utils/catchAsync";
import { Request, Response, NextFunction } from "express";
import prisma from "../utils/prisma";
import AppError from "../utils/appError";
import uploadToCloudinary from "../utils/uploadToCloudinary";

const userController = {
    getMe: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const user = req.user;
        const friends = await prisma.contact.findMany({
            where: {
                owner_id: user.id
            },
            include: {
                contact: {
                    select: {
                        id: true,
                        username: true,
                        displayName: true,
                        avatar_url: true
                    }
                }
            }
        })
        const { password, ...safeUser } = user;

        res.status(200).json({
            status: 'success',
            data: {
                user: { ...safeUser, friends },
            }
        })
    }),


    updateMe: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        let avatar_url = req.user.avatar_url;
        if (req.file) {
            const { secure_url } = await uploadToCloudinary(req.file, 'avatars');
            avatar_url = secure_url;
        }
        const { displayName } = req.body;
        const user = await prisma.user.update({
            where: {
                id: req.user.id
            },
            data: {
                displayName,
                avatar_url
            }
        })
        res.status(200).json({
            status: 'success',
            message: 'User updated successfully'
        })
    }),


    searchUser: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { query, limit = 10 } = req.query;
        console.log(req.query)
        console.log(query, limit)

        const users = await prisma.user.findMany({
            where: {
                username: {
                    contains: query,
                    mode: 'insensitive'
                }
            },
            take: Number(limit) > 50 ? 50 : Number(limit),
            select: {
                id: true,
                username: true,
                displayName: true,
                avatar_url: true,
                created_at: true,
                updated_at: true
            }
        })

        res.status(200).json({
            status: 'success',
            data: {
                users
            }
        })
    }),


    getUserById: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const userId = req.params.id;
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        })
        if (!user) {
            return next(new AppError('User not found', 404));
        }
        const { password, ...safeUser } = user;

        res.status(200).json({
            status: 'success',
            data: {
                user: safeUser
            }
        })
    }),


    updateStatus: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        res.status(200).json({
            status: 'success',
            message: 'Status updated successfully'
        })
    }),


    getContacts: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const contacts = await prisma.contact.findMany({
            where: {
                owner_id: req.user.id
            },
            include: {
                contact: {
                    select: {
                        id: true,
                        username: true,
                        displayName: true,
                        avatar_url: true
                    }
                }
            }
        })

        res.status(200).json({
            status: 'success',
            data: {
                contacts
            }
        })
    }),


    addContact: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { userId } = req.params;
        let contact;
        if (!userId) {
            return next(new AppError('User ID is required', 400));
        }
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        })
        if (!user) {
            return next(new AppError('User not found', 404));
        }
        try {
            contact = await prisma.contact.create({
                data: {
                    owner_id: req.user.id,
                    contact_id: userId
                },
                include: {
                    contact: {
                        select: {
                            id: true,
                            username: true,
                            displayName: true,
                            avatar_url: true
                        }
                    }
                }
            })
        } catch (err) {
            return next(new AppError('Contact already exists', 400))
        }

        res.status(201).json({
            status: 'success',
            message: 'Contact added successfully',
            data: {
                contact
            }
        })
    }),


    removeContact: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { userId } = req.params;
        if (!userId) {
            return next(new AppError('User ID is required', 400))
        }
        try {
            await prisma.contact.delete({
                where: {
                    owner_id_contact_id: {
                        owner_id: req.user.id,
                        contact_id: userId
                    }
                }
            })
        } catch (err) {
            return next(new AppError('Contact not found', 404))
        }
        res.status(200).json({
            status: 'success',
            message: 'Contact removed successfully'
        })
    }),
}

export default userController;