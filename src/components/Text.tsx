import { Text as NativeText, type TextProps } from 'react-native'

import { type as typeScale } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

type Props = TextProps & {
  variant?: Exclude<keyof typeof typeScale, 'bold'>
  tone?: 'text' | 'textMuted' | 'accent' | 'onAction' | 'error'
}

const HEADINGS: Props['variant'][] = ['title', 'heading']

export function Text({ variant = 'body', tone = 'text', style, ...props }: Props) {
  const { colors } = useTheme()
  return (
    <NativeText
      accessibilityRole={HEADINGS.includes(variant) ? 'header' : undefined}
      {...props}
      style={[typeScale[variant], { color: colors[tone] }, style]}
    />
  )
}
