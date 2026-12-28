import { useMemo } from 'react'
import {
  StyleSheet,
  useColorScheme,
  type ImageStyle,
  type TextStyle,
  type ViewStyle,
} from 'react-native'

import { usePreferences } from '@/features/preferences/store'

import { darkColors, lightColors, type Colors } from './tokens'

export function useTheme() {
  const system = useColorScheme()
  const preference = usePreferences((state) => state.theme)
  const isDark = preference === 'system' ? system === 'dark' : preference === 'dark'
  return { isDark, colors: isDark ? darkColors : lightColors }
}

/** `factory` deve ser declarada fora do componente para o cache funcionar. */
export function useThemedStyles<T extends Record<string, ViewStyle | TextStyle | ImageStyle>>(
  factory: (colors: Colors) => T
): T {
  const { colors } = useTheme()
  return useMemo(() => StyleSheet.create(factory(colors)), [colors, factory])
}
