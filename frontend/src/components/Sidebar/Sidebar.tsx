import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Sidebar.css'

const Sidebar = () => {
  const { user, logout, token } = useAuth()
  const role = user?.role || 'patient'

  const handleLogout = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    
    console.log('🚪 Sidebar: Logout button clicked')
    console.log('Current user:', user)
    console.log('Current token:', token ? 'exists' : 'null')
    
    // Clear everything immediately
    localStorage.clear()
    sessionStorage.clear()
    
    // Call logout from context
    logout()
    
    console.log('✅ Sidebar: Storage cleared, navigating to home')
    
    // Force navigation
    window.location.href = '/'
  }

  const getNavItems = () => {
    const baseUrl = `/${role}`

    switch (role) {
      case 'admin':
        return (
          <>
            <div className="nav-section">
              <p className="nav-section-title">ADMIN</p>
              <NavLink to={`${baseUrl}/dashboard`} className="nav-item">
                <span className="nav-icon">📊</span>
                <span>Dashboard</span>
              </NavLink>
            </div>
          </>
        )

      case 'doctor':
        return (
          <>
            <div className="nav-section">
              <p className="nav-section-title">MAIN</p>
              <NavLink to={`${baseUrl}/dashboard`} className="nav-item">
                <span className="nav-icon">📊</span>
                <span>Dashboard</span>
              </NavLink>
              <NavLink to={`${baseUrl}/appointments`} className="nav-item">
                <span className="nav-icon">📅</span>
                <span>Appointments</span>
              </NavLink>
              <NavLink to={`${baseUrl}/consultations`} className="nav-item">
                <span className="nav-icon">💬</span>
                <span>Consultations</span>
              </NavLink>
              <NavLink to={`${baseUrl}/patients`} className="nav-item">
                <span className="nav-icon">👥</span>
                <span>My Patients</span>
              </NavLink>
            </div>

            <div className="nav-section">
              <p className="nav-section-title">MEDICAL</p>
              <NavLink to={`${baseUrl}/health-records`} className="nav-item">
                <span className="nav-icon">📋</span>
                <span>Health Records</span>
              </NavLink>
              <NavLink to={`${baseUrl}/prescriptions`} className="nav-item">
                <span className="nav-icon">💊</span>
                <span>Prescriptions</span>
              </NavLink>
              <NavLink to={`${baseUrl}/schedule`} className="nav-item">
                <span className="nav-icon">📆</span>
                <span>My Schedule</span>
              </NavLink>
              <NavLink to={`${baseUrl}/messages`} className="nav-item">
                <span className="nav-icon">💬</span>
                <span>Messages</span>
              </NavLink>
            </div>
          </>
        )

      case 'patient':
        return (
          <>
            <div className="nav-section">
              <p className="nav-section-title">MAIN</p>
              <NavLink to={`${baseUrl}/dashboard`} className="nav-item">
                <span className="nav-icon">📊</span>
                <span>Dashboard</span>
              </NavLink>
              <NavLink to={`${baseUrl}/book-consultation`} className="nav-item">
                <span className="nav-icon">📅</span>
                <span>Book Consultation</span>
              </NavLink>
              <NavLink to={`${baseUrl}/appointments`} className="nav-item">
                <span className="nav-icon">🗓️</span>
                <span>My Appointments</span>
              </NavLink>
              <NavLink to={`${baseUrl}/consultations`} className="nav-item">
                <span className="nav-icon">📹</span>
                <span>Video Consultations</span>
              </NavLink>
              <NavLink to={`${baseUrl}/health-records`} className="nav-item">
                <span className="nav-icon">📋</span>
                <span>Health Records</span>
              </NavLink>
              <NavLink to={`${baseUrl}/prescriptions`} className="nav-item">
                <span className="nav-icon">💊</span>
                <span>Prescriptions</span>
              </NavLink>
              <NavLink to={`${baseUrl}/messages`} className="nav-item">
                <span className="nav-icon">💬</span>
                <span>Messages</span>
              </NavLink>
            </div>
          </>
        )

      case 'pharmacy':
        return (
          <>
            <div className="nav-section">
              <p className="nav-section-title">MAIN</p>
              <NavLink to={`${baseUrl}/dashboard`} className="nav-item">
                <span className="nav-icon">📊</span>
                <span>Dashboard</span>
              </NavLink>
              <NavLink to={`${baseUrl}/prescriptions`} className="nav-item">
                <span className="nav-icon">💊</span>
                <span>Prescriptions</span>
              </NavLink>
              <NavLink to={`${baseUrl}/messages`} className="nav-item">
                <span className="nav-icon">💬</span>
                <span>Messages</span>
              </NavLink>
            </div>
          </>
        )

      default:
        return null
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="logo">TeleHealth++</h1>
        <p className="subtitle">RURAL CARE PLATFORM</p>
      </div>

      <div className="sidebar-nav">
        {getNavItems()}
      </div>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="user-details">
            <p className="user-name">{user?.name}</p>
            <p className="user-role">{role.charAt(0).toUpperCase() + role.slice(1)}</p>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout} type="button">
          <span className="logout-icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
