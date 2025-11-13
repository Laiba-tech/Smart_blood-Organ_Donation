const User = require('../models/User');
const Donor = require('../models/Donor');
const Recipient = require('../models/Recipient');
const connectDB = require('../config/db');
const dotenv = require('dotenv');

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data (optional - comment out if you want to keep existing data)
    // await User.deleteMany({});
    // await Donor.deleteMany({});
    // await Recipient.deleteMany({});

    // Create sample donors
    const donor1 = await User.create({
      name: 'John Doe',
      email: 'donor1@example.com',
      password: 'password123',
      role: 'donor',
      phone: '1234567890',
      address: {
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
      },
      isVerified: true,
    });

    await Donor.create({
      user: donor1._id,
      bloodGroup: 'O+',
      organType: 'blood',
      availability: 'available',
    });

    const donor2 = await User.create({
      name: 'Jane Smith',
      email: 'donor2@example.com',
      password: 'password123',
      role: 'donor',
      phone: '1234567891',
      address: {
        city: 'Delhi',
        state: 'Delhi',
        country: 'India',
      },
      isVerified: true,
    });

    await Donor.create({
      user: donor2._id,
      bloodGroup: 'A+',
      organType: 'blood',
      availability: 'available',
    });

    // Create sample recipient
    const recipient1 = await User.create({
      name: 'Alice Johnson',
      email: 'recipient1@example.com',
      password: 'password123',
      role: 'recipient',
      phone: '1234567892',
      address: {
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
      },
    });

    await Recipient.create({
      user: recipient1._id,
      bloodGroup: 'O+',
      organType: 'blood',
      urgency: 'high',
      medicalCondition: 'Anemia',
    });

    // Create sample hospital
    const hospital1 = await User.create({
      name: 'City Hospital',
      email: 'hospital@example.com',
      password: 'password123',
      role: 'hospital',
      phone: '1234567893',
      address: {
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
      },
      isVerified: true,
    });

    console.log('Sample data seeded successfully!');
    console.log('Donor 1:', donor1.email, '| Password: password123');
    console.log('Donor 2:', donor2.email, '| Password: password123');
    console.log('Recipient 1:', recipient1.email, '| Password: password123');
    console.log('Hospital 1:', hospital1.email, '| Password: password123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

