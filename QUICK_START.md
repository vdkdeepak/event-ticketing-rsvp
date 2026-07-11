# 🚀 EventHub Admin Panel - Quick Start (5 Minutes)

## Prerequisites
- Node.js installed
- MongoDB running on `localhost:27017`
- Backend and frontend in correct locations

## Step 1: Configure Environment (2 min)

Open `backend/.env` and verify:
```env
MONGODB_URI=mongodb://localhost:27017/event_ticketing
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
ADMIN_EMAIL=admin@eventhub.com
ADMIN_PASSWORD=AdminPassword123
```

## Step 2: Create Admin User (1 min)

In `backend/` directory, run:
```bash
npm run create-admin
```

You should see:
```
✅ Admin user created successfully!
   Email: admin@eventhub.com
   Role: admin
```

## Step 3: Start Server (1 min)

```bash
npm start
```

Server starts on `http://localhost:5000`

## Step 4: Login to Admin Panel (1 min)

1. Go to: `http://localhost:5000/pages/admin-login.html`
2. Login with:
   - Email: `admin@eventhub.com`
   - Password: `AdminPassword123`
3. You'll be redirected to dashboard automatically

## ✅ That's It!

Admin panel is ready. You can now:
- 📅 Manage events
- 🎫 View bookings
- 👥 Manage users
- 💳 View payments
- ✉️ View messages
- 📊 See dashboard stats

## Useful Commands

```bash
# Create new admin
npm run create-admin

# Start server
npm start

# Development mode (auto-reload)
npm run dev
```

## Default Credentials

| Field | Value |
|-------|-------|
| Email | admin@eventhub.com |
| Password | AdminPassword123 |

⚠️ **Change these in production!**

## Features Accessible

✅ Dashboard with real stats
✅ Event CRUD (Create/Read/Update/Delete)
✅ Booking management
✅ User management
✅ Payment tracking
✅ Message management
✅ Full search functionality

## Troubleshooting

### "Cannot connect to server"
- Verify MongoDB is running
- Check PORT 5000 is not in use
- Restart server

### "Admin login fails"
- Check credentials in `.env`
- Verify admin user was created
- Check MongoDB connection
- Run `npm run create-admin` again

### "Dashboard shows empty"
- Wait 1-2 seconds for data to load
- Check browser console for errors
- Verify MongoDB has data

---

**Need help?** See `ADMIN_SETUP_GUIDE.md` for detailed documentation.
