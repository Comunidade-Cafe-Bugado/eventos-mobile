import { Alert, Linking } from 'react-native'

import { toSafeExternalUrl } from './url'

export async function openExternalUrl(value: string | null | undefined): Promise<void> {
  const url = toSafeExternalUrl(value)
  try {
    if (!url) throw new Error('URL não permitida')
    await Linking.openURL(url)
  } catch {
    Alert.alert('Não foi possível abrir o link', url ?? 'O endereço informado não é válido.')
  }
}
