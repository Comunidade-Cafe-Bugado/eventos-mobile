import { createEventInCalendarAsync } from 'expo-calendar/legacy'

import type { EventItem } from '@/types/event'
import { brasiliaInstant, EVENT_TIME_ZONE } from '@/utils/eventDate'
import { richTextToPlain } from '@/utils/richText'
import { eventPublicUrl } from '@/utils/url'

import { fullAddress, isOnline } from './format'

/** A API não informa a duração; usamos a mesma do portal. */
export const DEFAULT_DURATION_HOURS = 2
const HOUR = 3_600_000
const NOTES_LIMIT = 500

/** `null` quando não há data válida para agendar. */
export function buildCalendarEntry(event: EventItem) {
  if (!event.date) return null
  const description = richTextToPlain(event.description).slice(0, NOTES_LIMIT)
  const base = {
    title: event.name,
    location: isOnline(event) ? (event.link ?? 'Online') : fullAddress(event),
    notes: [description, eventPublicUrl(event.slug)].filter(Boolean).join('\n\n'),
  }
  if (!event.time) {
    // Evento de dia inteiro: o Android espera meia-noite em UTC.
    const startDate = new Date(`${event.date}T00:00:00Z`)
    return {
      ...base,
      allDay: true,
      startDate,
      endDate: new Date(startDate.getTime() + 24 * HOUR),
      timeZone: 'UTC',
    }
  }
  const startDate = brasiliaInstant(event.date, event.time)
  return {
    ...base,
    allDay: false,
    startDate,
    endDate: new Date(startDate.getTime() + DEFAULT_DURATION_HOURS * HOUR),
    timeZone: EVENT_TIME_ZONE,
  }
}

/**
 * Abre o formulário do calendário do sistema já preenchido, sem pedir permissão:
 * quem salva ou cancela é a pessoa. O Android não informa o que ela escolheu.
 */
export async function openCalendarForm(event: EventItem): Promise<void> {
  const entry = buildCalendarEntry(event)
  if (!entry) throw new Error('Evento sem data válida')
  await createEventInCalendarAsync(entry)
}
