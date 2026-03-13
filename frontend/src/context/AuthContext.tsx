import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authAPI } from '../utils/api'

interface User {
  _id: string
  name: string
  email: string
  role: 'patient' | 'doctor' | 'pharmacy' | 'admin'
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
}

interface RegisterData {
  name: string
  email: string
  password: string
  role: 'patient' | 'doctor' | 'pharmacy' | 'admin'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored token on mount
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      console.log('AuthContext: Calling login API...')
      const response = await authAPI.login(email, password)
      console.log('AuthContext: Login response received:', response.data)
      const { token, user } = response.data
      
      setToken(token)
      setUser(user)
      
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      console.log('AuthContext: Login successful, token and user stored')
    } catch (error: any) {
      console.error('AuthContext: Login failed:', error)
      console.error('Error response:', error.response?.data)
      throw new Error(error.response?.data?.message || 'Login failed')
    }
  }

  const register = async (data: RegisterData) => {
    try {
      await authAPI.register(data)
      // After registration, automatically log in
      await login(data.email, data.password)
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Registration failed')
    }
  }

  const logout = () => {
    console.log('🚪 Logging out...')
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    console.log('✅ Logout complete - token and user cleared')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        isAuthenticated: !!token,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
