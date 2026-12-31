import Complaint from '../models/Complaint.js';
import Notification from '../models/Notification.js';
import uploadImage from '../utils/uploadImage.js';

// Create a new complaint
export const createComplaint = async (req, res) => {
  let uploadedImage = null;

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

    if (
      !Number.isFinite(Number(latitude)) ||
      !Number.isFinite(Number(longitude))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid GPS coordinates.'
      });
    }

    let imageUrl = '';

    if (req.file) {
      uploadedImage = await uploadImage(req.file.buffer);
      imageUrl = uploadedImage.url;
    }

    const complaint = await Complaint.create({
      userId: req.user._id,
      category,
      title,
      description,
      latitude: Number(latitude),
      longitude: Number(longitude),
      address,
      imageUrl
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully.',
      complaint
    });
  } catch (error) {
    if (uploadedImage?.publicId) {
      const cloudinary = (await import('cloudinary')).v2;

      try {
        await cloudinary.uploader.destroy(uploadedImage.publicId);
      } catch (cleanupError) {
        console.error('Image cleanup failed:', cleanupError.message);
      }
    }

    res.status(400).json({
      success: false,
      message: error.message || 'Unable to submit complaint.'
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

    const allowedStatuses = [
      'Pending',
      'In Progress',
      'Resolved',
      'Rejected'
    ];

    const allowedCategories = [
      'Potholes',
      'Garbage',
      'Water Leakage',
      'Drainage',
      'Street Lights',
      'Other'
    ];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status filter.'
      });
    }

    if (category && !allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category filter.'
      });
    }

    const filter = {};

    if (status) filter.status = status;
    if (category) filter.category = category;

    const complaints = await Complaint.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });

  } catch (error) {
    console.error('Fetch complaints error:', error);

    return res.status(500).json({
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

    if (
      adminRemarks !== undefined &&
      (
        typeof adminRemarks !== 'string' ||
        adminRemarks.length > 1000
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Remarks must be text and cannot exceed 1000 characters.'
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
      complaint.adminRemarks = adminRemarks.trim();
    }

    if (status === 'Resolved') {
      if (complaint.status !== 'Resolved' || !complaint.resolvedAt) {
        complaint.resolvedAt = new Date();
      }
    } else {
      complaint.resolvedAt = null;
    }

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

    return res.status(200).json({
      success: true,
      message: 'Complaint status updated successfully.',
      complaint
    });

  } catch (error) {
    console.error('Update complaint status error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to update complaint status.'
    });
  }
};
