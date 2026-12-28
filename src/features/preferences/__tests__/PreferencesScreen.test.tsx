import AsyncStorage from '@react-native-async-storage/async-storage'
import { fireEvent, screen } from '@testing-library/react-native'

import { renderScreen } from '@/test/render'

import { PreferencesScreen } from '../PreferencesScreen'
import { usePreferences } from '../store'

jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn() }) }))

it('escolhe o tema e lembra depois de reiniciar', async () => {
  const view = await renderScreen(<PreferencesScreen />)
  expect(screen.getByRole('radio', { name: 'Igual ao aparelho' })).toBeChecked()

  await fireEvent.press(screen.getByRole('radio', { name: 'Escuro' }))
  expect(screen.getByRole('radio', { name: 'Escuro' })).toBeChecked()
  await view.unmount()

  const raw = (await AsyncStorage.getItem('preferences')) ?? ''
  usePreferences.setState({ theme: 'system' })
  await AsyncStorage.setItem('preferences', raw)
  await usePreferences.persist.rehydrate()
  expect(usePreferences.getState().theme).toBe('dark')
})

it('ignora um tema desconhecido salvo no aparelho', async () => {
  usePreferences.setState({ theme: 'light' })
  await AsyncStorage.setItem(
    'preferences',
    JSON.stringify({ state: { theme: 'neon' }, version: 1 })
  )
  await usePreferences.persist.rehydrate()
  expect(usePreferences.getState().theme).toBe('light')
})
