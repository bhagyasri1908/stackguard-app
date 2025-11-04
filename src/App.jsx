import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import ConfigPage from './pages/ConfigPage'
import Dashboard from './pages/Dashboard'
import { ProtectedRoute } from './components/ProtectedRoute'

const App = () => (
  <Routes>
    <Route path="/" element={<AuthPage />} />
    <Route
      path="/config"
      element={
        <ProtectedRoute>
          <ConfigPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/dashboard"
      element={
        <ProtectedRoute needConfig>
          <Dashboard />
        </ProtectedRoute>
      }
    />
  </Routes>
)

export default App
