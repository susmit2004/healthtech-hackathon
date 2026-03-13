import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import './Appointments.css'

interface Appointment {
  _id: string
  patient: {
    _id: string
    name: string
    email: string
  }
  doctor: {
    _id: string
    name: string
    email: string
  }
  date: string
  time: string
  status: string
  type: string
}

const Appointments = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchAppointments()
  }, [user])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await fetch(
        `http://localhost:5000/api/appointments?userId=${user?._id}&role=${user?.role}`
      )
      const data = await response.json()
      setAppointments(data)
    } catch (error) {
      console.error('Error fetching appointments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelAppointment = async (appointmentId: string) => {
    if (!confirm('Are you sure you want to cancel this appointment?')) return

    try {
      const response = await fetch(
        `http://localhost:5000/api/appointments/${appointmentId}/cancel`,
        { method: 'PATCH' }
      )

      if (response.ok) {
        alert('Appointment cancelled successfully')
        fetchAppointments()
      }
    } catch (error) {
      console.error('Error cancelling appointment:', error)
      alert('Failed to cancel appointment')
    }
  }

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true
    return apt.status === filter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'status-confirmed'
      case 'pending': return 'status-pending'
      case 'completed': return 'status-completed'
      case 'cancelled': return 'status-cancelled'
      default: return ''
    }
  }

  if (loading) {
    return (
      <div className="appointments">
        <div className="loading">Loading appointments...</div>
      </div>
    )
  }

  return (
    <div className="appointments">
      <div className="appointments-header">
        <h1>Appointments</h1>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'pending' ? 'active' : ''} 
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={filter === 'confirmed' ? 'active' : ''} 
            onClick={() => setFilter('confirmed')}
          >
            Confirmed
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''} 
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="appointments-list">
        {filteredAppointments.length === 0 ? (
          <div className="no-appointments">
            <p>No appointments found</p>
          </div>
        ) : (
          filteredAppointments.map(appointment => (
            <div key={appointment._id} className="appointment-card">
              <div className="appointment-info">
                <div className="appointment-header-row">
                  <h3>
                    {user?.role === 'patient' 
                      ? `Dr. ${appointment.doctor?.name}` 
                      : appointment.patient?.name}
                  </h3>
                  <span className={`status-badge ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>
                <div className="appointment-details">
                  <p>
                    <span className="icon">📅</span>
                    {new Date(appointment.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p>
                    <span className="icon">🕐</span>
                    {appointment.time}
                  </p>
                  <p>
                    <span className="icon">📋</span>
                    {appointment.type}
                  </p>
                </div>
              </div>
              <div className="appointment-actions">
                {appointment.status === 'pending' && (
                  <button 
                    className="btn-cancel"
                    onClick={() => handleCancelAppointment(appointment._id)}
                  >
                    Cancel
                  </button>
                )}
                {appointment.status === 'confirmed' && user?.role === 'doctor' && (
                  <button className="btn-start">Start Consultation</button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Appointments
