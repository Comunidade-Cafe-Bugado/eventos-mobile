import type { EventItem } from '@/types/event'
import { formatLongDate, formatShortDate } from '@/utils/eventDate'
import { normalizeText } from '@/utils/text'
import { eventPublicUrl } from '@/utils/url'

type Place = Pick<EventItem, 'address' | 'city' | 'state' | 'mode'>

export const isOnline = (event: Pick<EventItem, 'mode'>) =>
  normalizeText(event.mode ?? '') === 'online'

export const cityLabel = ({ city, state }: Pick<EventItem, 'city' | 'state'>) =>
  [city, state].filter(Boolean).join(', ')

/** "Online", "Presencial em Recife, PE" ou o que houver. */
export function placeLabel(event: Place): string | null {
  const city = cityLabel(event)
  if (event.mode && city) return `${event.mode} em ${city}`
  return event.mode ?? (city || null)
}

export const fullAddress = (event: Place) =>
  [event.address, cityLabel(event)].filter(Boolean).join(', ')

export const dateLabel = (event: Pick<EventItem, 'date' | 'rawDate'>) =>
  event.date ? formatLongDate(event.date) : (event.rawDate ?? 'Data a confirmar')

export const timeLabel = (event: Pick<EventItem, 'time'>) => event.time ?? 'Horário a confirmar'

export function shareMessage(event: EventItem): string {
  const when = event.date ? formatShortDate(event.date) : event.rawDate
  return [
    event.name,
    [when, event.time].filter(Boolean).join(' às '),
    placeLabel(event),
    eventPublicUrl(event.slug),
  ]
    .filter(Boolean)
    .join('\n')
}
