# Complete Setup & Testing Guide

## 🎯 Fix All Issues in 5 Steps

---

## Step 1: Clean Old Data

```bash
cd backend
node cleanPrescriptions.js
```

**Expected Output:**
```
MongoDB Connected
Deleted X old prescriptions
✅ Database cleaned successfully!
```

---

## Step 2: Seed Pharmacy Data

```bash
node seedPharmacyData.js
```

**Expected Output:**
```
✅ Created 3 pharmacies
✅ Created 60 medicines across all pharmacies
📊 Summary:
   Pharmacies: 3
   Medicines: 60
🏥 Pharmacies Created:
   - MedPlus Pharmacy
   - HealthCare Pharmacy
   - City Pharmacy
```

---

## Step 3: Get Patient IDs

```bash
node getPatientIds.js
```

**Expected Output:**
```
📋 PATIENT IDs FOR PRESCRIPTION CREATION:

1. Rajesh Kumar
   Email: rajesh@test.com
   ID: 507f1f77bcf86cd799439011
   ✂️  Copy this: 507f1f77bcf86cd799439011

2. Priya Sharma
   Email: priya@test.com
   ID: 507f1f77bcf86cd799439012
   ✂️  Copy this: 507f1f77bcf86cd799439012
```

**Copy one of these IDs** - You'll need it for Step 5!

---

## Step 4: Start Servers

### Terminal 1 - Backend:
```bash
cd backend
npm start
```

Wait for:
```
Server running on port 5000
MongoDB Connected
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

Wait for:
```
Local: http://localhost:3002/
```

---

## Step 5: Create Prescription

### A. Login as Doctor
1. Open: `http://localhost:3002`
2. Click **"Doctor"**
3. Email: `doctor@test.com`
4. Password: `doctor123`
5. Click **"Login"**

### B. Navigate to Prescriptions
1. Click **"Prescriptions"** in sidebar

### C. Click "+ New Prescription"

### D. Fill the Form

**Patient ID:**
```
Paste the ID you copied from Step 3
Example: 507f1f77bcf86cd799439011
```

**Diagnosis:**
```
Common Cold with Fever
```

**Medicine 1:**
- Name: `Paracetamol`
- Dosage: `500mg`
- Frequency: `3 times daily`
- Duration: `5 days`

**Click "+ Add Medicine" for Medicine 2:**
- Name: `Amoxicillin`
- Dosage: `250mg`
- Frequency: `2 times daily`
- Duration: `7 days`

**Notes:**
```
Take after meals. Drink plenty of water. Rest well.
```

### E. Submit
1. Click **"Create Prescription"**
2. ✅ Form closes
3. ✅ Prescription appears in list

---

## Step 6: Verify Everything Works

### A. Check Patient Dashboard
1. Logout (click red logout button)
2. Login as patient: `rajesh@test.com` / `patient123`
3. Go to Dashboard
4. ✅ See prescription in "Recent Prescriptions"
5. ✅ See count in "Active Prescriptions" stat

### B. Check Pharmacy Dashboard
1. Logout
2. Register new pharmacy account:
   - Click "Pharmacy" role
   - Click "Register"
   - Fill form and register
3. Go to Dashboard
4. ✅ See "Medicines in Stock: 60"
5. ✅ See "Low Stock Items: ~15-20"
6. ✅ See prescriptions in "Recent Prescriptions"
7. ✅ Click "✓ Fulfill" button
8. ✅ Status changes to "Fulfilled"

---

## ✅ Success Checklist

After completing all steps:
- [ ] Backend running without errors
- [ ] Frontend running without errors
- [ ] Pharmacy data seeded (60 medicines)
- [ ] Patient IDs obtained
- [ ] Prescription created successfully
- [ ] Patient can view prescription
- [ ] Pharmacy can see and fulfill prescription
- [ ] No console errors

---

## 🎯 Quick Commands Summary

```bash
# Run these in order:
cd backend
node cleanPrescriptions.js
node seedPharmacyData.js
node getPatientIds.js
npm start

# In another terminal:
cd frontend
npm run dev
```

---

## 📊 Expected Results

### Pharmacy Dashboard:
- Pending Prescriptions: (based on created prescriptions)
- Fulfilled Today: 0 (initially)
- Medicines in Stock: **60**
- Low Stock Items: **~15-20**

### Patient Dashboard:
- Active Prescriptions: (based on prescriptions for that patient)
- Recent Prescriptions: Shows last 3

### Prescriptions Page:
- Doctor can create prescriptions
- Patient can view prescriptions
- All details display correctly

---

## 🐛 Still Having Issues?

### Prescription Creation Fails:
1. Check backend console for detailed error
2. Check browser console (F12)
3. Verify patient ID is correct (24 characters)
4. Make sure all medicine fields are filled
5. Try with just 1 medicine first

### Pharmacy Dashboard Shows 0:
1. Make sure you ran `node seedPharmacyData.js`
2. Check MongoDB has data:
   ```bash
   mongosh
   use telemedicine
   db.medicines.countDocuments()
   # Should show 60
   ```
3. Restart backend server
4. Clear browser cache and refresh

---

## 📞 Need Help?

Check these files:
- `HOW_TO_CREATE_PRESCRIPTION.md` - Detailed step-by-step
- `PRESCRIPTION_QUICK_GUIDE.md` - Quick reference
- `FINAL_FIX_GUIDE.md` - Technical fixes
- `COMPLETE_PRESCRIPTION_GUIDE.md` - Complete documentation

---

**Everything is ready! Follow the steps above and it will work!** 🎉
