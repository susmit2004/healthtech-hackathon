# Video Consultation Feature Guide

## 🎥 Where to Find Video Consultations

### For Doctors
1. Login at: http://localhost:3002
2. Use credentials: `doctor@test.com` / `doctor123`
3. After login, you'll see the sidebar with navigation
4. Click on **"Consultations"** (📹 icon) in the sidebar

### For Patients
1. Login at: http://localhost:3002
2. Use any patient credentials (e.g., `rajesh@test.com` / `patient123`)
3. After login, you'll see the sidebar with navigation
4. Click on **"Video Consultations"** (📹 icon) in the sidebar

## 📍 Navigation Path

### Doctor Dashboard → Consultations
```
Sidebar Menu:
├── Dashboard (📊)
├── Appointments (📅)
├── Consultations (💬) ← Click here for video calls
├── My Patients (👥)
├── Health Records (📋)
├── Prescriptions (💊)
├── My Schedule (📆)
└── Messages (💬)
```

### Patient Dashboard → Video Consultations
```
Sidebar Menu:
├── Dashboard (📊)
├── Book Consultation (📅)
├── My Appointments (🗓️)
├── Video Consultations (📹) ← Click here for video calls
├── Health Records (📋)
├── Prescriptions (💊)
└── Messages (💬)
```

## ✅ Current Status

### Today's Appointments (March 13, 2026)
There are **3 confirmed appointments** available for video consultations:

1. **Rajesh Kumar** with **Dr. Sharma**
   - Status: Confirmed
   - Ready for video call

2. **Mohan Lal** with **Dr. Sharma**
   - Status: Confirmed
   - Ready for video call

3. **Sunita Devi** with **Dr. Sharma**
   - Status: Confirmed
   - Ready for video call

## 🚀 How to Start a Video Consultation

### Step 1: Navigate to Consultations Page
- Click on "Consultations" (for doctors) or "Video Consultations" (for patients) in the sidebar

### Step 2: View Today's Appointments
- You'll see a list of confirmed appointments for today
- Each appointment shows:
  - Patient/Doctor name
  - Email address
  - Appointment time
  - "Start Consultation" button

### Step 3: Start the Video Call
- Click the **"Start Consultation"** button on any appointment
- The browser will ask for camera and microphone permissions
- Click "Allow" to grant permissions

### Step 4: Video Call Interface
Once connected, you'll see:
- **Main video area**: Shows the other person's video
- **Small video preview**: Shows your own video (bottom right)
- **Call duration timer**: Shows how long the call has been active
- **Control buttons**:
  - 🎤 Mute/Unmute microphone
  - 📹 Turn camera on/off
  - 📞 End Call (red button)

