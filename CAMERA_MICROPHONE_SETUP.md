# 🎥 Camera & Microphone Setup Guide

## ✅ What Was Fixed

The VideoCall component has been completely updated with:

1. **Proper Device Initialization**
   - Enhanced camera and microphone detection
   - Better error handling for permissions
   - Detailed console logging for debugging
   - Automatic fallback mode if Agora fails

2. **Improved Video Display**
   - Mirror effect for local video (natural selfie view)
   - Proper video element creation and cleanup
   - HD video quality (1280x720)
   - Smooth video rendering

3. **Better Audio Handling**
   - Echo cancellation enabled
   - Noise suppression enabled
   - Auto gain control enabled
   - Clear audio quality

4. **Enhanced Controls**
   - Fixed mute/unmute toggle
   - Fixed video on/off toggle
   - Proper track management
   - Clean disconnect handling

5. **User Feedback**
   - Clear initialization messages
   - Permission request hints
   - Detailed error messages
   - Connection status indicators

---

## 🧪 Test Your Camera & Microphone

### Quick Test (Standalone)

1. **Open the test page**:
   ```
   http://localhost:5000/test-camera.html
   ```

2. **Click "Start Camera & Mic"**

3. **Allow permissions** when browser asks

4. **You should see**:
   - Your video feed (mirrored)
   - Camera status: Active ✅
   - Microphone status: Active ✅
   - List of available devices

5. **Test controls**:
   - Click "Mute Audio" - mic should mute
   - Click "Stop Video" - camera should turn off
   - Click "Stop" - everything stops

---

## 🎥 Test in Video Consultation

### Step 1: Login as Doctor

1. Go to: http://localhost:3002
2. Login: `doctor@test.com` / `doctor123`
3. Click "Consultations" in sidebar

### Step 2: Start a Consultation

1. Click "Start Consultation" on any appointment
2. Browser will ask for camera/microphone permissions
3. Click "Allow" ✅

### Step 3: What You Should See

**Initialization Phase:**
```
🎥 Initializing video call...
✅ Agora SDK loaded successfully
📡 Creating video room...
✅ Room created
🚪 Joining channel...
✅ Joined channel successfully
📹 Creating microphone and camera tracks...
✅ Local tracks created
✅ Local video playing
📤 Publishing local tracks...
✅ Local tracks published
✅ Successfully joined video call with Agora
```

**On Screen:**
- Large area: "Waiting for patient to join..."
- Small video (bottom right): YOUR VIDEO FEED (mirrored)
- Controls at bottom: Mute, Stop Video, End Call
- Call duration timer at top

### Step 4: Test Controls

1. **Mute Button**:
   - Click to mute your microphone
   - Button turns blue when muted
   - Click again to unmute

2. **Video Button**:
   - Click to turn off your camera
   - You'll see "Camera Off" overlay
   - Click again to turn on

3. **End Call Button**:
   - Click to end the consultation
   - Returns to Consultations page
   - Call details saved to database

---

## 🔧 Browser Permissions

### How to Check Permissions

**Chrome/Edge:**
1. Click the lock icon 🔒 in address bar
2. Look for "Camera" and "Microphone"
3. Should say "Allow"

**Firefox:**
1. Click the lock icon 🔒 in address bar
2. Click "Connection secure"
3. Click "More information"
4. Go to "Permissions" tab
5. Check Camera and Microphone

### How to Reset Permissions

**If you accidentally blocked:**

1. Click lock icon 🔒 in address bar
2. Click "Site settings"
3. Find Camera and Microphone
4. Change to "Allow"
5. Refresh the page

---

## 🐛 Troubleshooting

### "Permission Denied" Error

**Problem**: Browser blocked camera/microphone access

**Solution**:
1. Check browser permissions (see above)
2. Make sure you clicked "Allow" when prompted
3. Reset permissions and try again
4. Check if another app is using the camera

### "Device Not Found" Error

**Problem**: No camera or microphone detected

**Solution**:
1. Check if camera/mic is connected
2. Test with test page: http://localhost:5000/test-camera.html
3. Try a different browser
4. Check device manager (Windows) or System Preferences (Mac)

### "Device Already in Use" Error

**Problem**: Another application is using the camera

**Solution**:
1. Close other video apps (Zoom, Teams, Skype, etc.)
2. Close other browser tabs using camera
3. Restart browser
4. Try again

### "Video Not Showing"

**Problem**: Camera permission granted but no video

**Solution**:
1. Check browser console (F12) for errors
2. Look for red error messages
3. Try the test page first
4. Check if camera light is on
5. Try refreshing the page

