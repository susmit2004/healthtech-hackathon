# Install Video Consultation Feature

## ✅ Backend Complete
The backend is already implemented and running with Agora integration.

## 📦 Frontend Installation Required

### Step 1: Install Agora SDK
```bash
cd frontend
npm install agora-rtc-sdk-ng
```

### Step 2: Restart Frontend
After installation, restart the frontend server:
```bash
# Stop current frontend (Ctrl+C)
npm run dev
```

## 🎯 How to Test

### 1. Install Agora SDK (Required)
Run the command above to install the Agora RTC SDK.

### 2. Start Both Servers
- Backend: Already running on port 5000
- Frontend: Restart after installing Agora SDK

### 3. Test Video Call
1. **Login as Doctor:**
   - Email: `doctor@test.com`
   - Password: `doctor123`
   - Go to "Consultations" page
   - Click "Start Consultation" on an appointment

2. **Login as Patient (in another browser/incognito):**
   - Email: `patient1@test.com`
   - Password: `patient123`
   - Go to "Consultations" page
   - Join the same consultation

3. **Video Call Features:**
   - Real-time video and audio
   - Mute/unmute microphone
   - Turn video on/off
   - See call duration
   - End call button

## 🔧 What Was Implemented

### Backend (`backend/server/controllers/videoController.js`)
✅ `generateToken()` - Generate Agora token
✅ `createRoom()` - Create video room for appointment
✅ `joinRoom()` - Join existing room
✅ `endCall()` - End call and update appointment
✅ `getCallHistory()` - Get call history

### Backend Routes (`backend/server/routes/videoRoutes.js`)
✅ POST `/api/video/token` - Generate token
✅ POST `/api/video/room` - Create room
✅ POST `/api/video/join` - Join room
✅ POST `/api/video/end` - End call
✅ GET `/api/video/history` - Get history

### Frontend Components
✅ `VideoCall.tsx` - Complete video call component with Agora
✅ `VideoCall.css` - Styling for video interface
✅ Updated `Consultations.tsx` - Integration with VideoCall component

## 🔐 Security Features

1. **JWT Authentication** - All video routes require authentication
2. **Appointment Verification** - Users can only join their own appointments
3. **Token Expiration** - Agora tokens expire after 1 hour
4. **Unique Channels** - Each appointment has unique channel name

## 📱 Features

### Video Controls
- 🎤 Mute/Unmute microphone
- 📹 Turn video on/off
- 📞 End call
- 🕐 Call duration timer

### Video Layout
- Main video (remote user)
- Picture-in-picture (local user)
- Waiting indicator when other user hasn't joined
- Camera off overlay

### Appointment Integration
- Automatically creates room from appointment
- Updates appointment status to completed when call ends
- Shows patient/doctor information during call

## 🚀 Quick Start Command

```bash
# Install Agora SDK
cd frontend && npm install agora-rtc-sdk-ng

# Restart frontend
npm run dev
```

## ⚠️ Important Notes

1. **Camera/Microphone Permissions**: Browser will ask for permissions
2. **HTTPS Required for Production**: Agora requires HTTPS in production
3. **Firewall**: Ensure ports are not blocked for WebRTC
4. **Browser Compatibility**: Works best on Chrome, Firefox, Safari

## 🔍 Troubleshooting

### "Cannot find module 'agora-rtc-sdk-ng'"
**Solution**: Run `npm install agora-rtc-sdk-ng` in frontend folder

### Camera/Microphone not working
**Solution**: 
- Check browser permissions
- Ensure no other app is using camera/microphone
- Try different browser

### Video not showing
**Solution**:
- Check console for errors
- Verify Agora credentials in `.env`
- Ensure both users have joined the call

### Connection issues
**Solution**:
- Check internet connection
- Verify firewall settings
- Try disabling VPN

## 📊 API Response Examples

### Create Room
```json
{
  "roomId": "appointment_65f1234567890abcdef12345",
  "token": "006eaae6e08ea124bb09c901c105724b47b...",
  "appID": "eaae6e08ea124bb09c901c105724b47b",
  "appointment": {
    "id": "65f1234567890abcdef12345",
    "patient": { "name": "John Doe" },
    "doctor": { "name": "Dr. Smith" }
  }
}
```

## 🎉 Status

- ✅ Backend Implementation Complete
- ✅ Frontend Component Created
- ⏳ Agora SDK Installation Required
- ⏳ Testing Required

## Next Steps

1. Run: `cd frontend && npm install agora-rtc-sdk-ng`
2. Restart frontend server
3. Test video call with doctor and patient accounts
4. Enjoy real-time video consultations!
