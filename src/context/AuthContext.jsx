import React, { createContext, useState, useContext } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem('user') || null)
  const [configKey, setConfigKey] = useState(localStorage.getItem('configKey') || null)

  const login = (email) => {
    setUser(email)
    localStorage.setItem('user', email)
  }

  const logout = () => {
    setUser(null)
    setConfigKey(null)
    localStorage.clear()
  }

  const saveKey = (key) => {
    setConfigKey(key)
    localStorage.setItem('configKey', key)
  }

  return (
    <AuthContext.Provider value={{ user, configKey, login, logout, saveKey }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
