import { Outlet } from 'react-router-dom'
import { AppFooter } from '@/components/layout/app-footer'
import { AppLogo } from '@/components/navigation/app-logo'
import { ThemeToggle } from '@/components/navigation/theme-toggle'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <header className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <AppLogo />
          <ThemeToggle />
        </div>
      </header>
      <main className="flex flex-1">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  )
}
