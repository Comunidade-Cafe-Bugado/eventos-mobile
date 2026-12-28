import { fireEvent, screen } from '@testing-library/react-native'
import { Linking } from 'react-native'

import { renderScreen } from '@/test/render'

import { AboutScreen } from '../AboutScreen'

it('abre a política de privacidade', async () => {
  const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue()
  await renderScreen(<AboutScreen />)

  await fireEvent.press(screen.getByRole('button', { name: 'Política de privacidade' }))
  expect(openURL).toHaveBeenCalledWith(expect.stringMatching(/\/blob\/main\/PRIVACIDADE\.md$/))
})
