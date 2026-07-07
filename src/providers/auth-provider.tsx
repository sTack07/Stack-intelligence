/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import { mockUser, sessionService } from '@/services'
import type { AuthUser } from '@/types/auth'

type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  resetPassword: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)
const authDelay = 280

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(() => sessionService.read())
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    await wait(authDelay)

    const nextUser = {
      ...mockUser,
      email,
      role: password.length > 0 ? 'Platform Admin' : 'Guest',
    }

    sessionService.write(nextUser)
    setUser(nextUser)
    setIsLoading(false)
  }, [])

  const logout = useCallback(() => {
    sessionService.clear()
    setUser(null)
  }, [])

  const resetPassword = useCallback(async (email: string) => {
    setIsLoading(true)
    await wait(authDelay)
    window.localStorage.setItem('stack-intelligence-reset-email', email)
    setIsLoading(false)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
      resetPassword,
    }),
    [isLoading, login, logout, resetPassword, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }

  return context
}
