# 🧪 Complete Feature Testing Guide

## 📋 How to Test Every Feature of Smart Donation System

This guide will help you systematically test all features of the application.

---

## 🚀 **SETUP BEFORE TESTING**

### 1. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
✅ Should see: "Server running in development mode on port 5000"
✅ Should see: "MongoDB Connected"

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```
✅ Should open: http://localhost:3000

### 2. (Optional) Seed Sample Data
```bash
cd server
npm run seed
```
This creates:
- 2 sample donors
- 1 sample recipient
- 1 sample hospital

**Test Accounts:**
- Donor 1: `donor1@example.com` / `password123`
- Donor 2: `donor2@example.com` / `password123`
- Recipient: `recipient1@example.com` / `password123`
- Hospital: `hospital@example.com` / `password123`

---

## 🔐 **TESTING MODULE 1: AUTHENTICATION**

### Test 1.1: User Registration

#### Test as Donor:
1. Go to http://localhost:3000/register
2. Fill in the form:
   - Name: `Test Donor`
   - Email: `testdonor@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
   - Phone: `1234567890`
   - Role: Select `Donor`
   - Blood Group: Select `A+`
   - Organ Type: Select `Blood`
   - City: `Mumbai`
   - State: `Maharashtra`
3. Click "Register"
4. ✅ Should redirect to `/donor/dashboard`
5. ✅ Should see success toast message

#### Test as Recipient:
1. Register with:
   - Email: `testrecipient@example.com`
   - Role: `Recipient`
   - Blood Group: `A+` (match with donor)
   - Organ Type: `Blood`
   - Urgency: `High`
   - Medical Condition: `Anemia`
3. ✅ Should redirect to `/recipient/dashboard`

#### Test as Hospital:
1. Register with:
   - Email: `testhospital@example.com`
   - Role: `Hospital/Admin`
   - (No blood group/organ type needed)
3. ✅ Should redirect to `/hospital/dashboard`

### Test 1.2: Login
1. Go to http://localhost:3000/login
2. Enter credentials:
   - Email: `testdonor@example.com`
   - Password: `password123`
3. Click "Sign in"
4. ✅ Should redirect to appropriate dashboard based on role
5. ✅ Should see user name in navigation bar

### Test 1.3: Logout
1. Click "Logout" button in navigation
2. ✅ Should redirect to home page
3. ✅ Token should be removed from localStorage

### Test 1.4: Protected Routes
1. Try accessing `/donor/dashboard` without logging in
2. ✅ Should redirect to `/login`
3. Login as donor, try accessing `/hospital/dashboard`
4. ✅ Should redirect to home (unauthorized)

---

## 👤 **TESTING MODULE 2: DONOR FEATURES**

### Test 2.1: View Donor Profile
1. Login as donor
2. Go to `/donor/dashboard`
3. ✅ Should see "My Profile" section with:
   - Name, Email, Blood Group, Organ Type
   - City, Donation Count
   - Verification Status (should show "Pending Verification")

### Test 2.2: Update Availability Status
1. In Donor Dashboard, find "Availability Status" section
2. Click "Available" button
3. ✅ Button should turn green
4. ✅ Should see success toast: "Availability updated successfully"
5. Click "Unavailable"
6. ✅ Button should turn red
7. ✅ Status should update
8. Click "Pending"
9. ✅ Button should turn yellow

### Test 2.3: View Donation Requests
1. In Donor Dashboard, scroll to "Donation Requests" section
2. ✅ Should see count: "Donation Requests (0)" if no requests
3. ✅ Should see "No requests yet" message
4. (After recipient creates request) Should see request details

### Test 2.4: Check Request Details (After Recipient Creates Request)
1. Wait for recipient to create a request
2. Refresh donor dashboard
3. ✅ Should see request card with:
   - Recipient name
   - Blood group and organ type
   - Urgency level (color-coded)
   - Status badge
   - Distance (if location provided)

---

## 🏥 **TESTING MODULE 3: RECIPIENT FEATURES**

### Test 3.1: View Recipient Profile
1. Login as recipient
2. Go to `/recipient/dashboard`
3. ✅ Should see profile with:
   - Name, Email, Blood Group, Organ Type
   - City, Urgency level

### Test 3.2: Find Matching Donors
1. In Recipient Dashboard, find "Find Donors" section
2. Click "Search Donors" button
3. ✅ Should show matching donors (same blood group + organ type)
4. ✅ Should see donor details:
   - Name, Email, Phone
   - City, State
   - Distance (if location available)
   - Availability status badge
   - Verification badge
5. ✅ Should see success toast with count

### Test 3.3: Create Donation Request
1. After finding donors, click "Request" button on a donor
2. ✅ Should show "Create Donation Request" form
3. Fill in:
   - Message: `Urgent need for blood donation`
   - Urgency: Select `Critical`
4. Click "Submit Request"
5. ✅ Should see success toast: "Request created successfully"
6. ✅ Form should disappear
7. ✅ Request should appear in "My Requests" section

