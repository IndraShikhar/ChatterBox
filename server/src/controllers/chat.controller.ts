import { NextFunction, Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import prisma from "../utils/prisma";
import AppError from "../utils/appError";

const chatController = {
  getChats: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const chats = await prisma.chats.findMany({
        where: {
          OR: [
            {
              user_a_id: req.user.id,
            },
            {
              user_b_id: req.user.id,
            },
          ],
        },
        include: {
          user_a: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
          user_b: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
        },
      });

      res.status(200).json({
        status: "success",
        data: {
          chats,
        },
      });
    },
  ),

  getChatById: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { chatId } = req.params;
      const chat = await prisma.chats.findUnique({
        where: {
          id: chatId,
        },
        include: {
          user_a: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
          user_b: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
        },
      });

      if (!chat) {
        return next(new AppError("Chat not Found", 404));
      }

      if (chat.user_a_id !== req.user.id && chat.user_b_id !== req.user.id) {
        return next(
          new AppError("You are not authorized to access this chat", 403),
        );
      }

      res.status(200).json({
        status: "success",
        data: {
          chat,
        },
      });
    },
  ),

  createChat: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { participant_id } = req.body;
      const participant = await prisma.user.findUnique({
        where: {
          id: participant_id,
        },
      });
      if (!participant) {
        return next(new AppError("Participant Not fount", 404));
      }

      const [user_a_id, user_b_id] = [req.user.id, participant.id].sort();
      let chat;
      chat = await prisma.chats.findUnique({
        where: {
          user_a_id_user_b_id: {
            user_a_id,
            user_b_id,
          },
        },
        include: {
          user_a: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
          user_b: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
        },
      });
      if (chat) {
        const formattedChat = {
          id: chat.id,
          user_a_id: chat.user_a_id,
          user_b_id: chat.user_b_id,
          user_a: chat.user_a,
          user_b: chat.user_b,
        };

        return res.status(200).json({
          status: "success",
          data: {
            chat: formattedChat,
          },
        });
      }

      chat = await prisma.chats.create({
        data: {
          user_a_id,
          user_b_id,
        },
        include: {
          user_a: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
          user_b: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
        },
      });
      const formattedChat = {
        id: chat.id,
        user_a_id: chat.user_a_id,
        user_b_id: chat.user_b_id,
        user_a: chat.user_a,
        user_b: chat.user_b,
        created_at: chat.created_at,
      };
      res.status(201).json({
        status: "success",
        data: {
          chat: formattedChat,
        },
      });
    },
  ),

  deleteChat: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      res.status(200).json({
        status: "success",
        message: "Chat deleted successfully",
      });
    },
  ),

  updateChatReadStatus: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      res.status(200).json({
        status: "success",
        message: "Chat read status updated successfully",
      });
    },
  ),

  updateChatTypingStatus: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      res.status(200).json({
        status: "success",
        message: "Chat typing status updated successfully",
      });
    },
  ),
};

export default chatController;
