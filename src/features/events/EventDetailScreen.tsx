import { useQueryClient } from '@tanstack/react-query'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useMemo, type ReactNode } from 'react'
import { Alert, RefreshControl, ScrollView, Share, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Button } from '@/components/Button'
import { CalendarPlus, ExternalLink, Share as ShareIcon } from '@/components/icons'
import { RemoteImage } from '@/components/RemoteImage'
import { RichText } from '@/components/RichText'
import { EmptyState, ErrorState, LoadingState, Notice } from '@/components/StateViews'
import { Text } from '@/components/Text'
import { useRefresh } from '@/components/useRefresh'
import { FavouriteButton } from '@/features/favourites/FavouriteButton'
import { snapshotToEvent, useFavourites } from '@/features/favourites/store'
import { isNotFound } from '@/services/api/errors'
import { reportError } from '@/services/monitoring'
import { radius, space, type Colors } from '@/theme/tokens'
import { useTheme, useThemedStyles } from '@/theme/useTheme'
import type { EventItem } from '@/types/event'
import { isPastDate } from '@/utils/eventDate'
import { openExternalUrl } from '@/utils/openUrl'

import { DEFAULT_DURATION_HOURS, openCalendarForm } from './calendar'
import { EventCard } from './EventCard'
import { dateLabel, fullAddress, isOnline, shareMessage, timeLabel } from './format'
import { useEventDetail, useRecommendedEvents } from './queries'

const matches = (slugOrId: string) => (event: { id: string; slug: string }) =>
  event.slug === slugOrId || event.id === slugOrId

/** Dados que já estão no aparelho, para mostrar algo enquanto carrega ou sem internet. */
function useLocalEvent(slugOrId: string): EventItem | undefined {
  const queryClient = useQueryClient()
  const favourite = useFavourites((state) => state.items.find(matches(slugOrId)))
  return useMemo(() => {
    const cached = queryClient.getQueryData<EventItem[]>(['events', 'upcoming'])
    return cached?.find(matches(slugOrId)) ?? (favourite && snapshotToEvent(favourite))
  }, [queryClient, slugOrId, favourite])
}

export function EventDetailScreen() {
  const router = useRouter()
  const params = useLocalSearchParams<{ slug: string }>()
  const slug = params.slug ?? ''
  const detail = useEventDetail(slug)
  const local = useLocalEvent(slug)

  if (isNotFound(detail.error) || slug === '') {
    return (
      <EmptyState
        title="Evento não encontrado"
        message="Ele pode ter sido removido ou o link está incompleto."
      >
        <Button label="Ver outros eventos" onPress={() => router.navigate('/explorar')} />
      </EmptyState>
    )
  }

  const event = detail.data?.event ?? local
  if (event) {
    return (
      <EventDetail
        event={event}
        tags={detail.data?.tags.map((tag) => tag.name) ?? []}
        isOutdated={detail.isError}
        refetch={detail.refetch}
      />
    )
  }
  return detail.isError ? (
    <ErrorState
      title="O evento não carregou"
      error={detail.error}
      onRetry={() => void detail.refetch()}
    />
  ) : (
    <LoadingState label="Carregando evento" />
  )
}

type DetailProps = {
  event: EventItem
  tags: string[]
  isOutdated: boolean
  refetch: () => Promise<unknown>
}

