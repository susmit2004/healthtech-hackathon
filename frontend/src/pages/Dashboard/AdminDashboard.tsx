import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { adminAPI } from '../../utils/api'
import './Dashboard.css'

interface Stats {
  totalDoctors: number
  totalPatients: number
  totalPharmacies: number
  totalAppointments: number
  appointmentsByStatus?: {
    pending: number
    confirmed: number
    completed: number
    cancelled: number
  }
}

const AdminDashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState<Stats>({
    totalDoctors: 0,
    totalPatients: 0,
    totalPharmacies: 0,
    totalAppointments: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAdminStats()
  }, [])

  const fetchAdminStats = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getStats()
      setStats(response.data)
      setError('')
    } catch (err: any) {
      console.error('Error fetching admin stats:', err)
      setError(err.response?.data?.message || 'Failed to load statistics')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading dashboard...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error-message">{error}</div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {user?.name}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👨‍⚕️</div>
          <div className="stat-content">
            <h3>Total Doctors</h3>
            <p className="stat-value">{stats.totalDoctors}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🧑‍🦱</div>
          <div className="stat-content">
            <h3>Total Patients</h3>
            <p className="stat-value">{stats.totalPatients}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💊</div>
          <div className="stat-content">
            <h3>Total Pharmacies</h3>
            <p className="stat-value">{stats.totalPharmacies}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>Total Appointments</h3>
            <p className="stat-value">{stats.totalAppointments}</p>
          </div>
        </div>
      </div>

      {stats.appointmentsByStatus && (
        <div className="dashboard-section">
          <h2>Appointments Overview</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-content">
                <h3>Pending</h3>
                <p className="stat-value">{stats.appointmentsByStatus.pending}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-content">
                <h3>Confirmed</h3>
                <p className="stat-value">{stats.appointmentsByStatus.confirmed}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-content">
                <h3>Completed</h3>
                <p className="stat-value">{stats.appointmentsByStatus.completed}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-content">
                <h3>Cancelled</h3>
                <p className="stat-value">{stats.appointmentsByStatus.cancelled}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="dashboard-section">
        <h2>System Management</h2>
        <div className="admin-actions">
          <button className="admin-action-btn">Manage Doctors</button>
          <button className="admin-action-btn">Manage Patients</button>
          <button className="admin-action-btn">Manage Pharmacies</button>
          <button className="admin-action-btn">View All Appointments</button>
          <button className="admin-action-btn">System Settings</button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
