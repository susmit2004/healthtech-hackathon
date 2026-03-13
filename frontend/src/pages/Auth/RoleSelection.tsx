import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './RoleSelection.css'

const RoleSelection = () => {
  const navigate = useNavigate()
  const [showAdminLogin, setShowAdminLogin] = useState(false)

  const handleAdminClick = () => {
    setShowAdminLogin(true)
  }

  const handleBackClick = () => {
    setShowAdminLogin(false)
  }

  const handleAdminLogin = () => {
    navigate('/login/admin')
  }

  const handleUserLogin = (role: 'doctor' | 'patient' | 'pharmacy') => {
    navigate(`/login/${role}`)
  }

  const handleUserRegister = (role: 'patient' | 'pharmacy') => {
    navigate(`/register/${role}`)
  }

  if (showAdminLogin) {
    return (
      <div className="role-selection-page">
        <div className="role-selection-container">
          <div className="role-header">
            <h1 className="logo">TeleHealth++</h1>
            <p className="subtitle">RURAL CARE PLATFORM</p>
          </div>

          <div className="admin-section">
            <div className="admin-icon">👨‍💼</div>
            <h2>Admin Access</h2>
            <p className="admin-description">
              Restricted access for system administrators only
            </p>
            <button className="btn-admin-login" onClick={handleAdminLogin}>
              Admin Login
            </button>
            <button className="btn-back" onClick={handleBackClick}>
              ← Back
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="role-selection-page">
      <div className="role-selection-container">
        <div className="role-header">
          <h1 className="logo">TeleHealth++</h1>
          <p className="subtitle">RURAL CARE PLATFORM</p>
        </div>

        <h2 className="welcome-title">Welcome</h2>
        <p className="welcome-subtitle">Please select your role to continue</p>

        {/* Admin Option */}
        <div className="admin-question">
          <button className="btn-admin-question" onClick={handleAdminClick}>
            🔒 Are you an Admin?
          </button>
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        {/* User Roles */}
        <div className="roles-grid">
          {/* Doctor */}
          <div className="role-card">
            <div className="role-icon">👨‍⚕️</div>
            <h3>Doctor</h3>
            <p>Access your medical dashboard</p>
            <div className="role-actions">
              <button 
                className="btn-role-login"
                onClick={() => handleUserLogin('doctor')}
              >
                Login
              </button>
            </div>
            <small className="role-note">Doctors cannot register online</small>
          </div>

          {/* Patient */}
          <div className="role-card">
            <div className="role-icon">🧑‍🦱</div>
            <h3>Patient</h3>
            <p>Book appointments & consultations</p>
            <div className="role-actions">
              <button 
                className="btn-role-register"
                onClick={() => handleUserRegister('patient')}
              >
                Register
              </button>
              <button 
                className="btn-role-login"
                onClick={() => handleUserLogin('patient')}
              >
                Login
              </button>
            </div>
          </div>

          {/* Pharmacy */}
          <div className="role-card">
            <div className="role-icon">💊</div>
            <h3>Pharmacy</h3>
            <p>Manage prescriptions & medicines</p>
            <div className="role-actions">
              <button 
                className="btn-role-register"
                onClick={() => handleUserRegister('pharmacy')}
              >
                Register
              </button>
              <button 
                className="btn-role-login"
                onClick={() => handleUserLogin('pharmacy')}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoleSelection
