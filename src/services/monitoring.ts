import * as Sentry from '@sentry/react-native'

import { env } from '@/config/env'

const enabled = env.sentryDsn !== '' && !__DEV__

/** Só liga com DSN configurado e fora do desenvolvimento. Não envia dados pessoais. */
export function initMonitoring() {
  if (!enabled) return
  Sentry.init({
    dsn: env.sentryDsn,
    sendDefaultPii: false,
    // Trilhas incluem URLs visitadas e textos de console: não precisamos delas.
    beforeBreadcrumb: () => null,
    beforeSend: (event) => {
      delete event.user
      delete event.request
      return event
    },
  })
}

export function reportError(error: unknown, context: string) {
  if (enabled) Sentry.captureException(error, { tags: { context } })
}
