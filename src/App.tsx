import { Suspense } from 'react'
import { RouterProvider } from 'react-router-dom'
import { GlobalErrorBoundary } from '@/components/feedback/global-error-boundary'
import { LoadingScreen } from '@/components/feedback/loading-screen'
import { AppProviders } from '@/providers/app-providers'
import { router } from '@/router/routes'

function App() {
  return (
    <GlobalErrorBoundary>
      <AppProviders>
        <Suspense fallback={<LoadingScreen />}>
          <RouterProvider router={router} />
        </Suspense>
      </AppProviders>
    </GlobalErrorBoundary>
  )
}

export default App