### Test 3.4: View My Requests
1. Scroll to "My Requests" section
2. ✅ Should see all requests with:
   - Donor name
   - Blood group and organ type
   - Urgency (color-coded)
   - Status badge (pending/approved/rejected/completed)
   - Distance

### Test 3.5: Track Request Status
1. Create a request
2. ✅ Status should be "pending" (yellow badge)
3. (After hospital approves) Refresh page
4. ✅ Status should be "approved" (green badge)
5. (After hospital completes) Refresh page
6. ✅ Status should be "completed" (blue badge)

---

## 🏥 **TESTING MODULE 4: HOSPITAL/ADMIN FEATURES**

### Test 4.1: View Statistics Dashboard
1. Login as hospital
2. Go to `/hospital/dashboard`
3. ✅ Should see 4 statistics cards:
   - Total Donors (with available count)
   - Total Recipients
   - Total Requests (with pending count)
   - Completed (with approved count)

### Test 4.2: View Charts
1. Scroll to charts section
2. ✅ Should see "Blood Group Distribution" bar chart
3. ✅ Should see "Organ Type Distribution" pie chart
4. ✅ Charts should display data correctly

### Test 4.3: View Donors Table
1. Scroll to "Donors" section
2. ✅ Should see table with columns:
   - Name
   - Blood Group
   - Organ Type
   - Status (availability)
   - Verified (Yes/No)
   - Action (Verify button)
3. ✅ Should see all registered donors

### Test 4.4: Verify Donor
1. Find a donor with "No" in Verified column
2. Click "Verify" button
3. ✅ Should see success toast: "Donor verified successfully"
4. ✅ "Verified" should change to "Yes" (green)
5. ✅ "Verify" button should disappear
6. ✅ Statistics should update

### Test 4.5: View All Requests
1. Scroll to "Requests" section
2. ✅ Should see dropdown filter (All/Pending/Approved/Rejected/Completed)
3. ✅ Should see all requests with details:
   - Recipient name
   - Donor name
   - Blood group and organ type
   - Urgency level
   - Status badge
   - Action buttons

### Test 4.6: Filter Requests
1. Click dropdown, select "Pending"
2. ✅ Should show only pending requests
3. Select "Approved"
4. ✅ Should show only approved requests
5. Select "All"
6. ✅ Should show all requests

### Test 4.7: Approve Request
1. Find a request with "pending" status
2. Click "Approve" button
3. ✅ Should see success toast: "Request approved successfully"
4. ✅ Status should change to "approved" (green badge)
5. ✅ "Approve/Reject" buttons should disappear
6. ✅ "Complete" button should appear
7. ✅ Statistics should update
8. ✅ Email should be sent (check server logs)

### Test 4.8: Reject Request
1. Find a pending request
2. Click "Reject" button
3. ✅ Should see success toast: "Request rejected"
4. ✅ Status should change to "rejected" (red badge)
5. ✅ Action buttons should disappear

### Test 4.9: Complete Request
1. Find an approved request
2. Click "Complete" button
3. ✅ Should see success toast: "Request completed successfully"
4. ✅ Status should change to "completed" (blue badge)
5. ✅ Donor's donation count should increase
6. ✅ Donor's availability should change to "unavailable"
7. ✅ Statistics should update

---

## 🔄 **TESTING MODULE 5: INTEGRATION FLOW**

### Complete End-to-End Test:

#### Step 1: Register Users
1. Register as Donor (A+ blood, Blood organ)
2. Register as Recipient (A+ blood, Blood organ)
3. Register as Hospital

#### Step 2: Hospital Verifies Donor
1. Login as Hospital
2. Verify the donor
3. ✅ Donor should show as verified

#### Step 3: Recipient Finds Donor
1. Login as Recipient
2. Click "Search Donors"
3. ✅ Should find the verified donor

#### Step 4: Recipient Creates Request
1. Click "Request" on the donor
2. Fill form and submit
3. ✅ Request should be created

#### Step 5: Donor Sees Request
1. Login as Donor
2. ✅ Should see the request in "Donation Requests"

#### Step 6: Hospital Approves
1. Login as Hospital
2. Find the request
3. Click "Approve"
4. ✅ Request should be approved
5. ✅ Emails should be sent

#### Step 7: Hospital Completes
1. Click "Complete" on approved request
2. ✅ Request should be completed
3. ✅ Donor's count should increase

---

## 🎨 **TESTING MODULE 6: UI/UX FEATURES**

### Test 6.1: Dark Mode
1. Click moon/sun icon in navigation
2. ✅ Page should switch to dark mode
3. ✅ All text should be readable
4. ✅ Colors should adjust
5. Refresh page
6. ✅ Dark mode preference should persist

### Test 6.2: Responsive Design
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test on mobile (375px width)
4. ✅ Layout should adapt
5. ✅ Text should be readable
6. ✅ Buttons should be clickable
7. Test on tablet (768px width)
8. ✅ Should work well

### Test 6.3: Loading States
1. Navigate between pages
2. ✅ Should see loading spinner during API calls
3. ✅ Should not show blank screens

