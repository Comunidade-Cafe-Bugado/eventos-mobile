import { z } from 'zod'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { createSafeStorage } from '@/services/storage'
import type { EventItem } from '@/types/event'
import { parseEventDate, parseEventTime } from '@/utils/eventDate'
import { toImageUrl, toSafeExternalUrl } from '@/utils/url'

const nullableText = z
  .string()
  .nullish()
  .catch(null)
  .transform((value) => value || null)

/** O que fica no aparelho: o bastante para o cartão e o detalhe sem internet. */
const snapshotSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  date: nullableText.transform(parseEventDate),
  rawDate: nullableText,
  time: nullableText.transform(parseEventTime),
  mode: nullableText,
  address: nullableText,
  city: nullableText,
  state: nullableText,
  link: nullableText.transform(toSafeExternalUrl),
  imageUrl: nullableText.transform(toImageUrl),
})

export type FavouriteSnapshot = z.output<typeof snapshotSchema>

const toSnapshot = (event: EventItem | FavouriteSnapshot): FavouriteSnapshot =>
  snapshotSchema.parse(event)

export const snapshotToEvent = (snapshot: FavouriteSnapshot): EventItem => ({
  ...snapshot,
  description: null,
})

function readPersisted(persisted: unknown): FavouriteSnapshot[] {
  const items = (persisted as { items?: unknown } | undefined)?.items
  if (!Array.isArray(items)) return []
  return items.flatMap((item) => {
    const result = snapshotSchema.safeParse(item)
    return result.success ? [result.data] : []
  })
}

type FavouritesState = {
  items: FavouriteSnapshot[]
  /** Falso até a leitura do aparelho terminar; antes disso não dá para alternar. */
  hydrated: boolean
  saveFailed: boolean
  toggle: (event: EventItem) => void
  /** Atualiza snapshots já favoritados. Só passe eventos completos (próximos ou detalhe). */
  refresh: (events: EventItem[]) => void
}

export const useFavourites = create<FavouritesState>()(
  persist(
    (set, get) => ({
      items: [],
      hydrated: false,
      saveFailed: false,
      toggle: (event) => {
        const { items, hydrated } = get()
        if (!hydrated) return
        const remaining = items.filter((item) => item.id !== event.id)
        const isRemoving = remaining.length < items.length
        set({ items: isRemoving ? remaining : [...items, toSnapshot(event)] })
      },
      refresh: (events) => {
        const { items, hydrated } = get()
        if (!hydrated || items.length === 0) return
        const byId = new Map(events.map((event) => [event.id, event]))
        const next = items.map((item) => {
          const event = byId.get(item.id)
          return event ? toSnapshot(event) : item
        })
        // Sem mudança real, não grava de novo.
        if (JSON.stringify(next) !== JSON.stringify(items)) set({ items: next })
      },
    }),
    {
      name: 'favourites',
      version: 1,
      storage: createSafeStorage<Pick<FavouritesState, 'items'>>((ok) => {
        if (useFavourites.getState().saveFailed === ok) useFavourites.setState({ saveFailed: !ok })
      }),
      partialize: ({ items }) => ({ items }),
      // Ponto de entrada para formatos antigos. Hoje só existe a versão 1, então basta validar.
      migrate: (persisted) => ({ items: readPersisted(persisted) }),
      merge: (persisted, current) => ({ ...current, items: readPersisted(persisted) }),
      onRehydrateStorage: () => () => useFavourites.setState({ hydrated: true }),
    }
  )
)
