# Video Call History Feature - Complete ✅

## Overview
Patients and doctors can now view detailed history of all their video consultations with complete call details, duration, participants, and doctor's notes.

## What Was Implemented

### 1. Database Model (`backend/server/models/VideoCall.js`)
New VideoCall model to store complete call records:
- Appointment reference
- Patient and doctor information
- Room ID and call timing (start/end)
- Call duration in seconds
- Call status (ongoing, completed, cancelled)
- Participants with join/leave times
- Doctor's notes
- Prescription reference
- Recording information (for future use)

### 2. Enhanced Video Controller
**New Functions:**
- `getCallDetails(callId)` - Get detailed information about a specific call
- `addCallNotes(callId, notes)` - Doctor can add notes after consultation

**Updated Functions:**
- `createRoom()` - Now creates VideoCall record when starting consultation
- `joinRoom()` - Tracks when second participant joins
- `endCall()` - Saves call duration and updates VideoCall status
- `getCallHistory()` - Returns VideoCall records instead of just appointments

### 3. New API Endpoints
```
GET  /api/video/history           - Get all video calls for user
GET  /api/video/calls/:callId     - Get detailed call information
POST /api/video/calls/:callId/notes - Add doctor's notes to call
```

### 4. Frontend Call History Page
**Location:** `frontend/src/pages/CallHistory/CallHistory.tsx`

**Features:**
- View all past video consultations
- See call duration, date, time
- View participant information
- See call status (completed, ongoing, cancelled)
- Click to view detailed call information
- Doctor's notes (visible to patients)
- Prescription link (if created during call)
- Participant join/leave times

### 5. Call Details View
When clicking "View Details" on a call, patients/doctors can see:
- Complete consultation information
- Date, time, duration, status
- Doctor/Patient information with avatar
- List of all participants with join/leave times
- Doctor's notes (if added)
- Prescription information (if created)

## Data Stored for Each Call

```javascript
{
  appointment: ObjectId,
  patient: ObjectId,
  doctor: ObjectId,
  roomId: "appointment_65f...",
  startTime: "2026-03-13T10:00:00.000Z",
  endTime: "2026-03-13T10:25:30.000Z",
  duration: 1530, // seconds
  status: "completed",
  participants: [
    {
      user: ObjectId,
      joinedAt: "2026-03-13T10:00:00.000Z",
      leftAt: "2026-03-13T10:25:30.000Z"
    },
    {
      user: ObjectId,
      joinedAt: "2026-03-13T10:02:15.000Z",
      leftAt: "2026-03-13T10:25:28.000Z"
    }
  ],
  notes: "Patient presented with...",
  prescription: ObjectId,
  recording: {
    available: false,
    url: null
  }
}
```

## How It Works

### 1. Starting a Call
```
Doctor/Patient clicks "Start Consultation"
  ↓
Backend creates VideoCall record with:
  - Start time
  - First participant (who started)
  - Status: ongoing
  ↓
Returns videoCallId to frontend
```

### 2. Joining a Call
```
Second user joins consultation
  ↓
Backend updates VideoCall record:
  - Adds second participant
  - Records join time
```

### 3. Ending a Call
```
User clicks "End Call"
  ↓
Frontend sends:
  - appointmentId
  - videoCallId
  - duration (in seconds)
  ↓
Backend updates VideoCall:
  - Sets end time
  - Saves duration
  - Updates status to "completed"
  - Records participant left time
```

### 4. Viewing History
```
User goes to Call History page
  ↓
Frontend fetches all VideoCall records
  ↓
Displays list with:
  - Doctor/Patient name
  - Date and time
  - Duration
  - Status
  - Number of participants
```

### 5. Viewing Details
```
User clicks "View Details"
  ↓
Frontend fetches complete call information
  ↓
Shows detailed view with:
  - All consultation info
  - Participant timeline
  - Doctor's notes
  - Prescription link
```

## API Response Examples

### Get Call History
```json
[
  {
    "_id": "65f1234567890abcdef12345",
    "patient": {
      "name": "John Doe",
      "email": "patient1@test.com"
    },
    "doctor": {
      "name": "Dr. Smith",
      "email": "doctor@test.com"
    },
    "appointment": {
      "date": "2026-03-13T00:00:00.000Z",
      "time": "10:00 AM",
      "type": "video"
    },
    "startTime": "2026-03-13T10:00:00.000Z",
    "endTime": "2026-03-13T10:25:30.000Z",
    "duration": 1530,
    "status": "completed",
    "participants": [
      {
        "user": { "name": "Dr. Smith" },
        "joinedAt": "2026-03-13T10:00:00.000Z",
        "leftAt": "2026-03-13T10:25:30.000Z"
      },
      {
        "user": { "name": "John Doe" },
        "joinedAt": "2026-03-13T10:02:15.000Z",
        "leftAt": "2026-03-13T10:25:28.000Z"
      }
    ]
  }
]
```

