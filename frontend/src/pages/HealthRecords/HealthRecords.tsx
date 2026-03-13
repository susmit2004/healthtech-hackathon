import { useState, useEffect } from 'react'
import { healthRecordAPI } from '../../utils/api'
import './HealthRecords.css'

interface HealthRecord {
  _id: string
  patient: {
    name: string
    email: string
  }
  diagnosis: string
  reports: string[]
  date: string
}

interface PatientStats {
  totalRecords: number
  bloodGroup: string
  allergies: string[]
  chronicConditions: string[]
}

const HealthRecords = () => {
  const [records, setRecords] = useState<HealthRecord[]>([])
  const [stats, setStats] = useState<PatientStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newRecord, setNewRecord] = useState({
    diagnosis: '',
    reports: '',
    date: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    fetchHealthRecords()
  }, [])

  const fetchHealthRecords = async () => {
    try {
      setLoading(true)
      const [recordsRes, statsRes] = await Promise.all([
        healthRecordAPI.getMyRecords(),
        healthRecordAPI.getMyStats()
      ])
      setRecords(recordsRes.data)
      setStats(statsRes.data)
      setError('')
    } catch (err: any) {
      console.error('Error fetching health records:', err)
      setError(err.response?.data?.message || 'Failed to load health records')
    } finally {
      setLoading(false)
    }
  }

  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const reportsArray = newRecord.reports.split(',').map(r => r.trim()).filter(r => r)
      
      console.log('Creating health record with data:', {
        diagnosis: newRecord.diagnosis,
        reports: reportsArray,
        date: newRecord.date
      })
      
      const response = await healthRecordAPI.create({
        patientId: null, // Will use logged-in user
        diagnosis: newRecord.diagnosis,
        reports: reportsArray,
        date: newRecord.date
      })
      
      console.log('Health record created successfully:', response.data)
      
      setShowAddModal(false)
      setNewRecord({ diagnosis: '', reports: '', date: new Date().toISOString().split('T')[0] })
      fetchHealthRecords()
    } catch (err: any) {
      console.error('Error adding record:', err)
      console.error('Error response:', err.response)
      console.error('Error status:', err.response?.status)
      console.error('Error data:', err.response?.data)
      alert(err.response?.data?.message || 'Failed to add record')
    }
  }

  const handleDeleteRecord = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return
    
    try {
      await healthRecordAPI.delete(id)
      fetchHealthRecords()
    } catch (err: any) {
      console.error('Error deleting record:', err)
      alert(err.response?.data?.message || 'Failed to delete record')
    }
  }

  if (loading) {
    return (
      <div className="health-records-page">
        <div className="loading">Loading health records...</div>
      </div>
    )
  }

  return (
    <div className="health-records-page">
      <div className="page-header">
        <h1>Health Records</h1>
        <button className="add-btn" onClick={() => setShowAddModal(true)}>
          + Add Record
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {stats && (
        <div className="stats-section">
          <div className="stat-card">
            <h3>Total Records</h3>
            <p className="stat-value">{stats.totalRecords}</p>
          </div>
          <div className="stat-card">
            <h3>Blood Group</h3>
            <p className="stat-value">{stats.bloodGroup}</p>
          </div>
          <div className="stat-card">
            <h3>Allergies</h3>
            <p className="stat-value">{stats.allergies.length || 'None'}</p>
          </div>
        </div>
      )}

      <div className="records-list">
        {records.length === 0 ? (
          <div className="no-data">
            <span className="icon">📋</span>
            <h2>No Health Records</h2>
            <p>Your health records will appear here</p>
          </div>
        ) : (
          records.map((record) => (
            <div key={record._id} className="record-card">
              <div className="record-header">
                <h3>{record.diagnosis}</h3>
                <span className="record-date">
                  {new Date(record.date).toLocaleDateString()}
                </span>
              </div>
              {record.reports && record.reports.length > 0 && (
                <div className="record-reports">
                  <strong>Reports:</strong>
                  <ul>
                    {record.reports.map((report, idx) => (
                      <li key={idx}>{report}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="record-actions">
                <button 
                  className="delete-btn"
                  onClick={() => handleDeleteRecord(record._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add Health Record</h2>
            <form onSubmit={handleAddRecord}>
              <div className="form-group">
                <label>Diagnosis</label>
                <input
                  type="text"
                  value={newRecord.diagnosis}
                  onChange={(e) => setNewRecord({ ...newRecord, diagnosis: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Reports (comma-separated)</label>
                <textarea
                  value={newRecord.reports}
                  onChange={(e) => setNewRecord({ ...newRecord, reports: e.target.value })}
                  placeholder="Blood test, X-ray, etc."
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={newRecord.date}
                  onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit">Add Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default HealthRecords
