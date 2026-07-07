import { appConfig } from '@/app/constants'

export function AppFooter() {
  return (
    <footer className="border-t border-slate-200 px-4 py-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>{appConfig.name}</p>
        <p>Foundation shell</p>
      </div>
    </footer>
  )
}
