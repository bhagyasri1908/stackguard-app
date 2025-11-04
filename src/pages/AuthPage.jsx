import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) return alert('All fields required')
    login(email)
    navigate('/config')
  }

  return (
    <div className="auth-container">
      <h2>{isSignup ? 'Sign Up' : 'Sign In'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">{isSignup ? 'Sign Up' : 'Sign In'}</button>
      </form>
      <p onClick={() => setIsSignup(!isSignup)} className="toggle-text">
        {isSignup ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
      </p>
    </div>
  )
}

export default AuthPage
