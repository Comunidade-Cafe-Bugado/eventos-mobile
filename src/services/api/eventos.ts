import type { EventItem } from '@/types/event'

import { apiGet } from './client'
import { ApiError } from './errors'
import { parseAlbums, parseEventDetail, parseEvents, parseTags, parseTagsByEvent } from './schemas'

/** Teto documentado de GET /events/upcoming. */
export const UPCOMING_PAGE_SIZE = 500

/**
 * Todos os próximos eventos. A API pagina por limit/offset, não informa o total
 * nem filtra este endpoint, então seguimos até receber uma página incompleta.
 */
export async function fetchUpcomingEvents(signal?: AbortSignal): Promise<EventItem[]> {
  const byId = new Map<string, EventItem>()
  for (let offset = 0; ; offset += UPCOMING_PAGE_SIZE) {
    const page = await apiGet('/events/upcoming', {
      params: { limit: UPCOMING_PAGE_SIZE, offset },
      signal,
    })
    const knownBefore = byId.size
    for (const event of parseEvents(page)) byId.set(event.id, event)

    const received = Array.isArray(page) ? page.length : 0
    if (received < UPCOMING_PAGE_SIZE) return [...byId.values()]
    // Página cheia sem novidade: o servidor ignorou o offset. Falhar é melhor que girar para sempre.
    if (byId.size === knownBefore) {
      throw new ApiError('invalid-response', 'eventos: paginação não avançou')
    }
  }
}

export const fetchFeaturedEvents = async (signal?: AbortSignal) =>
  parseEvents(await apiGet('/events/featured', { params: { limit: 5 }, signal }))

export const fetchEventDetail = async (slugOrId: string, signal?: AbortSignal) =>
  parseEventDetail(await apiGet(`/events/slug/${encodeURIComponent(slugOrId)}/detail`, { signal }))

export const fetchRecommendedEvents = async (eventId: string, signal?: AbortSignal) =>
  parseEvents(
    await apiGet(`/events/${encodeURIComponent(eventId)}/recommended`, {
      params: { limit: 3 },
      signal,
    })
  )

export const fetchTags = async (signal?: AbortSignal) =>
  parseTags(await apiGet('/tags', { signal }))

export const fetchTagsByEvent = async (signal?: AbortSignal) =>
  parseTagsByEvent(await apiGet('/events/tags-map', { signal }))

export const fetchAlbums = async (signal?: AbortSignal) =>
  parseAlbums(await apiGet('/gallery/albums/public', { signal }))
