import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/utils/cn'

type StatCardProps = {
  title: string
  value: string
  helperText?: string
  icon: LucideIcon
  tone?: 'blue' | 'slate' | 'emerald' | 'amber'
}

const toneClasses = {
  blue: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  slate: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
}

export function StatCard({ helperText, icon: Icon, title, tone = 'slate', value }: StatCardProps) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-3 text-2xl font-semibold text-slate-950 dark:text-slate-50">{value}</p>
          {helperText ? (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{helperText}</p>
          ) : null}
        </div>
        <div className={cn('rounded-lg p-2.5', toneClasses[tone])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  )
}
