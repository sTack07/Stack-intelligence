import { Settings } from 'lucide-react'
import { PageContainer } from '@/components/common/page-container'
import { SectionHeading } from '@/components/common/section-heading'
import { EmptyState } from '@/components/feedback/empty-state'
import { ThemeToggle } from '@/components/navigation/theme-toggle'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function SettingsPage() {
  return (
    <PageContainer>
      <SectionHeading
        title="Settings"
        description="Platform preferences and administration shell."
        action={<Badge variant="outline">Foundation</Badge>}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Theme preference is persisted locally.</CardDescription>
          </CardHeader>
          <CardContent>
            <ThemeToggle />
          </CardContent>
        </Card>
        <EmptyState
          icon={Settings}
          title="Administration shell ready"
          description="Future settings sections can be added without changing the layout foundation."
        />
      </div>
    </PageContainer>
  )
}
