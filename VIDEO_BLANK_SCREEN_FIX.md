# 🎥 Video Blank Screen - Troubleshooting Guide

## 🐛 Problem: Video is Blank/Not Visible

If you're seeing a blank screen instead of your video in the consultation, follow these steps:

---

## 🧪 Step 1: Test Camera Standalone

First, verify your camera works outside the app:

### Test Page 1: Simple Video Test
```
http://localhost:5000/simple-video-test.html
```

1. Click "Start Video"
2. Allow camera/microphone when prompted
3. You should see yourself immediately

**If this works**: Your camera is fine, issue is in the app
**If this doesn't work**: Camera/permission issue

### Test Page 2: Full Camera Test
```
http://localhost:5000/test-camera.html
```

More detailed testing with device detection

---

## 🔍 Step 2: Check Browser Console

Open browser console (F12) and look for these messages:

### ✅ Success Messages (What You Want to See):
```
🎥 Initializing video call...
📹 Requesting camera and microphone access...
📹 Video devices found: true
🎤 Audio devices found: true
✅ Video room created
✅ Media stream obtained: ["video: ...", "audio: ..."]
📹 Creating video element...
✅ Video metadata loaded: 1280 x 720
✅ Video started playing
✅ Local video element created and playing
   Video dimensions: 1280 x 720
✅ Fallback video initialized successfully
```

### ❌ Error Messages (Problems):

**"Permission denied"**
```
❌ Error: NotAllowedError - Permission denied
```
**Solution**: Allow camera/microphone in browser settings

**"Device not found"**
```
❌ Error: NotFoundError - No camera found
```
**Solution**: Connect a camera or check device manager

**"Device in use"**
```
❌ Error: NotReadableError - Device already in use
```
**Solution**: Close other apps using camera (Zoom, Teams, etc.)

**"Video dimensions: 0 x 0"**
```
✅ Video metadata loaded: 0 x 0
```
**Solution**: Camera not providing video, check camera settings

---

## 🔧 Step 3: Check Browser Permissions

### Chrome/Edge:
1. Click lock icon 🔒 in address bar
2. Look for "Camera" and "Microphone"
3. Should say "Allow"
4. If "Block", change to "Allow" and refresh

### Firefox:
1. Click lock icon 🔒
2. Click "Connection secure"
3. Click "More information"
4. Go to "Permissions" tab
5. Check Camera and Microphone are allowed

### Safari:
1. Safari menu → Settings
2. Websites tab
3. Camera and Microphone
4. Find localhost, set to "Allow"

---

## 🎯 Step 4: Common Fixes

### Fix 1: Refresh the Page
Sometimes the simplest solution works:
1. Press Ctrl+R (or Cmd+R on Mac)
2. Try starting consultation again

### Fix 2: Clear Browser Cache
1. Press Ctrl+Shift+Delete
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh page

### Fix 3: Try Different Browser
Test in this order:
1. Chrome (best support)
2. Edge (Chromium-based)
3. Firefox
4. Safari (if on Mac)

### Fix 4: Check Camera in System Settings

**Windows:**
1. Settings → Privacy → Camera
2. Make sure "Allow apps to access your camera" is ON
3. Make sure browser is allowed

**Mac:**
1. System Preferences → Security & Privacy
2. Privacy tab → Camera
3. Check browser is in list and checked

**Linux:**
1. Check camera with: `ls /dev/video*`
2. Test with: `cheese` or `ffplay /dev/video0`

### Fix 5: Close Other Apps
Close these if running:
- Zoom
- Microsoft Teams
- Skype
- Discord
- OBS Studio
- Any other video app

### Fix 6: Restart Browser
1. Close ALL browser windows
2. Wait 5 seconds
3. Open browser again
4. Try consultation

---

## 📊 Step 5: Diagnostic Checklist

Run through this checklist:

