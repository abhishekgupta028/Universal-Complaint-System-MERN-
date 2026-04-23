const express = require('express');
const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  assignComplaint,
  submitComplaintFeedback,
  deleteComplaint
} = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { uploadComplaintImage } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/', protect, authorizeRoles('student', 'admin'), uploadComplaintImage.single('image'), createComplaint);
router.get('/my', protect, authorizeRoles('student', 'admin'), getMyComplaints);
router.get('/', protect, authorizeRoles('admin'), getAllComplaints);
router.put('/:id/status', protect, authorizeRoles('admin'), updateComplaintStatus);
router.put('/:id/assign', protect, authorizeRoles('admin'), assignComplaint);
router.put('/:id/feedback', protect, authorizeRoles('student'), submitComplaintFeedback);
router.delete('/:id', protect, authorizeRoles('admin'), deleteComplaint);

module.exports = router;
