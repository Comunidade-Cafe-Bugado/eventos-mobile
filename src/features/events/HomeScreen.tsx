import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import { useMemo } from 'react'
import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import logo from '@assets/logo.png'

import { Button, IconButton } from '@/components/Button'
import { Images, Settings } from '@/components/icons'
import { EmptyState, ErrorState, LoadingState, Notice } from '@/components/StateViews'
import { Text } from '@/components/Text'
import { useRefresh } from '@/components/useRefresh'
import { space } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'
import { compareByDate, isPastDate } from '@/utils/eventDate'

import { EventCard } from './EventCard'
import { useFeaturedEvents, useTagsByEvent, useUpcomingEvents } from './queries'

const HOME_LIMIT = 10
const MAX_CARD_WIDTH = 300

export function HomeScreen() {
  const router = useRouter()
  const { colors } = useTheme()
  const { width } = useWindowDimensions()
  const upcoming = useUpcomingEvents()
  const featured = useFeaturedEvents()
  const tagsByEvent = useTagsByEvent()
  const { refreshing, onRefresh } = useRefresh(
    upcoming.refetch,
    featured.refetch,
    tagsByEvent.refetch
  )

  const next = useMemo(
    () =>
      (upcoming.data ?? [])
        .filter((event) => !isPastDate(event.date))
        .sort(compareByDate)
        .slice(0, HOME_LIMIT),
    [upcoming.data]
  )
  // O endpoint de destaques não traz local nem modalidade; completamos com a lista de próximos.
  const highlights = useMemo(() => {
    const byId = new Map(upcoming.data?.map((event) => [event.id, event]))
    return (featured.data ?? [])
      .map((event) => byId.get(event.id) ?? event)
      .filter((event) => !isPastDate(event.date))
  }, [featured.data, upcoming.data])

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.accent]} />
        }
      >
        <View style={styles.header}>
          <Image
            source={logo}
            style={styles.logo}
            contentFit="contain"
            contentPosition="left"
            accessibilityLabel="Eventos Café Bugado"
          />
          <View style={styles.headerActions}>
            <IconButton label="Galeria" icon={Images} onPress={() => router.push('/galeria')} />
            <IconButton
              label="Preferências"
              icon={Settings}
              onPress={() => router.push('/preferencias')}
            />
          </View>
        </View>
        <View style={styles.section}>
          <Text variant="title">Qual é o próximo evento de tecnologia da sua agenda?</Text>
          <Button label="Explorar eventos" onPress={() => router.navigate('/explorar')} />
        </View>

        {upcoming.isError && upcoming.data && (
          <View style={styles.section}>
            <Notice>Não deu para atualizar. Estes dados podem estar desatualizados.</Notice>
          </View>
        )}

        {highlights.length > 0 && (
          <View style={styles.group}>
            <Text variant="heading" style={styles.inset}>
              Destaques
            </Text>
            <FlatList
              horizontal
              data={highlights}
              keyExtractor={(event) => event.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carousel}
              renderItem={({ item }) => (
                <EventCard
                  event={item}
                  tags={tagsByEvent.data?.[item.id]}
                  width={Math.min(width - space.xxl * 2, MAX_CARD_WIDTH)}
                />
              )}
            />
          </View>
        )}
        {featured.isError && !featured.data && !upcoming.isError && (
          <ErrorState
            title="Os destaques não carregaram"
            error={featured.error}
            onRetry={() => void featured.refetch()}
          />
        )}

        <View style={styles.section}>
          <Text variant="heading">Próximos eventos</Text>
          {upcoming.isPending && <LoadingState label="Carregando eventos" />}
          {upcoming.isError && !upcoming.data && (
            <ErrorState
              title="Os eventos não carregaram"
              error={upcoming.error}
              onRetry={onRefresh}
            />
          )}
          {upcoming.data && next.length === 0 && (
            <EmptyState
              title="Nenhum evento marcado"
              message="Assim que a comunidade publicar um evento, ele aparece aqui."
            />
          )}
          {next.map((event) => (
            <EventCard key={event.id} event={event} tags={tagsByEvent.data?.[event.id]} />
          ))}
          {(upcoming.data?.length ?? 0) > next.length && (
            <Button
              variant="secondary"
              label="Ver todos os eventos"
              onPress={() => router.navigate('/explorar')}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { gap: space.xl, paddingBottom: space.xxl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: space.lg,
    paddingRight: space.xs,
    paddingTop: space.sm,
  },
  logo: { flex: 1, height: 72, maxWidth: 180 },
  headerActions: { flexDirection: 'row' },
  section: { paddingHorizontal: space.lg, gap: space.lg },
  group: { gap: space.md },
  inset: { paddingHorizontal: space.lg },
  carousel: { paddingHorizontal: space.lg, gap: space.md },
})
