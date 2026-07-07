const getEnvValue = (key: string, fallback = '') => {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.length > 0 ? value : fallback
}

export const env = {
  appName: getEnvValue('VITE_APP_NAME', 'Stack Intelligence'),
  appDescription: getEnvValue('VITE_APP_DESCRIPTION', 'Enterprise Real Estate Intelligence Platform'),
  enableMockAuth: getEnvValue('VITE_ENABLE_MOCK_AUTH', 'true') !== 'false',
  apiBaseUrl: getEnvValue('VITE_API_BASE_URL', ''),
} as const
