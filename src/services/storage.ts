import AsyncStorage from '@react-native-async-storage/async-storage'
import type { PersistStorage, StorageValue } from 'zustand/middleware'

import { reportError } from './monitoring'

/**
 * Armazenamento do zustand que nunca lança: conteúdo corrompido vai para uma
 * cópia de segurança e o app começa vazio, e falha de escrita é avisada por
 * `onWriteResult` para a tela poder informar a pessoa.
 */
export function createSafeStorage<S>(onWriteResult?: (ok: boolean) => void): PersistStorage<S> {
  return {
    getItem: async (name) => {
      let raw: string | null = null
      try {
        raw = await AsyncStorage.getItem(name)
        if (raw === null) return null
        const parsed: unknown = JSON.parse(raw)
        if (parsed && typeof parsed === 'object' && 'state' in parsed) {
          return parsed as StorageValue<S>
        }
        throw new Error('envelope desconhecido')
      } catch (error) {
        reportError(error, 'storage.read')
        if (raw !== null) await AsyncStorage.setItem(`${name}.corrupted`, raw).catch(() => {})
        return null
      }
    },
    setItem: async (name, value) => {
      try {
        await AsyncStorage.setItem(name, JSON.stringify(value))
        onWriteResult?.(true)
      } catch (error) {
        reportError(error, 'storage.write')
        onWriteResult?.(false)
      }
    },
    removeItem: (name) => AsyncStorage.removeItem(name).catch(() => {}),
  }
}
