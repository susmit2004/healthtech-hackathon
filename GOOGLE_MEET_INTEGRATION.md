# Google Meet API Integration Guide

## Important Limitations

Google Meet API **CANNOT** be embedded directly in your application. It can only:
1. Create meeting links
2. Schedule meetings
3. Redirect users to meet.google.com

## Setup Steps

### 1. Get Google Cloud Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google Calendar API** (Meet uses Calendar API)
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure OAuth consent screen
6. Download the credentials JSON file

### 2. Add to Backend .env

Add these to `backend/.env`:

```env
# Google Meet API
GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback
GOOGLE_API_KEY=your_api_key_here
```

### 3. Install Google APIs

```bash
cd backend
npm install googleapis
```

### 4. Implementation Approach

Since Google Meet cannot be embedded, you would:

1. **Create Meeting Link** via Google Calendar API
2. **Store the link** in your database
3. **Redirect users** to meet.google.com when they click "Start Consultation"
4. **Users join** the meeting on Google Meet's website

## Why This is NOT Ideal for Telemedicine

1. **No Control Over UI** - Users leave your app
2. **Requires Google Accounts** - All users need Gmail
3. **No Custom Branding** - Generic Google Meet interface
4. **Limited Analytics** - Can't track call duration easily
5. **Privacy Concerns** - Data goes through Google
6. **HIPAA Compliance** - More complex to ensure compliance

## Recommended: Stick with Agora

Your current Agora implementation is better because:
- ✅ Video stays in your app
- ✅ No Google account needed
- ✅ Full UI control
- ✅ Better for healthcare
- ✅ Easier HIPAA compliance
- ✅ Track call duration accurately
- ✅ Custom branding

## If You Still Want Google Meet

Here's a simple implementation that creates meeting links:

### Backend Controller (Google Meet)

```javascript
const { google } = require('googleapis');

// Configure OAuth2 client
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

// Create Google Meet link
exports.createGoogleMeet = async (req, res) => {
  try {
    const { appointmentId, summary, startTime, endTime } = req.body;

    // Set credentials (you'll need to implement OAuth flow)
    oauth2Client.setCredentials({
      access_token: req.user.googleAccessToken // Store this during OAuth
    });

    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    // Create calendar event with Google Meet
    const event = {
      summary: summary || 'Telemedicine Consultation',
      start: {
        dateTime: startTime,
        timeZone: 'America/Los_Angeles',
      },
      end: {
        dateTime: endTime,
        timeZone: 'America/Los_Angeles',
      },
      conferenceData: {
        createRequest: {
          requestId: appointmentId,
          conferenceSolutionKey: { type: 'hangoutsMeet' },
        },
      },
    };

    const response = await calendar.events.insert({
      calendarId: 'primary',
      resource: event,
      conferenceDataVersion: 1,
    });

    const meetLink = response.data.conferenceData.entryPoints[0].uri;

    res.json({
      meetLink,
      eventId: response.data.id
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

### Frontend Usage

```typescript
// Instead of embedded video, just redirect to Google Meet
const handleStartConsultation = async (appointment) => {
  try {
    const response = await api.post('/video/create-google-meet', {
      appointmentId: appointment._id,
      summary: `Consultation with ${appointment.patient.name}`,
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 3600000).toISOString() // 1 hour
    });

    // Open Google Meet in new tab
    window.open(response.data.meetLink, '_blank');
  } catch (error) {
    console.error('Error creating Google Meet:', error);
  }
};
```

## Comparison Table

| Feature | Agora (Current) | Google Meet API |
|---------|----------------|-----------------|
| Embedded Video | ✅ Yes | ❌ No (redirects) |
| Custom UI | ✅ Full control | ❌ Google's UI only |
| User Accounts | ✅ Your system | ❌ Requires Google |
| Call Duration Tracking | ✅ Accurate | ⚠️ Limited |
| HIPAA Compliance | ✅ Easier | ⚠️ Complex |
| Branding | ✅ Your brand | ❌ Google branding |
| Cost | ✅ Free tier generous | ✅ Free with Google Workspace |
| Setup Complexity | ✅ Simple | ⚠️ OAuth required |

## My Recommendation

**Keep using Agora!** Your current implementation is:
- More professional
- Better for telemedicine
- Easier to maintain
- Better user experience
- More secure for healthcare data

If you absolutely need Google Meet, I can help implement it, but it will be a worse experience for your users.

## What to Do

1. **If you want to keep Agora:** Just install the SDK and you're done!
   ```bash
   cd frontend
   npm install agora-rtc-sdk-ng
   ```

2. **If you want Google Meet:** Let me know and I'll implement the OAuth flow and meeting creation, but remember users will leave your app.

## Where to Put Google API Key (If You Choose This)

Add to `backend/.env`:
```env
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_secret
GOOGLE_API_KEY=your_api_key
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback
```

But again, I strongly recommend sticking with Agora for a telemedicine application.