function EventDetail({ event, tags, isOutdated, refetch }: DetailProps) {
  const { colors } = useTheme()
  const styles = useThemedStyles(createStyles)
  const recommended = useRecommendedEvents(event.id)
  const { refreshing, onRefresh } = useRefresh(refetch, recommended.refetch)
  const isPast = isPastDate(event.date)
  const address = fullAddress(event)

  const share = async () => {
    try {
      await Share.share({ message: shareMessage(event), title: event.name })
    } catch (error) {
      reportError(error, 'share')
      Alert.alert('Não foi possível compartilhar', 'Tente de novo em instantes.')
    }
  }
  const addToCalendar = async () => {
    try {
      await openCalendarForm(event)
    } catch (error) {
      reportError(error, 'calendar')
      Alert.alert(
        'Não foi possível abrir a agenda',
        'Verifique se há um aplicativo de calendário instalado e ativo neste aparelho.'
      )
    }
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <ScrollView
        testID="event-detail"
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.accent]} />
        }
      >
        <RemoteImage url={event.imageUrl} style={styles.image} contentFit="contain" />
        <View style={styles.titleRow}>
          <Text variant="title" style={styles.title}>
            {event.name}
          </Text>
          <FavouriteButton event={event} />
        </View>

        {isOutdated && (
          <Notice>Mostrando os dados salvos no aparelho. Puxe a tela para atualizar.</Notice>
        )}
        {isPast && <Notice>Este evento já aconteceu.</Notice>}

        <View style={styles.facts}>
          <Fact label="Data">{dateLabel(event)}</Fact>
          <Fact label="Horário">
            {event.time ? `${timeLabel(event)} (horário de Brasília)` : timeLabel(event)}
          </Fact>
          {event.mode && <Fact label="Modalidade">{event.mode}</Fact>}
          {address !== '' && <Fact label="Local">{address}</Fact>}
          {address === '' && isOnline(event) && event.link && (
            <Fact label="Local">O acesso é pela página de inscrição.</Fact>
          )}
          {tags.length > 0 && <Fact label="Categorias">{tags.join(', ')}</Fact>}
        </View>

        <View style={styles.actions}>
          {event.link && (
            <Button
              icon={ExternalLink}
              label={isPast ? 'Ver página do evento' : 'Fazer inscrição'}
              accessibilityHint="Abre o site do evento no navegador"
              onPress={() => void openExternalUrl(event.link)}
            />
          )}
          <View style={styles.secondaryActions}>
            {event.date && !isPast && (
              <Button
                grow
                variant="secondary"
                icon={CalendarPlus}
                label="Pôr na agenda"
                accessibilityHint="Abre o calendário do aparelho com o evento preenchido"
                onPress={() => void addToCalendar()}
              />
            )}
            <Button
              grow
              variant="secondary"
              icon={ShareIcon}
              label="Compartilhar"
              onPress={() => void share()}
            />
          </View>
          {event.date && event.time && !isPast && (
            <Text variant="label" tone="textMuted">
              Na agenda, o evento entra com {DEFAULT_DURATION_HOURS} horas de duração. Ajuste antes
              de salvar, se precisar.
            </Text>
          )}
        </View>

        {event.description && (
          <View style={styles.section}>
            <Text variant="heading">Sobre o evento</Text>
            <RichText value={event.description} />
          </View>
        )}

        {recommended.data && recommended.data.length > 0 && (
          <View style={styles.section}>
            <Text variant="heading">Veja também</Text>
            {recommended.data.map((item) => (
              <EventCard key={item.id} event={item} />
            ))}
          </View>
        )}
        {recommended.isError && !recommended.data && !isOutdated && (
          <Notice>As recomendações não carregaram. Puxe a tela para tentar de novo.</Notice>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  const styles = useThemedStyles(createStyles)
  return (
    <View style={styles.fact} accessible>
      <Text variant="label" tone="textMuted">
        {label}
      </Text>
      <Text>{children}</Text>
    </View>
  )
}

const createStyles = (colors: Colors) =>
  ({
    screen: { flex: 1 },
    content: { padding: space.lg, paddingBottom: space.xxl, gap: space.lg },
    image: { height: 200, borderRadius: radius.card },
    titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md },
    title: { flex: 1 },
    facts: {
      gap: space.md,
      padding: space.lg,
      borderRadius: radius.card,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    fact: { gap: 0 },
    actions: { gap: space.sm },
    secondaryActions: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
    section: { gap: space.md, marginTop: space.sm },
  }) as const
