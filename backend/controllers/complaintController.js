const fs = require('fs');
const path = require('path');
const Complaint = require('../models/Complaint');

const isResolvedStatus = (status) => (status || '').toLowerCase() === 'resolved';

const createComplaint = async (req, res) => {
  try {
    const { title, description, category, department } = req.body;
    const imageUrl = req.file ? `/uploads/complaints/${req.file.filename}` : null;

    if (!title || !description || !department) {
      return res.status(400).json({ message: 'Title, description, and department are required' });
    }

    const complaint = await Complaint.create({
      title,
      description,
      category,
      department,
      imageUrl,
      student: req.user._id
    });

    return res.status(201).json({
      message: 'Complaint created successfully',
      complaint
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while creating complaint' });
  }
};

const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ student: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json({ complaints });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching complaints' });
  }
};

const getAllComplaints = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};

    if (status === 'resolved') {
      query.status = /^resolved$/i;
    } else if (status === 'in-progress') {
      query.status = /^in progress$/i;
    } else if (status === 'pending') {
      query.status = /^pending$/i;
    }

    const complaints = await Complaint.find(query)
      .populate('student', 'name email role')
      .sort({ createdAt: -1 });

    return res.status(200).json({ complaints });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching all complaints' });
  }
};

const submitComplaintFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Feedback text is required' });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only submit feedback for your own complaints' });
    }

    if (!isResolvedStatus(complaint.status)) {
      return res.status(400).json({ message: 'Feedback can only be submitted for resolved complaints' });
    }

    complaint.feedback = {
      text: text.trim(),
      submittedAt: new Date()
    };

    await complaint.save();

    return res.status(200).json({
      message: 'Feedback submitted successfully',
      complaint
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while submitting feedback' });
  }
};

const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = status;
    await complaint.save();

    return res.status(200).json({
      message: 'Complaint status updated',
      complaint
    });
  } catch (error) {
  console.log("UPDATE ERROR:", error);
  return res.status(500).json({ message: 'Server error while updating complaint' });
}
};

const assignComplaint = async (req, res) => {
  try {
    const { assignedTo } = req.body;
    const { id } = req.params;

    if (!assignedTo) {
      return res.status(400).json({ message: 'assignedTo is required' });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.assignedTo = assignedTo;
    await complaint.save();

    return res.status(200).json({
      message: 'Complaint assigned successfully',
      complaint
    });

  } catch (error) {
    console.log("ASSIGN ERROR:", error);
    return res.status(500).json({ message: 'Server error while assigning complaint' });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.imageUrl) {
      const imagePath = path.join(__dirname, '..', complaint.imageUrl.replace(/^\//, '').replace(/\//g, path.sep));

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await complaint.deleteOne();

    return res.status(200).json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while deleting complaint' });
  }
};

module.exports = {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  assignComplaint,
  submitComplaintFeedback,
  deleteComplaint
};
