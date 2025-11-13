const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipient',
      required: true,
    },
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Donor',
      required: true,
    },
    bloodGroup: {
      type: String,
      required: true,
    },
    organType: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'completed', 'cancelled'],
      default: 'pending',
    },
    urgency: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    message: String,
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    approvedAt: Date,
    completedAt: Date,
    rejectionReason: String,
    distance: Number, // Distance in km
    hospitalNotes: String,
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
requestSchema.index({ status: 1, urgency: 1 });
requestSchema.index({ recipient: 1, status: 1 });
requestSchema.index({ donor: 1, status: 1 });

module.exports = mongoose.model('Request', requestSchema);

