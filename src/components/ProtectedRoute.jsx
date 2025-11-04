import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const ProtectedRoute = ({ children, needConfig = false }) => {
  const { user, configKey } = useAuth()

  if (!user) return <Navigate to="/" />
  if (needConfig && !configKey) return <Navigate to="/config" />

  return children
}
