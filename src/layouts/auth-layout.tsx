import { Sparkles, ShieldCheck, Zap } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { AppLogo } from '@/components/navigation/app-logo'
import { ThemeToggle } from '@/components/navigation/theme-toggle'

const highlights = [
  { title: 'Secure by design', description: 'Enterprise-grade controls for every team journey.' },
  { title: 'Actionable insights', description: 'A calm workspace for market intelligence and planning.' },
  { title: 'Fast setup', description: 'Launch polished experiences without reworking the foundation.' },
]

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_32rem)] bg-white text-slate-950 transition-colors dark:bg-slate-950 dark:text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <header className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/70">
          <AppLogo to="/login" />
          <ThemeToggle />
        </header>

        <div className="mt-4 flex flex-1 items-center justify-center lg:mt-6">
          <div className="grid w-full gap-6 rounded-[2rem] border border-slate-200/80 bg-white/70 p-4 shadow-[0_24px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/70 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,24rem)] lg:p-6">
            <main className="flex min-h-[520px] flex-col justify-center rounded-[1.5rem] bg-slate-50/90 px-6 py-8 dark:bg-slate-950/70 sm:px-8 lg:px-10">
              <div className="mx-auto w-full max-w-md">
                <Outlet />
              </div>
            </main>

            <aside className="hidden flex-col justify-between rounded-[1.5rem] border border-slate-200/70 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 p-8 text-white shadow-inner lg:flex">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  Premium intelligence platform
                </div>
                <h1 className="mt-6 text-3xl font-semibold leading-tight">
                  A refined foundation for the next generation of real estate intelligence.
                </h1>
                <p className="mt-4 max-w-md text-sm leading-7 text-blue-50/80">
                  Design systems, navigation, authentication, and application shell work together so every future module ships with confidence.
                </p>
              </div>

              <div className="space-y-3">
                {highlights.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur">
                    <div className="mt-0.5 rounded-full bg-white/15 p-2">
                      {item.title.includes('Secure') ? (
                        <ShieldCheck className="h-4 w-4" />
                      ) : item.title.includes('Actionable') ? (
                        <Zap className="h-4 w-4" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-blue-50/75">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}
