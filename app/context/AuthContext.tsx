import { createContext } from 'react'

type AuthContextType = {
  user: any
  login: (data: { username: string; password: string }) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext({} as AuthContextType)
