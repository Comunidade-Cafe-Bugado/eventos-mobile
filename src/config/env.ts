// EXPO_PUBLIC_* é substituído em tempo de build: precisa do acesso literal a process.env.X.
const withoutTrailingSlash = (url: string) => url.trim().replace(/\/+$/, '')

export const env = {
  apiBaseUrl: withoutTrailingSlash(
    process.env.EXPO_PUBLIC_API_BASE_URL || 'https://v3.api.eventoscafebugado.cafebugado.com.br'
  ),
  siteUrl: withoutTrailingSlash(
    process.env.EXPO_PUBLIC_SITE_URL || 'https://eventos.cafebugado.com.br'
  ),
  sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN?.trim() ?? '',
} as const
