const Complaint = require('../models/Complaint');

const createComplaint = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const complaint = await Complaint.create({
      title,
      description,
      category,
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
    const complaints = await Complaint.find()
      .populate('student', 'name email role')
      .sort({ createdAt: -1 });

    return res.status(200).json({ complaints });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching all complaints' });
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

module.exports = {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  assignComplaint
};