### Step 5: During the Call
- Use the mute button to turn your microphone on/off
- Use the video button to turn your camera on/off
- The call duration is tracked automatically
- Wait for the other person to join (you'll see "Waiting for patient/doctor to join...")

### Step 6: End the Call
- Click the red "End Call" button
- The call details will be saved to the database
- You'll return to the Consultations page

## 🔧 Technical Details

### Backend API Endpoints
All video consultation endpoints are available at `http://localhost:5000/api/video`:

1. **POST /api/video/generate-token**
   - Generates Agora RTC token for video call
   - Body: `{ appointmentId, userId, role }`

2. **POST /api/video/create-room**
   - Creates a new video call room
   - Body: `{ appointmentId }`
   - Returns: `{ roomId, token, appID, videoCallId }`

3. **POST /api/video/join-room**
   - Joins an existing video call room
   - Body: `{ appointmentId, userId }`

4. **POST /api/video/end-call**
   - Ends a video call and saves details
   - Body: `{ appointmentId, videoCallId, duration }`

5. **GET /api/video/call-history**
   - Gets call history for the logged-in user

6. **GET /api/video/call/:callId**
   - Gets details of a specific call

7. **POST /api/video/call/:callId/notes**
   - Adds notes to a completed call

### Agora Configuration
The video calls use Agora RTC SDK with the following credentials:
- **App ID**: `eaae6e08ea124bb09c901c105724b47b`
- **App Certificate**: `40b4049b33b64358be13f43f4cb6eae2`

### Fallback Mode
If Agora SDK is not available, the system automatically falls back to basic WebRTC using browser's native `getUserMedia` API.

## 🎯 Features

### Real-time Video & Audio
- HD video streaming
- Clear audio communication
- Low latency connection

### Call Controls
- Mute/unmute microphone
- Turn camera on/off
- End call button

### Call Tracking
- Automatic call duration tracking
- Call history saved to database
- Participant information recorded

### User Experience
- Waiting indicator when other person hasn't joined
- Visual feedback for muted/video off states
- Responsive design for different screen sizes

## 🐛 Troubleshooting

### "Consultations not visible in sidebar"
**Solution**: 
- Make sure you're logged in as a doctor or patient
- Check that you're using the updated code (Consultations link added to patient sidebar)
- Refresh the page after login

### "No consultations scheduled"
**Solution**:
- Only confirmed appointments for TODAY are shown
- Check the Appointments page to see all appointments
- Book a new appointment or confirm existing ones

### "Camera/Microphone not working"
**Solution**:
- Check browser permissions (click the lock icon in address bar)
- Allow camera and microphone access
- Make sure no other application is using the camera
- Try a different browser (Chrome recommended)

### "Waiting for patient/doctor to join..."
**Solution**:
- This is normal - the other person needs to join the call
- Both doctor and patient need to click "Start Consultation" on the same appointment
- Make sure both users are logged in

### "Failed to start video call"
**Solution**:
- Check that backend server is running on port 5000
- Verify Agora credentials in backend/.env
- Check browser console for error messages
- System will automatically try fallback mode

## 📊 Testing the Feature

### Test Scenario 1: Doctor Starts Call
1. Login as doctor: `doctor@test.com` / `doctor123`
2. Go to Consultations page
3. See 3 confirmed appointments
4. Click "Start Consultation" on first appointment
5. Allow camera/microphone permissions
6. Wait for patient to join

### Test Scenario 2: Patient Joins Call
1. Login as patient: `rajesh@test.com` / `patient123`
2. Go to Video Consultations page
3. See your confirmed appointment with Dr. Sharma
4. Click "Start Consultation"
5. Allow camera/microphone permissions
6. Video call should connect

### Test Scenario 3: Complete Consultation
1. Both doctor and patient in the call
2. Test mute/unmute buttons
3. Test camera on/off buttons
4. Check call duration timer
5. Doctor clicks "End Call"
6. Both users return to Consultations page
7. Call details saved to database

## 🔐 Security & Privacy

- All video calls require authentication
- JWT tokens validated for each API call
- Only participants can join their scheduled appointments
- Call history is private to participants
- Camera/microphone permissions controlled by browser

## 📱 Browser Compatibility

### Recommended Browsers
- ✅ Google Chrome (latest)
- ✅ Microsoft Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)

### Required Browser Features
- WebRTC support
- Camera and microphone access
- LocalStorage for token storage

## 🎓 User Roles & Access

### Doctor Access
- View all their confirmed appointments
- Start video consultations with patients
- See patient information during call
- Add consultation notes after call
- View call history

### Patient Access
- View their confirmed appointments
- Join video consultations with doctors
- See doctor information during call
- View their call history

### Admin Access
- View all video call records
- Monitor system usage
- Access call statistics

### Pharmacy Access
- No video consultation access (not applicable)

## 📈 Next Steps

### To Test Right Now
1. Open http://localhost:3002
2. Login as doctor: `doctor@test.com` / `doctor123`
3. Click "Consultations" in sidebar
4. Click "Start Consultation" on any appointment
5. Allow camera/microphone
6. See yourself in the video preview

### To Test Full Flow
1. Open two browser windows (or use incognito mode)
2. Window 1: Login as doctor
3. Window 2: Login as patient (rajesh@test.com / patient123)
4. Both: Navigate to Consultations/Video Consultations
5. Both: Click "Start Consultation" on the same appointment
6. Both: Allow camera/microphone
7. Video call should connect between both windows

## 📞 Support

If you encounter any issues:
1. Check that both servers are running (backend on 5000, frontend on 3002)
2. Verify MongoDB is connected
3. Check browser console for errors
4. Ensure camera/microphone permissions are granted
5. Try refreshing the page
6. Try a different browser

## ✨ Summary

The video consultation feature is **fully functional** and ready to use:
- ✅ Backend API endpoints working
- ✅ Frontend UI implemented
- ✅ Agora SDK integrated
- ✅ Fallback mode available
- ✅ Navigation links added for both doctors and patients
- ✅ 3 confirmed appointments available for testing today
- ✅ Call tracking and history enabled

**Ready to start video consultations!** 🎥
