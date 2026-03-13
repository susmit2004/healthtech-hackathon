# Quick Start - Prescriptions & Messages

## 🚀 Start in 3 Steps

### Step 1: Start Backend
```bash
cd backend
npm start
```
✅ Wait for: "Server running on port 5000" and "MongoDB Connected"

### Step 2: Start Frontend
```bash
cd frontend
npm run dev
```
✅ Wait for: "Local: http://localhost:3002/"

### Step 3: Test Features
Open browser: http://localhost:3002

---

## 🧪 Quick Test - Prescriptions

### As Doctor (30 seconds):
1. Login: doctor@test.com / doctor123
2. Click "Prescriptions"
3. Click "+ New Prescription"
4. Fill form:
   - Patient ID: (get from Patients page)
   - Diagnosis: "Common Cold"
   - Medicine: "Paracetamol", "500mg", "3x daily", "5 days"
   - Notes: "Take after meals"
5. Click "Create Prescription"
6. ✅ See prescription in list

### As Patient (15 seconds):
1. Logout → Login: rajesh@test.com / patient123
2. Click "Prescriptions"
3. ✅ See prescription from doctor

---

## 💬 Quick Test - Messages

### As Doctor (30 seconds):
1. Login: doctor@test.com / doctor123
2. Click "Messages"
3. Click ✏️ button
4. Search: "rajesh"
5. Click on patient
6. Type: "Hello, how are you?"
7. Press Enter
8. ✅ Message sent (blue bubble on right)

### As Patient (30 seconds):
1. Logout → Login: rajesh@test.com / patient123
2. Click "Messages"
3. ✅ See conversation with doctor (unread badge)
4. Click conversation
5. ✅ See doctor's message (dark bubble on left)
6. Type: "I'm feeling better, thank you!"
7. Press Enter
8. ✅ Message sent (blue bubble on right)

---

## ✅ What You Should See

### Prescriptions:
- ✅ Doctor has "+ New Prescription" button
- ✅ Patient does NOT have create button
- ✅ Form has dynamic medicine list
- ✅ Prescriptions show with status badges
- ✅ All medicine details display correctly

### Messages:
- ✅ Conversations list on left
- ✅ Messages area on right
- ✅ Sent messages: blue, right side
- ✅ Received messages: dark, left side
- ✅ Unread badges show counts
- ✅ New messages appear within 3 seconds

---

## 🐛 Quick Fixes

### Backend won't start:
```bash
# Check if MongoDB is running
# Check if port 5000 is free
# Run: npm install
```

### Frontend won't start:
```bash
# Check if port 3002 is free
# Run: npm install
# Clear cache: rm -rf node_modules package-lock.json && npm install
```

### Can't login:
```bash
# Verify MongoDB has test data
# Run: node backend/testData.js
# Check browser console for errors
```

### Prescriptions not loading:
```bash
# Check backend console for errors
# Verify token in localStorage (F12 → Application → Local Storage)
# Check network tab (F12 → Network)
```

### Messages not sending:
```bash
# Check backend is running
# Check browser console (F12)
# Verify authentication token
# Check network tab for API calls
```

---

## 📋 Test Accounts

**Doctor:**
- Email: doctor@test.com
- Password: doctor123

**Patients:**
- Email: rajesh@test.com
- Password: patient123

**Admin:**
- Email: admin@test.com
- Password: admin123

---

## 🎯 Success Checklist

After testing, you should have:
- [ ] Created at least 1 prescription as doctor
- [ ] Viewed prescription as patient
- [ ] Sent messages between doctor and patient
- [ ] Seen real-time message updates
- [ ] Verified unread badges work
- [ ] Checked status badges on prescriptions
- [ ] Tested user search in messages
- [ ] Verified no console errors

---

## 📚 More Information

- **Full Documentation**: PRESCRIPTIONS_MESSAGES_COMPLETE.md
- **Detailed Testing**: TEST_PRESCRIPTIONS_MESSAGES.md
- **Visual Guide**: FEATURES_OVERVIEW.md
- **Implementation Details**: IMPLEMENTATION_SUMMARY.md

---

## 🎉 That's It!

Both Prescriptions and Messages are fully functional and ready to use!

**Total Setup Time**: ~2 minutes
**Total Test Time**: ~3 minutes
**Total**: ~5 minutes to see everything working! 🚀

---

## 💡 Pro Tips

1. **Keep both terminals open** - Backend in one, Frontend in another
2. **Use browser dev tools** (F12) to see API calls and debug
3. **Test with multiple users** - Open incognito window for second user
4. **Watch real-time updates** - Send message from one user, see it appear in other window
5. **Check MongoDB** - Use MongoDB Compass to see data being created

---

## 🔥 Advanced Testing

### Test Real-Time Messages:
1. Open two browser windows side by side
2. Login as doctor in window 1
3. Login as patient in window 2 (incognito)
4. Open Messages in both
5. Send message from doctor
6. Watch it appear in patient window within 3 seconds!

### Test Multiple Prescriptions:
1. Login as doctor
2. Create 3-4 prescriptions for different patients
3. Add different medicines to each
4. Logout and login as each patient
5. Verify each patient sees only their prescriptions

---

**Ready? Let's go!** 🚀

Run the commands above and start testing!
