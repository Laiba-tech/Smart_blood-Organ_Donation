const Recipient = require('../models/Recipient');
const Donor = require('../models/Donor');
const Request = require('../models/Request');
const User = require('../models/User');
const calculateDistance = require('../utils/calculateDistance');

// @desc    Get all recipients
// @route   GET /api/recipients
// @access  Private (Hospital)
exports.getRecipients = async (req, res) => {
  try {
    const recipients = await Recipient.find()
      .populate('user', 'name email phone address')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: recipients.length,
      data: recipients,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get my recipient profile
// @route   GET /api/recipients/me/profile
// @access  Private (Recipient)
exports.getMyProfile = async (req, res) => {
  try {
    const recipient = await Recipient.findOne({ user: req.user.id }).populate('user');

    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: 'Recipient profile not found',
      });
    }

    res.status(200).json({
      success: true,
      data: recipient,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update recipient profile
// @route   PUT /api/recipients/me/profile
// @access  Private (Recipient)
exports.updateProfile = async (req, res) => {
  try {
    const recipient = await Recipient.findOne({ user: req.user.id });

    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: 'Recipient profile not found',
      });
    }

    // Update recipient fields
    Object.keys(req.body).forEach((key) => {
      if (req.body[key] !== undefined) {
        recipient[key] = req.body[key];
      }
    });

    await recipient.save();

    // Update user info if provided
    if (req.body.address || req.body.phone || req.body.name) {
      const user = await User.findById(req.user.id);
      if (req.body.name) user.name = req.body.name;
      if (req.body.phone) user.phone = req.body.phone;
      if (req.body.address) user.address = { ...user.address, ...req.body.address };
      await user.save();
    }

    const updatedRecipient = await Recipient.findById(recipient._id).populate('user');

    res.status(200).json({
      success: true,
      data: updatedRecipient,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Find matching donors
// @route   GET /api/recipients/me/find-donors
// @access  Private (Recipient)
exports.findDonors = async (req, res) => {
  try {
    const recipient = await Recipient.findOne({ user: req.user.id }).populate('user');

    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: 'Recipient profile not found',
      });
    }

    // Find matching donors
    const donors = await Donor.find({
      bloodGroup: recipient.bloodGroup,
      organType: recipient.organType,
      availability: 'available',
      isActive: true,
    })
      .populate('user', 'name email phone address')
      .limit(50);

    // Calculate distance if recipient has location
    let donorsWithDistance = donors;
    if (
      recipient.location &&
      recipient.location.latitude != null &&
      recipient.location.longitude != null
    ) {
      donorsWithDistance = donors.map((donor) => {
        if (
          donor.location &&
          donor.location.latitude != null &&
          donor.location.longitude != null
        ) {
          const distance = calculateDistance(
            recipient.location.latitude,
            recipient.location.longitude,
            donor.location.latitude,
            donor.location.longitude
          );
          // Ensure distance is null if calculation failed
          const validDistance = (distance === null || isNaN(distance)) ? null : distance;
          return { ...donor.toObject(), distance: validDistance };
        }
        return { ...donor.toObject(), distance: null };
      });

      // Sort by distance
      donorsWithDistance.sort((a, b) => {
        if (a.distance === null) return 1;
        if (b.distance === null) return -1;
        return a.distance - b.distance;
      });
    }

    res.status(200).json({
      success: true,
      count: donorsWithDistance.length,
      data: donorsWithDistance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create donation request
// @route   POST /api/recipients/me/requests
// @access  Private (Recipient)
exports.createRequest = async (req, res) => {
  try {
    const { donorId, message, urgency } = req.body;

    const recipient = await Recipient.findOne({ user: req.user.id });
    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: 'Recipient profile not found',
      });
    }

    const donor = await Donor.findById(donorId);
    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found',
      });
    }

    // Check if request already exists
    const existingRequest = await Request.findOne({
      recipient: recipient._id,
      donor: donor._id,
      status: { $in: ['pending', 'approved'] },
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message: 'Request already exists for this donor',
      });
    }

    // Calculate distance
    let distance = null;
    if (
      recipient.location &&
      donor.location &&
      recipient.location.latitude != null &&
      recipient.location.longitude != null &&
      donor.location.latitude != null &&
      donor.location.longitude != null
    ) {
      distance = calculateDistance(
        recipient.location.latitude,
        recipient.location.longitude,
        donor.location.latitude,
        donor.location.longitude
      );
      // If distance calculation failed, set to null
      if (distance === null || isNaN(distance)) {
        distance = null;
      }
    }

    const request = await Request.create({
      recipient: recipient._id,
      donor: donor._id,
      bloodGroup: recipient.bloodGroup,
      organType: recipient.organType,
      message,
      urgency: urgency || recipient.urgency,
      distance,
    });

    // Increment request count
    recipient.requestCount += 1;
    await recipient.save();

    const populatedRequest = await Request.findById(request._id)
      .populate('recipient', 'user bloodGroup organType urgency')
      .populate({
        path: 'recipient',
        populate: { path: 'user', select: 'name email phone address' },
      })
      .populate('donor', 'user bloodGroup organType')
      .populate({
        path: 'donor',
        populate: { path: 'user', select: 'name email phone address' },
      });

    res.status(201).json({
      success: true,
      data: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get my requests
// @route   GET /api/recipients/me/requests
// @access  Private (Recipient)
exports.getMyRequests = async (req, res) => {
  try {
    const recipient = await Recipient.findOne({ user: req.user.id });

    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: 'Recipient profile not found',
      });
    }

    const requests = await Request.find({ recipient: recipient._id })
      .populate('donor', 'user bloodGroup organType availability')
      .populate({
        path: 'donor',
        populate: { path: 'user', select: 'name email phone address' },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

