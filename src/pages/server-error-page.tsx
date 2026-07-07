import { RefreshCw, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ServerErrorPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
          <ShieldAlert className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-6 text-sm font-semibold text-red-700 dark:text-red-300">500</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-slate-950 dark:text-slate-50">
          Service unavailable
        </h1>
        <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
          A production error view is ready for future runtime failures.
        </p>
        <div className="mt-8 flex justify-center">
          <Button onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Reload
          </Button>
        </div>
      </div>
    </div>
  )
}
