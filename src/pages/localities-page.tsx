import { MapPinned } from 'lucide-react'
import { ModuleShell } from '@/components/common/module-shell'

export default function LocalitiesPage() {
  return (
    <ModuleShell
      title="Localities"
      description="Architecture boundary for locality intelligence."
      icon={MapPinned}
    />
  )
}
