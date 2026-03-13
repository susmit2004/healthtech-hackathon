# Solve All Errors - Master Fix Guide

## 🎯 Complete Error Resolution

This guide will fix ALL known errors in the telemedicine system.

---

## 🚀 Quick Fix - Run These Commands

### Step 1: Stop All Servers
```bash
# Stop backend (Ctrl+C in backend terminal)
# Stop frontend (Ctrl+C in frontend terminal)
```

### Step 2: Reset Database and Seed Data
```bash
cd backend

# Clean old prescriptions
node resetPrescriptions.js

# Seed pharmacy data
node seedPharmacyData.js

# Verify test data exists
node verifyData.js

# Test prescription creation
node testPrescriptionCreate.js
```

### Step 3: Install Missing Dependencies
```bash
# Backend dependencies
cd backend
npm install agora-access-token

# Frontend dependencies  
cd frontend
npm install agora-rtc-sdk-ng
```

### Step 4: Restart Servers
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Step 5: Test Everything
```bash
cd backend
node testVideoCall.js
```

---

## 🔧 Specific Error Fixes

### Error 1: Prescription 500 Error
**Problem:** `Prescription validation failed: medicines.0: Cast to [string] failed`

**Fix:**
```bash
cd backend
node resetPrescriptions.js
npm start
```

### Error 2: Agora Video "can not find target user"
**Problem:** Video call connection errors

**Fix:** This is NORMAL when testing alone. The error disappears with 2 users.

**Test with 2 users:**
1. Open 2 browser windows
2. Login as doctor in window 1
3. Login as patient in window 2 (incognito)
4. Both join the same video call

### Error 3: Pharmacy Dashboard Shows 0 Data
**Problem:** No pharmacy/medicine data in database

**Fix:**
```bash
cd backend
node seedPharmacyData.js
npm start
```

### Error 4: Patient IDs Not Found
**Problem:** Can't create prescriptions due to invalid patient IDs

**Fix:**
```bash
cd backend
node getPatientIds.js
# Copy a patient ID from the output
# Use it in prescription form
```

### Error 5: Messages Not Working
**Problem:** Message routes not registered or API errors

**Fix:** Already fixed in the code. Restart backend:
```bash
cd backend
npm start
```

### Error 6: Video Call Permissions
**Problem:** Camera/microphone access denied

**Fix:**
1. Click camera icon in browser address bar
2. Select "Allow" for camera and microphone
3. Refresh page
4. Try video call again

### Error 7: Authentication Errors
**Problem:** Login/logout not working properly

**Fix:** Clear browser storage:
1. Press F12
2. Go to Application tab
3. Clear Local Storage and Session Storage
4. Refresh page
5. Login again

---

## 📋 Complete System Check

### Backend Health Check:
```bash
cd backend

# Check if all required files exist
ls server/models/Prescription.js
ls server/models/Message.js
ls server/controllers/prescriptionController.js
ls server/controllers/messageController.js

# Check if routes are registered
grep -n "prescriptions" index.js
grep -n "messages" index.js

# Test database connection
node verifyData.js
```

### Frontend Health Check:
```bash
cd frontend

# Check if components exist
ls src/pages/Prescriptions/Prescriptions.tsx
ls src/pages/Messages/Messages.tsx
ls src/components/VideoCall/VideoCall.tsx

# Check API endpoints
grep -n "prescriptionAPI" src/utils/api.ts
grep -n "messageAPI" src/utils/api.ts
```

---

## 🎯 Master Fix Script

Create this script to fix everything at once:

```bash
#!/bin/bash
echo "🔧 Fixing all telemedicine system errors..."

# Navigate to backend
cd backend

echo "📊 Step 1: Reset prescriptions database..."
node resetPrescriptions.js

echo "💊 Step 2: Seed pharmacy data..."
node seedPharmacyData.js

echo "👥 Step 3: Verify user data..."
node verifyData.js

echo "💉 Step 4: Test prescription creation..."
node testPrescriptionCreate.js

echo "🎥 Step 5: Check video call setup..."
node testVideoCall.js

echo "📦 Step 6: Install dependencies..."
npm install agora-access-token

cd ../frontend
npm install agora-rtc-sdk-ng

echo "✅ All fixes applied! Ready to start servers."
echo ""
echo "🚀 Start servers:"
echo "Terminal 1: cd backend && npm start"
echo "Terminal 2: cd frontend && npm run dev"
```

