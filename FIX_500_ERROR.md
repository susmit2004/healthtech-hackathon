# Fix 500 Error - Prescription Creation

## 🐛 Error
```
Failed to load resource: 500 (Internal Server Error)
Prescription validation failed: medicines.0: Cast to [string] failed
```

## 🔍 Root Cause
MongoDB has cached the old Prescription schema where medicines was an array of strings.
The new schema expects medicines to be an array of objects.

## ✅ Solution (3 Steps)

### Step 1: Stop Backend
Press `Ctrl+C` in the backend terminal

### Step 2: Reset Prescription Collection
```bash
cd backend
node resetPrescriptions.js
```

Expected output:
```
✅ Dropped prescriptions collection
✅ Prescriptions collection reset successfully!
```

### Step 3: Test Schema Works
```bash
node testPrescriptionCreate.js
```

Expected output:
```
✅ Prescription created successfully!
🎉 Test passed! Prescription schema is working correctly.
```

### Step 4: Restart Backend
```bash
npm start
```

### Step 5: Try Creating Prescription Again
1. Login as doctor
2. Go to Prescriptions
3. Click "+ New Prescription"
4. Fill form and submit
5. Should work! ✅

## 📋 Quick Fix Commands
```bash
cd backend
node resetPrescriptions.js
node testPrescriptionCreate.js
npm start
```

## ✅ Success Indicators
- No 500 error
- Prescription creates successfully
- Appears in list
- Backend console shows success logs

## 🔧 If Still Fails
1. Check backend console for detailed error
2. Verify MongoDB is running
3. Run: `node getPatientIds.js` to get valid patient ID
4. Make sure all medicine fields are filled
5. Try with just 1 medicine first
