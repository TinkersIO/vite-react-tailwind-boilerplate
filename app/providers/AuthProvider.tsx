import { useCallback, useMemo, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { AuthContext } from '~/context/AuthContext'
import { useLocalStorage } from '~/hooks/useLocalStorage'
import { signIn } from '~/services/auth'

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useLocalStorage('user', null)
  const navigate = useNavigate()

  // call this function when you want to authenticate the user
  const login = useCallback(
    async (data: { username: string; password: string }) => {
      const resp: any = await signIn(data)
      setUser(resp?.data)
      navigate('/dashboard')
    },
    [navigate, setUser]
  )

  // call this function to sign out logged in user
  const logout = useCallback(() => {
    setUser(null)
    navigate('/', { replace: true })
  }, [navigate, setUser])

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
    }),
    [login, logout, user]
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
