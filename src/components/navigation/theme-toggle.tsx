import { Monitor, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'
import { useTheme } from '@/hooks/use-theme'
import { cn } from '@/utils/cn'
import type { ThemeMode } from '@/types/theme'

const themeOptions: Array<{
  value: ThemeMode
  label: string
  icon: typeof Sun
}> = [
  {
    value: 'light',
    label: 'Light',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System',
    icon: Monitor,
  },
]

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()

  return (
    <div
      className="flex items-center rounded-lg border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-950"
      role="group"
      aria-label="Theme"
    >
      {themeOptions.map((option) => {
        const Icon = option.icon
        const active = theme === option.value

        return (
          <Tooltip key={option.value} content={option.label}>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'h-8 w-8 rounded-md text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-50',
                active && 'bg-slate-100 text-slate-950 dark:bg-slate-800 dark:text-slate-50',
              )}
              onClick={() => setTheme(option.value)}
              aria-pressed={active}
              aria-label={`${option.label} theme`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Tooltip>
        )
      })}
    </div>
  )
}