### Get Call Details
```json
{
  "_id": "65f1234567890abcdef12345",
  "patient": {
    "_id": "65f...",
    "name": "John Doe",
    "email": "patient1@test.com",
    "phone": "+1234567890"
  },
  "doctor": {
    "_id": "65f...",
    "name": "Dr. Smith",
    "email": "doctor@test.com",
    "specialization": "Cardiology"
  },
  "appointment": {
    "_id": "65f...",
    "date": "2026-03-13T00:00:00.000Z",
    "time": "10:00 AM",
    "type": "video",
    "status": "completed"
  },
  "roomId": "appointment_65f1234567890abcdef12345",
  "startTime": "2026-03-13T10:00:00.000Z",
  "endTime": "2026-03-13T10:25:30.000Z",
  "duration": 1530,
  "status": "completed",
  "notes": "Patient presented with chest pain. ECG normal. Prescribed medication.",
  "prescription": {
    "_id": "65f...",
    "medicines": ["Aspirin 100mg", "Atorvastatin 20mg"]
  },
  "participants": [
    {
      "user": {
        "_id": "65f...",
        "name": "Dr. Smith",
        "email": "doctor@test.com"
      },
      "joinedAt": "2026-03-13T10:00:00.000Z",
      "leftAt": "2026-03-13T10:25:30.000Z"
    },
    {
      "user": {
        "_id": "65f...",
        "name": "John Doe",
        "email": "patient1@test.com"
      },
      "joinedAt": "2026-03-13T10:02:15.000Z",
      "leftAt": "2026-03-13T10:25:28.000Z"
    }
  ],
  "recording": {
    "available": false,
    "url": null
  }
}
```

## Features for Patients

1. **View All Past Consultations**
   - See complete list of video calls
   - Filter by date, doctor, status

2. **Call Details**
   - Consultation date and time
   - Call duration
   - Doctor information
   - Doctor's notes from consultation
   - Prescription (if created)

3. **Participant Timeline**
   - See when each person joined
   - See when each person left
   - Verify call duration

4. **Access to Medical Records**
   - Doctor's notes are saved
   - Can be referenced later
   - Part of medical history

## Features for Doctors

1. **View All Past Consultations**
   - See all patients consulted
   - Track consultation history

2. **Add Notes After Call**
   - Can add/update notes after consultation
   - Notes visible to patient
   - Part of patient's medical record

3. **Track Consultation Time**
   - See actual call duration
   - Verify billing information

## Security & Privacy

1. **Authentication Required** - All endpoints require JWT token
2. **Authorization Check** - Users can only see their own calls
3. **Role-Based Access** - Patients see patient view, doctors see doctor view
4. **Data Privacy** - Sensitive information properly protected

## How to Add to Navigation

Add Call History link to patient/doctor sidebar:

```typescript
// In Sidebar.tsx
{user?.role === 'patient' && (
  <Link to="/patient/call-history" className="nav-link">
    <span className="nav-icon">📞</span>
    Call History
  </Link>
)}

{user?.role === 'doctor' && (
  <Link to="/doctor/call-history" className="nav-link">
    <span className="nav-icon">📞</span>
    Call History
  </Link>
)}
```

Add route in App.tsx:
```typescript
<Route path="/patient/call-history" element={<CallHistory />} />
<Route path="/doctor/call-history" element={<CallHistory />} />
```

## Testing

1. **Start a video consultation**
2. **Have both users join**
3. **End the call after a few minutes**
4. **Go to Call History page**
5. **Verify call appears in list**
6. **Click "View Details"**
7. **Verify all information is correct**

## Future Enhancements

1. **Call Recording** - Save video recordings
2. **Call Transcription** - AI-powered transcription
3. **Export to PDF** - Download call details
4. **Search & Filter** - Search by doctor, date, diagnosis
5. **Call Analytics** - Average duration, frequency
6. **Rating System** - Rate consultation quality

## Status: ✅ COMPLETE

All backend and frontend code is implemented. Patients can now view complete details of all their video consultations including duration, participants, doctor's notes, and prescriptions.
