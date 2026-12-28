import AsyncStorage from '@react-native-async-storage/async-storage'

import { eventItem } from '@/test/fixtures'

import { useFavourites } from '../store'

const state = () => useFavourites.getState()
const saved = async () => JSON.parse((await AsyncStorage.getItem('favourites')) ?? 'null')
/** Simula reabrir o app: memória limpa e nova leitura do aparelho. */
async function restart() {
  const raw = await AsyncStorage.getItem('favourites')
  useFavourites.setState({ items: [], hydrated: false, saveFailed: false })
  if (raw === null) await AsyncStorage.removeItem('favourites')
  else await AsyncStorage.setItem('favourites', raw)
  await useFavourites.persist.rehydrate()
}

beforeEach(async () => {
  await AsyncStorage.clear()
  await restart()
})

it('adiciona, remove e sobrevive ao reinício', async () => {
  state().toggle(eventItem())
  await restart()
  expect(state().hydrated).toBe(true)
  expect(state().items).toMatchObject([{ id: 'id-1', name: 'Encontro de React', city: 'Recife' }])
  expect(state().items[0]).not.toHaveProperty('description')

  state().toggle(eventItem())
  await restart()
  expect(state().items).toEqual([])
})

it('ignora toques antes de ler o aparelho', () => {
  useFavourites.setState({ hydrated: false })
  state().toggle(eventItem())
  expect(state().items).toEqual([])
})

it('recupera-se de JSON corrompido e guarda uma cópia', async () => {
  await AsyncStorage.setItem('favourites', '{quebrado')
  await useFavourites.persist.rehydrate()
  expect(state()).toMatchObject({ hydrated: true, items: [] })
  expect(await AsyncStorage.getItem('favourites.corrupted')).toBe('{quebrado')
})

it('descarta só os itens inválidos e migra versões antigas', async () => {
  const items = [eventItem(), { id: 'sem-nome' }, null]
  await AsyncStorage.setItem('favourites', JSON.stringify({ state: { items }, version: 0 }))
  await useFavourites.persist.rehydrate()
  expect(state().items.map((item) => item.id)).toEqual(['id-1'])
  expect(await saved()).toMatchObject({ version: 1 })
})

it('atualiza favoritos com dados novos e não grava sem mudança', async () => {
  state().toggle(eventItem())
  state().refresh([eventItem({ time: '20:00' }), eventItem({ id: 'outro' })])
  expect(state().items).toMatchObject([{ id: 'id-1', time: '20:00' }])

  const before = state().items
  state().refresh([eventItem({ time: '20:00' })])
  expect(state().items).toBe(before)
})

it('avisa quando não consegue gravar e limpa o aviso depois', async () => {
  jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('disco cheio'))
  state().toggle(eventItem())
  await new Promise(process.nextTick)
  // A própria atualização do aviso grava de novo; com o disco livre, o aviso some.
  await new Promise(setImmediate)
  expect(state().saveFailed).toBe(false)
  expect((await saved()).state.items).toHaveLength(1)

  const { setItem } = AsyncStorage
  AsyncStorage.setItem = () => Promise.reject(new Error('disco cheio'))
  state().toggle(eventItem())
  await new Promise(setImmediate)
  expect(state().saveFailed).toBe(true)
  AsyncStorage.setItem = setItem
})
