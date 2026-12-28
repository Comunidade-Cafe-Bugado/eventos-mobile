import { useRouter } from 'expo-router'
import { memo } from 'react'
import { Pressable, View } from 'react-native'

import { RemoteImage } from '@/components/RemoteImage'
import { Text } from '@/components/Text'
import { FavouriteButton } from '@/features/favourites/FavouriteButton'
import { radius, space, type Colors } from '@/theme/tokens'
import { useThemedStyles } from '@/theme/useTheme'
import type { EventItem, Tag } from '@/types/event'
import { civilDateParts, isPastDate } from '@/utils/eventDate'

import { dateLabel, placeLabel, timeLabel } from './format'

const MAX_TAGS = 3

type Props = { event: EventItem; tags?: Tag[]; width?: number }

/** Cartão em forma de ingresso: a data fica no canhoto, separada pelo picote. */
export const EventCard = memo(function EventCard({ event, tags = [], width }: Props) {
  const router = useRouter()
  const styles = useThemedStyles(createStyles)
  const date = event.date ? civilDateParts(event.date) : null
  const isPast = isPastDate(event.date)
  const place = placeLabel(event)

  const summary = [event.name, isPast && 'Encerrado', dateLabel(event), timeLabel(event), place]
    .filter(Boolean)
    .join('. ')

  return (
    <View style={[styles.card, width !== undefined && { width }]}>
      <Pressable
        testID={`event-card-${event.slug}`}
        accessibilityRole="button"
        accessibilityLabel={summary}
        accessibilityHint="Abre os detalhes do evento"
        onPress={() => router.push({ pathname: '/eventos/[slug]', params: { slug: event.slug } })}
        style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
      >
        <RemoteImage url={event.imageUrl} style={styles.image} />
        <View style={styles.ticket}>
          <View style={styles.stub}>
            {date ? (
              <>
                <Text variant="label" tone="onAction">
                  {date.weekday.slice(0, 3)}
                </Text>
                <Text variant="title" tone="onAction">
                  {date.day}
                </Text>
                <Text variant="label" tone="onAction">
                  {date.monthName.slice(0, 3)}
                </Text>
              </>
            ) : (
              <Text variant="label" tone="onAction" style={styles.noDate}>
                {event.rawDate ?? 'A definir'}
              </Text>
            )}
          </View>
          <View style={styles.perforation} />
          <View style={styles.info}>
            <Text variant="cardTitle" numberOfLines={3}>
              {event.name}
            </Text>
            <Text variant="label" tone="textMuted">
              {isPast ? 'Encerrado' : timeLabel(event)}
            </Text>
            {place && (
              <Text variant="label" tone="textMuted">
                {place}
              </Text>
            )}
            {tags.length > 0 && (
              <Text variant="label" tone="accent" numberOfLines={2}>
                {tags
                  .slice(0, MAX_TAGS)
                  .map((tag) => tag.name)
                  .join(', ')}
              </Text>
            )}
          </View>
        </View>
      </Pressable>
      <View style={styles.favourite}>
        <FavouriteButton event={event} />
      </View>
    </View>
  )
})

const createStyles = (colors: Colors) =>
  ({
    card: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: radius.card,
      overflow: 'hidden',
    },
    pressable: { flexGrow: 1 },
    pressed: { opacity: 0.8 },
    image: { height: 136 },
    ticket: { flexDirection: 'row', flexGrow: 1 },
    stub: {
      minWidth: 76,
      paddingHorizontal: space.sm,
      paddingVertical: space.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.action,
    },
    noDate: { maxWidth: 88, textAlign: 'center' },
    // Bolinhas da cor do cartão sobre a divisa formam o picote.
    perforation: {
      width: 0,
      marginLeft: -3,
      borderLeftWidth: 5,
      borderStyle: 'dotted',
      borderColor: colors.surface,
    },
    info: { flex: 1, gap: space.xs, padding: space.md },
    favourite: { position: 'absolute', top: space.sm, right: space.sm },
  }) as const
