// Common types for the application

export interface User {
  _id: string
  name: string
  email: string
  role: 'patient' | 'doctor' | 'pharmacy' | 'admin'
  createdAt?: string
  updatedAt?: string
}

export interface Appointment {
  _id: string
  patient: User
  doctor: User
  date: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  createdAt: string
  updatedAt: string
}

export interface Prescription {
  _id: string
  patient: string | User
  doctor: string | User
  medicines: Medicine[]
  diagnosis: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Medicine {
  _id: string
  name: string
  dosage: string
  frequency: string
  duration: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface RegisterData {
  name: string
  email: string
  password: string
  role: 'patient' | 'doctor' | 'pharmacy' | 'admin'
}
