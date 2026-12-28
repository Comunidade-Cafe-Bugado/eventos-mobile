import type { CivilDate } from '@/utils/eventDate'

export type Tag = { id: string; name: string }

/**
 * Evento no domínio do app. Campos ausentes na origem são `null`: destaques e
 * recomendações, por exemplo, não trazem modalidade, local nem link.
 */
export type EventItem = {
  id: string
  slug: string
  name: string
  description: string | null
  /** Data civil brasileira; `null` quando a API envia texto que não é uma data real. */
  date: CivilDate | null
  /** Texto original da data, exibido quando `date` é nulo. */
  rawDate: string | null
  /** HH:MM no horário de Brasília, ou `null`. */
  time: string | null
  mode: string | null
  address: string | null
  city: string | null
  state: string | null
  link: string | null
  imageUrl: string | null
}

export type EventDetail = { event: EventItem; tags: Tag[] }
export type TagsByEvent = Record<string, Tag[]>

export type GalleryPhoto = {
  id: string
  url: string
  caption: string | null
  author: string | null
}
export type GalleryAlbum = {
  id: string
  title: string
  date: string | null
  community: string | null
  photos: GalleryPhoto[]
}
