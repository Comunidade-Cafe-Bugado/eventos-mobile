import { env } from '@/config/env'

import { ApiError } from './errors'

export const DEFAULT_TIMEOUT_MS = 15_000

type GetOptions = {
  params?: Record<string, string | number | undefined>
  signal?: AbortSignal
  timeoutMs?: number
}

function buildUrl(path: string, params: GetOptions['params'] = {}) {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&')
  return `${env.apiBaseUrl}${path}${query ? `?${query}` : ''}`
}

/**
 * GET com timeout que aborta a requisição de fato, inclusive durante a leitura
 * do corpo. Cancelamento externo é repassado como está, para o TanStack Query
 * não tratá-lo como falha. As novas tentativas ficam no QueryClient.
 */
export async function apiGet(
  path: string,
  { params, signal, timeoutMs = DEFAULT_TIMEOUT_MS }: GetOptions = {}
): Promise<unknown> {
  const controller = new AbortController()
  let timedOut = false
  const cancel = () => controller.abort()
  const timer = setTimeout(() => {
    timedOut = true
    cancel()
  }, timeoutMs)
  if (signal?.aborted) cancel()
  signal?.addEventListener('abort', cancel)

  try {
    const response = await fetch(buildUrl(path, params), {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new ApiError('http', `GET ${path} respondeu ${response.status}`, response.status)
    }
    const body = await response.text()
    try {
      return JSON.parse(body) as unknown
    } catch {
      throw new ApiError('invalid-response', `GET ${path} não devolveu JSON`)
    }
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (timedOut) throw new ApiError('timeout', `GET ${path} passou de ${timeoutMs}ms`)
    if (signal?.aborted) throw error
    throw new ApiError('network', `GET ${path} falhou na rede`)
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', cancel)
  }
}
