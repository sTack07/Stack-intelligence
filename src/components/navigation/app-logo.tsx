import { Link } from 'react-router-dom'
import { appConfig } from '@/app/constants'
import { cn } from '@/utils/cn'

type AppLogoProps = {
  compact?: boolean
  className?: string
  to?: string
}

export function AppLogo({ className, compact = false, to = '/dashboard' }: AppLogoProps) {
  return (
    <Link
      to={to}
      className={cn(
        'flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-950',
        className,
      )}
      aria-label={appConfig.name}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-sm shadow-blue-600/20">
        SI
      </span>
      {!compact ? (
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-slate-950 dark:text-slate-50">
            {appConfig.name}
          </span>
          <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
            {appConfig.description}
          </span>
        </span>
      ) : null}
    </Link>
  )
}
