import { Router } from "express";
import multer from 'multer';

import authController from '../controllers/auth.controller.js'
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

const upload = multer({ dest: 'uploads/' });

router.post('/register', authController.registerUser)
router.get('/onboard/:token', authController.verifyOnboardingToken)
router.post('/onboard/:token', upload.single('avatar'), authController.onboardUser)
router.post('/login', authController.loginUser)
router.post('/refresh', authController.refreshAccessToken)
router.post('/forgot-password', authController.forgotPassword)
router.post('/reset-password', authController.resetPassword)

router.use(authMiddleware.protect);

router.get('/logout', authController.logoutUser)
router.post('/change-password', authController.changePassword)

export default router;