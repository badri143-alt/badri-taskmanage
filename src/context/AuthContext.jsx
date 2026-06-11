import {createContext, useContext, useState} from 'react'

const AuthContext = createContext()

export const AuthProvider = ({children}) => {
  const [token, setToken] = useState(
    localStorage.getItem('authToken') || '',
  )

  const login = authToken => {
    localStorage.setItem(
      'authToken',
      authToken,
    )
    setToken(authToken)
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    setToken('')
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)