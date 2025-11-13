const express = require('express');
const router = express.Router();
const {
  getRecipients,
  getMyProfile,
  updateProfile,
  findDonors,
  createRequest,
  getMyRequests,
} = require('../controllers/recipientController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', protect, authorize('hospital'), getRecipients);
router.get('/me/profile', protect, authorize('recipient'), getMyProfile);
router.put('/me/profile', protect, authorize('recipient'), updateProfile);
router.get('/me/find-donors', protect, authorize('recipient'), findDonors);
router.post('/me/requests', protect, authorize('recipient'), createRequest);
router.get('/me/requests', protect, authorize('recipient'), getMyRequests);

module.exports = router;

