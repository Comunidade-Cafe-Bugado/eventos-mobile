import AsyncStorage from '@react-native-async-storage/async-storage'
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native'
import { createEventInCalendarAsync } from 'expo-calendar/legacy'
import { Alert, Linking, Share } from 'react-native'

import { FavouritesScreen } from '@/features/favourites/FavouritesScreen'
import { useFavourites } from '@/features/favourites/store'
import { eventDto, eventItem } from '@/test/fixtures'
import { mockApi } from '@/test/http'
import { renderScreen } from '@/test/render'

import { EventDetailScreen } from '../EventDetailScreen'
import { ExploreScreen } from '../ExploreScreen'
import { HomeScreen } from '../HomeScreen'

const mockRouter = { push: jest.fn(), navigate: jest.fn(), replace: jest.fn() }
const mockParams = { slug: 'encontro-de-react' }
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
}))

const python = eventDto({
  id: 'id-2',
  slug: 'python',
  nome: 'Noite de Python',
  descricao: null,
  modalidade: 'Online',
  cidade: null,
  estado: null,
  endereco: null,
})
const api = {
  '/events/upcoming': { body: [eventDto(), python] },
  '/events/featured': { body: [] },
  '/events/tags-map': { body: { 'id-2': [{ id: 't1', nome: 'Python', cor: null }] } },
  '/tags': { body: [{ id: 't1', nome: 'Python', cor: null }] },
  '/detail': { body: { evento: eventDto(), tags: [{ id: 't2', nome: 'React', cor: null }] } },
  '/recommended': { body: [] },
}
const card = (name: RegExp) => screen.queryByRole('button', { name })

beforeEach(async () => {
  jest.clearAllMocks()
  await AsyncStorage.clear()
  useFavourites.setState({ items: [], hydrated: true, saveFailed: false })
  jest.spyOn(Alert, 'alert').mockImplementation(() => {})
})

describe('Início', () => {
  it('mostra os próximos eventos e abre o detalhe', async () => {
    mockApi(api)
    await renderScreen(<HomeScreen />)
    const button = await screen.findByRole('button', { name: /^Encontro de React\./ })
    await fireEvent.press(button)
    expect(mockRouter.push).toHaveBeenCalledWith({
      pathname: '/eventos/[slug]',
      params: { slug: 'encontro-de-react' },
    })
  })

  it('explica a falha e se recupera ao tentar de novo', async () => {
    mockApi({ ...api, '/events/upcoming': 'network-error' })
    await renderScreen(<HomeScreen />)
    expect(await screen.findByText('Os eventos não carregaram')).toBeOnTheScreen()
    mockApi(api)
    await fireEvent.press(screen.getByRole('button', { name: 'Tentar novamente' }))
    expect(await screen.findByText('Encontro de React')).toBeOnTheScreen()
  })

  it('mostra o estado vazio', async () => {
    mockApi({ ...api, '/events/upcoming': { body: [] } })
    await renderScreen(<HomeScreen />)
    expect(await screen.findByText('Nenhum evento marcado')).toBeOnTheScreen()
  })
})

describe('Explorar', () => {
  it('busca, avisa quando nada combina e limpa', async () => {
    mockApi(api)
    await renderScreen(<ExploreScreen />)
    expect(await screen.findByText('2 eventos')).toBeOnTheScreen()

    await fireEvent.changeText(screen.getByTestId('search-input'), 'python')
    expect(await screen.findByText('1 evento')).toBeOnTheScreen()
    expect(card(/^Encontro de React\./)).toBeNull()

    await fireEvent.changeText(screen.getByTestId('search-input'), 'cobol')
    expect(await screen.findByText('Nada com esses critérios')).toBeOnTheScreen()
    await fireEvent.press(screen.getByRole('button', { name: 'Limpar busca e filtros' }))
    expect(await screen.findByText('2 eventos')).toBeOnTheScreen()
  })

  it('aplica filtros combinados e indica quantos estão ativos', async () => {
    mockApi(api)
    await renderScreen(<ExploreScreen />)
    await screen.findByText('2 eventos')
    await fireEvent.press(screen.getByRole('button', { name: 'Filtros' }))
    await fireEvent.press(await screen.findByRole('radio', { name: 'Python' }))
    await fireEvent.press(screen.getByRole('radio', { name: 'Online' }))
    await fireEvent.press(screen.getByRole('button', { name: 'Ver eventos' }))
    expect(await screen.findByText('1 evento')).toBeOnTheScreen()
    expect(screen.getByRole('button', { name: 'Filtros, 2 ativos' })).toBeOnTheScreen()
  })
})

