export type ApiErrorKind = 'network' | 'timeout' | 'http' | 'invalid-response'

export class ApiError extends Error {
  constructor(
    readonly kind: ApiErrorKind,
    message: string,
    readonly status?: number
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export const isNotFound = (error: unknown) => error instanceof ApiError && error.status === 404

/** Só vale repetir o que pode se resolver sozinho. 4xx e contrato inválido, não. */
export function isTransient(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false
  if (error.kind === 'network' || error.kind === 'timeout') return true
  return error.kind === 'http' && (error.status === 429 || (error.status ?? 0) >= 500)
}

export function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.kind === 'network')
      return 'Não conseguimos falar com o servidor. Confira sua conexão e tente de novo.'
    if (error.kind === 'timeout') return 'O servidor demorou demais para responder. Tente de novo.'
    if (error.status === 429)
      return 'Muitas consultas em pouco tempo. Espere um minuto e tente de novo.'
    if (error.status === 404) return 'Não encontramos o que você procurava.'
    if (error.kind === 'invalid-response')
      return 'O servidor respondeu num formato que o app não reconhece. Tente mais tarde.'
  }
  return 'O serviço de eventos está com problemas. Tente de novo em alguns minutos.'
}
