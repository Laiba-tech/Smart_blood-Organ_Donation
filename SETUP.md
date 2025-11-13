# Quick Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Step-by-Step Setup

### 1. Install Dependencies

```bash
# Install all dependencies
npm run install-all

# Or install separately:
cd server && npm install
cd ../client && npm install
```

### 2. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Replace `mongodb://localhost:27017/smart-donation-system` with your Atlas connection string

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-donation-system
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d

# Email Configuration (Optional - for email notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@smartdonation.com

NODE_ENV=development
```

**For Gmail Email Setup:**
1. Enable 2-Factor Authentication on your Google Account
2. Go to Google Account Settings > Security > App Passwords
3. Generate an App Password for "Mail"
4. Use that password in `EMAIL_PASS`

**Note:** Email is optional. The app will work without email configuration, but notifications won't be sent.

### 4. (Optional) Seed Sample Data

```bash
cd server
npm run seed
```

This will create:
- 2 sample donors
- 1 sample recipient
- 1 sample hospital

All with password: `password123`

### 5. Start the Application

**Option A: Run both server and client together**
```bash
npm run dev
```

**Option B: Run separately**

Terminal 1 (Server):
```bash
cd server
npm run dev
```

Terminal 2 (Client):
```bash
cd client
npm start
```

### 6. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

## Testing the Application

### 1. Register Users

1. Go to http://localhost:3000/register
2. Register as:
   - **Donor**: Select role "Donor", fill in blood group and organ type
   - **Recipient**: Select role "Recipient", fill in blood group and organ type
   - **Hospital**: Select role "Hospital/Admin" (no blood group needed)

### 2. Login and Test Features

**As Donor:**
- Update availability status
- View donation requests
- See your profile

**As Recipient:**
- Search for matching donors
- Create donation requests
- Track request status

**As Hospital:**
- Verify donors
- View all requests
- Approve/Reject requests
- View statistics and charts
- Complete donations

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running. Start it with `mongod` or use MongoDB Atlas.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the PORT in server/.env or kill the process using port 5000.

### Email Not Working
**Solution:** Email is optional. If you want email notifications:
1. Configure Gmail App Password
2. Update EMAIL_USER and EMAIL_PASS in .env
3. Restart the server

### CORS Error
**Solution:** Make sure the server is running on port 5000 and CORS is enabled in server.js.

### Module Not Found
**Solution:** Make sure you've installed all dependencies:
```bash
npm run install-all
```

## Default Test Accounts (if seeded)

- **Donor 1**: donor1@example.com / password123
- **Donor 2**: donor2@example.com / password123
- **Recipient**: recipient1@example.com / password123
- **Hospital**: hospital@example.com / password123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Donors
- `GET /api/donors` - Get all donors (protected)
- `GET /api/donors/me/profile` - Get my profile (donor)
- `PUT /api/donors/me/availability` - Update availability (donor)
- `GET /api/donors/me/requests` - Get my requests (donor)

### Recipients
- `GET /api/recipients/me/profile` - Get my profile (recipient)
- `GET /api/recipients/me/find-donors` - Find matching donors (recipient)
- `POST /api/recipients/me/requests` - Create request (recipient)
- `GET /api/recipients/me/requests` - Get my requests (recipient)

### Hospital
- `GET /api/hospital/statistics` - Get statistics (hospital)
- `GET /api/hospital/requests` - Get all requests (hospital)
- `PUT /api/hospital/verify-donor/:id` - Verify donor (hospital)
- `PUT /api/hospital/requests/:id/approve` - Approve request (hospital)
- `PUT /api/hospital/requests/:id/reject` - Reject request (hospital)
- `PUT /api/hospital/requests/:id/complete` - Complete request (hospital)

## Next Steps

1. Customize the application for your needs
2. Add more features (Google Maps, push notifications, etc.)
3. Deploy to production (Heroku, Vercel, AWS, etc.)
4. Set up proper email service (SendGrid, Mailgun, etc.)
5. Add more validation and error handling
6. Implement unit and integration tests

## Support

If you encounter any issues, please check:
1. MongoDB is running
2. All dependencies are installed
3. Environment variables are set correctly
4. Ports 3000 and 5000 are available

For more details, see the main README.md file.

