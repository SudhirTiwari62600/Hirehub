import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { authApi } from '../api/authApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('hirehub_token')
    const cachedUser = localStorage.getItem('hirehub_user')
    if (token && cachedUser) {
      setUser(JSON.parse(cachedUser))
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password) => {
    const { data } = await authApi.login({ email, password })
    localStorage.setItem('hirehub_token', data.token)
    const userData = { id: data.id, name: data.name, email: data.email, role: data.role }
    localStorage.setItem('hirehub_user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }, [])

  const register = useCallback(async (payload) => {
    const { data } = await authApi.register(payload)
    localStorage.setItem('hirehub_token', data.token)
    const userData = { id: data.id, name: data.name, email: data.email, role: data.role }
    localStorage.setItem('hirehub_user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('hirehub_token')
    localStorage.removeItem('hirehub_user')
    setUser(null)
  }, [])

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    isCandidate: user?.role === 'CANDIDATE',
    isEmployer: user?.role === 'EMPLOYER',
    login,
    register,
    logout,
    setUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
