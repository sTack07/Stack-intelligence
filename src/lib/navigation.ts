import {
  BarChart3,
  Building2,
  FolderKanban,
  LayoutDashboard,
  MapPinned,
  Search,
  Settings,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import type { NavigationItem } from '@/types/navigation'

export const primaryNavigation: NavigationItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: 'Developers',
    href: '/developers',
    icon: Building2,
  },
  {
    label: 'Projects',
    href: '/projects',
    icon: FolderKanban,
  },
  {
    label: 'Localities',
    href: '/localities',
    icon: MapPinned,
  },
  {
    label: 'Research',
    href: '/research',
    icon: Search,
  },
  {
    label: 'Stack Match',
    href: '/stack-match',
    icon: Sparkles,
  },
  {
    label: 'CRM',
    href: '/crm',
    icon: UsersRound,
  },
  {
    label: 'Reports',
    href: '/reports',
    icon: BarChart3,
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
  },
]
