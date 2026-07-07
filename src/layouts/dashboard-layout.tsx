import { useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Breadcrumbs } from '@/components/navigation/breadcrumbs'
import { Sidebar } from '@/components/navigation/sidebar'
import { TopNavigation } from '@/components/navigation/top-navigation'
import { AppFooter } from '@/components/layout/app-footer'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/utils/cn'

export function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const location = useLocation()
  const isMobile = useIsMobile()

  const layoutKey = useMemo(() => `${location.pathname}:${isMobile ? 'mobile' : 'desktop'}`, [isMobile, location.pathname])

  const closeMobileSidebar = () => setMobileSidebarOpen(false)
  const toggleSidebarCollapsed = () => setSidebarCollapsed((collapsed) => !collapsed)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex">
        <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebarCollapsed} />
      </div>
      {mobileSidebarOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/40"
            onClick={closeMobileSidebar}
            aria-label="Close navigation"
          />
          <div className="relative h-full w-72 max-w-[85vw] shadow-2xl">
            <Sidebar collapsed={false} onNavigate={closeMobileSidebar} />
          </div>
        </div>
      ) : null}
      <div
        className={cn(
          'flex min-h-screen flex-col transition-[padding] duration-200',
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72',
        )}
      >
        <TopNavigation onOpenSidebar={() => setMobileSidebarOpen(true)} key={layoutKey} />
        <div className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <Breadcrumbs />
          </div>
        </div>
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <AppFooter />
      </div>
    </div>
  )
}
