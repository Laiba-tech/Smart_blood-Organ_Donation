const mongoose = require('mongoose');

const recipientSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    bloodGroup: {
      type: String,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      required: [true, 'Please specify blood group'],
    },
    organType: {
      type: String,
      enum: ['blood', 'kidney', 'liver', 'heart', 'lung', 'pancreas', 'eye'],
      required: [true, 'Please specify organ type'],
    },
    medicalCondition: String,
    urgency: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    hospitalName: String,
    doctorName: String,
    location: {
      latitude: Number,
      longitude: Number,
    },
    requestCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Recipient', recipientSchema);

