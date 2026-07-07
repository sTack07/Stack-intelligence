import { ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const routeLabels: Record<string, string> = {
  dashboard: 'Dashboard',
  developers: 'Developers',
  projects: 'Projects',
  localities: 'Localities',
  research: 'Research',
  crm: 'CRM',
  settings: 'Settings',
  profile: 'Profile',
  reports: 'Reports',
  'stack-match': 'Stack Match',
}

export function Breadcrumbs() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  if (segments.length === 0) {
    return null
  }

  return (
    <nav className="flex min-w-0 items-center gap-1 text-sm text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
      <Link
        to="/dashboard"
        className="rounded-md px-1.5 py-1 transition hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:hover:text-slate-50"
      >
        Workspace
      </Link>
      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join('/')}`
        const current = index === segments.length - 1
        const label = routeLabels[segment] ?? segment

        return (
          <span key={href} className="flex min-w-0 items-center gap-1">
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            {current ? (
              <span className="truncate rounded-md px-1.5 py-1 font-medium text-slate-700 dark:text-slate-200">
                {label}
              </span>
            ) : (
              <Link
                to={href}
                className="truncate rounded-md px-1.5 py-1 transition hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:hover:text-slate-50"
              >
                {label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
