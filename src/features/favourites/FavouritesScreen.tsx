import { useRouter } from 'expo-router'
import { useMemo } from 'react'
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Button } from '@/components/Button'
import { EmptyState, LoadingState, Notice } from '@/components/StateViews'
import { Text } from '@/components/Text'
import { useRefresh } from '@/components/useRefresh'
import { EventCard } from '@/features/events/EventCard'
import { useUpcomingEvents } from '@/features/events/queries'
import { space } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'
import { compareByDate, isPastDate } from '@/utils/eventDate'

import { snapshotToEvent, useFavourites } from './store'

export function FavouritesScreen() {
  const router = useRouter()
  const { colors } = useTheme()
  const { items, hydrated, saveFailed } = useFavourites()
  const upcoming = useUpcomingEvents()
  const { refreshing, onRefresh } = useRefresh(upcoming.refetch)

  // Próximos em ordem de data; encerrados no fim, do mais recente ao mais antigo.
  const events = useMemo(() => {
    const sorted = items.map(snapshotToEvent).sort(compareByDate)
    const past = sorted.filter((event) => isPastDate(event.date)).reverse()
    return [...sorted.filter((event) => !isPastDate(event.date)), ...past]
  }, [items])

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <FlatList
        data={events}
        keyExtractor={(event) => event.id}
        renderItem={({ item }) => <EventCard event={item} />}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.accent]} />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text variant="title">Favoritos</Text>
            {saveFailed && (
              <Notice>
                Não foi possível salvar a última alteração. Verifique o espaço livre do aparelho.
              </Notice>
            )}
            {upcoming.isError && events.length > 0 && (
              <Notice>Sem atualização agora. Mostrando o que está salvo no aparelho.</Notice>
            )}
          </View>
        }
        ListEmptyComponent={
          hydrated ? (
            <EmptyState
              title="Nenhum favorito ainda"
              message="Toque no coração de um evento para guardá-lo aqui, neste aparelho. Funciona até sem internet."
            >
              <Button label="Explorar eventos" onPress={() => router.navigate('/explorar')} />
            </EmptyState>
          ) : (
            <LoadingState label="Carregando favoritos" />
          )
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { gap: space.md },
  list: { padding: space.lg, paddingTop: space.md, paddingBottom: space.xxl, gap: space.lg },
})
