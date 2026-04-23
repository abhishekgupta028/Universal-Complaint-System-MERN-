const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      default: 'general',
      trim: true
    },
    department: {
      type: String,
      default: 'Not Provided',
      trim: true
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending'
    },
    assignedTo: {
      type: String,
      default: null
    },
    imageUrl: {
      type: String,
      default: null
    },
    feedback: {
      text: {
        type: String,
        trim: true,
        default: ''
      },
      submittedAt: {
        type: Date,
        default: null
      }
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Complaint', complaintSchema);
