import { Pressable, StyleSheet, type PressableProps } from 'react-native'

import { radius, space, TOUCH_TARGET } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import type { LucideIcon } from './icons'
import { Text } from './Text'

type Props = Omit<PressableProps, 'children' | 'style'> & {
  label: string
  icon?: LucideIcon
  variant?: 'primary' | 'secondary'
  grow?: boolean
}

export function Button({ label, icon: Icon, variant = 'primary', grow, ...props }: Props) {
  const { colors } = useTheme()
  const isPrimary = variant === 'primary'
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      {...props}
      style={({ pressed }) => [
        styles.button,
        grow && styles.grow,
        isPrimary
          ? { backgroundColor: colors.action, borderColor: colors.action }
          : { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      {Icon && <Icon size={20} color={isPrimary ? colors.onAction : colors.accent} />}
      <Text variant="button" tone={isPrimary ? 'onAction' : 'accent'} style={styles.label}>
        {label}
      </Text>
    </Pressable>
  )
}

type IconButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string
  icon: LucideIcon
}

export function IconButton({ label, icon: Icon, ...props }: IconButtonProps) {
  const { colors } = useTheme()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      {...props}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
    >
      <Icon size={24} color={colors.accent} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    minHeight: TOUCH_TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
    borderRadius: radius.control,
    borderWidth: 1,
  },
  grow: { flexGrow: 1 },
  label: { flexShrink: 1, textAlign: 'center' },
  pressed: { opacity: 0.7 },
  iconButton: {
    width: TOUCH_TARGET,
    height: TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
