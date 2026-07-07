import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Lock, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { TextField } from '@/components/forms/text-field'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Use a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type LoginFormValues = z.infer<typeof loginSchema>
type LoginLocationState = {
  from?: {
    pathname?: string
  }
}

export function LoginForm() {
  const { isLoading, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const locationState = location.state as LoginLocationState | null
  const destination = locationState?.from?.pathname ?? '/dashboard'

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'anish@stackintelligence.local',
      password: '',
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    await login(values.email, values.password)
    navigate(destination, { replace: true })
  })

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div>
        <div className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
          Welcome back
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-4xl">
          Sign in to Stack Intelligence
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Use the mock authentication layer while the platform foundation is being prepared.
        </p>
      </div>

      <div className="space-y-4">
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          icon={<Mail className="h-4 w-4" aria-hidden="true" />}
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          icon={<Lock className="h-4 w-4" aria-hidden="true" />}
          error={errors.password?.message}
          {...register('password')}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <Link
          to="/forgot-password"
          className="text-sm font-medium text-blue-700 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-blue-300 dark:hover:text-blue-200"
        >
          Forgot password?
        </Link>
      </div>

      <Button type="submit" className="w-full" isLoading={isLoading || isSubmitting}>
        Continue
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  )
}
