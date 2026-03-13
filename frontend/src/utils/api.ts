import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

console.log('API Base URL:', API_BASE_URL)

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  console.log('API Request:', config.method?.toUpperCase(), config.url)
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url)
    return response
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.config?.url)
    console.error('Error details:', error.response?.data)
    return Promise.reject(error)
  }
)

// API functions
export const authAPI = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
  register: (data: any) => 
    api.post('/auth/register', data),
}

export const appointmentAPI = {
  getAll: () => api.get('/appointments'),
  getById: (id: string) => api.get(`/appointments/${id}`),
  create: (data: any) => api.post('/appointments', data),
  update: (id: string, data: any) => api.put(`/appointments/${id}`, data),
  cancel: (id: string) => api.patch(`/appointments/${id}/cancel`),
  delete: (id: string) => api.delete(`/appointments/${id}`),
}

export const doctorAPI = {
  getAll: (specialization?: string) => {
    const params = specialization ? `?specialization=${specialization}` : '';
    return api.get(`/doctors${params}`);
  },
  getById: (id: string) => api.get(`/doctors/${id}`),
  getSlots: (doctorId: string, date: string) => 
    api.get(`/doctors/${doctorId}/slots?date=${date}`),
  getAppointments: (doctorId: string) => 
    api.get(`/doctors/${doctorId}/appointments`),
}

export const patientAPI = {
  getAll: () => api.get('/patients'),
  getById: (id: string) => api.get(`/patients/${id}`),
  create: (data: any) => api.post('/patients', data),
  update: (id: string, data: any) => api.put(`/patients/${id}`, data),
}

export const prescriptionAPI = {
  getAll: () => api.get('/prescriptions'),
  getById: (id: string) => api.get(`/prescriptions/${id}`),
  create: (data: any) => {
    console.log('prescriptionAPI.create called with:', data);
    console.log('Medicines type:', typeof data.medicines, Array.isArray(data.medicines));
    return api.post('/prescriptions', data, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  },
}

export const medicineAPI = {
  search: (query: string) => api.get(`/medicines/search?q=${query}`),
}

export const symptomAPI = {
  analyze: (symptoms: string[]) => api.post('/symptoms/analyze', { symptoms }),
}

export const videoAPI = {
  createRoom: (appointmentId: string) => 
    api.post('/video/create-room', { appointmentId }),
  joinRoom: (roomId: string, appointmentId: string) => 
    api.post('/video/join-room', { roomId, appointmentId }),
  endCall: (appointmentId: string, videoCallId?: string | null, duration?: number) => 
    api.post('/video/end-call', { appointmentId, videoCallId, duration }),
  getHistory: () => api.get('/video/call-history'),
  getCallDetails: (callId: string) => api.get(`/video/call/${callId}`),
  addNotes: (callId: string, notes: string) => 
    api.post(`/video/call/${callId}/notes`, { notes }),
}

export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getOverview: () => api.get('/admin/overview'),
  getAllUsers: (role?: string) => {
    const params = role ? `?role=${role}` : '';
    return api.get(`/admin/users${params}`);
  },
  getUserById: (id: string) => api.get(`/admin/users/${id}`),
  updateUser: (id: string, data: any) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),
  updateDoctorStatus: (doctorId: string, available: boolean) => 
    api.patch(`/admin/doctors/${doctorId}/status`, { available }),
  getAllAppointments: (status?: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    const queryString = params.toString();
    return api.get(`/admin/appointments${queryString ? '?' + queryString : ''}`);
  },
  updateAppointmentStatus: (appointmentId: string, status: string) => 
    api.patch(`/admin/appointments/${appointmentId}/status`, { status }),
}

export const healthRecordAPI = {
  getMyRecords: () => api.get('/health-records/my-records'),
  getMyStats: () => api.get('/health-records/my-stats'),
  getPatientRecords: (patientId: string) => api.get(`/health-records/patient/${patientId}`),
  getPatientStats: (patientId: string) => api.get(`/health-records/patient/${patientId}/stats`),
  getById: (id: string) => api.get(`/health-records/${id}`),
  create: (data: any) => api.post('/health-records', data),
  update: (id: string, data: any) => api.put(`/health-records/${id}`, data),
  delete: (id: string) => api.delete(`/health-records/${id}`),
}

export const pharmacyAPI = {
  getStats: () => api.get('/pharmacies/stats'),
  getAll: () => api.get('/pharmacies'),
  getById: (id: string) => api.get(`/pharmacies/${id}`),
  create: (data: any) => api.post('/pharmacies', data),
  update: (id: string, data: any) => api.put(`/pharmacies/${id}`, data),
  delete: (id: string) => api.delete(`/pharmacies/${id}`),
  getInventory: (pharmacyId: string) => api.get(`/pharmacies/${pharmacyId}/inventory`),
  getLowStock: (pharmacyId: string, threshold?: number) => {
    const params = threshold ? `?threshold=${threshold}` : '';
    return api.get(`/pharmacies/${pharmacyId}/low-stock${params}`);
  },
  updateMedicineStock: (medicineId: string, stock: number) => 
    api.patch(`/pharmacies/medicines/${medicineId}/stock`, { stock }),
  fulfillPrescription: (prescriptionId: string) => 
    api.patch(`/pharmacies/prescriptions/${prescriptionId}/fulfill`),
}

export const messageAPI = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (otherUserId: string) => api.get(`/messages/${otherUserId}`),
  sendMessage: (receiverId: string, content: string) => 
    api.post('/messages', { receiverId, content }),
  markAsRead: (messageId: string) => api.patch(`/messages/${messageId}/read`),
  getUnreadCount: () => api.get('/messages/unread-count'),
  searchUsers: (query?: string) => {
    const params = query ? `?query=${query}` : '';
    return api.get(`/messages/search-users${params}`);
  },
}

export default api

