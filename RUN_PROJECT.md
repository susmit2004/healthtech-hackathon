# How to Run the Complete Telemedicine Project

## Prerequisites
- Node.js installed
- MongoDB running on `mongodb://127.0.0.1:27017`
- Backend and frontend dependencies installed

## Quick Start

### Terminal 1: Start Backend
```bash
cd backend
npm start
```

You should see:
```
Server running on port 5000
MongoDB Connected: 127.0.0.1
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

## Access the Application

Open your browser and go to: **http://localhost:5173**

## Test Accounts

### Admin Account
- **Email**: `admin@telemedicine.com`
- **Password**: `admin123`
- **Features**: View all statistics, manage users, view all appointments

### Doctor Account
- **Email**: `doctor@test.com`
- **Password**: `doctor123`
- **Features**: View appointments, manage patients, consultations

### Patient Accounts
- **Email**: `patient1@test.com` to `patient4@test.com`
- **Password**: `patient123`
- **Features**: Book consultations, view appointments, health records

### Pharmacy Account
- Register a new pharmacy account from the frontend
- **Features**: View prescriptions, manage medicines

## Features Available

### ✅ Admin Dashboard
- Real-time statistics (doctors, patients, pharmacies, appointments)
- Appointment breakdown by status
- System management options

### ✅ Doctor Dashboard
- View appointments
- Manage patients
- Video consultations
- Prescriptions

### ✅ Patient Dashboard
- Book consultations
- View appointments
- Health records
- Messages

### ✅ Pharmacy Dashboard
- View prescriptions
- Manage medicines
- Order management

### ✅ Book Consultation
- 3-step booking process
- Select doctor by specialization
- Choose date and time slot
- Confirm booking

### ✅ Video Consultations
- Start consultation from appointments
- Full-screen video interface
- Patient information sidebar
- Control buttons (mute, video, chat, notes, end call)

### ✅ Appointments Management
- View all appointments
- Filter by status
- Cancel appointments
- Update status

### ✅ Patients Management
- View all patients
- Search patients
- View patient details
- Statistics

### ✅ Prescriptions
- View prescriptions
- Medicine details
- Dosage information

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register (Patient/Pharmacy only)

### Admin (Protected - Admin only)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - All users
- `GET /api/admin/appointments` - All appointments
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `GET /api/doctors/:id/slots` - Get available slots

### Appointments
- `GET /api/appointments` - Get appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `PATCH /api/appointments/:id/cancel` - Cancel appointment

### Patients
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient

### Prescriptions
- `GET /api/prescriptions` - Get prescriptions
- `POST /api/prescriptions` - Create prescription

## Testing Backend

### Test Admin Endpoints
```bash
cd backend
node testAdmin.js
```

### Test Login
```bash
cd backend
node testLogin.js
```

### Verify Data
```bash
cd backend
node verifyData.js
```

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Check if port 5000 is available
- Verify `.env` file exists in backend folder

### Frontend won't start
- Check if port 5173 is available
- Verify `.env` file exists in frontend folder
- Run `npm install` in frontend folder

### Can't login
- Verify test data exists: `node backend/verifyData.js`
- Create admin user: `node backend/createAdmin.js`
- Seed doctors: `node backend/seedDoctors.js`

### API errors
- Check backend console for errors
- Check browser console for errors
- Verify token is being sent in requests

## Project Structure

```
healthtech-hackathon/
├── backend/
│   ├── server/
│   │   ├── controllers/    # API logic
│   │   ├── models/         # Database schemas
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth & validation
│   │   └── config/         # Database config
│   ├── index.js           # Server entry point
│   └── .env               # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/    # Reusable components
    │   ├── pages/         # Page components
    │   ├── context/       # Auth context
    │   ├── hooks/         # Custom hooks
    │   └── utils/         # API utilities
    ├── index.html
    └── .env              # Environment variables
```

## Status: ✅ FULLY FUNCTIONAL

All modules are working and integrated with the backend. The project is ready for testing and demonstration.
