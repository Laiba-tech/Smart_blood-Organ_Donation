# ⚡ Quick Test Checklist

## 🚀 Start Application
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2  
cd client && npm start
```

---

## ✅ **5-Minute Quick Test**

### 1. Register 3 Users (2 minutes)
- [ ] Register as **Donor** (A+ blood, Blood organ)
- [ ] Register as **Recipient** (A+ blood, Blood organ)  
- [ ] Register as **Hospital**

### 2. Test Hospital Features (1 minute)
- [ ] Login as Hospital
- [ ] Verify the donor
- [ ] Check statistics dashboard

### 3. Test Recipient Features (1 minute)
- [ ] Login as Recipient
- [ ] Click "Search Donors" → Should find donor
- [ ] Click "Request" → Create request

### 4. Test Donor Features (30 seconds)
- [ ] Login as Donor
- [ ] Check "Donation Requests" → Should see request
- [ ] Update availability status

### 5. Complete Flow (30 seconds)
- [ ] Login as Hospital
- [ ] Approve the request
- [ ] Complete the request
- [ ] Check donor's donation count increased

---

## 📋 **Feature-by-Feature Test**

### 🔐 Authentication
| Feature | How to Test | Expected Result |
|---------|-------------|-----------------|
| Register Donor | Fill form, select Donor role | Redirects to donor dashboard |
| Register Recipient | Fill form, select Recipient role | Redirects to recipient dashboard |
| Register Hospital | Fill form, select Hospital role | Redirects to hospital dashboard |
| Login | Enter email/password | Redirects to correct dashboard |
| Logout | Click logout button | Returns to home page |
| Protected Routes | Try accessing dashboard without login | Redirects to login |

### 👤 Donor Features
| Feature | How to Test | Expected Result |
|---------|-------------|-----------------|
| View Profile | Login as donor | Shows all profile details |
| Update Availability | Click Available/Unavailable/Pending | Status updates, button changes color |
| View Requests | Check "Donation Requests" section | Shows all requests from recipients |

### 🏥 Recipient Features
| Feature | How to Test | Expected Result |
|---------|-------------|-----------------|
| View Profile | Login as recipient | Shows profile with urgency |
| Find Donors | Click "Search Donors" | Shows matching donors |
| Create Request | Click "Request" → Fill form → Submit | Request created, appears in "My Requests" |
| Track Status | Check "My Requests" section | Shows status badges (pending/approved/completed) |

### 🏥 Hospital Features
| Feature | How to Test | Expected Result |
|---------|-------------|-----------------|
| View Statistics | Login as hospital | Shows 4 stat cards |
| View Charts | Scroll to charts | Shows bar chart and pie chart |
| View Donors | Scroll to donors table | Shows all donors with details |
| Verify Donor | Click "Verify" button | Status changes to "Yes" (green) |
| View Requests | Scroll to requests section | Shows all requests |
| Filter Requests | Select from dropdown | Filters by status |
| Approve Request | Click "Approve" | Status → approved, emails sent |
| Reject Request | Click "Reject" | Status → rejected |
| Complete Request | Click "Complete" | Status → completed, donor count increases |

### 🎨 UI/UX Features
| Feature | How to Test | Expected Result |
|---------|-------------|-----------------|
| Dark Mode | Click moon/sun icon | Theme switches, persists on refresh |
| Responsive | Resize browser window | Layout adapts correctly |
| Loading States | Navigate between pages | Shows loading spinner |
| Error Messages | Enter wrong password | Shows error toast |
| Success Messages | Complete any action | Shows success toast |

---

## 🔄 **Complete Workflow Test**

```
1. Register Donor (A+)
   ↓
2. Register Recipient (A+)
   ↓
3. Register Hospital
   ↓
4. Hospital → Verify Donor
   ↓
5. Recipient → Find Donors → Should see verified donor
   ↓
6. Recipient → Create Request
   ↓
7. Donor → View Requests → Should see request
   ↓
8. Hospital → Approve Request
   ↓
9. Hospital → Complete Request
   ↓
10. Donor → Check donation count increased ✅
```

---

## 🐛 **Common Issues & Solutions**

| Issue | Solution |
|-------|----------|
| Can't register | Check all required fields filled |
| Can't login | Verify email/password correct |
| No donors found | Make sure blood group matches |
| Verification not updating | Refresh page, check backend logs |
| Charts not showing | Check if data exists in database |
| Email not sending | Check .env email configuration |

---

## 📊 **Test Results**

Date: _______________

| Module | Status | Notes |
|--------|--------|-------|
| Authentication | ⬜ Pass / ⬜ Fail | |
| Donor Features | ⬜ Pass / ⬜ Fail | |
| Recipient Features | ⬜ Pass / ⬜ Fail | |
| Hospital Features | ⬜ Pass / ⬜ Fail | |
| UI/UX | ⬜ Pass / ⬜ Fail | |
| Integration | ⬜ Pass / ⬜ Fail | |

---

**Print this page and check off items as you test! ✅**

