import React, { useState } from 'react'

function AdminLogin({ onLogin }) {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:8080/admin/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({
            username,
            password
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        onLogin(data)
      } else {
        setError(data.message || 'Invalid username or password')
      }

    } catch (error) {
      setError('Unable to connect to server. Please try again.')
    }

    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #101c3a, #243b67)',
      fontFamily: 'Arial, sans-serif'
    }}>

      <div style={{
        width: '380px',
        padding: '40px',
        background: '#ffffff',
        borderRadius: '15px',
        boxShadow: '0 10px 35px rgba(0,0,0,0.25)'
      }}>

        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>

          <h1 style={{
            color: '#1e3a6d',
            marginBottom: '8px'
          }}>
            SwiftTrack
          </h1>

          <p style={{ color: '#777' }}>
            Courier & Logistics Management
          </p>

          <h2 style={{
            marginTop: '25px',
            color: '#222'
          }}>
            Admin Login
          </h2>

          <p style={{ color: '#888', fontSize: '14px' }}>
            Sign in to access your dashboard
          </p>

        </div>

        <form onSubmit={handleLogin}>

          <label>Username</label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
            style={inputStyle}
          />

          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            style={inputStyle}
          />

          {error && (
            <p style={{
              color: 'red',
              fontSize: '13px',
              marginTop: '10px'
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={buttonStyle}
          >
            {loading ? 'Signing In...' : 'LOGIN'}
          </button>

        </form>

        <p style={{
          textAlign: 'center',
          color: '#999',
          fontSize: '12px',
          marginTop: '25px'
        }}>
          © 2026 SwiftTrack Logistics
        </p>

      </div>

    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  marginTop: '8px',
  marginBottom: '20px',
  border: '1px solid #ddd',
  borderRadius: '6px',
  boxSizing: 'border-box',
  outline: 'none'
}

const buttonStyle = {
  width: '100%',
  padding: '13px',
  marginTop: '10px',
  background: '#1e3a6d',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  fontWeight: 'bold',
  cursor: 'pointer'
}

export default AdminLogin