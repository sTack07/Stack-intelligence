import { Bell, ChevronDown, LogOut, Menu, UserCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SearchInput } from '@/components/common/search-input'
import { AppLogo } from '@/components/navigation/app-logo'
import { ThemeToggle } from '@/components/navigation/theme-toggle'
import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'
import { useAuth } from '@/hooks/use-auth'

type TopNavigationProps = {
  onOpenSidebar: () => void
}

export function TopNavigation({ onOpenSidebar }: TopNavigationProps) {
  const [profileOpen, setProfileOpen] = useState(false)
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onOpenSidebar} aria-label="Open navigation">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
        <AppLogo compact className="lg:hidden" />
        <div className="hidden w-full max-w-xl md:block">
          <SearchInput placeholder="Search across the workspace" aria-label="Global search" />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Tooltip content="Notifications">
            <Button variant="outline" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Tooltip>
          <div className="relative">
            <Button
              variant="outline"
              className="h-10 gap-2 px-2 sm:px-3"
              onClick={() => setProfileOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={profileOpen}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-950">
                {user?.initials ?? 'SI'}
              </span>
              <span className="hidden max-w-32 truncate text-sm sm:inline">{user?.name ?? 'Profile'}</span>
              <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </Button>
            {profileOpen ? (
              <div
                className="absolute right-0 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-slate-800 dark:bg-slate-950"
                role="menu"
              >
                <Link
                  to="/profile"
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-200 dark:hover:bg-slate-900"
                  role="menuitem"
                  onClick={() => setProfileOpen(false)}
                >
                  <UserCircle className="h-4 w-4" aria-hidden="true" />
                  Profile
                </Link>
                <button
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-200 dark:hover:bg-slate-900"
                  role="menuitem"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}
