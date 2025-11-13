# Registration Troubleshooting Guide

## Common Registration Issues and Fixes

### 1. **"Registration failed" - Generic Error**

**Possible Causes:**
- Missing required fields
- MongoDB connection issue
- Validation errors
- Network/CORS issues

**How to Debug:**
1. Check browser console for error messages
2. Check server console for detailed error logs
3. Verify MongoDB is running and connected
4. Check network tab in browser DevTools for API response

**Fixed Issues:**
- ✅ Added proper validation for all required fields
- ✅ Improved error messages to show specific validation errors
- ✅ Better error handling in AuthContext to properly throw errors
- ✅ Added address validation

### 2. **"Please provide all required fields"**

**Required Fields:**
- Name
- Email
- Password (min 6 characters)
- Role (donor/recipient/hospital)
- Phone
- City (in address)

**For Donor/Recipient:**
- Blood Group
- Organ Type

**Fix:** Make sure all required fields are filled in the registration form.

### 3. **"User already exists"**

**Cause:** Email is already registered in the database.

**Fix:** 
- Use a different email address
- Or login with existing account
- Or delete the user from database if testing

### 4. **"Please provide a city in your address"**

**Cause:** City field is required but not filled.

**Fix:** Make sure to fill in the City field in the address section.

### 5. **"Please provide a blood group" / "Please provide an organ type"**

**Cause:** These fields are required for Donor and Recipient roles.

**Fix:** 
- Select a blood group from the dropdown
- Select an organ type from the dropdown
- Note: Hospital role doesn't need these fields

### 6. **MongoDB Connection Error**

**Error:** `MongoServerError: connect ECONNREFUSED`

**Fix:**
1. Make sure MongoDB is running:
   ```bash
   mongod
   ```
2. Check `.env` file has correct `MONGODB_URI`
3. For MongoDB Atlas, verify connection string is correct

### 7. **CORS Error**

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Fix:**
- Make sure server is running on port 5000
- Check `server/server.js` has `app.use(cors())`
- Verify API URL in `client/src/utils/axios.js`

### 8. **Network Error / Connection Refused**

**Error:** `Network Error` or `ERR_CONNECTION_REFUSED`

**Fix:**
1. Make sure backend server is running:
   ```bash
   cd server
   npm run dev
   ```
2. Check server is listening on port 5000
3. Verify `REACT_APP_API_URL` in client (defaults to `http://localhost:5000/api`)

### 9. **Validation Errors from Mongoose**

**Common Mongoose Errors:**
- `ValidationError`: Check all required fields are provided
- `CastError`: Invalid data type (e.g., invalid ObjectId)
- `11000` (Duplicate Key): Email already exists

**Fix:** The backend now properly catches and formats these errors.

## How to Check Registration Errors

### Frontend (Browser Console)
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for error messages
4. Check Network tab for API request/response

### Backend (Server Console)
1. Check terminal where server is running
2. Look for error logs
3. Check MongoDB connection status

### Common Error Messages

| Error Message | Cause | Solution |
|--------------|-------|----------|
| "Please provide all required fields" | Missing name, email, password, role, or phone | Fill all required fields |
| "Please provide a city in your address" | City field is empty | Enter a city name |
| "Please provide a blood group" | Blood group not selected (for donor/recipient) | Select a blood group |
| "Please provide an organ type" | Organ type not selected (for donor/recipient) | Select an organ type |
| "User already exists" | Email already registered | Use different email or login |
| "Email already exists" | Duplicate email in database | Use different email |
| "Server error during registration" | Backend error | Check server logs |

## Testing Registration

### Test with Sample Data:
1. Use the seed script to create test accounts:
   ```bash
   cd server
   npm run seed
   ```
2. Try registering with a new email
3. Check if user appears in database

### Manual Testing Steps:
1. Fill all required fields
2. For Donor/Recipient: Select blood group and organ type
3. Enter valid email (not already used)
4. Enter password (min 6 characters)
5. Enter phone number
6. Enter city in address
7. Submit form
8. Check for success message
9. Verify redirect to appropriate dashboard

## Debug Checklist

- [ ] MongoDB is running
- [ ] Server is running on port 5000
- [ ] Client is running on port 3000
- [ ] `.env` file exists in `server/` directory
- [ ] All required fields are filled
- [ ] Email is unique (not already registered)
- [ ] Password is at least 6 characters
- [ ] City is provided in address
- [ ] Blood group selected (for donor/recipient)
- [ ] Organ type selected (for donor/recipient)
- [ ] Browser console shows no errors
- [ ] Server console shows no errors
- [ ] Network request returns 201 (success) or shows error message

## Recent Fixes Applied

1. ✅ Added comprehensive field validation in backend
2. ✅ Improved error messages to be more specific
3. ✅ Fixed error handling in AuthContext to properly throw errors
4. ✅ Added address validation before submission
5. ✅ Better error catching and display in Register component
6. ✅ Added validation for role-specific fields (bloodGroup, organType)
7. ✅ Improved error handling for Mongoose validation errors
8. ✅ Added duplicate key error handling

## Still Having Issues?

1. Check server logs for detailed error messages
2. Check browser console for frontend errors
3. Verify all environment variables are set correctly
4. Make sure MongoDB is accessible
5. Check network connectivity between frontend and backend
6. Try clearing browser cache and localStorage
7. Restart both server and client

---

**Last Updated:** After fixing registration validation and error handling issues.



