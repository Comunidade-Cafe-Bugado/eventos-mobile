import { fireEvent, screen } from '@testing-library/react-native'

import { mockApi } from '@/test/http'
import { renderScreen } from '@/test/render'

import { AlbumScreen } from '../AlbumScreen'
import { GalleryScreen } from '../GalleryScreen'

const mockRouter = { push: jest.fn(), replace: jest.fn() }
const mockParams = { id: 'album' }
jest.mock('expo-router', () => ({
  Stack: { Screen: () => null },
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
}))

const photo = (id: string, legenda: string | null) => ({
  id,
  legenda,
  ordem: 0,
  url: `https://example.com/${id}.webp`,
})
const albums = {
  body: [
    {
      id: 'album',
      evento_nome: 'Meetup',
      evento_data: '29/09/2026',
      fotos: [photo('a', null), photo('b', 'Plateia')],
    },
  ],
}

it('lista álbuns e abre um deles', async () => {
  mockApi({ '/gallery': albums })
  await renderScreen(<GalleryScreen />)
  await fireEvent.press(await screen.findByRole('button', { name: 'Meetup. 29/09/2026, 2 fotos' }))
  expect(mockRouter.push).toHaveBeenCalledWith({
    pathname: '/galeria/[id]',
    params: { id: 'album' },
  })
})

it('navega entre as fotos com descrição acessível', async () => {
  mockApi({ '/gallery': albums })
  await renderScreen(<AlbumScreen />)
  await fireEvent.press(await screen.findByLabelText('Foto 1 de 2 de Meetup'))
  expect(await screen.findByText('1 de 2')).toBeOnTheScreen()
  await fireEvent.press(screen.getByRole('button', { name: 'Próxima' }))
  expect(screen.getByText('2 de 2')).toBeOnTheScreen()
  expect(screen.queryByRole('button', { name: 'Próxima' })).toBeNull()
  await fireEvent.press(screen.getByRole('button', { name: 'Fechar' }))
  expect(screen.queryByText('2 de 2')).toBeNull()
})

it('mostra o erro da galeria', async () => {
  mockApi({ '/gallery': { status: 500, body: {} } })
  await renderScreen(<GalleryScreen />)
  expect(await screen.findByText('A galeria não carregou')).toBeOnTheScreen()
})
