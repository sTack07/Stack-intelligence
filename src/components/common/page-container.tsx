import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export function PageContainer({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8', className)}
      {...props}
    />
  )
}
