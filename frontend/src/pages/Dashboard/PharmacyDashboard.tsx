import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { pharmacyAPI, prescriptionAPI } from '../../utils/api'
import './Dashboard.css'

interface PharmacyStats {
  totalPrescriptions: number
  pendingPrescriptions: number
  fulfilledToday: number
  totalMedicines: number
  lowStockMedicines: number
}

const PharmacyDashboard = () => {
  const { user } = useAuth()
  const [prescriptions, setPrescriptions] = useState<any[]>([])
  const [stats, setStats] = useState<PharmacyStats>({
    totalPrescriptions: 0,
    pendingPrescriptions: 0,
    fulfilledToday: 0,
    totalMedicines: 0,
    lowStockMedicines: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch pharmacy stats
      const statsRes = await pharmacyAPI.getStats()
      setStats(statsRes.data)
      
      // Fetch recent prescriptions
      const prescriptionsRes = await prescriptionAPI.getAll()
      setPrescriptions(prescriptionsRes.data.slice(0, 5))
    } catch (error) {
      console.error('Error fetching pharmacy data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFulfillPrescription = async (prescriptionId: string) => {
    try {
      await pharmacyAPI.fulfillPrescription(prescriptionId)
      // Refresh data
      fetchDashboardData()
    } catch (error) {
      console.error('Error fulfilling prescription:', error)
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
        <h1>Pharmacy Dashboard</h1>
        <p>Welcome back, {user?.name}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Pending Prescriptions</h3>
            <p className="stat-value">{stats.pendingPrescriptions}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Fulfilled Today</h3>
            <p className="stat-value">{stats.fulfilledToday}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💊</div>
          <div className="stat-content">
            <h3>Medicines in Stock</h3>
            <p className="stat-value">{stats.totalMedicines}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Low Stock Items</h3>
            <p className="stat-value">{stats.lowStockMedicines}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <button className="action-btn" onClick={() => window.location.href = '/pharmacy/prescriptions'}>
            View Prescriptions
          </button>
          <button className="action-btn">Manage Inventory</button>
          <button className="action-btn">Update Stock</button>
          <button className="action-btn">Generate Report</button>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Prescriptions</h2>
        <div className="prescriptions-list">
          {prescriptions.length === 0 ? (
            <p className="no-data">No recent prescriptions</p>
          ) : (
            prescriptions.map((presc: any) => (
              <div key={presc._id} className="prescription-item">
                <div className="prescription-info">
                  <h4>{presc.patient?.name || 'Unknown Patient'}</h4>
                  <p className="diagnosis">{presc.diagnosis}</p>
                  <div className="medicines-preview">
                    {presc.medicines && presc.medicines.length > 0 ? (
                      presc.medicines.map((med: any, idx: number) => (
                        <span key={idx} className="medicine-tag">
                          💊 {med.name} ({med.dosage})
                        </span>
                      ))
                    ) : (
                      <span className="no-medicines">No medicines</span>
                    )}
                  </div>
                  <p className="prescription-date">
                    Prescribed by Dr. {presc.doctor?.name || 'Unknown'} on {new Date(presc.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="prescription-actions">
                  <span className={`status ${presc.status || 'pending'}`}>
                    {presc.status || 'pending'}
                  </span>
                  {presc.status === 'pending' && (
                    <button 
                      className="action-btn-small fulfill-btn"
                      onClick={() => handleFulfillPrescription(presc._id)}
                    >
                      ✓ Fulfill
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default PharmacyDashboard
