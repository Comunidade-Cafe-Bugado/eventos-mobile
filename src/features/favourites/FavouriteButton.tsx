import { Pressable, StyleSheet } from 'react-native'

import { Heart } from '@/components/icons'
import { TOUCH_TARGET } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'
import type { EventItem } from '@/types/event'

import { useFavourites } from './store'

export function FavouriteButton({ event }: { event: EventItem }) {
  const { colors } = useTheme()
  const isFavourite = useFavourites((state) => state.items.some((item) => item.id === event.id))
  const hydrated = useFavourites((state) => state.hydrated)
  const toggle = useFavourites((state) => state.toggle)

  return (
    <Pressable
      testID={`favourite-${event.slug}`}
      accessibilityRole="button"
      accessibilityLabel={`${isFavourite ? 'Remover' : 'Adicionar'} ${event.name} ${isFavourite ? 'dos' : 'aos'} favoritos`}
      accessibilityState={{ selected: isFavourite, disabled: !hydrated }}
      disabled={!hydrated}
      onPress={() => toggle(event)}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <Heart size={22} color={colors.accent} fill={isFavourite ? colors.accent : 'none'} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    width: TOUCH_TARGET,
    height: TOUCH_TARGET,
    borderRadius: TOUCH_TARGET / 2,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
})
