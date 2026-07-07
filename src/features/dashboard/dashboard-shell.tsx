import { motion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Building2,
  FileText,
  FolderKanban,
  Plus,
  UsersRound,
} from 'lucide-react'
import { PageContainer } from '@/components/common/page-container'
import { SectionHeading } from '@/components/common/section-heading'
import { StatCard } from '@/components/common/stat-card'
import { EmptyState } from '@/components/feedback/empty-state'
import { SkeletonLoader } from '@/components/feedback/skeleton-loader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const dashboardCards = [
  {
    title: 'Developers',
    value: '--',
    helperText: 'Awaiting connected data',
    icon: Building2,
    tone: 'blue' as const,
  },
  {
    title: 'Projects',
    value: '--',
    helperText: 'Awaiting connected data',
    icon: FolderKanban,
    tone: 'emerald' as const,
  },
  {
    title: 'Research Articles',
    value: '--',
    helperText: 'Awaiting connected data',
    icon: FileText,
    tone: 'amber' as const,
  },
  {
    title: 'CRM Leads',
    value: '--',
    helperText: 'Awaiting connected data',
    icon: UsersRound,
    tone: 'slate' as const,
  },
]

const quickActions = ['Developer record', 'Project workspace', 'Research note']

export function DashboardShell() {
  return (
    <PageContainer>
      <SectionHeading
        title="Dashboard"
        description="A production-ready command surface for future Stack Intelligence modules."
        action={
          <Button disabled>
            <Plus className="h-4 w-4" aria-hidden="true" />
            New
          </Button>
        }
      />
      <motion.div
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.06,
            },
          },
        }}
      >
        {dashboardCards.map((card) => (
          <motion.div
            key={card.title}
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <StatCard {...card} />
          </motion.div>
        ))}
      </motion.div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(20rem,0.8fr)]">
        <Card>
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle>Platform Chart</CardTitle>
              <CardDescription>Visualization container ready for future analytics.</CardDescription>
            </div>
            <Badge variant="outline">Placeholder</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-72 items-end gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              {[44, 68, 52, 76, 61, 88, 72, 95, 66, 81, 58, 90].map((height, index) => (
                <div key={index} className="flex flex-1 items-end">
                  <div
                    className="w-full rounded-t-md bg-blue-600/80 dark:bg-blue-500/80"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Reserved workflow entry points.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action) => (
              <Button key={action} variant="outline" className="w-full justify-between" disabled>
                {action}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Activity stream container.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                  <Activity className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="flex-1 space-y-2">
                  <SkeletonLoader className="h-3 w-2/3" />
                  <SkeletonLoader className="h-3 w-1/3" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Updates</CardTitle>
            <CardDescription>Release and module updates will surface here.</CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={BarChart3}
              title="No updates yet"
              description="This section is ready for future platform events."
            />
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
