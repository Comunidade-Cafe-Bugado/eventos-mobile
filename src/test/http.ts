type Reply = { status?: number; body?: unknown; raw?: string } | 'network-error' | 'hang'
type Route = Reply | ((url: URL) => Reply)

/** Substitui o fetch por respostas locais. A primeira chave contida no caminho vence. */
export function mockApi(routes: Record<string, Route>) {
  const mock = jest.fn((input: string, init?: { signal?: AbortSignal }) => {
    const url = new URL(input)
    const key = Object.keys(routes).find((path) => url.pathname.includes(path))
    const route = key === undefined ? { status: 404, body: {} } : routes[key]
    const reply = typeof route === 'function' ? route(url) : route
    if (reply === 'network-error') return Promise.reject(new TypeError('Network request failed'))
    if (reply === 'hang' || !reply) {
      return new Promise((_, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('Aborted')))
      })
    }
    const status = reply.status ?? 200
    return Promise.resolve({
      ok: status >= 200 && status < 300,
      status,
      text: () => Promise.resolve(reply.raw ?? JSON.stringify(reply.body)),
    })
  })
  globalThis.fetch = mock as unknown as typeof fetch
  return mock
}
