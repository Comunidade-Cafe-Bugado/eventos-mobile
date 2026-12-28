import { useRouter } from 'expo-router'

import { Button } from '@/components/Button'
import { EmptyState } from '@/components/StateViews'

export default function NotFoundScreen() {
  const router = useRouter()
  return (
    <EmptyState title="Esta página não existe" message="O link pode estar incompleto ou antigo.">
      <Button label="Ir para o início" onPress={() => router.replace('/')} />
    </EmptyState>
  )
}