### Test 6.4: Error Handling
1. Try logging in with wrong password
2. ✅ Should show error toast
3. Try accessing protected route without login
4. ✅ Should redirect to login
5. Try registering with existing email
6. ✅ Should show "User already exists" error

### Test 6.5: Toast Notifications
1. Perform any action (update availability, create request, etc.)
2. ✅ Should see success/error toast messages
3. ✅ Toasts should auto-dismiss

---

## 🔍 **TESTING MODULE 7: DATA VALIDATION**

### Test 7.1: Registration Validation
1. Try registering with:
   - Empty fields → ✅ Should show validation errors
   - Invalid email → ✅ Should show error
   - Short password (< 6 chars) → ✅ Should show error
   - Mismatched passwords → ✅ Should show error
   - Missing blood group (for donor) → ✅ Should show error

### Test 7.2: Form Validation
1. Try submitting empty forms
2. ✅ Should show required field errors
3. ✅ Should prevent submission

---

## 📧 **TESTING MODULE 8: EMAIL NOTIFICATIONS**

### Test 8.1: Verification Email
1. Hospital verifies a donor
2. ✅ Check server console for email log
3. ✅ Should see: "Message sent: [messageId]"
4. (If email configured) Check donor's email inbox

### Test 8.2: Request Approval Email
1. Hospital approves a request
2. ✅ Should send email to recipient
3. ✅ Should send email to donor
4. ✅ Check server console for logs

---

## 🗄️ **TESTING MODULE 9: DATABASE OPERATIONS**

### Test 9.1: Data Persistence
1. Register a user
2. Logout
3. Login again
4. ✅ Data should persist
5. ✅ Profile should be the same

### Test 9.2: Data Updates
1. Update availability as donor
2. Refresh page
3. ✅ Change should persist
4. Update profile
5. Refresh page
6. ✅ Changes should persist

---

## 🐛 **TESTING MODULE 10: ERROR SCENARIOS**

### Test 10.1: Network Errors
1. Stop the backend server
2. Try to perform an action
3. ✅ Should show error message
4. ✅ Should not crash the app

### Test 10.2: Invalid API Calls
1. Try accessing API directly with invalid token
2. ✅ Should return 401 Unauthorized
3. ✅ Frontend should handle gracefully

### Test 10.3: Missing Data
1. Delete a donor from database manually
2. Try to view that donor
3. ✅ Should handle error gracefully

---

## ✅ **QUICK CHECKLIST**

Use this checklist to verify all features:

### Authentication ✅
- [ ] Register as Donor
- [ ] Register as Recipient
- [ ] Register as Hospital
- [ ] Login with all roles
- [ ] Logout
- [ ] Protected routes work

### Donor Features ✅
- [ ] View profile
- [ ] Update availability (Available/Unavailable/Pending)
- [ ] View donation requests
- [ ] See request details

### Recipient Features ✅
- [ ] View profile
- [ ] Find matching donors
- [ ] Create donation request
- [ ] View my requests
- [ ] Track request status

### Hospital Features ✅
- [ ] View statistics
- [ ] View charts
- [ ] View donors table
- [ ] Verify donor
- [ ] View all requests
- [ ] Filter requests
- [ ] Approve request
- [ ] Reject request
- [ ] Complete request

### UI/UX ✅
- [ ] Dark mode toggle
- [ ] Responsive design
- [ ] Loading states
- [ ] Error messages
- [ ] Toast notifications

### Integration ✅
- [ ] Complete flow: Register → Verify → Find → Request → Approve → Complete
- [ ] Data persistence
- [ ] Email notifications

---

## 📊 **TESTING RESULTS TEMPLATE**

```
Date: ___________
Tester: ___________

Authentication: ✅ / ❌
Donor Features: ✅ / ❌
Recipient Features: ✅ / ❌
Hospital Features: ✅ / ❌
UI/UX: ✅ / ❌
Integration: ✅ / ❌

Issues Found:
1. ________________
2. ________________
3. ________________

Notes:
________________
```

---

## 🎯 **TIPS FOR TESTING**

1. **Use Different Browsers**: Test in Chrome, Firefox, Edge
2. **Clear Cache**: Clear browser cache if issues occur
3. **Check Console**: Open DevTools (F12) to see errors
4. **Check Network Tab**: Verify API calls are successful
5. **Test Edge Cases**: Try invalid inputs, empty fields, etc.
6. **Test All Roles**: Make sure to test as all three user types
7. **Test Complete Flow**: Don't just test individual features, test the whole workflow

---

## 🆘 **IF SOMETHING DOESN'T WORK**

1. **Check Browser Console** (F12 → Console tab)
   - Look for red error messages
   - Note the error details

2. **Check Server Console**
   - Look for error logs
   - Check MongoDB connection

3. **Check Network Tab** (F12 → Network tab)
   - See if API calls are failing
   - Check response status codes

4. **Verify Environment Variables**
   - Check `server/.env` file exists
   - Verify MongoDB connection string
   - Check JWT_SECRET is set

5. **Restart Servers**
   - Stop both servers (Ctrl+C)
   - Start them again

---

**Happy Testing! 🎉**

