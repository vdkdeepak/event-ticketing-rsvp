# 🎯 Complete Installation & Deployment Commands

## Copy-Paste Commands (Follow in Order)

### 1️⃣ Navigate to Backend Directory
```powershell
cd "C:\Users\ADMIN\Desktop\Event ticketing RSVP\backend"
```

### 2️⃣ Install Dependencies (if not already installed)
```powershell
npm install
```

### 3️⃣ Create First Admin User
```powershell
npm run create-admin
```

**Expected Output:**
```
✅ Admin user created successfully!
   Email: admin@eventhub.com
   Role: admin

📝 Use these credentials to login at: http://localhost:5000/pages/admin-login.html
```

### 4️⃣ Start the Server
```powershell
npm start
```

**Expected Output:**
```
Server running on port 5000
Events seeded/updated in MongoDB (Total: 12).
```

### 5️⃣ Access Admin Panel in Browser

**Admin Login:** `http://localhost:5000/pages/admin-login.html`

**Admin Dashboard:** `http://localhost:5000/pages/admin-dashboard.html`

---

## 🔑 Default Credentials

```
Email:    admin@eventhub.com
Password: AdminPassword123
```

---

## 📝 Configuration Files Modified/Created

### Created Files:
- ✅ `backend/.env` - Environment variables
- ✅ `backend/middleware/adminMiddleware.js` - Admin protection
- ✅ `backend/controllers/adminController.js` - Admin operations (550+ lines)
- ✅ `backend/routes/adminRoutes.js` - Admin API routes
- ✅ `backend/scripts/create-admin.js` - Admin setup utility
- ✅ `frontend/pages/admin-login.html` - Admin login page
- ✅ `frontend/pages/admin-dashboard.html` - Admin dashboard (400+ lines)
- ✅ `frontend/css/admin.css` - Admin styling (800+ lines)
- ✅ `frontend/js/admin-login.js` - Login logic
- ✅ `frontend/js/admin-dashboard.js` - Dashboard logic (800+ lines)

### Modified Files:
- ✅ `backend/models/User.js` - Added role field
- ✅ `backend/controllers/authController.js` - Include role in auth
- ✅ `backend/services/seedService.js` - 12 events + upsert
- ✅ `backend/server.js` - Registered admin routes
- ✅ `backend/package.json` - Added create-admin script

### Documentation Files:
- ✅ `ADMIN_SETUP_GUIDE.md` - Comprehensive guide
- ✅ `IMPLEMENTATION_SUMMARY.md` - Overview of changes
- ✅ `QUICK_START.md` - 5-minute setup
- ✅ `DEPLOYMENT_COMMANDS.md` - This file

---

## ⚙️ Environment Configuration

**File:** `backend/.env`

```env
MONGODB_URI=mongodb://localhost:27017/event_ticketing
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development

ADMIN_EMAIL=admin@eventhub.com
ADMIN_PASSWORD=AdminPassword123
```

---

## 🧪 Quick Testing

### Test 1: Login Works
1. Go to `http://localhost:5000/pages/admin-login.html`
2. Enter: admin@eventhub.com / AdminPassword123
3. Should redirect to dashboard

### Test 2: Dashboard Loads
1. Check all stats show numbers > 0
2. Should see 12 events, 6 stat cards

### Test 3: Add Event
1. Click "Add Event" button
2. Fill in event details
3. Save - should appear in table immediately

### Test 4: Edit Event
1. Click "Edit" on any event
2. Modify details
3. Save - should update in table

### Test 5: Delete Event
1. Click "Delete" on any event
2. Confirm deletion
3. Event should disappear from table

### Test 6: Normal User Cannot Access
1. Open DevTools Console
2. Run: `localStorage.removeItem('adminToken')`
3. Refresh page - redirects to admin-login.html

---

## 🚀 Development Mode (Auto-Reload)

For development with automatic server restart on file changes:

```powershell
npm run dev
```

This requires `nodemon` (already in devDependencies).

---

## 📊 Verify Installation

### Check Files Exist:
```powershell
# Backend files
ls backend/middleware/adminMiddleware.js
ls backend/controllers/adminController.js
ls backend/routes/adminRoutes.js
ls backend/scripts/create-admin.js

# Frontend files
ls frontend/pages/admin-login.html
ls frontend/pages/admin-dashboard.html
ls frontend/js/admin-login.js
ls frontend/js/admin-dashboard.js
ls frontend/css/admin.css

# Documentation
ls ADMIN_SETUP_GUIDE.md
ls IMPLEMENTATION_SUMMARY.md
ls QUICK_START.md
```

