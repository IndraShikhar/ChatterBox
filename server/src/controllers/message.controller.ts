import { NextFunction, Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import prisma from "../utils/prisma";
import AppError from "../utils/appError";
import { getIO } from "../config/socket";

const messageController = {
  getMessages: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { chatId } = req.params;

      const chat = await prisma.chats.findUnique({
        where: {
          id: chatId,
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

      const messages = await prisma.messages.findMany({
        where: {
          chat_id: chatId,
        },
        orderBy: {
          sent_at: "asc",
        },
        include: {
          sender: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
        },
      });

      const formattedMessages = messages.map((message) => ({
        id: message.id,
        chat_id: message.chat_id,
        sender_id: message.sender_id,
        type: message.type,
        text_content: message.text_content,
        file_url: message.file_url,
        is_deleted: message.is_deleted,
        sent_at: message.sent_at,
        edited_at: message.edited_at,
        sender: message.sender,
      }));

      res.status(200).json({
        status: "success",
        data: {
          messages: formattedMessages,
        },
      });
    },
  ),

  sendMessage: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { chatId } = req.params;
      const { type = "text", text_content = "", file_url = "" } = req.body;

      if (!chatId) {
        return next(new AppError("Chat ID is required", 400));
      }

      if (text_content?.length === 0 && !file_url) {
        return next(new AppError("Message content is required", 400));
      }

      if (text_content?.length > 1000) {
        return next(new AppError("Message content is too long", 433));
      }

      const chat = await prisma.chats.findUnique({
        where: {
          id: chatId,
        },
      });

      if (!chat) {
        return next(new AppError("Chat not Found", 404));
      }

      if (chat.user_a_id !== req.user.id && chat.user_b_id !== req.user.id) {
        return next(
          new AppError(
            "You are not authorized to send message to this chat",
            403,
          ),
        );
      }

      const sender = req.user.id;
      const receiver =
        chat.user_a_id === sender ? chat.user_b_id : chat.user_a_id;

      const message = await prisma.messages.create({
        data: {
          chat_id: chatId,
          sender_id: sender,
          type,
          text_content,
          file_url,
        },
        include: {
          sender: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar_url: true,
            },
          },
        },
      });

      const formattedMessage = {
        id: message.id,
        chat_id: message.chat_id,
        sender_id: message.sender_id,
        type: message.type,
        text_content: message.text_content,
        file_url: message.file_url,
        is_deleted: message.is_deleted,
        sent_at: message.sent_at,
        edited_at: message.edited_at,
        sender: message.sender,
      };

      console.log("Emiting msg to receiver", receiver);
      const io = getIO();
      io.to(`${receiver}`).emit(`message.new`, {
        message: formattedMessage,
      });

      res.status(200).json({
        status: "success",
        data: {
          message: formattedMessage,
        },
      });
    },
  ),

  deleteMessage: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      res.status(200).json({
        status: "success",
        message: "Message deleted successfully",
      });
    },
  ),

  editMessage: catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      res.status(200).json({
        status: "success",
        message: "Message updated successfully",
      });
    },
  ),
};

export default messageController;
