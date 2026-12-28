import NetInfo from '@react-native-community/netinfo'
import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query'
import { AppState } from 'react-native'

import { isTransient } from '@/services/api/errors'

export const MAX_RETRIES = 2
const MINUTE = 60_000

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // A API responde com Cache-Control de 60 s e limita a 60 chamadas por minuto.
        staleTime: 5 * MINUTE,
        gcTime: 60 * MINUTE,
        retry: (failures, error) => failures < MAX_RETRIES && isTransient(error),
        retryDelay: (attempt) => 1000 * 2 ** attempt,
        // 'online' deixaria a tela carregando para sempre sem internet; assim o erro aparece.
        networkMode: 'always',
        refetchOnReconnect: true,
      },
    },
  })

/** Liga o TanStack Query ao ciclo de vida e à rede do aparelho. */
export function connectQueryToDevice() {
  onlineManager.setEventListener((setOnline) =>
    NetInfo.addEventListener((state) => setOnline(state.isConnected !== false))
  )
  const subscription = AppState.addEventListener('change', (status) =>
    focusManager.setFocused(status === 'active')
  )
  return () => subscription.remove()
}