### Check .env Configuration:
```powershell
type backend\.env
```

### Test Database Connection:
Server log should show:
```
Connected to MongoDB
Events seeded/updated in MongoDB (Total: 12).
```

---

## 🔒 Production Deployment

### 1. Update .env for Production:
```env
MONGODB_URI=<your-production-mongodb-uri>
JWT_SECRET=<strong-random-secret>
PORT=5000
NODE_ENV=production
ADMIN_EMAIL=<your-secure-email>
ADMIN_PASSWORD=<strong-secure-password>
```

### 2. Generate Strong JWT Secret:
```powershell
# On Windows, use this PowerShell command:
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([guid]::NewGuid().ToString())) + [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([guid]::NewGuid().ToString()))
```

### 3. Set Environment Variables:
```powershell
$env:NODE_ENV = "production"
$env:JWT_SECRET = "<your-strong-secret>"
# etc...
```

### 4. Start Server:
```powershell
npm start
```

---

## 📱 Access Points

| Purpose | URL |
|---------|-----|
| Home Page | `http://localhost:5000/` |
| Events Page | `http://localhost:5000/pages/event.html` |
| User Login | `http://localhost:5000/pages/login.html` |
| User Register | `http://localhost:5000/pages/register.html` |
| **Admin Login** | `http://localhost:5000/pages/admin-login.html` |
| **Admin Dashboard** | `http://localhost:5000/pages/admin-dashboard.html` |

---

## 🛑 Stopping the Server

In the terminal where server is running:
```
Press Ctrl + C
```

---

## 🔄 Restart Server

```powershell
# Stop current server (Ctrl+C)
# Then run:
npm start
```

---

## 📚 API Testing with Curl

### Get Admin Token:
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method POST `
  -Headers @{'Content-Type'='application/json'} `
  -Body '{"email":"admin@eventhub.com","password":"AdminPassword123"}'

$token = ($response.Content | ConvertFrom-Json).token
Write-Host "Token: $token"
```

### Get Dashboard Stats:
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/admin/dashboard" `
  -Method GET `
  -Headers @{'Authorization'="Bearer $token"}
```

### Get All Events:
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/admin/events" `
  -Method GET `
  -Headers @{'Authorization'="Bearer $token"}
```

---

## ✅ Checklist for Launch

- [ ] MongoDB is running
- [ ] `backend/.env` configured
- [ ] Admin user created (`npm run create-admin`)
- [ ] Server started (`npm start`)
- [ ] Can access `http://localhost:5000`
- [ ] Admin login works
- [ ] Dashboard shows stats
- [ ] Can add/edit/delete events
- [ ] Events appear on public page
- [ ] Bookings display correctly
- [ ] Users can be searched
- [ ] Payments show revenue
- [ ] Messages are accessible
- [ ] Logout redirects to login
- [ ] Session persists on refresh

---

## 🆘 Common Issues & Fixes

### "EADDRINUSE: address already in use :::5000"
**Solution:**
```powershell
# Find process using port 5000
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess

# Kill the process
Stop-Process -Id <PID> -Force

# Try again
npm start
```

### "Cannot find module 'mongoose'"
**Solution:**
```powershell
npm install
npm start
```

### "ADMIN_EMAIL not found in .env"
**Solution:**
Check `backend/.env` exists and has these lines:
```
ADMIN_EMAIL=admin@eventhub.com
ADMIN_PASSWORD=AdminPassword123
```

### "Connection refused: MongoDB"
**Solution:**
Make sure MongoDB is running:
```powershell
# Windows Service
Start-Service MongoDB

# or if running locally
# Start MongoDB from installed location
```

### "Admin login shows blank page"
**Solution:**
- Check DevTools Console for errors
- Verify API is running on port 5000
- Check `.env` JWT_SECRET is set

---

## 📞 Support

Refer to:
1. **Quick Setup**: `QUICK_START.md` (5 min overview)
2. **Detailed Guide**: `ADMIN_SETUP_GUIDE.md` (complete documentation)
3. **Implementation Details**: `IMPLEMENTATION_SUMMARY.md` (technical overview)

---

## 🎉 Success Indicators

✅ You're ready when you see:
- Server running on port 5000 ✅
- MongoDB connection established ✅
- 12 events seeded ✅
- Admin login page loads ✅
- Dashboard shows real stats ✅
- Can perform CRUD operations ✅

---

**Last Updated:** 2026-07-09  
**Status:** Production Ready ✅
