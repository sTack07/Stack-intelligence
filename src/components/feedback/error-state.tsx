import { AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'

type ErrorStateProps = {
  title: string
  description?: string
  action?: ReactNode
}

export function ErrorState({ action, description, title }: ErrorStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-red-200 bg-red-50 p-8 text-center dark:border-red-950 dark:bg-red-950/40">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-red-600 shadow-sm dark:bg-red-950 dark:text-red-300">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-base font-semibold text-slate-950 dark:text-slate-50">{title}</h2>
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}
