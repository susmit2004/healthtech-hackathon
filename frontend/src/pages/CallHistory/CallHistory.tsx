import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { videoAPI } from '../../utils/api'
import './CallHistory.css'

interface VideoCall {
  _id: string
  patient: {
    name: string
    email: string
  }
  doctor: {
    name: string
    email: string
  }
  appointment: {
    date: string
    time: string
    type: string
  }
  startTime: string
  endTime: string
  duration: number
  status: string
  notes?: string
  prescription?: any
  participants: Array<{
    user: {
      name: string
    }
    joinedAt: string
    leftAt?: string
  }>
}

const CallHistory = () => {
  const { user } = useAuth()
  const [calls, setCalls] = useState<VideoCall[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCall, setSelectedCall] = useState<VideoCall | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    fetchCallHistory()
  }, [])

  const fetchCallHistory = async () => {
    try {
      setLoading(true)
      const response = await videoAPI.getHistory()
      setCalls(response.data)
    } catch (error) {
      console.error('Error fetching call history:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = async (call: VideoCall) => {
    try {
      const response = await videoAPI.getCallDetails(call._id)
      setSelectedCall(response.data)
      setShowDetails(true)
    } catch (error) {
      console.error('Error fetching call details:', error)
    }
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="call-history">
        <div className="loading">Loading call history...</div>
      </div>
    )
  }

  if (showDetails && selectedCall) {
    return (
      <div className="call-history">
        <div className="call-details-header">
          <button className="back-btn" onClick={() => setShowDetails(false)}>
            ← Back to History
          </button>
          <h1>Call Details</h1>
        </div>

        <div className="call-details-content">
          <div className="details-card">
            <h2>Consultation Information</h2>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Date:</span>
                <span className="detail-value">
                  {formatDate(selectedCall.appointment.date)}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Time:</span>
                <span className="detail-value">
                  {selectedCall.appointment.time || formatTime(selectedCall.startTime)}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">
                  {formatDuration(selectedCall.duration)}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status:</span>
                <span className={`status-badge ${selectedCall.status}`}>
                  {selectedCall.status}
                </span>
              </div>
            </div>
          </div>

          <div className="details-card">
            <h2>
              {user?.role === 'patient' ? 'Doctor Information' : 'Patient Information'}
            </h2>
            <div className="participant-info">
              <div className="participant-avatar">
                {user?.role === 'patient' 
                  ? selectedCall.doctor.name.charAt(0).toUpperCase()
                  : selectedCall.patient.name.charAt(0).toUpperCase()}
              </div>
              <div className="participant-details">
                <h3>
                  {user?.role === 'patient' 
                    ? `Dr. ${selectedCall.doctor.name}`
                    : selectedCall.patient.name}
                </h3>
                <p>
                  {user?.role === 'patient' 
                    ? selectedCall.doctor.email
                    : selectedCall.patient.email}
                </p>
              </div>
            </div>
          </div>

          {selectedCall.participants && selectedCall.participants.length > 0 && (
            <div className="details-card">
              <h2>Participants</h2>
              <div className="participants-list">
                {selectedCall.participants.map((participant, index) => (
                  <div key={index} className="participant-item">
                    <div className="participant-name">
                      {participant.user.name}
                    </div>
                    <div className="participant-times">
                      <span>Joined: {formatTime(participant.joinedAt)}</span>
                      {participant.leftAt && (
                        <span>Left: {formatTime(participant.leftAt)}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedCall.notes && user?.role === 'patient' && (
            <div className="details-card">
              <h2>Doctor's Notes</h2>
              <p className="call-notes">{selectedCall.notes}</p>
            </div>
          )}

          {selectedCall.prescription && (
            <div className="details-card">
              <h2>Prescription</h2>
              <p className="prescription-info">
                Prescription was created during this consultation
              </p>
              <button className="view-prescription-btn">
                View Prescription
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="call-history">
      <div className="call-history-header">
        <h1>Call History</h1>
        <p className="subtitle">View your past video consultations</p>
      </div>

      {calls.length === 0 ? (
        <div className="no-calls">
          <div className="no-calls-icon">📞</div>
          <h2>No Call History</h2>
          <p>You haven't had any video consultations yet</p>
        </div>
      ) : (
        <div className="calls-list">
          {calls.map((call) => (
            <div key={call._id} className="call-card">
              <div className="call-card-header">
                <div className="call-avatar">
                  {user?.role === 'patient' 
                    ? call.doctor.name.charAt(0).toUpperCase()
                    : call.patient.name.charAt(0).toUpperCase()}
                </div>
                <div className="call-info">
                  <h3>
                    {user?.role === 'patient' 
                      ? `Dr. ${call.doctor.name}`
                      : call.patient.name}
                  </h3>
                  <p className="call-date">
                    {formatDate(call.appointment.date)} at {call.appointment.time || formatTime(call.startTime)}
                  </p>
                </div>
                <span className={`status-badge ${call.status}`}>
                  {call.status}
                </span>
              </div>

              <div className="call-card-body">
                <div className="call-stat">
                  <span className="stat-icon">⏱️</span>
                  <span className="stat-label">Duration:</span>
                  <span className="stat-value">{formatDuration(call.duration)}</span>
                </div>
                <div className="call-stat">
                  <span className="stat-icon">👥</span>
                  <span className="stat-label">Participants:</span>
                  <span className="stat-value">{call.participants?.length || 2}</span>
                </div>
                {call.prescription && (
                  <div className="call-stat">
                    <span className="stat-icon">💊</span>
                    <span className="stat-label">Prescription:</span>
                    <span className="stat-value">Available</span>
                  </div>
                )}
              </div>

              <div className="call-card-footer">
                <button 
                  className="view-details-btn"
                  onClick={() => handleViewDetails(call)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CallHistory
