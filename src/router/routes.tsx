/* eslint-disable react-refresh/only-export-components */
import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { GuestRoute, ProtectedRoute } from '@/router/guards'
import { AuthLayout } from '@/layouts/auth-layout'
import { DashboardLayout } from '@/layouts/dashboard-layout'
import { PublicLayout } from '@/layouts/public-layout'

const LoginPage = lazy(() => import('@/pages/login-page'))
const ForgotPasswordPage = lazy(() => import('@/pages/forgot-password-page'))
const DashboardPage = lazy(() => import('@/pages/dashboard-page'))
const DevelopersPage = lazy(() => import('@/pages/developers-page'))
const ProjectsPage = lazy(() => import('@/pages/projects-page'))
const LocalitiesPage = lazy(() => import('@/pages/localities-page'))
const ResearchPage = lazy(() => import('@/pages/research-page'))
const StackMatchPage = lazy(() => import('@/pages/stack-match-page'))
const CrmPage = lazy(() => import('@/pages/crm-page'))
const ReportsPage = lazy(() => import('@/pages/reports-page'))
const SettingsPage = lazy(() => import('@/pages/settings-page'))
const ProfilePage = lazy(() => import('@/pages/profile-page'))
const NotFoundPage = lazy(() => import('@/pages/not-found-page'))
const ServerErrorPage = lazy(() => import('@/pages/server-error-page'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: '/login',
            element: <LoginPage />,
          },
          {
            path: '/forgot-password',
            element: <ForgotPasswordPage />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: '/dashboard',
            element: <DashboardPage />,
          },
          {
            path: '/developers',
            element: <DevelopersPage />,
          },
          {
            path: '/projects',
            element: <ProjectsPage />,
          },
          {
            path: '/localities',
            element: <LocalitiesPage />,
          },
          {
            path: '/research',
            element: <ResearchPage />,
          },
          {
            path: '/stack-match',
            element: <StackMatchPage />,
          },
          {
            path: '/crm',
            element: <CrmPage />,
          },
          {
            path: '/reports',
            element: <ReportsPage />,
          },
          {
            path: '/settings',
            element: <SettingsPage />,
          },
          {
            path: '/profile',
            element: <ProfilePage />,
          },
        ],
      },
    ],
  },
  {
    element: <PublicLayout />,
    children: [
      {
        path: '/not-found',
        element: <NotFoundPage />,
      },
      {
        path: '/500',
        element: <ServerErrorPage />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/not-found" replace />,
  },
])
