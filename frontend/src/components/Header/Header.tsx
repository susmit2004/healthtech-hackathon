import { useAuth } from '../../context/AuthContext'
import './Header.css'

const Header = () => {
  const { user, logout } = useAuth()

  const handleLogout = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    
    console.log('🚪 Header: Logout button clicked')
    
    // Clear everything immediately
    localStorage.clear()
    sessionStorage.clear()
    
    // Call logout from context
    logout()
    
    console.log('✅ Header: Storage cleared, navigating to home')
    
    // Force navigation
    window.location.href = '/'
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  const formatDate = () => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }
    return new Date().toLocaleDateString('en-US', options)
  }

  return (
    <header className="header">
      <div className="header-left">
        <h2 className="greeting">
          {getGreeting()}, {user?.role === 'doctor' ? 'Dr.' : ''} {user?.name || 'User'} 👋
        </h2>
        <p className="header-subtitle">{formatDate()} • Nabha Civil Hospital</p>
      </div>
      <div className="header-right">
        <button className="status-btn available">
          <span className="status-dot"></span>
          Available
        </button>
        <button className="icon-btn">
          <span>🔔</span>
        </button>
        <button className="icon-btn" onClick={handleLogout} title="Logout">
          <span>🚪</span>
        </button>
      </div>
    </header>
  )
}

export default Header
