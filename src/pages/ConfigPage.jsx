import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ConfigPage = () => {
  const [key, setKey] = useState('')
  const { saveKey } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (key.length < 100 || key.length > 1000) {
      return alert('Key must be between 100 and 1000 characters.')
    }
    saveKey(key)
    navigate('/dashboard')
  }

  return (
    <div className="config-container">
      <h2>Enter Configuration Key</h2>
      <form onSubmit={handleSubmit}>
        <textarea rows="5" placeholder="Enter your configuration key..." onChange={(e) => setKey(e.target.value)} />
        <button type="submit">Save & Continue</button>
      </form>
    </div>
  )
}

export default ConfigPage
