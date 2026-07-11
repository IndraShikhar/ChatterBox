import { Router } from "express";
import multer from 'multer';

import userController from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

const upload = multer({ dest: 'uploads/' });

router.use(authMiddleware.protect);

router.get('/me', userController.getMe)
router.put('/me', upload.single('avatar'), userController.updateMe)
router.get('/search', userController.searchUser)
router.get('/:id', userController.getUserById)
router.put('/:id/status', userController.updateStatus)
router.get('/me/contacts', userController.getContacts)
router.post('/me/contacts/:userId', userController.addContact)
router.delete('/me/contacts/:userId', userController.removeContact)

export default router;