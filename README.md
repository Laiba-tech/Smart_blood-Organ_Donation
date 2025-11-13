# 🩸 Smart Blood and Organ Donation Management System

A complete, production-level MERN stack application for managing blood and organ donations. This system connects donors with recipients and allows hospitals to manage the entire donation process.

## 🚀 Features

### Three User Roles
- **Donor**: Register, update availability, view donation requests
- **Recipient**: Request blood/organs, find matching donors nearby
- **Hospital/Admin**: Verify donors, approve requests, view statistics

### Core Features
- ✅ JWT-based authentication with password hashing
- ✅ Role-based access control
- ✅ Donor registration with blood group and organ type
- ✅ Recipient request system
- ✅ Matching algorithm (blood type/organ type + location)
- ✅ Hospital dashboard with verification and approval
- ✅ Email notifications (Nodemailer)
- ✅ Real-time statistics with charts
- ✅ Dark mode toggle
- ✅ Responsive design with Tailwind CSS

## 📁 Project Structure

```
Smart-Donation-System/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── donorController.js
│   │   ├── recipientController.js
│   │   └── hospitalController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Donor.js
│   │   ├── Recipient.js
│   │   └── Request.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── donorRoutes.js
│   │   ├── recipientRoutes.js
│   │   └── hospitalRoutes.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── sendEmail.js
│   │   └── calculateDistance.js
│   ├── server.js
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── DonorDashboard.js
│   │   │   ├── RecipientDashboard.js
│   │   │   └── HospitalDashboard.js
│   │   ├── utils/
│   │   │   └── axios.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── package.json
└── README.md
```

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs
- Nodemailer
- CORS
- express-validator

### Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- Recharts
- react-hot-toast

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd organapp
```

2. **Install dependencies**
```bash
# Install all dependencies (server + client)
npm run install-all

# Or install separately
cd server
npm install

cd ../client
npm install
```

3. **Configure environment variables**

Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-donation-system
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Email Configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@smartdonation.com

NODE_ENV=development
```

**Note**: For Gmail, you need to generate an App Password:
1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Generate an App Password for "Mail"
4. Use that password in `EMAIL_PASS`

4. **Create a `.env` file in the `client` directory (optional)**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

5. **Start MongoDB**
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
```

6. **Run the application**

```bash
# From root directory - runs both server and client
npm run dev

# Or run separately:

# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - Client
cd client
npm start
```

7. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## 🧪 Testing

### Create Test Users

1. **Register as Donor**
   - Role: Donor
   - Blood Group: Any
   - Organ Type: Blood

2. **Register as Recipient**
   - Role: Recipient
   - Blood Group: Match with donor
   - Organ Type: Match with donor

3. **Register as Hospital**
   - Role: Hospital/Admin
   - Can verify donors and approve requests

### Sample API Endpoints

```bash
# Health check
GET http://localhost:5000/api/health

# Register
POST http://localhost:5000/api/auth/register
Body: { name, email, password, role, phone, address, bloodGroup, organType }

# Login
POST http://localhost:5000/api/auth/login
Body: { email, password }

# Get donors (protected)
GET http://localhost:5000/api/donors
Headers: Authorization: Bearer <token>

# Find matching donors (recipient)
GET http://localhost:5000/api/recipients/me/find-donors
Headers: Authorization: Bearer <token>

# Get statistics (hospital)
GET http://localhost:5000/api/hospital/statistics
Headers: Authorization: Bearer <token>
```

## 📱 Usage

### For Donors
1. Register/Login with donor role
2. Update availability status (Available/Unavailable/Pending)
3. View donation requests
4. Respond to urgent requests

### For Recipients
1. Register/Login with recipient role
2. Search for matching donors
3. Create donation requests
4. Track request status

### For Hospitals
1. Register/Login with hospital role
2. Verify donor accounts
3. View all requests
4. Approve/Reject requests
5. Complete donations
6. View statistics and charts

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Protected API routes
- Input validation
- Error handling middleware

## 🎨 Features Highlights

- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Statistics**: Charts showing blood group distribution, organ types, etc.
- **Email Notifications**: Automatic emails for request approvals
- **Distance Calculation**: Find donors near recipient location
- **Urgency Indicators**: Color-coded urgency levels for requests

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env` file
- Verify MongoDB connection string format

### Email Not Sending
- Check email credentials in `.env`
- For Gmail, use App Password (not regular password)
- Verify SMTP settings

### Port Already in Use
- Change `PORT` in server `.env`
- Or kill the process using the port

### CORS Error
- Ensure CORS is enabled in `server.js`
- Check API URL in client `.env`

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Development

### Adding New Features
1. Backend: Add routes in `server/routes/`
2. Backend: Add controllers in `server/controllers/`
3. Frontend: Add pages in `client/src/pages/`
4. Update routes in `client/src/App.js`

### Code Structure
- Controllers handle business logic
- Models define database schemas
- Middleware handles authentication and errors
- Context API manages global state
- Axios interceptors handle API calls

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@smartdonation.com or create an issue in the repository.

## 🎯 Future Enhancements

- [ ] Google Maps integration for location visualization
- [ ] Push notifications
- [ ] Donation history tracking
- [ ] Rating system for donors
- [ ] Chat system between donors and recipients
- [ ] Mobile app (React Native)
- [ ] Advanced filtering and search
- [ ] Multi-language support

---

**Built with ❤️ using MERN Stack**

