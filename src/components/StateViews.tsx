import type { ReactNode } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'

import { describeError } from '@/services/api/errors'
import { space } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import { Button } from './Button'
import { Text } from './Text'

export function LoadingState({ label }: { label: string }) {
  const { colors } = useTheme()
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
    >
      <ActivityIndicator size="large" color={colors.accent} />
      <Text variant="label" tone="textMuted">
        {label}
      </Text>
    </View>
  )
}

type MessageProps = { title: string; message: string; children?: ReactNode }

export function EmptyState({ title, message, children }: MessageProps) {
  return (
    <View style={styles.container}>
      <Text variant="heading" style={styles.centered}>
        {title}
      </Text>
      <Text tone="textMuted" style={styles.centered}>
        {message}
      </Text>
      {children}
    </View>
  )
}

export function ErrorState({
  title,
  error,
  onRetry,
}: {
  title: string
  error: unknown
  onRetry: () => void
}) {
  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <Text variant="heading" style={styles.centered}>
        {title}
      </Text>
      <Text tone="textMuted" style={styles.centered}>
        {describeError(error)}
      </Text>
      <Button label="Tentar novamente" onPress={onRetry} />
    </View>
  )
}

/** Aviso curto quando há conteúdo na tela, mas ele pode estar desatualizado. */
export function Notice({ children }: { children: string }) {
  const { colors } = useTheme()
  return (
    <View
      style={[styles.notice, { backgroundColor: colors.accentSoft }]}
      accessibilityLiveRegion="polite"
    >
      <Text variant="label">{children}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: space.md, padding: space.xl },
  centered: { textAlign: 'center' },
  notice: { padding: space.md, borderRadius: space.sm },
})
