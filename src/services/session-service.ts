import type { AuthUser } from '@/types/auth'

const sessionStorageKey = 'stack-intelligence-session'

export const mockUser: AuthUser = {
  id: 'mock-user',
  name: 'Anish Jain',
  email: 'anish@stackintelligence.local',
  role: 'Platform Admin',
  initials: 'AJ',
}

export const sessionService = {
  read() {
    if (typeof window === 'undefined') {
      return null
    }

    return window.localStorage.getItem(sessionStorageKey) ? mockUser : null
  },
  write(user: AuthUser) {
    window.localStorage.setItem(sessionStorageKey, JSON.stringify(user))
  },
  clear() {
    window.localStorage.removeItem(sessionStorageKey)
  },
}
