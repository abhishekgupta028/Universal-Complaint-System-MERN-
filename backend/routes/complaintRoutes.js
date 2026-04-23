const express = require('express');
const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus
} = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { assignComplaint } = require('../controllers/complaintController');

const router = express.Router();

router.post('/', protect, authorizeRoles('student', 'admin'), createComplaint);
router.get('/my', protect, authorizeRoles('student', 'admin'), getMyComplaints);
router.get('/', protect, authorizeRoles('admin'), getAllComplaints);
router.put('/:id/status', protect, authorizeRoles('admin'), updateComplaintStatus);
router.put('/:id/assign', protect, authorizeRoles('admin'), assignComplaint);

module.exports = router;
