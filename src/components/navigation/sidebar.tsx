import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { AppLogo } from '@/components/navigation/app-logo'
import { Tooltip } from '@/components/ui/tooltip'
import { primaryNavigation } from '@/lib/navigation'
import { cn } from '@/utils/cn'

type SidebarProps = {
  collapsed: boolean
  onNavigate?: () => void
  onToggle?: () => void
}

export function Sidebar({ collapsed, onNavigate, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-slate-200 bg-white transition-[width] duration-200 dark:border-slate-800 dark:bg-slate-950',
        collapsed ? 'w-20' : 'w-72',
      )}
    >
      <div className="flex h-16 items-center justify-between gap-2 border-b border-slate-200 px-4 dark:border-slate-800">
        <AppLogo compact={collapsed} />
        {onToggle ? (
          <button
            type="button"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50 lg:inline-flex"
            onClick={onToggle}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Primary">
        {primaryNavigation.map((item) => {
          const Icon = item.icon
          const link = (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400',
                  collapsed && 'justify-center px-0',
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50',
                )
              }
              aria-label={collapsed ? item.label : undefined}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!collapsed ? <span className="truncate">{item.label}</span> : null}
            </NavLink>
          )

          return collapsed ? (
            <Tooltip key={item.href} content={item.label} side="right">
              {link}
            </Tooltip>
          ) : (
            link
          )
        })}
      </nav>
      <div className="border-t border-slate-200 p-4 dark:border-slate-800">
        <div
          className={cn(
            'rounded-lg bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-900 dark:text-slate-400',
            collapsed && 'flex h-10 items-center justify-center p-0',
          )}
        >
          {collapsed ? <span className="font-semibold text-slate-700 dark:text-slate-200">v1</span> : 'Platform foundation v1'}
        </div>
      </div>
    </aside>
  )
}
