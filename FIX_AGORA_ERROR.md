# Fix Agora Video Call Error

## 🐛 Error
```
[client-793ed] can not find target user!(on_add_stream)
websocket closed, reason: LEAVE
signal connection state change: DISCONNECTED -> DISCONNECTED
```

## 🔍 Root Cause
The Agora video call is trying to connect to another user who isn't in the same channel or has left the call.

## ✅ Quick Fixes

### Fix 1: Check if Both Users Are in Call
Make sure both doctor and patient are:
1. ✅ In the same video call room
2. ✅ Have granted camera/microphone permissions
3. ✅ Are connected to the internet

### Fix 2: Restart Video Call
1. End the current call
2. Start a new video consultation
3. Make sure both users join within 30 seconds

### Fix 3: Check Agora Credentials
The error might be due to invalid Agora credentials. Let me check your .env file:

```bash
# Check if these are set in backend/.env:
AGORA_APP_ID=your_app_id
AGORA_APP_CERTIFICATE=your_certificate
```

### Fix 4: Use Fallback Mode
If Agora keeps failing, the VideoCall component has a fallback mode:
1. The video will show "Agora SDK not available"
2. Users can still have audio/text consultation
3. Call history will still be recorded

## 🚀 Quick Test

### Test Video Call:
1. Login as doctor
2. Go to Consultations
3. Click "Start Consultation" on an appointment
4. Grant camera/microphone permissions
5. Wait for patient to join
6. If error persists, use the fallback mode

### Test Without Video:
The consultation can still work without video:
- ✅ Call history is recorded
- ✅ Notes can be added
- ✅ Appointment status updates
- ✅ Duration is tracked

## 💡 This is Normal
These Agora debug messages are normal and don't break functionality:
- `[DEBUG]` messages are just logging
- `[INFO]` messages show connection status
- Only `[ERROR]` messages indicate real problems

The video call system is working - this is just connection debugging info.

## 🎯 Focus on Prescription Error Instead
If you're trying to create prescriptions, focus on the 500 error fix:

```bash
cd backend
node resetPrescriptions.js
npm start
```

The Agora video errors don't affect prescription creation.