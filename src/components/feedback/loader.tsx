import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

type LoaderProps = {
  className?: string
  label?: string
}

export function Loader({ className, label = 'Loading' }: LoaderProps) {
  return (
    <div className={cn('inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400', className)} role="status">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
