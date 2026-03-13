import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { appointmentAPI } from '../../utils/api'
import VideoCall from '../../components/VideoCall/VideoCall'
import './Consultations.css'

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

const Consultations = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [activeConsultation, setActiveConsultation] = useState<Appointment | null>(null)
  const [showVideoRoom, setShowVideoRoom] = useState(false)

  useEffect(() => {
    fetchTodayAppointments()
  }, [user])

  const fetchTodayAppointments = async () => {
    try {
      setLoading(true)
      const response = await appointmentAPI.getAll()
      
      // Filter for today's confirmed appointments
      const today = new Date().toISOString().split('T')[0]
      const todayAppointments = response.data.filter((apt: Appointment) => 
        apt.status === 'confirmed' && apt.date.startsWith(today)
      )
      
      setAppointments(todayAppointments)
    } catch (error) {
      console.error('Error fetching appointments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStartConsultation = (appointment: Appointment) => {
    setActiveConsultation(appointment)
    setShowVideoRoom(true)
  }

  const handleEndConsultation = () => {
    setShowVideoRoom(false)
    setActiveConsultation(null)
    fetchTodayAppointments()
  }

  if (showVideoRoom && activeConsultation) {
    return (
      <VideoCall
        appointmentId={activeConsultation._id}
        onEndCall={handleEndConsultation}
        userRole={user?.role || 'patient'}
        patientName={activeConsultation.patient?.name}
        doctorName={activeConsultation.doctor?.name}
      />
    )
  }

  if (loading) {
    return (
      <div className="consultations">
        <div className="loading">Loading consultations...</div>
      </div>
    )
  }

  return (
    <div className="consultations">
      <div className="consultations-header">
        <h1>Video Consultations</h1>
        <p className="consultations-subtitle">
          Start or join video consultations with {user?.role === 'doctor' ? 'patients' : 'doctors'}
        </p>
      </div>

      <div className="consultations-stats">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Today's Consultations</h3>
            <p className="stat-value">{appointments.length}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-value">
              {appointments.filter(a => a.status === 'completed').length}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-value">
              {appointments.filter(a => a.status === 'confirmed').length}
            </p>
          </div>
        </div>
      </div>

      <div className="consultations-content">
        {appointments.length > 0 ? (
          <div className="available-consultations">
            <h2>Today's Appointments</h2>
            <div className="consultations-list">
              {appointments.map(appointment => (
                <div key={appointment._id} className="consultation-card">
                  <div className="consultation-avatar">
                    {user?.role === 'doctor' 
                      ? appointment.patient?.name?.charAt(0).toUpperCase()
                      : appointment.doctor?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="consultation-info">
                    <h3>
                      {user?.role === 'doctor' 
                        ? appointment.patient?.name
                        : `Dr. ${appointment.doctor?.name}`}
                    </h3>
                    <p className="consultation-email">
                      {user?.role === 'doctor' 
                        ? appointment.patient?.email
                        : appointment.doctor?.email}
                    </p>
                    <p className="consultation-time">
                      <span className="icon">🕐</span>
                      {appointment.time || 'Time not set'}
                    </p>
                  </div>
                  <button 
                    className="btn-start-consultation"
                    onClick={() => handleStartConsultation(appointment)}
                  >
                    <span className="btn-icon">📹</span>
                    Start Consultation
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="no-consultations">
            <div className="no-consultations-icon">💬</div>
            <h2>No Consultations Scheduled</h2>
            <p>You don't have any consultations scheduled for today</p>
            <p className="hint">
              {user?.role === 'patient' 
                ? 'Book an appointment to start a consultation'
                : 'Patients will be able to join consultations once appointments are confirmed'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Consultations
