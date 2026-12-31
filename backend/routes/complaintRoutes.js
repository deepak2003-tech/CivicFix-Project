
import express from 'express';

import {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus
} from '../controllers/complaintController.js';

import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Citizen: submit a complaint
router.post('/', protect, createComplaint);

// Citizen: view own complaints
router.get('/my', protect, getMyComplaints);

// Admin: view all complaints
router.get('/', protect, adminOnly, getAllComplaints);

// Citizen/Admin: view one complaint
router.get('/:id', protect, getComplaintById);

// Admin: update complaint status
router.patch('/:id/status', protect, adminOnly, updateComplaintStatus);

export default router;
