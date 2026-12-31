
import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
      index: true
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Potholes',
        'Garbage',
        'Water Leakage',
        'Drainage',
        'Street Lights',
        'Other'
      ]
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },

    imageUrl: {
      type: String,
      default: ''
    },

    latitude: {
      type: Number,
      required: true,
      min: -90,
      max: 90
    },

    longitude: {
      type: Number,
      required: true,
      min: -180,
      max: 180
    },

    address: {
      type: String,
      trim: true,
      default: ''
    },

    status: {
      type: String,
      enum: [
        'Pending',
        'In Progress',
        'Resolved',
        'Rejected'
      ],
      default: 'Pending'
    },

    adminRemarks: {
      type: String,
      default: ''
    },

    resolvedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Generate a unique complaint number before saving
complaintSchema.pre('validate', function () {
  if (!this.complaintId && this.isNew) {
    this.complaintId =
      'CF-' + new mongoose.Types.ObjectId().toString().slice(-8).toUpperCase();
  }
});

const Complaint = mongoose.model(
  'Complaint',
  complaintSchema
);

export default Complaint;
