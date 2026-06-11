import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {FaEye, FaEyeSlash} from 'react-icons/fa'

import {useAuth} from '../../context/AuthContext'

import './index.css'

const Login = () => {
  const navigate = useNavigate()
  const {login} = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmitForm = async event => {
  event.preventDefault()

  setErrorMsg('')

  if (!username || !password) {
    setErrorMsg('Please fill all fields')
    return
  }

  if (password.length < 6) {
    setErrorMsg('Password should be minimum 6 characters')
    return
  }

  setLoading(true)

  try {
    const response = await fetch(
      'https://csyibgv5y0.execute-api.eu-north-1.amazonaws.com/api/auth/signin',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: username,
          password,
        }),
      },
    )

    const responseData = await response.json()

    console.log(responseData)

    if (response.ok && responseData.success) {
      const token = responseData.data.token

      localStorage.setItem('authToken', token)

      login(token)

      navigate('/dashboard', {
        replace: true,
      })
    } else {
      setErrorMsg(
        responseData.message || 'Login failed',
      )
    }
  } catch (error) {
    console.error(error)
    setErrorMsg('Something went wrong')
  }

  setLoading(false)
}

  return (
    <div className="login-page">
      <div className="branding-section">
        <h1 className="app-logo">Task Manager</h1>
        <p className="app-description">
          Organize, track and complete your work efficiently.
        </p>
      </div>

      <div className="form-section">
        <form className="login-card" onSubmit={onSubmitForm}>
          <h2 className="welcome-text">Welcome Back</h2>

          <div className="input-group">
            <label htmlFor="username">USERNAME</label>

            <input
              id="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">PASSWORD</label>

            <div className="password-field">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {errorMsg && <p className="error-msg">{errorMsg}</p>}

          <button className="login-btn" type="submit">
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login