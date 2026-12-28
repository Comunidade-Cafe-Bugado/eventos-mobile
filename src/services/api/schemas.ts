import { z } from 'zod'

import type { EventDetail, EventItem, GalleryAlbum, Tag, TagsByEvent } from '@/types/event'
import { parseEventDate, parseEventTime } from '@/utils/eventDate'
import { toImageUrl, toSafeExternalUrl } from '@/utils/url'

import { ApiError } from './errors'

// Só identificador e nome são indispensáveis. O restante degrada para null.
const text = z
  .string()
  .nullish()
  .catch(null)
  .transform((value) => value?.trim() || null)
const required = z.string().trim().min(1)

const eventSchema = z
  .object({
    id: required,
    slug: text,
    nome: required,
    descricao: text,
    data_evento: text,
    horario: text,
    modalidade: text,
    endereco: text,
    cidade: text,
    estado: text,
    link: text,
    imagem: text,
  })
  .transform((dto): EventItem => ({
    id: dto.id,
    slug: dto.slug ?? dto.id,
    name: dto.nome,
    description: dto.descricao,
    date: parseEventDate(dto.data_evento),
    rawDate: dto.data_evento,
    time: parseEventTime(dto.horario),
    mode: dto.modalidade,
    address: dto.endereco,
    city: dto.cidade,
    state: dto.estado,
    link: toSafeExternalUrl(dto.link),
    imageUrl: toImageUrl(dto.imagem),
  }))

const tagSchema = z
  .object({ id: required, nome: required })
  .transform((dto): Tag => ({ id: dto.id, name: dto.nome }))

const photoSchema = z.object({
  id: required,
  url: required,
  legenda: text,
  uploaded_by_nome: text,
  ordem: z.number().catch(0),
})

const albumSchema = z
  .object({
    id: required,
    evento_nome: text,
    evento_data: text,
    comunidade_nome: text,
    fotos: z.array(z.unknown()).catch([]),
  })
  .transform((dto): GalleryAlbum => ({
    id: dto.id,
    title: dto.evento_nome ?? dto.comunidade_nome ?? 'Álbum da comunidade',
    date: dto.evento_data,
    community: dto.comunidade_nome,
    photos: validItems(photoSchema, dto.fotos)
      .sort((a, b) => a.ordem - b.ordem)
      .flatMap((photo) => {
        const url = toImageUrl(photo.url)
        return url
          ? [{ id: photo.id, url, caption: photo.legenda, author: photo.uploaded_by_nome }]
          : []
      }),
  }))

function validItems<T>(schema: z.ZodType<T>, items: unknown[]): T[] {
  return items.flatMap((item) => {
    const result = schema.safeParse(item)
    return result.success ? [result.data] : []
  })
}

/** Um item malformado não derruba a lista; uma lista inteira malformada é erro de contrato. */
function parseList<T>(schema: z.ZodType<T>, data: unknown, context: string): T[] {
  if (!Array.isArray(data)) throw new ApiError('invalid-response', `${context}: esperava uma lista`)
  const items = validItems(schema, data)
  if (data.length > 0 && items.length === 0) {
    throw new ApiError('invalid-response', `${context}: nenhum item reconhecido`)
  }
  return items
}

export const parseEvents = (data: unknown) => parseList(eventSchema, data, 'eventos')
export const parseTags = (data: unknown) => parseList(tagSchema, data, 'tags')
export const parseAlbums = (data: unknown) =>
  parseList(albumSchema, data, 'álbuns').filter((album) => album.photos.length > 0)

export function parseEventDetail(data: unknown): EventDetail {
  const result = z
    .object({ evento: eventSchema, tags: z.array(z.unknown()).catch([]) })
    .safeParse(data)
  if (!result.success) throw new ApiError('invalid-response', 'detalhe: formato inesperado')
  return { event: result.data.evento, tags: validItems(tagSchema, result.data.tags) }
}

export function parseTagsByEvent(data: unknown): TagsByEvent {
  const result = z.record(z.string(), z.array(z.unknown()).catch([])).safeParse(data)
  if (!result.success) throw new ApiError('invalid-response', 'tags por evento: formato inesperado')
  return Object.fromEntries(
    Object.entries(result.data).map(([id, tags]) => [id, validItems(tagSchema, tags)])
  )
}
