import { useState, useEffect } from 'react'
import { appointmentAPI } from '../utils/api'

export interface Appointment {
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
  status: string
  createdAt: string
  updatedAt: string
}

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await appointmentAPI.getAll()
      setAppointments(response.data)
      setError(null)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch appointments')
    } finally {
      setLoading(false)
    }
  }

  const createAppointment = async (data: {
    patient: string
    doctor: string
    date: string
  }) => {
    try {
      const response = await appointmentAPI.create(data)
      setAppointments([...appointments, response.data])
      return response.data
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to create appointment')
    }
  }

  const updateAppointment = async (id: string, data: Partial<Appointment>) => {
    try {
      const response = await appointmentAPI.update(id, data)
      setAppointments(
        appointments.map((apt) => (apt._id === id ? response.data : apt))
      )
      return response.data
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to update appointment')
    }
  }

  const deleteAppointment = async (id: string) => {
    try {
      await appointmentAPI.delete(id)
      setAppointments(appointments.filter((apt) => apt._id !== id))
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to delete appointment')
    }
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  return {
    appointments,
    loading,
    error,
    fetchAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
  }
}
