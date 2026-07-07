import { zodResolver } from '@hookform/resolvers/zod'
import { Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { TextField } from '@/components/forms/text-field'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'

const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Use a valid email address'),
})

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>

export function ForgotPasswordForm() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)
  const { isLoading, resetPassword } = useAuth()

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    await resetPassword(values.email)
    setSubmittedEmail(values.email)
  })

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div>
        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Account recovery</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal text-slate-950 dark:text-slate-50">
          Reset your password
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Enter your email address to continue with the mock recovery flow.
        </p>
      </div>
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        icon={<Mail className="h-4 w-4" aria-hidden="true" />}
        error={errors.email?.message}
        {...register('email')}
      />
      {submittedEmail ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
          Recovery request prepared for {submittedEmail}.
        </div>
      ) : null}
      <Button type="submit" className="w-full" isLoading={isLoading || isSubmitting}>
        Continue
      </Button>
      <Link
        to="/login"
        className="block text-center text-sm font-medium text-blue-700 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-blue-300 dark:hover:text-blue-200"
      >
        Back to login
      </Link>
    </form>
  )
}
