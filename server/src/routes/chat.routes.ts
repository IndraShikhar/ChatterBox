import Router from 'express';

import chatController from '../controllers/chat.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';
import messageController from '../controllers/message.controller.js';

const router = Router();

router.use(authMiddleware.protect)

router.get('/', chatController.getChats)
router.post('/', chatController.createChat)
router.get('/:chatId', chatController.getChatById)
router.delete('/:id', chatController.deleteChat)
router.put('/:id/read', chatController.updateChatReadStatus)
router.put('/:id/typing', chatController.updateChatTypingStatus)

router.get('/:chatId/messages', messageController.getMessages)
router.post('/:chatId/messages', messageController.sendMessage)
router.patch('/:chatId/messages/:messageId', messageController.editMessage)
router.delete('/:chatId/messages/:messageId', messageController.deleteMessage)

export default router;