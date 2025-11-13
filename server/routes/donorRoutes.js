const express = require('express');
const router = express.Router();
const {
  getDonors,
  getDonor,
  getMyProfile,
  updateAvailability,
  updateProfile,
  getMyRequests,
} = require('../controllers/donorController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', protect, getDonors);
router.get('/:id', protect, getDonor);
router.get('/me/profile', protect, authorize('donor'), getMyProfile);
router.put('/me/availability', protect, authorize('donor'), updateAvailability);
router.put('/me/profile', protect, authorize('donor'), updateProfile);
router.get('/me/requests', protect, authorize('donor'), getMyRequests);

module.exports = router;

