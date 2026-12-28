import { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import { reportError } from '@/services/monitoring'
import { useTheme } from '@/theme/useTheme'

import { Button } from './Button'
import { EmptyState } from './StateViews'

type Props = { error: Error; retry: () => Promise<void> }

export function RouteErrorBoundary({ error, retry }: Props) {
  const { colors } = useTheme()
  useEffect(() => reportError(error, 'render'), [error])
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.background }}>
      <EmptyState title="Algo quebrou nesta tela" message="Seus favoritos continuam guardados.">
        <Button label="Tentar novamente" onPress={() => void retry()} />
      </EmptyState>
    </SafeAreaView>
  )
}
