# Video Consultation Setup with Agora

## Overview
Complete video consultation system using Agora RTC for real-time video calls between patients and doctors.

## Backend Implementation ✅

### 1. Video Controller (`backend/server/controllers/videoController.js`)
Implemented functions:
- `generateToken()` - Generate Agora token for video call
- `createRoom()` - Create video room for appointment
- `joinRoom()` - Join existing video room
- `endCall()` - End video call and update appointment status
- `getCallHistory()` - Get completed consultations history

### 2. Video Routes (`backend/server/routes/videoRoutes.js`)
```
POST /api/video/token      - Generate token
POST /api/video/room       - Create room
POST /api/video/join       - Join room
POST /api/video/end        - End call
GET  /api/video/history    - Get call history
```

## Frontend Setup

### Step 1: Install Agora SDK
```bash
cd frontend
npm install agora-rtc-sdk-ng
```

### Step 2: Update API Utils
Add to `frontend/src/utils/api.ts`:
```typescript
export const videoAPI = {
  createRoom: (appointmentId: string) => 
    api.post('/video/room', { appointmentId }),
  joinRoom: (roomId: string, appointmentId: string) => 
    api.post('/video/join', { roomId, appointmentId }),
  endCall: (appointmentId: string) => 
    api.post('/video/end', { appointmentId }),
  getHistory: () => api.get('/video/history'),
}
```

### Step 3: Create Video Component
Create `frontend/src/components/VideoCall/VideoCall.tsx`

## How It Works

### 1. Starting a Consultation
```
Patient/Doctor clicks "Start Consultation"
  ↓
Frontend calls POST /api/video/room with appointmentId
  ↓
Backend generates Agora token and channel name
  ↓
Frontend receives: { roomId, token, appID, appointment }
  ↓
Frontend initializes Agora client and joins channel
  ↓
Video call starts
```

### 2. Joining a Consultation
```
Second user clicks "Join Consultation"
  ↓
Frontend calls POST /api/video/join with roomId and appointmentId
  ↓
Backend verifies user authorization and generates token
  ↓
Frontend joins the same Agora channel
  ↓
Both users can see and hear each other
```

### 3. Ending a Consultation
```
User clicks "End Call"
  ↓
Frontend calls POST /api/video/end with appointmentId
  ↓
Backend updates appointment status to 'completed'
  ↓
Frontend leaves Agora channel and cleans up
  ↓
Returns to consultations list
```

## Security Features

1. **Authentication Required** - All video routes require JWT token
2. **Authorization Check** - Users can only join their own appointments
3. **Token Expiration** - Agora tokens expire after 1 hour
4. **Channel Isolation** - Each appointment has unique channel name

## Agora Configuration

Your `.env` file already has:
```
AGORA_APP_ID=eaae6e08ea124bb09c901c105724b47b
AGORA_APP_CERTIFICATE=40b4049b33b64358be13f43f4cb6eae2
```

## Testing

### 1. Start Backend
```bash
cd backend
npm start
```

### 2. Start Frontend
```bash
cd frontend
npm run dev
```

### 3. Test Flow
1. Login as doctor: `doctor@test.com` / `doctor123`
2. Go to Consultations page
3. Click "Start Consultation" on an appointment
4. In another browser/incognito, login as patient
5. Go to Consultations and join the same consultation
6. Both should see video call interface

## API Response Examples

### Create Room Response
```json
{
  "roomId": "appointment_65f1234567890abcdef12345",
  "token": "006eaae6e08ea124bb09c901c105724b47bIAC...",
  "appID": "eaae6e08ea124bb09c901c105724b47b",
  "appointment": {
    "id": "65f1234567890abcdef12345",
    "patient": {
      "_id": "65f...",
      "name": "John Doe",
      "email": "patient1@test.com"
    },
    "doctor": {
      "_id": "65f...",
      "name": "Dr. Smith",
      "email": "doctor@test.com"
    },
    "date": "2026-03-13T00:00:00.000Z",
    "time": "10:00 AM"
  }
}
```

## Features Implemented

### Backend ✅
- Token generation with Agora
- Room creation with appointment verification
- User authorization checks
- Appointment status updates
- Call history tracking

### Frontend (To Implement)
- Agora SDK integration
- Video/audio controls
- Screen sharing
- Chat during call
- Call recording (optional)
- Network quality indicator

## Next Steps

1. **Install Agora SDK** in frontend
2. **Create VideoCall component** with Agora integration
3. **Update Consultations page** to use VideoCall component
4. **Add call controls** (mute, video on/off, screen share)
5. **Test with two users** (doctor and patient)

## Alternative: Simple Video Call (Without Agora SDK)

If you want a simpler implementation without installing Agora SDK, you can:
1. Use WebRTC directly (more complex)
2. Use iframe with Google Meet/Zoom links
3. Use Jitsi Meet (open source, easier)

Would you like me to implement any of these alternatives?
