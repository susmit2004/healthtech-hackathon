import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { appointmentAPI, prescriptionAPI, healthRecordAPI } from '../../utils/api'
import './Dashboard.css'

interface Stats {
  upcomingAppointments: number
  activePrescriptions: number
  healthRecords: number
  messages: number
}

const PatientDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState<any[]>([])
  const [recentPrescriptions, setRecentPrescriptions] = useState<any[]>([])
  const [stats, setStats] = useState<Stats>({
    upcomingAppointments: 0,
    activePrescriptions: 0,
    healthRecords: 0,
    messages: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch appointments
      const appointmentsRes = await appointmentAPI.getAll()
      const allAppointments = appointmentsRes.data
      
      // Filter upcoming appointments
      const upcoming = allAppointments.filter((apt: any) => 
        apt.status === 'pending' || apt.status === 'confirmed'
      )
      
      // Fetch prescriptions
      const prescriptionsRes = await prescriptionAPI.getAll()
      const allPrescriptions = prescriptionsRes.data
      const activePrescriptions = allPrescriptions.filter((presc: any) => 
        presc.status !== 'completed'
      )
      
      // Fetch health records
      const recordsRes = await healthRecordAPI.getMyRecords()
      
      setAppointments(upcoming.slice(0, 5))
      setRecentPrescriptions(allPrescriptions.slice(0, 3))
      setStats({
        upcomingAppointments: upcoming.length,
        activePrescriptions: activePrescriptions.length,
        healthRecords: recordsRes.data.length,
        messages: 0 // TODO: Implement messages
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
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

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Patient Dashboard</h1>
        <p>Welcome back, {user?.name}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>Upcoming Appointments</h3>
            <p className="stat-value">{stats.upcomingAppointments}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💊</div>
          <div className="stat-content">
            <h3>Active Prescriptions</h3>
            <p className="stat-value">{stats.activePrescriptions}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Health Records</h3>
            <p className="stat-value">{stats.healthRecords}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💬</div>
          <div className="stat-content">
            <h3>Messages</h3>
            <p className="stat-value">{stats.messages}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <button className="action-btn" onClick={() => navigate('/patient/book-consultation')}>
            Book Appointment
          </button>
          <button className="action-btn" onClick={() => navigate('/patient/prescriptions')}>
            View Prescriptions
          </button>
          <button className="action-btn" onClick={() => navigate('/patient/health-records')}>
            Health Records
          </button>
          <button className="action-btn" onClick={() => navigate('/patient/messages')}>
            Contact Doctor
          </button>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Upcoming Appointments</h2>
        <div className="appointments-list">
          {appointments.length === 0 ? (
            <p className="no-data">No upcoming appointments</p>
          ) : (
            appointments.map((apt: any) => (
              <div key={apt._id} className="appointment-item">
                <div className="appointment-info">
                  <h4>Dr. {apt.doctor?.name || 'Unknown'}</h4>
                  <p>{new Date(apt.date).toLocaleDateString()} at {apt.time || 'N/A'}</p>
                </div>
                <span className={`status ${apt.status}`}>{apt.status}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Prescriptions</h2>
        <div className="prescriptions-list">
          {recentPrescriptions.length === 0 ? (
            <p className="no-data">No prescriptions yet</p>
          ) : (
            recentPrescriptions.map((presc: any) => (
              <div key={presc._id} className="prescription-item">
                <div className="prescription-info">
                  <h4>Dr. {presc.doctor?.name || 'Unknown'}</h4>
                  <p className="diagnosis">{presc.diagnosis}</p>
                  <p className="medicines-count">
                    {presc.medicines?.length || 0} medicine(s) prescribed
                  </p>
                  <p className="prescription-date">
                    {new Date(presc.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="prescription-actions">
                  <span className={`status ${presc.status || 'pending'}`}>
                    {presc.status || 'pending'}
                  </span>
                  <button 
                    className="action-btn-small"
                    onClick={() => navigate('/patient/prescriptions')}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default PatientDashboard
