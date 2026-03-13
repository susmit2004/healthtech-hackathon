import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout/Layout'
import DoctorDashboard from './pages/Dashboard/DoctorDashboard'
import PatientDashboard from './pages/Dashboard/PatientDashboard'
import PharmacyDashboard from './pages/Dashboard/PharmacyDashboard'
import AdminDashboard from './pages/Dashboard/AdminDashboard'
import Appointments from './pages/Appointments/Appointments'
import Consultations from './pages/Consultations/Consultations'
import Patients from './pages/Patients/Patients'
import HealthRecords from './pages/HealthRecords/HealthRecords'
import Prescriptions from './pages/Prescriptions/Prescriptions'
import Schedule from './pages/Schedule/Schedule'
import Messages from './pages/Messages/Messages'
import BookConsultation from './pages/BookConsultation/BookConsultation'
import RoleSelection from './pages/Auth/RoleSelection'
import AdminLogin from './pages/Auth/AdminLogin'
import DoctorLogin from './pages/Auth/DoctorLogin'
import PatientLogin from './pages/Auth/PatientLogin'
import PatientRegister from './pages/Auth/PatientRegister'
import PharmacyLogin from './pages/Auth/PharmacyLogin'
import PharmacyRegister from './pages/Auth/PharmacyRegister'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<RoleSelection />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/login/doctor" element={<DoctorLogin />} />
          <Route path="/login/patient" element={<PatientLogin />} />
          <Route path="/login/pharmacy" element={<PharmacyLogin />} />
          <Route path="/register/patient" element={<PatientRegister />} />
          <Route path="/register/pharmacy" element={<PharmacyRegister />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
          </Route>

          {/* Doctor Routes */}
          <Route
            path="/doctor"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/doctor/dashboard" replace />} />
            <Route path="dashboard" element={<DoctorDashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="consultations" element={<Consultations />} />
            <Route path="patients" element={<Patients />} />
            <Route path="health-records" element={<HealthRecords />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="messages" element={<Messages />} />
          </Route>

          {/* Patient Routes */}
          <Route
            path="/patient"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/patient/dashboard" replace />} />
            <Route path="dashboard" element={<PatientDashboard />} />
            <Route path="book-consultation" element={<BookConsultation />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="consultations" element={<Consultations />} />
            <Route path="health-records" element={<HealthRecords />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="messages" element={<Messages />} />
          </Route>

          {/* Pharmacy Routes */}
          <Route
            path="/pharmacy"
            element={
              <ProtectedRoute allowedRoles={['pharmacy']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/pharmacy/dashboard" replace />} />
            <Route path="dashboard" element={<PharmacyDashboard />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="messages" element={<Messages />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
