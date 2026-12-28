import { eventDto, eventItem } from '@/test/fixtures'
import { mockApi } from '@/test/http'

import {
  fetchAlbums,
  fetchEventDetail,
  fetchFeaturedEvents,
  fetchTagsByEvent,
  fetchUpcomingEvents,
  UPCOMING_PAGE_SIZE,
} from '../eventos'

const page = (start: number, count: number) =>
  Array.from({ length: count }, (_, i) => eventDto({ id: `id-${start + i}` }))

describe('próximos eventos', () => {
  it('percorre todas as páginas', async () => {
    const fetchMock = mockApi({
      '/events/upcoming': (url) => {
        const offset = Number(url.searchParams.get('offset'))
        return { body: page(offset, offset === 0 ? UPCOMING_PAGE_SIZE : 3) }
      },
    })
    await expect(fetchUpcomingEvents()).resolves.toHaveLength(UPCOMING_PAGE_SIZE + 3)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('para com erro se a paginação não avança', async () => {
    const fetchMock = mockApi({ '/events/upcoming': { body: page(0, UPCOMING_PAGE_SIZE) } })
    await expect(fetchUpcomingEvents()).rejects.toMatchObject({ kind: 'invalid-response' })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('aceita lista vazia', async () => {
    mockApi({ '/events/upcoming': { body: [] } })
    await expect(fetchUpcomingEvents()).resolves.toEqual([])
  })
})

describe('mapeamento', () => {
  it('converte o DTO completo', async () => {
    mockApi({ '/events/featured': { body: [eventDto()] } })
    await expect(fetchFeaturedEvents()).resolves.toEqual([eventItem()])
  })

  it('degrada campos ausentes ou inválidos sem perder o evento', async () => {
    mockApi({
      '/events/featured': {
        body: [
          {
            id: 'a',
            nome: ' Só nome ',
            data_evento: '31/02/2027',
            horario: 9,
            link: 'javascript:x',
          },
          { id: 'sem-nome' },
        ],
      },
    })
    const events = await fetchFeaturedEvents()
    expect(events).toHaveLength(1)
    expect(events[0]).toMatchObject({
      slug: 'a',
      name: 'Só nome',
      date: null,
      rawDate: '31/02/2027',
      time: null,
      link: null,
      city: null,
    })
  })

  it.each([{ body: {} }, { body: [{ foo: 1 }] }, { body: null }])(
    'recusa contrato desconhecido %j',
    async (reply) => {
      mockApi({ '/events/featured': reply })
      await expect(fetchFeaturedEvents()).rejects.toMatchObject({ kind: 'invalid-response' })
    }
  )

  it('lê o detalhe e apara o nome das tags', async () => {
    mockApi({
      '/detail': {
        body: { evento: eventDto(), tags: [{ id: 't', nome: 'IA ', cor: null }, null] },
      },
    })
    await expect(fetchEventDetail('a/b')).resolves.toEqual({
      event: eventItem(),
      tags: [{ id: 't', name: 'IA' }],
    })
  })

  it('lê o mapa de tags', async () => {
    mockApi({ '/tags-map': { body: { 'id-1': [{ id: 't', nome: 'IA' }], 'id-2': 'x' } } })
    await expect(fetchTagsByEvent()).resolves.toEqual({
      'id-1': [{ id: 't', name: 'IA' }],
      'id-2': [],
    })
  })

  it('omite álbum sem fotos e ordena as fotos', async () => {
    const photo = (id: string, ordem: number) => ({ id, ordem, url: `https://a.com/${id}.webp` })
    mockApi({
      '/gallery': {
        body: [
          { id: 'vazio', evento_nome: null, fotos: [] },
          { id: 'cheio', evento_nome: null, fotos: [photo('b', 2), photo('a', 1)] },
        ],
      },
    })
    const albums = await fetchAlbums()
    expect(albums.map((album) => album.id)).toEqual(['cheio'])
    expect(albums[0]?.title).toBe('Álbum da comunidade')
    expect(albums[0]?.photos.map((item) => item.id)).toEqual(['a', 'b'])
  })
})