describe('Detalhes', () => {
  it('mostra os dados, inscreve, compartilha e agenda', async () => {
    mockApi(api)
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined as never)
    const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: 'sharedAction' } as never)
    await renderScreen(<EventDetailScreen />)
    expect(await screen.findByText('terça-feira, 10 de março de 2099')).toBeOnTheScreen()
    expect(screen.getByText('Rua das Flores, 10, Recife, PE')).toBeOnTheScreen()

    await fireEvent.press(screen.getByRole('button', { name: 'Fazer inscrição' }))
    expect(openURL).toHaveBeenCalledWith('https://example.com/inscricao')

    await fireEvent.press(screen.getByRole('button', { name: 'Compartilhar' }))
    expect(share.mock.calls[0]?.[0].message).toContain('/eventos/encontro-de-react')

    await fireEvent.press(screen.getByRole('button', { name: 'Pôr na agenda' }))
    expect(createEventInCalendarAsync).toHaveBeenCalledTimes(1)
    expect(Alert.alert).not.toHaveBeenCalled()
  })

  it('avisa quando não há aplicativo de calendário', async () => {
    mockApi(api)
    jest.mocked(createEventInCalendarAsync).mockRejectedValueOnce(new Error('sem app'))
    await renderScreen(<EventDetailScreen />)
    await fireEvent.press(await screen.findByRole('button', { name: 'Pôr na agenda' }))
    await waitFor(() =>
      expect(Alert.alert).toHaveBeenCalledWith(
        'Não foi possível abrir a agenda',
        expect.any(String)
      )
    )
  })

  it('evento encerrado não oferece agenda', async () => {
    mockApi({
      ...api,
      '/detail': { body: { evento: eventDto({ data_evento: '10/03/2020' }), tags: [] } },
    })
    await renderScreen(<EventDetailScreen />)
    expect(await screen.findByText('Este evento já aconteceu.')).toBeOnTheScreen()
    expect(screen.queryByRole('button', { name: 'Pôr na agenda' })).toBeNull()
  })

  it('trata evento inexistente', async () => {
    mockApi({ ...api, '/detail': { status: 404, body: {} } })
    await renderScreen(<EventDetailScreen />)
    expect(await screen.findByText('Evento não encontrado')).toBeOnTheScreen()
  })

  it('sem internet, mostra o favorito salvo', async () => {
    mockApi({ '/': 'network-error' })
    useFavourites.getState().toggle(eventItem())
    await renderScreen(<EventDetailScreen />)
    expect(await screen.findByText(/Mostrando os dados salvos/)).toBeOnTheScreen()
    expect(screen.getByText('Encontro de React')).toBeOnTheScreen()
  })
})

describe('Favoritos', () => {
  it('favorita na lista e vê o cartão na aba, mesmo sem internet', async () => {
    mockApi(api)
    const home = await renderScreen(<HomeScreen />)
    await fireEvent.press(
      await screen.findByRole('button', { name: 'Adicionar Encontro de React aos favoritos' })
    )
    await home.unmount()

    mockApi({ '/': 'network-error' })
    await renderScreen(<FavouritesScreen />)
    expect(await screen.findByText(/Sem atualização agora/)).toBeOnTheScreen()
    await fireEvent.press(
      screen.getByRole('button', { name: 'Remover Encontro de React dos favoritos' })
    )
    expect(await screen.findByText('Nenhum favorito ainda')).toBeOnTheScreen()
  })

  it('espera a leitura do aparelho antes de dizer que está vazio', async () => {
    mockApi(api)
    useFavourites.setState({ hydrated: false })
    await renderScreen(<FavouritesScreen />)
    expect(screen.queryByText('Nenhum favorito ainda')).toBeNull()
    await act(() => useFavourites.setState({ hydrated: true }))
    expect(screen.getByText('Nenhum favorito ainda')).toBeOnTheScreen()
  })
})
