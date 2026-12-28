import { useQuery } from '@tanstack/react-query'

import { fetchAlbums } from '@/services/api/eventos'

export const useAlbums = () =>
  useQuery({ queryKey: ['gallery', 'albums'], queryFn: ({ signal }) => fetchAlbums(signal) })
