import { env } from '@/lib/env'

export const appConfig = {
  name: env.appName,
  shortName: 'Stack',
  description: env.appDescription,
} as const
