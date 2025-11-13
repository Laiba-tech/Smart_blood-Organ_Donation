const Donor = require('../models/Donor');
const User = require('../models/User');
const Request = require('../models/Request');

// @desc    Get all donors
// @route   GET /api/donors
// @access  Private
exports.getDonors = async (req, res) => {
  try {
    const { bloodGroup, organType, city, availability } = req.query;
    
    const query = {};
    if (bloodGroup) query.bloodGroup = bloodGroup;
    if (organType) query.organType = organType;
    if (availability) query.availability = availability;
    if (city) {
      const users = await User.find({ 'address.city': new RegExp(city, 'i') });
      query.user = { $in: users.map(u => u._id) };
    }

    const donors = await Donor.find(query)
      .populate('user', 'name email phone address isVerified')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donors.length,
      data: donors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single donor
// @route   GET /api/donors/:id
// @access  Private
exports.getDonor = async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id).populate(
      'user',
      'name email phone address isVerified'
    );

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found',
      });
    }

    res.status(200).json({
      success: true,
      data: donor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get my donor profile
// @route   GET /api/donors/me/profile
// @access  Private (Donor)
exports.getMyProfile = async (req, res) => {
  try {
    const donor = await Donor.findOne({ user: req.user.id }).populate('user');

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor profile not found',
      });
    }

    res.status(200).json({
      success: true,
      data: donor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update donor availability
// @route   PUT /api/donors/me/availability
// @access  Private (Donor)
exports.updateAvailability = async (req, res) => {
  try {
    const { availability, lastDonationDate } = req.body;

    const donor = await Donor.findOne({ user: req.user.id });

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor profile not found',
      });
    }

    donor.availability = availability || donor.availability;
    if (lastDonationDate) donor.lastDonationDate = lastDonationDate;

    await donor.save();

    res.status(200).json({
      success: true,
      data: donor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update donor profile
// @route   PUT /api/donors/me/profile
// @access  Private (Donor)
exports.updateProfile = async (req, res) => {
  try {
    const donor = await Donor.findOne({ user: req.user.id });

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor profile not found',
      });
    }

    // Update donor fields
    Object.keys(req.body).forEach((key) => {
      if (req.body[key] !== undefined) {
        donor[key] = req.body[key];
      }
    });

    await donor.save();

    // Update user info if provided
    if (req.body.address || req.body.phone || req.body.name) {
      const user = await User.findById(req.user.id);
      if (req.body.name) user.name = req.body.name;
      if (req.body.phone) user.phone = req.body.phone;
      if (req.body.address) user.address = { ...user.address, ...req.body.address };
      await user.save();
    }

    const updatedDonor = await Donor.findById(donor._id).populate('user');

    res.status(200).json({
      success: true,
      data: updatedDonor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get donor requests
// @route   GET /api/donors/me/requests
// @access  Private (Donor)
exports.getMyRequests = async (req, res) => {
  try {
    const donor = await Donor.findOne({ user: req.user.id });

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor profile not found',
      });
    }

    const requests = await Request.find({ donor: donor._id })
      .populate('recipient', 'user bloodGroup organType urgency')
      .populate({
        path: 'recipient',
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

