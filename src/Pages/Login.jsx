import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Login.module.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Basic validation
    if (!email || !password) {
      setError('Please enter both email and password')
      setLoading(false)
      return
    }

    const { data, error } = await signIn(email, password)
    
    if (error) {
      console.error('Login error details:', error)
      // Show user-friendly error message
      if (error.includes('Invalid login credentials')) {
        setError('Invalid email or password. Please try again.')
      } else if (error.includes('Email not confirmed')) {
        setError('Please confirm your email address before logging in.')
      } else {
        setError(error)
      }
      setLoading(false)
    } else {
      navigate('/users')
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <div>
          <h2 className={styles.title}>
            Sign in to your account
          </h2>
          {/* <p className={styles.subtitle}>
            Welcome back! Please enter your details
          </p> */}  
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          {error && (
            <div className={styles.errorMessage}>
              <span>{error}</span>
            </div>
          )}
          
          <div className={styles.inputGroup}>
            <label htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={styles.button}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
          
          <div className={styles.divider}>
            or
          </div>
          
          <div className={styles.linkContainer}>
            <Link to="/signup" className={styles.link}>
              Don't have an account? Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login