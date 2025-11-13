const express = require('express');
const router = express.Router();
const {
  verifyDonor,
  getAllRequests,
  approveRequest,
  rejectRequest,
  completeRequest,
  getStatistics,
} = require('../controllers/hospitalController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.put('/verify-donor/:id', protect, authorize('hospital'), verifyDonor);
router.get('/requests', protect, authorize('hospital'), getAllRequests);
router.put('/requests/:id/approve', protect, authorize('hospital'), approveRequest);
router.put('/requests/:id/reject', protect, authorize('hospital'), rejectRequest);
router.put('/requests/:id/complete', protect, authorize('hospital'), completeRequest);
router.get('/statistics', protect, authorize('hospital'), getStatistics);

module.exports = router;

