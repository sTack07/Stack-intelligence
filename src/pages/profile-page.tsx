import { UserCircle } from 'lucide-react'
import { PageContainer } from '@/components/common/page-container'
import { SectionHeading } from '@/components/common/section-heading'
import { EmptyState } from '@/components/feedback/empty-state'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/use-auth'

export default function ProfilePage() {
  const { user } = useAuth()

  return (
    <PageContainer>
      <SectionHeading
        title="Profile"
        description="Mock account surface for the application foundation."
        action={<Badge variant="success">Authenticated</Badge>}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Card>
          <CardHeader>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-base font-semibold text-white dark:bg-slate-100 dark:text-slate-950">
              {user?.initials ?? 'SI'}
            </div>
            <CardTitle>{user?.name ?? 'Stack User'}</CardTitle>
            <CardDescription>{user?.role ?? 'Platform user'}</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Email</dt>
                <dd className="font-medium text-slate-950 dark:text-slate-50">{user?.email ?? 'Not available'}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Session</dt>
                <dd className="font-medium text-slate-950 dark:text-slate-50">Mock</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
        <EmptyState
          icon={UserCircle}
          title="Profile shell ready"
          description="Identity provider fields can be mapped here when real authentication is introduced."
        />
      </div>
    </PageContainer>
  )
}
