# 🚀 Quick Start Guide - TeleHealth++

## Current Status
✅ Backend running on http://localhost:5000
✅ Frontend running on http://localhost:3000
✅ MongoDB connected
✅ Test data loaded

## Login Now!

### Doctor Account
```
URL: http://localhost:3000
Email: doctor@test.com
Password: doctor123
```

### Patient Account
```
URL: http://localhost:3000
Email: rajesh@test.com
Password: patient123
```

## What You'll See

### 1. Login Page
- Clean, modern dark theme
- Email and password fields
- Error messages if credentials are wrong

### 2. Dashboard (After Login)
- **4 Stat Cards**: Today's appointments, completed, queue, total patients
- **Today's Appointments**: Real appointments from database with status
- **Live Queue**: Patients waiting (currently mock data)
- **Header**: Shows your name, date, and logout button

### 3. Appointments Page
- **All Appointments**: From database
- **Filters**: All, Today, Upcoming, Past
- **Actions**: View, Edit, Delete
- **Real-time Updates**: Changes reflect immediately

## Quick Test Checklist

- [ ] Open http://localhost:3000
- [ ] Login with doctor@test.com / doctor123
- [ ] See dashboard with real appointments
- [ ] Click "Appointments" in sidebar
- [ ] See 5 appointments in the list
- [ ] Try filtering by "Today"
- [ ] Delete an appointment
- [ ] Click logout button
- [ ] Verify redirect to login

## API Endpoints Available

### Authentication
- POST /api/auth/login - Login user
- POST /api/auth/register - Register new user

### Appointments
- GET /api/appointments - Get all appointments
- POST /api/appointments/book - Create appointment
- PUT /api/appointments/:id - Update appointment
- DELETE /api/appointments/:id - Delete appointment

### Medicines
- GET /api/medicines/search?q=query - Search medicines

### Symptoms
- POST /api/symptoms/analyze - Analyze symptoms

### Video
- POST /api/video/room - Create video room
- GET /api/video/token/:roomId - Get video token

## Features Working

✅ User Authentication
✅ Protected Routes
✅ Dashboard with Real Data
✅ Appointments CRUD
✅ Responsive Design
✅ Error Handling
✅ Loading States
✅ Type Safety (TypeScript)

## Common Commands

### Stop Servers
```bash
# In Kiro, ask: "stop the servers"
```

### Restart Servers
```bash
# Backend
cd backend
npm start

# Frontend (in new terminal)
cd frontend
npm run dev
```

### Create More Test Data
```bash
cd backend
node testData.js
```

### Check for Errors
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm start
```

## File Locations

### Frontend
- **Pages**: `frontend/src/pages/`
- **Components**: `frontend/src/components/`
- **API Client**: `frontend/src/utils/api.ts`
- **Auth Context**: `frontend/src/context/AuthContext.tsx`
- **Types**: `frontend/src/types/index.ts`

### Backend
- **Routes**: `backend/server/routes/`
- **Controllers**: `backend/server/controllers/`
- **Models**: `backend/server/models/`
- **Config**: `backend/server/config/`

## Troubleshooting

### Can't Access Frontend?
- Check http://localhost:3000 is open
- Verify frontend server is running
- Check browser console for errors

### Can't Login?
- Use: doctor@test.com / doctor123
- Check backend is running
- Verify MongoDB is connected
- Clear browser localStorage

### No Data Showing?
- Run: `node testData.js` in backend folder
- Check MongoDB connection
- Look at browser Network tab
- Check console for API errors

### CORS Error?
- Backend should be running on port 5000
- Frontend should be on port 3000
- Check .env file in frontend

## Next Steps

1. **Explore the Dashboard**
   - View appointment statistics
   - Check today's schedule
   - See live queue

2. **Manage Appointments**
   - View all appointments
   - Filter by date
   - Delete appointments

3. **Test Other Pages**
   - Patients (placeholder)
   - Prescriptions (placeholder)
   - Consultations (placeholder)
   - Messages (placeholder)

4. **Customize**
   - Add more appointments
   - Create more users
   - Modify components
   - Add new features

## Support

- **Integration Guide**: See `frontend/INTEGRATION_GUIDE.md`
- **Complete Summary**: See `INTEGRATION_COMPLETE.md`
- **Backend API**: Check `backend/server/routes/`

## Success! 🎉

Your TeleHealth++ application is fully integrated and running!

**Open http://localhost:3000 and start exploring!**
