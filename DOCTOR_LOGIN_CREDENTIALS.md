# Doctor Login Credentials

## Available Doctor Accounts

You can sign in to the doctor's login page using any of these accounts:

### 1. Dr. Sharma (Primary Test Account)
- **Email:** `doctor@test.com`
- **Password:** `doctor123`
- **Status:** ✅ Active

### 2. Dr. Dev Sharma
- **Email:** `dev.sharma@hospital.com`
- **Password:** `doctor123` (default password)
- **Status:** ✅ Active

### 3. Dr. Meena Kapoor
- **Email:** `meena.kapoor@hospital.com`
- **Password:** `doctor123` (default password)
- **Status:** ✅ Active

### 4. Dr. Arjun Rao
- **Email:** `arjun.rao@hospital.com`
- **Password:** `doctor123` (default password)
- **Status:** ✅ Active

### 5. Dr. Sunita Verma
- **Email:** `sunita.verma@hospital.com`
- **Password:** `doctor123` (default password)
- **Status:** ✅ Active

### 6. Dr. Rajesh Kumar
- **Email:** `rajesh.kumar@hospital.com`
- **Password:** `doctor123` (default password)
- **Status:** ✅ Active

## How to Sign In

### Step 1: Access the Application
Open your browser and go to: **http://localhost:3001**

### Step 2: Select Doctor Role
1. You'll see the Role Selection page
2. Click on the **"Doctor"** card

### Step 3: Enter Credentials
1. Enter one of the email addresses above
2. Enter the password: `doctor123`
3. Click **"Sign In"**

### Step 4: Access Doctor Dashboard
After successful login, you'll be redirected to the Doctor Dashboard where you can:
- View today's appointments
- See patient queue
- Start video consultations
- Manage patients
- View prescriptions
- Access schedule

## Quick Login (Recommended)

**For testing, use the primary account:**
```
Email: doctor@test.com
Password: doctor123
```

This account has:
- ✅ Multiple appointments scheduled
- ✅ Patient records
- ✅ Full access to all features

## Features Available After Login

### Doctor Dashboard
- Today's appointments overview
- Completed consultations count
- Patient queue status
- Total patients count
- Quick statistics

### Consultations
- View today's confirmed appointments
- Start video consultations
- Join ongoing consultations
- End consultations

### Appointments
- View all appointments
- Filter by status (pending, confirmed, completed, cancelled)
- Update appointment status
- View patient details

### Patients
- View all patients
- Search patients
- View patient details
- Access patient medical history

### Prescriptions
- View all prescriptions
- Create new prescriptions
- View prescription details
- Medicine information

### Schedule
- Manage availability
- Set working hours
- View upcoming schedule

### Call History
- View past video consultations
- See call duration and details
- Add consultation notes
- View participant information

## Troubleshooting

### "Invalid credentials" error
**Solution:**
- Double-check the email address (no typos)
- Ensure password is exactly: `doctor123`
- Try the primary account: `doctor@test.com`

### "User not found" error
**Solution:**
- Make sure you selected "Doctor" role
- Verify the email is from the list above
- Check that backend server is running

### Can't access dashboard after login
**Solution:**
- Check browser console for errors
- Verify token is being saved (check localStorage)
- Try logging out and logging in again
- Clear browser cache and try again

### No appointments showing
**Solution:**
- Appointments are filtered by today's date
- Check the Appointments page for all appointments
- Verify appointments exist in database

## Creating New Doctor Account

Doctors cannot register themselves. Only admins can create doctor accounts.

**To create a new doctor:**
1. Login as admin: `admin@telehealth.com` / `admin123`
2. Go to Admin Dashboard
3. Use "Manage Doctors" feature
4. Add new doctor with details

Or run the seed script:
```bash
cd backend
node seedDoctors.js
```

## Test Scenarios

### Scenario 1: View Appointments
1. Login as `doctor@test.com`
2. Go to Appointments page
3. See 7 appointments (4 confirmed, 2 cancelled, 1 pending)

### Scenario 2: Start Video Consultation
1. Login as `doctor@test.com`
2. Go to Consultations page
3. See today's confirmed appointments
4. Click "Start Consultation"
5. Allow camera/microphone
6. Wait for patient to join

### Scenario 3: View Patients
1. Login as `doctor@test.com`
2. Go to Patients page
3. See list of all patients
4. Search for specific patient
5. View patient details

### Scenario 4: View Call History
1. Login as `doctor@test.com`
2. Go to Call History page
3. See past video consultations
4. Click "View Details" on any call
5. See complete consultation information

## Security Notes

- All passwords are hashed in the database
- JWT tokens expire after session
- Doctors can only access their own appointments
- Role-based access control is enforced
- All API calls require authentication

## Current Status

- ✅ 6 doctor accounts available
- ✅ Login functionality working
- ✅ Doctor dashboard functional
- ✅ All features accessible
- ✅ Video consultations ready
- ✅ Call history tracking enabled

## Need Help?

If you're having trouble logging in:
1. Verify both servers are running (backend on 5000, frontend on 3001)
2. Check MongoDB is connected
3. Try the primary test account first
4. Check browser console for errors
5. Verify you're on the correct URL: http://localhost:3001

**Ready to sign in! Use `doctor@test.com` / `doctor123` to get started.** 🏥
