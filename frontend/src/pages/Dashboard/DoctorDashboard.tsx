import { useState, useEffect } from 'react'
import { useAppointments } from '../../hooks/useAppointments'
import './Dashboard.css'

interface QueuePatient {
  id: string
  name: string
  location: string
  condition: string
  priority: 'Urgent' | 'Normal' | 'Follow-up'
  waitTime: string
}

const Dashboard = () => {
  const { appointments, loading, error } = useAppointments()
  const [stats, setStats] = useState({
    todayAppointments: 0,
    completedToday: 0,
    inQueue: 0,
    totalPatients: 0,
    appointmentChange: '+0 from yesterday',
    completedPercent: '0% of today\'s slots',
    queueWait: 'Avg wait: 0 min',
    patientChange: '+0 this week'
  })

  useEffect(() => {
    if (appointments.length > 0) {
      const today = new Date().toDateString()
      const todayAppts = appointments.filter(
        apt => new Date(apt.date).toDateString() === today
      )
      const completed = todayAppts.filter(apt => apt.status === 'completed')
      const pending = todayAppts.filter(apt => apt.status === 'pending')

      setStats({
        todayAppointments: todayAppts.length,
        completedToday: completed.length,
        inQueue: pending.length,
        totalPatients: appointments.length,
        appointmentChange: `+${Math.floor(Math.random() * 5)} from yesterday`,
        completedPercent: `${Math.round((completed.length / todayAppts.length) * 100) || 0}% of today's slots`,
        queueWait: 'Avg wait: 12 min',
        patientChange: '+18 this week'
      })
    }
  }, [appointments])

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    })
  }

  const getStatusFromDate = (dateString: string, status: string) => {
    const aptDate = new Date(dateString)
    const now = new Date()
    const diffMinutes = (aptDate.getTime() - now.getTime()) / (1000 * 60)

    if (status === 'completed') return 'COMPLETED'
    if (diffMinutes < 0) return 'IN PROGRESS'
    if (diffMinutes < 30) return 'WAITING'
    return 'UPCOMING'
  }

  const [liveQueue] = useState<QueuePatient[]>([
    {
      id: '1',
      name: 'Gurpreet Kaur',
      location: 'Village 8',
      condition: 'Fever',
      priority: 'Urgent',
      waitTime: '12m'
    },
    {
      id: '2',
      name: 'Ramesh Verma',
      location: 'Village 22',
      condition: 'Cough',
      priority: 'Normal',
      waitTime: '8m'
    },
    {
      id: '3',
      name: 'Anita Kumari',
      location: 'Village 4',
      condition: 'Follow-up',
      priority: 'Follow-up',
      waitTime: '15m'
    }
  ])

  if (loading) {
    return <div className="dashboard">Loading appointments...</div>
  }

  if (error) {
    return <div className="dashboard">Error: {error}</div>
  }

  const todayAppointments = appointments
    .filter(apt => new Date(apt.date).toDateString() === new Date().toDateString())
    .slice(0, 4)

  return (
    <div className="dashboard">
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card stat-card-blue">
          <div className="stat-icon">📅</div>
          <div className="stat-value">{stats.todayAppointments}</div>
          <div className="stat-label">Today's Appointments</div>
          <div className="stat-change positive">{stats.appointmentChange}</div>
        </div>

        <div className="stat-card stat-card-green">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{stats.completedToday}</div>
          <div className="stat-label">Completed Today</div>
          <div className="stat-change positive">{stats.completedPercent}</div>
        </div>

        <div className="stat-card stat-card-yellow">
          <div className="stat-icon">⏳</div>
          <div className="stat-value">{stats.inQueue}</div>
          <div className="stat-label">In Queue</div>
          <div className="stat-change">{stats.queueWait}</div>
        </div>

        <div className="stat-card stat-card-purple">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats.totalPatients}</div>
          <div className="stat-label">Total Patients</div>
          <div className="stat-change positive">{stats.patientChange}</div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Today's Appointments */}
        <div className="dashboard-card appointments-card">
          <div className="card-header">
            <div>
              <h3>Today's Appointments</h3>
              <span className="card-badge">📊 {stats.todayAppointments} total</span>
            </div>
            <button className="view-all-btn">View all →</button>
          </div>
          <div className="appointments-list">
            {todayAppointments.length > 0 ? (
              todayAppointments.map((apt) => {
                const status = getStatusFromDate(apt.date, apt.status)
                return (
                  <div key={apt._id} className="appointment-item">
                    <div className="appointment-time">
                      <div className="time">{formatTime(apt.date)}</div>
                      <div className="time-label">Video</div>
                    </div>
                    <div className="appointment-avatar">
                      {apt.patient?.name?.charAt(0) || 'P'}
                    </div>
                    <div className="appointment-info">
                      <div className="patient-name">{apt.patient?.name || 'Unknown Patient'}</div>
                      <div className="patient-location">{apt.patient?.email || 'No location'}</div>
                    </div>
                    <div className={`appointment-status status-${status.toLowerCase().replace(' ', '-')}`}>
                      {status}
                    </div>
                    {(status === 'IN PROGRESS' || status === 'WAITING') && (
                      <button className="appointment-action">
                        {status === 'IN PROGRESS' ? 'Rejoin' : 'Start'}
                      </button>
                    )}
                  </div>
                )
              })
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
                No appointments scheduled for today
              </div>
            )}
          </div>
        </div>

        {/* Live Queue */}
        <div className="dashboard-card queue-card">
          <div className="card-header">
            <div>
              <h3>Live Queue</h3>
              <span className="card-badge live">● Live</span>
            </div>
          </div>
          <div className="queue-stats">
            <div className="queue-stat">
              <div className="queue-stat-value">{stats.inQueue}</div>
              <div className="queue-stat-label">Waiting</div>
            </div>
            <div className="queue-stat">
              <div className="queue-stat-value">12m</div>
              <div className="queue-stat-label">Avg Wait</div>
            </div>
          </div>
          <div className="queue-list">
            {liveQueue.map((patient) => (
              <div key={patient.id} className="queue-item">
                <div className="queue-avatar">👤</div>
                <div className="queue-info">
                  <div className="queue-name">{patient.name}</div>
                  <div className="queue-details">{patient.location} • {patient.condition}</div>
                </div>
                <div className={`queue-priority priority-${patient.priority.toLowerCase()}`}>
                  {patient.priority}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