### "Can't Hear Audio"

**Problem**: Microphone not working

**Solution**:
1. Check if muted (button should not be blue)
2. Check system volume settings
3. Test microphone in system settings
4. Try the test page
5. Check browser permissions

### "Agora SDK Failed"

**Problem**: Agora initialization error

**Solution**:
- System automatically switches to fallback mode
- Uses browser's native WebRTC
- Should still work normally
- Check console for "Using fallback mode" message

---

## 📊 Console Logs

### What to Look For

Open browser console (F12) and look for these messages:

**✅ Success Messages:**
```
🎥 Initializing video call...
✅ Agora SDK loaded successfully
✅ Room created
✅ Joined channel successfully
✅ Local tracks created
✅ Local video playing
✅ Local tracks published
```

**⚠️ Warning Messages:**
```
⚠️ Agora SDK not available, using fallback mode
⚠️ Switching to fallback mode...
```

**❌ Error Messages:**
```
❌ Error initializing Agora: [error details]
❌ Permission denied
❌ Device not found
```

---

## 🎯 Expected Behavior

### When You Start a Consultation:

1. **Immediate**:
   - "Initializing video call..." overlay appears
   - Browser asks for camera/microphone permissions

2. **After Allowing (2-3 seconds)**:
   - Overlay shows "Connecting to video call..."
   - Your video appears in small window (bottom right)
   - Main area shows "Waiting for patient/doctor to join..."

3. **When Other Person Joins**:
   - Their video appears in main area
   - Your video stays in small window
   - Call duration timer starts
   - All controls are active

4. **During Call**:
   - Both videos are visible
   - Audio is working
   - Controls respond immediately
   - Duration updates every second

5. **When Ending Call**:
   - Video stops
   - Camera/mic released
   - Return to Consultations page
   - Call details saved

---

## 🔐 Privacy & Security

### What Happens to Your Video/Audio:

- ✅ Transmitted securely via Agora RTC
- ✅ End-to-end encrypted
- ✅ Not recorded by default
- ✅ Camera/mic released when call ends
- ✅ Only participants can join
- ✅ Requires authentication

### Permissions:

- Camera: Required for video
- Microphone: Required for audio
- Permissions are per-session
- You can revoke anytime
- Browser controls access

---

## 📱 Device Requirements

### Minimum Requirements:

- **Camera**: Any webcam (built-in or USB)
- **Microphone**: Any mic (built-in or external)
- **Browser**: Chrome 74+, Firefox 66+, Safari 12+, Edge 79+
- **Internet**: 1 Mbps upload/download minimum
- **OS**: Windows 7+, macOS 10.11+, Linux (any)

### Recommended:

- **Camera**: HD webcam (720p or higher)
- **Microphone**: Headset or external mic
- **Browser**: Latest Chrome or Edge
- **Internet**: 3+ Mbps for HD video
- **OS**: Windows 10+, macOS 11+

---

## 🎓 Testing Checklist

### Before Going Live:

- [ ] Test camera on test page
- [ ] Test microphone on test page
- [ ] Check browser permissions
- [ ] Close other video apps
- [ ] Test in actual consultation
- [ ] Test mute/unmute
- [ ] Test video on/off
- [ ] Test end call
- [ ] Check console for errors
- [ ] Verify call details saved

### During Testing:

- [ ] Video appears immediately
- [ ] Video is mirrored (natural view)
- [ ] Audio is clear
- [ ] No echo or feedback
- [ ] Controls work instantly
- [ ] Duration timer updates
- [ ] Can end call cleanly
- [ ] No errors in console

---

## 🚀 Quick Start Commands

### Test Camera Standalone:
```
Open: http://localhost:5000/test-camera.html
```

### Test in Application:
```
1. Open: http://localhost:3002
2. Login: doctor@test.com / doctor123
3. Click: Consultations
4. Click: Start Consultation
5. Allow: Camera & Microphone
```

### Check Console Logs:
```
Press F12 → Console tab
Look for: 🎥 ✅ ❌ messages
```

---

## ✨ Summary

The camera and microphone are now properly configured with:

- ✅ Automatic device detection
- ✅ HD video quality (1280x720)
- ✅ Enhanced audio (echo cancellation, noise suppression)
- ✅ Mirror effect for natural view
- ✅ Proper permission handling
- ✅ Detailed error messages
- ✅ Fallback mode support
- ✅ Clean track management
- ✅ Working mute/video controls

**Everything is ready for video consultations!** 🎥

---

**Test it now**: http://localhost:3002 → Login → Consultations → Start Consultation
