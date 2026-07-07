import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PaginationPlaceholder() {
  return (
    <nav className="flex items-center justify-between border-t border-slate-200 px-4 py-3 dark:border-slate-800" aria-label="Pagination">
      <p className="text-sm text-slate-500 dark:text-slate-400">Page 1 of 1</p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled aria-label="Previous page">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </Button>
        <Button variant="outline" size="sm" disabled aria-label="Next page">
          Next
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  )
}
