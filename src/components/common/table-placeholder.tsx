import { Card } from '@/components/ui/card'
import { SkeletonLoader } from '@/components/feedback/skeleton-loader'

type TablePlaceholderProps = {
  rows?: number
  columns?: number
}

export function TablePlaceholder({ columns = 4, rows = 5 }: TablePlaceholderProps) {
  return (
    <Card className="overflow-hidden">
      <div className="grid border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {Array.from({ length: columns }).map((_, index) => (
          <SkeletonLoader key={index} className="h-4 w-24" />
        ))}
      </div>
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="grid px-4 py-4"
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columns }).map((_, columnIndex) => (
              <SkeletonLoader key={columnIndex} className="h-4 w-3/4" />
            ))}
          </div>
        ))}
      </div>
    </Card>
  )
}
