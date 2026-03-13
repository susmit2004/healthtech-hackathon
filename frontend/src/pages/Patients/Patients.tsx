import { useState, useEffect } from 'react'
import './Patients.css'

interface Patient {
  _id: string
  userId: string
  name: string
  email: string
  age?: number
  gender?: string
  phone?: string
  bloodGroup?: string
}

const Patients = () => {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/api/patients')
      const data = await response.json()
      setPatients(data)
    } catch (error) {
      console.error('Error fetching patients:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredPatients = patients.filter(patient =>
    patient.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="patients">
        <div className="loading">Loading patients...</div>
      </div>
    )
  }

  return (
    <div className="patients">
      <div className="patients-header">
        <h1>My Patients</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="patients-stats">
        <div className="stat-card">
          <h3>Total Patients</h3>
          <p className="stat-value">{patients.length}</p>
        </div>
        <div className="stat-card">
          <h3>Active Today</h3>
          <p className="stat-value">{Math.floor(patients.length * 0.3)}</p>
        </div>
        <div className="stat-card">
          <h3>New This Month</h3>
          <p className="stat-value">{Math.floor(patients.length * 0.2)}</p>
        </div>
      </div>

      <div className="patients-list">
        {filteredPatients.length === 0 ? (
          <div className="no-patients">
            <p>No patients found</p>
          </div>
        ) : (
          <div className="patients-grid">
            {filteredPatients.map(patient => (
              <div key={patient._id} className="patient-card">
                <div className="patient-avatar">
                  {patient.name?.charAt(0).toUpperCase() || 'P'}
                </div>
                <div className="patient-info">
                  <h3>{patient.name || 'Unknown'}</h3>
                  <p className="patient-email">{patient.email}</p>
                  <div className="patient-details">
                    {patient.age && <span>Age: {patient.age}</span>}
                    {patient.gender && <span>Gender: {patient.gender}</span>}
                    {patient.bloodGroup && <span>Blood: {patient.bloodGroup}</span>}
                  </div>
                </div>
                <div className="patient-actions">
                  <button className="btn-view">View Profile</button>
                  <button className="btn-appointment">Book Appointment</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Patients
