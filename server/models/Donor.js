const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema(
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
    availability: {
      type: String,
      enum: ['available', 'unavailable', 'pending'],
      default: 'available',
    },
    lastDonationDate: Date,
    medicalHistory: String,
    allergies: [String],
    emergencyContact: {
      name: String,
      phone: String,
      relation: String,
    },
    location: {
      latitude: Number,
      longitude: Number,
    },
    donationCount: {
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

// Index for efficient searching
donorSchema.index({ bloodGroup: 1, organType: 1, availability: 1 });

module.exports = mongoose.model('Donor', donorSchema);

