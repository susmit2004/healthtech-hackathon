import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './BookConsultation.css'

interface Doctor {
  _id: string
  name: string
  specialization: string
  rating: number
  languages: string[]
  availableSlots: number
  avatar: string
}

interface TimeSlot {
  id: string
  time: string
  available: boolean
}

const BookConsultation = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [selectedSpecialization, setSelectedSpecialization] = useState('All')
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])

  const specializations = [
    'All',
    'General Physician',
    'Gynecologist',
    'Pulmonologist',
    'Pediatrician',
    'Dermatologist'
  ]

  useEffect(() => {
    // Fetch doctors from API
    const fetchDoctors = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/doctors')
        const data = await response.json()
        setDoctors(data)
      } catch (error) {
        console.error('Error fetching doctors:', error)
        // Fallback to mock data
        setDoctors([
          {
            _id: '1',
            name: 'Dr. Dev Sharma',
            specialization: 'General Physician',
            rating: 5.0,
            languages: ['Hindi', 'Punjabi'],
            availableSlots: 6,
            avatar: 'D'
          },
          {
            _id: '2',
            name: 'Dr. Meena Kapoor',
            specialization: 'Gynecologist',
            rating: 4.7,
            languages: ['Hindi', 'English'],
            availableSlots: 4,
            avatar: 'M'
          },
          {
            _id: '3',
            name: 'Dr. Arjun Rao',
            specialization: 'Pulmonologist',
            rating: 4.9,
            languages: ['Hindi', 'English'],
            availableSlots: 4,
            avatar: 'A'
          },
          {
            _id: '4',
            name: 'Dr. Sunita Verma',
            specialization: 'Pediatrician',
            rating: 4.6,
            languages: ['Hindi', 'Punjabi'],
            availableSlots: 4,
            avatar: 'S'
          }
        ])
      }
    }

    fetchDoctors()
  }, [])

  useEffect(() => {
    if (selectedDoctor && selectedDate) {
      // Mock time slots - replace with API call
      setTimeSlots([
        { id: '1', time: '09:00 AM', available: true },
        { id: '2', time: '10:00 AM', available: true },
        { id: '3', time: '11:00 AM', available: false },
        { id: '4', time: '02:00 PM', available: true },
        { id: '5', time: '03:00 PM', available: true },
        { id: '6', time: '04:00 PM', available: true }
      ])
    }
  }, [selectedDoctor, selectedDate])

  const filteredDoctors = selectedSpecialization === 'All'
    ? doctors
    : doctors.filter(doc => doc.specialization === selectedSpecialization)

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor)
    setStep(2)
  }

  const handleSlotSelect = (slot: TimeSlot) => {
    if (slot.available) {
      setSelectedSlot(slot)
      setStep(3)
    }
  }

  const handleConfirmBooking = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientId: user?._id,
          doctorId: selectedDoctor?._id,
          date: selectedDate,
          time: selectedSlot?.time,
          type: 'consultation'
        })
      })

      if (response.ok) {
        console.log('Appointment booked successfully')
        navigate(`/${user?.role}/appointments`)
      } else {
        console.error('Failed to book appointment')
        alert('Failed to book appointment. Please try again.')
      }
    } catch (error) {
      console.error('Error booking appointment:', error)
      alert('Error booking appointment. Please try again.')
    }
  }

  const getNextSevenDays = () => {
    const days = []
    for (let i = 0; i < 7; i++) {
      const date = new Date()
      date.setDate(date.getDate() + i)
      days.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: date.getDate()
      })
    }
    return days
  }

  return (
    <div className="book-consultation">
      <div className="consultation-header">
        <h1>Book a Consultation</h1>
        <p>Choose a doctor and schedule your appointment</p>
      </div>

      {/* Steps Indicator */}
      <div className="steps-indicator">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>
          <div className="step-number">1</div>
          <span>Select Doctor</span>
        </div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>
          <div className="step-number">2</div>
          <span>Choose Slot</span>
        </div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>
          <div className="step-number">3</div>
          <span>Confirm</span>
        </div>
      </div>

      {/* Step 1: Select Doctor */}
      {step === 1 && (
        <div className="step-content">
          <div className="specialization-filters">
            {specializations.map(spec => (
              <button
                key={spec}
                className={`filter-btn ${selectedSpecialization === spec ? 'active' : ''}`}
                onClick={() => setSelectedSpecialization(spec)}
              >
                {spec}
              </button>
            ))}
          </div>

          <div className="doctors-list">
            {filteredDoctors.map(doctor => (
              <div
                key={doctor._id}
                className="doctor-card"
                onClick={() => handleDoctorSelect(doctor)}
              >
                <div className="doctor-info">
                  <div className={`doctor-avatar avatar-${doctor.avatar.toLowerCase()}`}>
                    {doctor.avatar}
                  </div>
                  <div className="doctor-details">
                    <h3>{doctor.name}</h3>
                    <p className="specialization">{doctor.specialization}</p>
                    <div className="doctor-meta">
                      <span className="rating">
                        ⭐ {doctor.rating.toFixed(1)}
                      </span>
                      <span className="languages">
                        {doctor.languages.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="doctor-availability">
                  <span className="free-badge">Free</span>
                  <span className="slots-count">{doctor.availableSlots} slots</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Choose Slot */}
      {step === 2 && selectedDoctor && (
        <div className="step-content">
          <div className="selected-doctor-info">
            <button className="back-btn" onClick={() => setStep(1)}>
              ← Back to Doctors
            </button>
            <div className="doctor-summary">
              <div className={`doctor-avatar avatar-${selectedDoctor.avatar.toLowerCase()}`}>
                {selectedDoctor.avatar}
              </div>
              <div>
                <h3>{selectedDoctor.name}</h3>
                <p>{selectedDoctor.specialization}</p>
              </div>
            </div>
          </div>

          <div className="date-selection">
            <h3>Select Date</h3>
            <div className="date-grid">
              {getNextSevenDays().map(day => (
                <button
                  key={day.date}
                  className={`date-btn ${selectedDate === day.date ? 'active' : ''}`}
                  onClick={() => setSelectedDate(day.date)}
                >
                  <span className="day-name">{day.day}</span>
                  <span className="day-num">{day.dayNum}</span>
                </button>
              ))}
            </div>
          </div>

          {selectedDate && (
            <div className="time-selection">
              <h3>Select Time Slot</h3>
              <div className="time-slots-grid">
                {timeSlots.map(slot => (
                  <button
                    key={slot.id}
                    className={`time-slot-btn ${!slot.available ? 'disabled' : ''} ${selectedSlot?.id === slot.id ? 'active' : ''}`}
                    onClick={() => handleSlotSelect(slot)}
                    disabled={!slot.available}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && selectedDoctor && selectedSlot && (
        <div className="step-content">
          <div className="confirmation-card">
            <h2>Confirm Your Appointment</h2>
            
            <div className="confirmation-details">
              <div className="detail-row">
                <span className="label">Doctor:</span>
                <span className="value">{selectedDoctor.name}</span>
              </div>
              <div className="detail-row">
                <span className="label">Specialization:</span>
                <span className="value">{selectedDoctor.specialization}</span>
              </div>
              <div className="detail-row">
                <span className="label">Date:</span>
                <span className="value">
                  {new Date(selectedDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Time:</span>
                <span className="value">{selectedSlot.time}</span>
              </div>
              <div className="detail-row">
                <span className="label">Consultation Fee:</span>
                <span className="value free-text">Free</span>
              </div>
            </div>

            <div className="confirmation-actions">
              <button className="btn-secondary" onClick={() => setStep(2)}>
                ← Back
              </button>
              <button className="btn-primary" onClick={handleConfirmBooking}>
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookConsultation
