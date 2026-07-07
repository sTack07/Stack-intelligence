import { Search } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type SearchInputProps = InputHTMLAttributes<HTMLInputElement>

export function SearchInput({ className, placeholder = 'Search', ...props }: SearchInputProps) {
  return (
    <div className="relative w-full">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      />
      <input
        type="search"
        placeholder={placeholder}
        className={cn(
          'h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-950 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:focus:border-blue-400 dark:focus:ring-blue-400/20',
          className,
        )}
        {...props}
      />
    </div>
  )
}
