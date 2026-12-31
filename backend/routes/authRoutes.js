
import express from 'express';

import {
  registerUser,
  loginUser,
  getProfile
} from '../controllers/authController.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

// Register a new citizen
router.post('/register', registerUser);

// Login citizen or administrator
router.post('/login', loginUser);

// Get logged-in user profile
router.get('/profile', protect, getProfile);

export default router;
