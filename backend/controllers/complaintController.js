
import Complaint from '../models/Complaint.js';
import Notification from '../models/Notification.js';

// Create a new complaint
export const createComplaint = async (req, res) => {
  try {
    const {
      category,
      title,
      description,
      latitude,
      longitude,
      address
    } = req.body;

    if (
      !category ||
      !title ||
      !description ||
      latitude === undefined ||
      longitude === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required complaint details.'
      });
    }

    const complaint = await Complaint.create({
      userId: req.user._id,
      category,
      title,
      description,
      latitude: Number(latitude),
      longitude: Number(longitude),
      address
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully.',
      complaint
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get complaints submitted by the logged-in citizen
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to fetch your complaints.'
    });
  }
};

// Get all complaints (admin only)
export const getAllComplaints = async (req, res) => {
  try {
    const { status, category } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (category) filter.category = category;

    const complaints = await Complaint.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to fetch complaints.'
    });
  }
};

// Get one complaint
export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('userId', 'name email');

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found.'
      });
    }

    const isOwner =
      complaint.userId._id.toString() === req.user._id.toString();

    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You are not allowed to view this complaint.'
      });
    }

    res.status(200).json({
      success: true,
      complaint
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Invalid complaint ID.'
    });
  }
};

// Update complaint status (admin only)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;

    const allowedStatuses = [
      'Pending',
      'In Progress',
      'Resolved',
      'Rejected'
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint status.'
      });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found.'
      });
    }

    const statusChanged = complaint.status !== status;

    complaint.status = status;

    if (adminRemarks !== undefined) {
      complaint.adminRemarks = adminRemarks;
    }

    complaint.resolvedAt =
      status === 'Resolved' ? new Date() : null;

    await complaint.save();

    if (statusChanged) {
      await Notification.create({
        userId: complaint.userId,
        complaintId: complaint._id,
        title: 'Complaint status updated',
        message: `Your complaint ${complaint.complaintId} is now ${status}.`,
        status
      });
    }

    res.status(200).json({
      success: true,
      message: 'Complaint status updated successfully.',
      complaint
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