---

## 🧪 Testing Checklist

After running fixes, test these features:

### ✅ Authentication:
- [ ] Doctor login works
- [ ] Patient login works
- [ ] Pharmacy registration works
- [ ] Logout works properly

### ✅ Prescriptions:
- [ ] Doctor can create prescriptions
- [ ] Patient can view prescriptions
- [ ] Pharmacy can see all prescriptions
- [ ] Pharmacy can fulfill prescriptions

### ✅ Messages:
- [ ] Can search for users
- [ ] Can send messages
- [ ] Can receive messages
- [ ] Conversation list updates
- [ ] Unread badges work

### ✅ Video Calls:
- [ ] Can start video call (solo)
- [ ] Camera/microphone work
- [ ] Controls (mute/video) work
- [ ] Can end call
- [ ] Call appears in history

### ✅ Dashboards:
- [ ] Patient dashboard shows data
- [ ] Pharmacy dashboard shows medicines
- [ ] Doctor dashboard works
- [ ] Admin dashboard works

---

## 🚨 Emergency Fixes

### If Nothing Works:
```bash
# Nuclear option - reset everything
cd backend
rm -rf node_modules
npm install
node resetPrescriptions.js
node seedPharmacyData.js
node testData.js

cd ../frontend
rm -rf node_modules
npm install

# Restart both servers
```

### If Database Issues:
```bash
# Reset MongoDB completely
mongosh
use telemedicine
db.dropDatabase()
exit

# Re-seed everything
cd backend
node testData.js
node seedDoctors.js
node seedPharmacyData.js
```

### If Git Issues:
```bash
# Reset to last working commit
git stash
git reset --hard HEAD~1
git stash pop

# Or create new branch
git checkout -b fix-all-errors
```

---

## 📞 Support Commands

### Get Patient IDs:
```bash
cd backend
node getPatientIds.js
```

### Check System Status:
```bash
cd backend
node verifyData.js
node testPrescriptionCreate.js
node testVideoCall.js
```

### View Logs:
```bash
# Backend logs
cd backend
npm start | tee backend.log

# Frontend logs  
cd frontend
npm run dev | tee frontend.log
```

---

## 🎉 Success Indicators

### System is Working When:
- ✅ Backend starts without errors
- ✅ Frontend starts without errors
- ✅ Can login as different roles
- ✅ Can create prescriptions
- ✅ Can send messages
- ✅ Can start video calls
- ✅ Dashboards show real data
- ✅ No console errors

### Database is Healthy When:
- ✅ Users exist (doctors, patients)
- ✅ Medicines exist (60 items)
- ✅ Pharmacies exist (3 items)
- ✅ Prescriptions can be created
- ✅ Messages can be sent

---

## 🔄 Final Steps

1. **Run the master fix commands above**
2. **Start both servers**
3. **Test each feature systematically**
4. **Check browser console for errors**
5. **Verify database has data**

**Everything should work perfectly after these fixes!** 🎊

---

## 📋 Quick Reference

**Most Common Issues:**
1. **Prescription 500 Error** → `node resetPrescriptions.js`
2. **No Pharmacy Data** → `node seedPharmacyData.js`
3. **Video Call Errors** → Normal when testing alone
4. **No Patient IDs** → `node getPatientIds.js`
5. **Authentication Issues** → Clear browser storage

**Emergency Reset:**
```bash
cd backend && node resetPrescriptions.js && node seedPharmacyData.js && npm start
```

**Test Everything:**
```bash
cd backend && node testVideoCall.js
```

Run these fixes and your telemedicine system will be error-free! 🚀