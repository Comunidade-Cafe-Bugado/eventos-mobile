import type { EventItem, Tag, TagsByEvent } from '@/types/event'
import { isPastDate, today, type CivilDate } from '@/utils/eventDate'
import { normalizeText } from '@/utils/text'

export type EventFilters = {
  tagId: string | null
  mode: string | null
  city: string | null
  from: CivilDate | null
  to: CivilDate | null
}

export const NO_FILTERS: EventFilters = {
  tagId: null,
  mode: null,
  city: null,
  from: null,
  to: null,
}

/** O intervalo de datas conta como um filtro só. */
export const countActiveFilters = ({ tagId, mode, city, from, to }: EventFilters) =>
  [tagId, mode, city, from ?? to].filter(Boolean).length

/**
 * A API não filtra /events/upcoming, então a busca roda no aparelho sobre a
 * lista completa. O intervalo de datas inclui as duas pontas.
 */
export function filterEvents(
  events: EventItem[],
  search: string,
  filters: EventFilters,
  tagsByEvent: TagsByEvent,
  reference: CivilDate = today()
): EventItem[] {
  const term = normalizeText(search)
  const mode = filters.mode && normalizeText(filters.mode)
  const city = filters.city && normalizeText(filters.city)

  return events.filter((event) => {
    if (isPastDate(event.date, reference)) return false
    if (
      term &&
      !normalizeText(event.name).includes(term) &&
      !normalizeText(event.description ?? '').includes(term)
    )
      return false
    if (filters.tagId && !tagsByEvent[event.id]?.some((tag) => tag.id === filters.tagId))
      return false
    if (mode && normalizeText(event.mode ?? '') !== mode) return false
    if (city && normalizeText(event.city ?? '') !== city) return false
    if (filters.from && (!event.date || event.date < filters.from)) return false
    if (filters.to && (!event.date || event.date > filters.to)) return false
    return true
  })
}

function distinct(values: (string | null)[]): string[] {
  const byKey = new Map<string, string>()
  for (const value of values) {
    if (value && !byKey.has(normalizeText(value))) byKey.set(normalizeText(value), value)
  }
  return [...byKey.values()].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

/** Só oferece opções que existem nos eventos carregados, para nenhuma levar a uma lista vazia. */
export function getFilterOptions(events: EventItem[], tags: Tag[], tagsByEvent: TagsByEvent) {
  const usedTags = new Set(events.flatMap((e) => (tagsByEvent[e.id] ?? []).map((tag) => tag.id)))
  return {
    modes: distinct(events.map((event) => event.mode)),
    cities: distinct(events.map((event) => event.city)),
    tags: tags
      .filter((tag) => usedTags.has(tag.id))
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')),
  }
}
