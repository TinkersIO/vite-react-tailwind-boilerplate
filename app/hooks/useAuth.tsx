import { useContext } from 'react'
import { AuthContext } from '~/context/AuthContext'

// import { AuthContext } from '@/app/context/AuthContext'

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context || typeof context.login !== 'function') {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
