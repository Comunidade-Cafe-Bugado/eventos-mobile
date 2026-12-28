import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'

import { useFavourites } from '@/features/favourites/store'
import {
  fetchEventDetail,
  fetchFeaturedEvents,
  fetchRecommendedEvents,
  fetchTags,
  fetchTagsByEvent,
  fetchUpcomingEvents,
} from '@/services/api/eventos'

/** Próximos eventos. Cada leitura também atualiza os favoritos guardados no aparelho. */
export function useUpcomingEvents() {
  const query = useQuery({
    queryKey: ['events', 'upcoming'],
    queryFn: ({ signal }) => fetchUpcomingEvents(signal),
  })
  const refresh = useFavourites((state) => state.refresh)
  const hydrated = useFavourites((state) => state.hydrated)
  useEffect(() => {
    if (query.data && hydrated) refresh(query.data)
  }, [query.data, hydrated, refresh])
  return query
}

export const useFeaturedEvents = () =>
  useQuery({
    queryKey: ['events', 'featured'],
    queryFn: ({ signal }) => fetchFeaturedEvents(signal),
  })

export function useEventDetail(slugOrId: string) {
  const query = useQuery({
    queryKey: ['events', 'detail', slugOrId],
    queryFn: ({ signal }) => fetchEventDetail(slugOrId, signal),
    enabled: slugOrId !== '',
  })
  const refresh = useFavourites((state) => state.refresh)
  useEffect(() => {
    if (query.data) refresh([query.data.event])
  }, [query.data, refresh])
  return query
}

export const useRecommendedEvents = (eventId: string | undefined) =>
  useQuery({
    queryKey: ['events', 'recommended', eventId],
    queryFn: ({ signal }) => fetchRecommendedEvents(eventId ?? '', signal),
    enabled: eventId !== undefined,
  })

export const useTags = () =>
  useQuery({ queryKey: ['tags'], queryFn: ({ signal }) => fetchTags(signal) })

export const useTagsByEvent = () =>
  useQuery({ queryKey: ['tags', 'by-event'], queryFn: ({ signal }) => fetchTagsByEvent(signal) })
