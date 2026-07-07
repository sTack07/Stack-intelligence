import { FolderKanban } from 'lucide-react'
import { ModuleShell } from '@/components/common/module-shell'

export default function ProjectsPage() {
  return (
    <ModuleShell
      title="Projects"
      description="Architecture boundary for Project Intelligence."
      icon={FolderKanban}
    />
  )
}
