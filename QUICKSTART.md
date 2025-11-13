# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Set Up MongoDB
- **Local**: Start MongoDB with `mongod`
- **Cloud**: Use MongoDB Atlas and update connection string in `.env`

### 3. Configure Environment
Create `server/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-donation-system
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### 4. (Optional) Seed Sample Data
```bash
cd server
npm run seed
```

### 5. Start the Application

**Terminal 1 - Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Client:**
```bash
cd client
npm start
```

### 6. Access the App
- Frontend: http://localhost:3000
- Backend: http://localhost:5000/api

## 🧪 Test Accounts (After Seeding)

- **Donor**: donor1@example.com / password123
- **Recipient**: recipient1@example.com / password123
- **Hospital**: hospital@example.com / password123

## 📋 What's Included

✅ Complete MERN stack application
✅ JWT authentication
✅ Role-based access control (Donor, Recipient, Hospital)
✅ Donor matching algorithm
✅ Email notifications (Nodemailer)
✅ Statistics dashboard with charts
✅ Dark mode toggle
✅ Responsive design
✅ Sample data seeder

## 🎯 Key Features

### For Donors
- Register and update availability
- View donation requests
- Track donation history

### For Recipients
- Search for matching donors
- Create donation requests
- Track request status

### For Hospitals
- Verify donors
- Approve/reject requests
- View statistics and charts
- Complete donations

## 📚 Documentation

- **README.md** - Complete documentation
- **SETUP.md** - Detailed setup instructions
- **QUICKSTART.md** - This file

## 🆘 Troubleshooting

### MongoDB Not Connecting
- Ensure MongoDB is running
- Check connection string in `.env`

### Port Already in Use
- Change PORT in `server/.env`
- Or kill process using port 5000/3000

### Module Not Found
- Run `npm install` in both server and client folders
- Or run `npm run install-all` from root

## 🔗 Useful Commands

```bash
# Install all dependencies
npm run install-all

# Start server
cd server && npm run dev

# Start client
cd client && npm start

# Seed sample data
cd server && npm run seed

# Install concurrently (for running both together)
npm install -g concurrently
npm run dev  # From root directory
```

## 📞 Need Help?

Check the main README.md for detailed documentation and troubleshooting guide.

---

**Happy Coding! 🎉**

