import { mockApi } from '@/test/http'

import { apiGet } from '../client'
import { describeError, isNotFound, isTransient } from '../errors'

afterEach(() => jest.useRealTimers())

it('monta a URL com parâmetros definidos', async () => {
  const fetchMock = mockApi({ '/tags': { body: [] } })
  await apiGet('/tags', { params: { limit: 5, offset: undefined } })
  expect(fetchMock.mock.calls[0]?.[0]).toMatch(/\/tags\?limit=5$/)
})

it('aborta de verdade quando o tempo acaba', async () => {
  jest.useFakeTimers()
  const fetchMock = mockApi({ '/tags': 'hang' })
  const request = apiGet('/tags', { timeoutMs: 1000 })
  const assertion = expect(request).rejects.toMatchObject({ kind: 'timeout' })
  await jest.advanceTimersByTimeAsync(1000)
  await assertion
  expect(fetchMock.mock.calls[0]?.[1]?.signal?.aborted).toBe(true)
})

it('repassa o cancelamento externo sem virar erro da API', async () => {
  mockApi({ '/tags': 'hang' })
  const controller = new AbortController()
  const request = apiGet('/tags', { signal: controller.signal })
  controller.abort()
  await expect(request).rejects.not.toHaveProperty('kind')
})

it.each([
  ['network-error', { kind: 'network' }, true],
  [{ status: 503, body: {} }, { kind: 'http', status: 503 }, true],
  [{ status: 429, body: {} }, { kind: 'http', status: 429 }, true],
  [{ status: 400, body: {} }, { kind: 'http', status: 400 }, false],
  [{ status: 404, body: {} }, { kind: 'http', status: 404 }, false],
  [{ raw: '<html>' }, { kind: 'invalid-response' }, false],
] as const)('classifica %j', async (reply, expected, transient) => {
  mockApi({ '/tags': reply })
  const error: unknown = await apiGet('/tags').catch((e: unknown) => e)
  expect(error).toMatchObject(expected)
  expect(isTransient(error)).toBe(transient)
  expect(isNotFound(error)).toBe('status' in expected && expected.status === 404)
  expect(describeError(error)).not.toBe('')
})
