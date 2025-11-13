const User = require('../models/User');
const Donor = require('../models/Donor');
const Recipient = require('../models/Recipient');
const Request = require('../models/Request');
const sendEmail = require('../utils/sendEmail');

// @desc    Verify donor
// @route   PUT /api/hospital/verify-donor/:id
// @access  Private (Hospital)
exports.verifyDonor = async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id).populate('user');

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found',
      });
    }

    const user = await User.findById(donor.user._id);
    user.isVerified = true;
    user.verifiedBy = req.user.id;
    user.verifiedAt = new Date();
    await user.save();

    // Send verification email
    try {
      await sendEmail({
        email: user.email,
        subject: 'Donor Verification Approved',
        message: `Congratulations! Your donor account has been verified by ${req.user.name}. You can now receive donation requests.`,
        html: `
          <h2>Donor Verification Approved</h2>
          <p>Congratulations ${user.name}!</p>
          <p>Your donor account has been verified by ${req.user.name}.</p>
          <p>You can now receive donation requests and help save lives!</p>
        `,
      });
    } catch (emailError) {
      console.error('Email send error:', emailError);
    }

    res.status(200).json({
      success: true,
      message: 'Donor verified successfully',
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all requests
// @route   GET /api/hospital/requests
// @access  Private (Hospital)
exports.getAllRequests = async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};

    const requests = await Request.find(query)
      .populate('recipient', 'user bloodGroup organType urgency')
      .populate({
        path: 'recipient',
        populate: { path: 'user', select: 'name email phone address' },
      })
      .populate('donor', 'user bloodGroup organType availability')
      .populate({
        path: 'donor',
        populate: { path: 'user', select: 'name email phone address' },
      })
      .populate('approvedBy', 'name email')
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

// @desc    Approve request
// @route   PUT /api/hospital/requests/:id/approve
// @access  Private (Hospital)
exports.approveRequest = async (req, res) => {
  try {
    const { hospitalNotes } = req.body;

    const request = await Request.findById(req.params.id)
      .populate('recipient', 'user')
      .populate('donor', 'user');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found',
      });
    }

    request.status = 'approved';
    request.approvedBy = req.user.id;
    request.approvedAt = new Date();
    if (hospitalNotes) request.hospitalNotes = hospitalNotes;

    await request.save();

    // Send email notifications
    try {
      // Email to recipient
      await sendEmail({
        email: request.recipient.user.email,
        subject: 'Donation Request Approved',
        message: `Your donation request has been approved! Donor: ${request.donor.user.name}`,
        html: `
          <h2>Donation Request Approved</h2>
          <p>Hello ${request.recipient.user.name},</p>
          <p>Your donation request has been approved by the hospital.</p>
          <p>Donor: ${request.donor.user.name}</p>
          <p>Please contact the hospital for further details.</p>
        `,
      });

      // Email to donor
      await sendEmail({
        email: request.donor.user.email,
        subject: 'Donation Request Approved - Action Required',
        message: `A donation request has been approved. Recipient: ${request.recipient.user.name}`,
        html: `
          <h2>Donation Request Approved</h2>
          <p>Hello ${request.donor.user.name},</p>
          <p>A donation request has been approved and you have been matched with a recipient.</p>
          <p>Recipient: ${request.recipient.user.name}</p>
          <p>Please contact the hospital for further details.</p>
        `,
      });
    } catch (emailError) {
      console.error('Email send error:', emailError);
    }

    const populatedRequest = await Request.findById(request._id)
      .populate('recipient', 'user bloodGroup organType urgency')
      .populate({
        path: 'recipient',
        populate: { path: 'user', select: 'name email phone address' },
      })
      .populate('donor', 'user bloodGroup organType availability')
      .populate({
        path: 'donor',
        populate: { path: 'user', select: 'name email phone address' },
      })
      .populate('approvedBy', 'name email');

    res.status(200).json({
      success: true,
      message: 'Request approved successfully',
      data: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Reject request
// @route   PUT /api/hospital/requests/:id/reject
// @access  Private (Hospital)
exports.rejectRequest = async (req, res) => {
  try {
    const { rejectionReason } = req.body;

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found',
      });
    }

    request.status = 'rejected';
    if (rejectionReason) request.rejectionReason = rejectionReason;

    await request.save();

    res.status(200).json({
      success: true,
      message: 'Request rejected',
      data: request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Complete request
// @route   PUT /api/hospital/requests/:id/complete
// @access  Private (Hospital)
exports.completeRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('donor');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found',
      });
    }

    if (request.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Only approved requests can be completed',
      });
    }

    request.status = 'completed';
    request.completedAt = new Date();

    // Update donor donation count
    const donor = await Donor.findById(request.donor._id);
    donor.donationCount += 1;
    donor.lastDonationDate = new Date();
    donor.availability = 'unavailable';
    await donor.save();

    await request.save();

    res.status(200).json({
      success: true,
      message: 'Request completed successfully',
      data: request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get statistics
// @route   GET /api/hospital/statistics
// @access  Private (Hospital)
exports.getStatistics = async (req, res) => {
  try {
    const totalDonors = await Donor.countDocuments({ isActive: true });
    const availableDonors = await Donor.countDocuments({
      isActive: true,
      availability: 'available',
    });
    const totalRecipients = await Recipient.countDocuments({ isActive: true });
    const totalRequests = await Request.countDocuments();
    const pendingRequests = await Request.countDocuments({ status: 'pending' });
    const approvedRequests = await Request.countDocuments({ status: 'approved' });
    const completedRequests = await Request.countDocuments({ status: 'completed' });

    // Blood group distribution
    const bloodGroupStats = await Donor.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
    ]);

    // Organ type distribution
    const organTypeStats = await Donor.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$organType', count: { $sum: 1 } } },
    ]);

    // Request status distribution
    const requestStatusStats = await Request.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        donors: {
          total: totalDonors,
          available: availableDonors,
          unavailable: totalDonors - availableDonors,
        },
        recipients: {
          total: totalRecipients,
        },
        requests: {
          total: totalRequests,
          pending: pendingRequests,
          approved: approvedRequests,
          completed: completedRequests,
        },
        bloodGroupDistribution: bloodGroupStats,
        organTypeDistribution: organTypeStats,
        requestStatusDistribution: requestStatusStats,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

