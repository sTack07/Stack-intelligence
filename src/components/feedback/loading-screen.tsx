import { Loader } from '@/components/feedback/loader'
import { appConfig } from '@/app/constants'

export function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/20">
          SI
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold">{appConfig.name}</p>
          <Loader className="mt-3 justify-center" />
        </div>
      </div>
    </div>
  )
}
