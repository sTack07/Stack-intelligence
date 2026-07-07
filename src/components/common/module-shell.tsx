import type { LucideIcon } from 'lucide-react'
import { Database, Layers3, ShieldCheck } from 'lucide-react'
import { EmptyState } from '@/components/feedback/empty-state'
import { PageContainer } from '@/components/common/page-container'
import { PaginationPlaceholder } from '@/components/common/pagination-placeholder'
import { SectionHeading } from '@/components/common/section-heading'
import { TablePlaceholder } from '@/components/common/table-placeholder'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

type ModuleShellProps = {
  title: string
  description: string
  icon: LucideIcon
}

const readinessItems = [
  {
    label: 'Route',
    icon: Layers3,
  },
  {
    label: 'Access',
    icon: ShieldCheck,
  },
  {
    label: 'Data',
    icon: Database,
  },
]

export function ModuleShell({ description, icon: Icon, title }: ModuleShellProps) {
  return (
    <PageContainer>
      <SectionHeading title={title} description={description} />
      <div className="grid gap-4 md:grid-cols-3">
        {readinessItems.map((item) => {
          const ItemIcon = item.icon

          return (
            <Card key={item.label}>
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <ItemIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-950 dark:text-slate-50">{item.label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Foundation ready</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(20rem,0.8fr)]">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-slate-950 dark:text-slate-50">Workspace Table</h2>
            <Badge variant="outline">No data source</Badge>
          </div>
          <TablePlaceholder />
          <PaginationPlaceholder />
        </div>
        <Card>
          <CardHeader>
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <CardTitle>{title} Shell</CardTitle>
            <CardDescription>Feature boundary prepared for future implementation.</CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={Icon}
              title="No connected records"
              description="This module is intentionally limited to architecture, layout, and state scaffolding."
            />
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