- [ ] Camera is connected (if external)
- [ ] Camera light turns on when starting consultation
- [ ] Browser permissions show "Allow" for camera
- [ ] No other apps are using camera
- [ ] Simple video test works (http://localhost:5000/simple-video-test.html)
- [ ] Console shows "✅ Video started playing"
- [ ] Console shows video dimensions (not 0x0)
- [ ] Video container has size (not 0x0)
- [ ] No red error messages in console

---

## 🔬 Step 6: Advanced Debugging

### Check Video Element in Console:

Open console (F12) and run:
```javascript
// Check if video element exists
document.querySelector('.video-local video')

// Check video dimensions
const video = document.querySelector('.video-local video')
console.log('Video dimensions:', video.videoWidth, 'x', video.videoHeight)
console.log('Video ready state:', video.readyState)
console.log('Video paused:', video.paused)
console.log('Video muted:', video.muted)
console.log('Video srcObject:', video.srcObject)
```

### Expected Output:
```
Video dimensions: 1280 x 720
Video ready state: 4
Video paused: false
Video muted: true
Video srcObject: MediaStream {...}
```

### Check Stream Tracks:
```javascript
const video = document.querySelector('.video-local video')
const stream = video.srcObject
if (stream) {
  stream.getTracks().forEach(track => {
    console.log(track.kind, ':', track.label)
    console.log('  enabled:', track.enabled)
    console.log('  muted:', track.muted)
    console.log('  readyState:', track.readyState)
  })
}
```

---

## 🎬 Step 7: What Should Happen

### When Starting Consultation:

1. **Immediate**:
   - "Initializing video call..." overlay appears
   - Browser asks for camera/microphone permissions

2. **After Allowing (2-3 seconds)**:
   - Console shows "✅ Media stream obtained"
   - Console shows "✅ Video started playing"
   - Your video appears in small window (bottom right)
   - You should see yourself (mirrored)

3. **If Video Doesn't Appear**:
   - Check console for errors
   - Look for red ❌ messages
   - Follow error-specific solutions above

---

## 🆘 Still Not Working?

### Try This Sequence:

1. **Test standalone first**:
   ```
   http://localhost:5000/simple-video-test.html
   ```
   If this doesn't work, it's a camera/permission issue, not the app

2. **Check console logs**:
   - Press F12
   - Go to Console tab
   - Look for ❌ error messages
   - Copy error message for debugging

3. **Try fallback mode**:
   - The app automatically tries fallback if Agora fails
   - Look for "Using fallback mode" in console
   - Should still work with basic WebRTC

4. **Test in incognito/private mode**:
   - Opens fresh browser with no extensions
   - Rules out extension conflicts
   - Still need to allow camera permissions

5. **Check network**:
   - Make sure backend is running (http://localhost:5000)
   - Make sure frontend is running (http://localhost:3002)
   - Check console for 404 or network errors

---

## 📱 Mobile Devices

### iOS (Safari):
- Camera permissions are per-site
- Must use HTTPS in production (localhost is OK for testing)
- May need to tap video area to start

### Android (Chrome):
- Similar to desktop Chrome
- Check app permissions in Android settings
- May need to enable camera in Chrome flags

---

## ✅ Success Indicators

You know it's working when you see:

1. **In Console**:
   ```
   ✅ Media stream obtained
   ✅ Video metadata loaded: 1280 x 720
   ✅ Video started playing
   ✅ Local video element created and playing
   ```

2. **On Screen**:
   - Your face visible in bottom-right corner
   - Video is mirrored (like a mirror)
   - Video is smooth, not frozen
   - Camera light is on

3. **In Browser**:
   - Camera icon in address bar (shows camera is active)
   - No permission prompts
   - No error messages

---

## 🎯 Quick Fixes Summary

| Problem | Quick Fix |
|---------|-----------|
| Blank screen | Refresh page (Ctrl+R) |
| Permission denied | Allow in browser settings |
| Camera not found | Check camera connection |
| Device in use | Close other video apps |
| Black screen | Check camera privacy settings |
| Frozen video | Restart browser |
| No camera icon | Permissions not granted |

---

## 📞 Test Sequence

Follow this exact sequence:

1. ✅ Test: http://localhost:5000/simple-video-test.html
2. ✅ Allow camera/microphone
3. ✅ See yourself in video
4. ✅ Open console (F12)
5. ✅ Go to app: http://localhost:3002
6. ✅ Login as doctor
7. ✅ Click Consultations
8. ✅ Click Start Consultation
9. ✅ Allow permissions again
10. ✅ Check console for ✅ messages
11. ✅ See yourself in bottom-right corner

If any step fails, that's where the problem is!

---

## 🔧 Code Changes Made

The VideoCall component was updated to:

1. Add explicit `.play()` call on video element
2. Add detailed console logging
3. Add video event listeners (onloadedmetadata, onplay, onerror)
4. Log stream details and video dimensions
5. Set black background on video container
6. Add display: block to video element CSS

These changes ensure the video displays correctly and provide better debugging information.

---

**Test it now**: http://localhost:5000/simple-video-test.html

If the simple test works but the app doesn't, check the console logs in the app for specific errors!
