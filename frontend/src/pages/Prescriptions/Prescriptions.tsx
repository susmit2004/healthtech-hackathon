import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { prescriptionAPI } from '../../utils/api'
import './Prescriptions.css'

interface Prescription {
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
  medicines: Array<{
    name: string
    dosage: string
    frequency: string
    duration: string
  }>
  diagnosis: string
  notes: string
  status: string
  createdAt: string
}

const Prescriptions = () => {
  const { user } = useAuth()
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [newPrescription, setNewPrescription] = useState({
    patientId: '',
    diagnosis: '',
    medicines: [{ name: '', dosage: '', frequency: '', duration: '' }],
    notes: ''
  })

  useEffect(() => {
    fetchPrescriptions()
  }, [])

  const fetchPrescriptions = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await prescriptionAPI.getAll()
      console.log('Prescriptions fetched:', response.data)
      setPrescriptions(response.data)
    } catch (error: any) {
      console.error('Error fetching prescriptions:', error)
      setError(error.response?.data?.message || 'Failed to load prescriptions')
    } finally {
      setLoading(false)
    }
  }

  const handleAddMedicine = () => {
    setNewPrescription({
      ...newPrescription,
      medicines: [...newPrescription.medicines, { name: '', dosage: '', frequency: '', duration: '' }]
    })
  }

  const handleRemoveMedicine = (index: number) => {
    const medicines = newPrescription.medicines.filter((_, i) => i !== index)
    setNewPrescription({ ...newPrescription, medicines })
  }

  const handleMedicineChange = (index: number, field: string, value: string) => {
    const medicines = [...newPrescription.medicines]
    medicines[index] = { ...medicines[index], [field]: value }
    setNewPrescription({ ...newPrescription, medicines })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      console.log('Submitting prescription:', newPrescription)
      console.log('Medicines array:', JSON.stringify(newPrescription.medicines, null, 2))
      
      await prescriptionAPI.create(newPrescription)
      setShowNewForm(false)
      setNewPrescription({
        patientId: '',
        diagnosis: '',
        medicines: [{ name: '', dosage: '', frequency: '', duration: '' }],
        notes: ''
      })
      fetchPrescriptions()
    } catch (error: any) {
      console.error('Error creating prescription:', error)
      console.error('Error response:', error.response?.data)
      setError(error.response?.data?.message || 'Failed to create prescription')
    }
  }

  if (loading) {
    return (
      <div className="prescriptions">
        <div className="loading">Loading prescriptions...</div>
      </div>
    )
  }

  return (
    <div className="prescriptions">
      <div className="prescriptions-header">
        <div>
          <h1>Prescriptions</h1>
          <p className="page-subtitle">
            {user?.role === 'doctor' 
              ? 'Manage patient prescriptions' 
              : 'View your prescriptions'}
          </p>
        </div>
        {user?.role === 'doctor' && (
          <button 
            className="btn-new-prescription"
            onClick={() => setShowNewForm(!showNewForm)}
          >
            {showNewForm ? '✕ Cancel' : '+ New Prescription'}
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {showNewForm && user?.role === 'doctor' && (
        <div className="prescription-form-card">
          <h3>Create New Prescription</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Patient ID</label>
              <input
                type="text"
                value={newPrescription.patientId}
                onChange={(e) => setNewPrescription({ ...newPrescription, patientId: e.target.value })}
                placeholder="Enter patient ID"
                required
              />
            </div>

            <div className="form-group">
              <label>Diagnosis</label>
              <textarea
                value={newPrescription.diagnosis}
                onChange={(e) => setNewPrescription({ ...newPrescription, diagnosis: e.target.value })}
                placeholder="Enter diagnosis"
                rows={3}
                required
              />
            </div>

            <div className="medicines-section">
              <div className="medicines-header">
                <h4>Medicines</h4>
                <button type="button" onClick={handleAddMedicine} className="btn-add-medicine">
                  + Add Medicine
                </button>
              </div>

              {newPrescription.medicines.map((medicine, index) => (
                <div key={index} className="medicine-form-item">
                  <div className="medicine-form-grid">
                    <input
                      type="text"
                      placeholder="Medicine name"
                      value={medicine.name}
                      onChange={(e) => handleMedicineChange(index, 'name', e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Dosage (e.g., 500mg)"
                      value={medicine.dosage}
                      onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Frequency (e.g., 2x daily)"
                      value={medicine.frequency}
                      onChange={(e) => handleMedicineChange(index, 'frequency', e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g., 7 days)"
                      value={medicine.duration}
                      onChange={(e) => handleMedicineChange(index, 'duration', e.target.value)}
                      required
                    />
                  </div>
                  {newPrescription.medicines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMedicine(index)}
                      className="btn-remove-medicine"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="form-group">
              <label>Notes (Optional)</label>
              <textarea
                value={newPrescription.notes}
                onChange={(e) => setNewPrescription({ ...newPrescription, notes: e.target.value })}
                placeholder="Additional notes or instructions"
                rows={3}
              />
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => setShowNewForm(false)} className="btn-cancel">
                Cancel
              </button>
              <button type="submit" className="btn-submit">
                Create Prescription
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="prescriptions-list">
        {prescriptions.length === 0 ? (
          <div className="no-prescriptions">
            <span className="icon">💊</span>
            <h3>No prescriptions found</h3>
            <p>
              {user?.role === 'doctor'
                ? 'Create your first prescription using the button above'
                : 'Your prescriptions will appear here'}
            </p>
          </div>
        ) : (
          prescriptions.map(prescription => (
            <div key={prescription._id} className="prescription-card">
              <div className="prescription-header">
                <div>
                  <h3>
                    {user?.role === 'patient'
                      ? `Dr. ${prescription.doctor?.name || 'Unknown'}`
                      : prescription.patient?.name || 'Unknown Patient'}
                  </h3>
                  <p className="prescription-date">
                    {new Date(prescription.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div className="prescription-actions">
                  <span className={`status-badge status-${prescription.status || 'pending'}`}>
                    {prescription.status || 'Pending'}
                  </span>
                  <button className="btn-download" title="Download">📥</button>
                </div>
              </div>

              {prescription.diagnosis && (
                <div className="prescription-diagnosis">
                  <h4>Diagnosis</h4>
                  <p>{prescription.diagnosis}</p>
                </div>
              )}

              <div className="prescription-medicines">
                <h4>Medicines ({prescription.medicines?.length || 0})</h4>
                {prescription.medicines && prescription.medicines.length > 0 ? (
                  <div className="medicines-list">
                    {prescription.medicines.map((medicine, index) => (
                      <div key={index} className="medicine-item">
                        <div className="medicine-icon">💊</div>
                        <div className="medicine-info">
                          <div className="medicine-name">{medicine.name}</div>
                          <div className="medicine-details">
                            <span className="detail-badge">{medicine.dosage}</span>
                            <span className="detail-badge">{medicine.frequency}</span>
                            <span className="detail-badge">{medicine.duration}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-medicines">No medicines prescribed</p>
                )}
              </div>

              {prescription.notes && (
                <div className="prescription-notes">
                  <h4>Notes</h4>
                  <p>{prescription.notes}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Prescriptions
