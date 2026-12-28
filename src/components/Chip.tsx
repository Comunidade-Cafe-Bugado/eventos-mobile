import { Pressable, StyleSheet } from 'react-native'

import { radius, space, TOUCH_TARGET } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import { Check } from './icons'
import { Text } from './Text'

type Props = { label: string; selected: boolean; onPress: () => void }

/** Opção selecionável de um grupo de escolha única. */
export function Chip({ label, selected, onPress }: Props) {
  const { colors } = useTheme()
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.action : colors.surface,
          borderColor: selected ? colors.action : colors.border,
        },
      ]}
    >
      {selected && <Check size={16} color={colors.onAction} />}
      <Text variant="label" tone={selected ? 'onAction' : 'text'}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  chip: {
    minHeight: TOUCH_TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    paddingHorizontal: space.md,
    borderRadius: radius.control,
    borderWidth: 1,
  },
})
