import { useRouter } from 'expo-router'
import { ScrollView, StyleSheet, View } from 'react-native'

import { Button } from '@/components/Button'
import { Chip } from '@/components/Chip'
import { Text } from '@/components/Text'
import { space } from '@/theme/tokens'

import { THEME_PREFERENCES, usePreferences, type ThemePreference } from './store'

const THEME_LABELS: Record<ThemePreference, string> = {
  system: 'Igual ao aparelho',
  light: 'Claro',
  dark: 'Escuro',
}

export function PreferencesScreen() {
  const router = useRouter()
  const { theme, setTheme } = usePreferences()
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.group}>
        <Text variant="heading">Tema</Text>
        <View style={styles.options} accessibilityRole="radiogroup">
          {THEME_PREFERENCES.map((option) => (
            <Chip
              key={option}
              label={THEME_LABELS[option]}
              selected={theme === option}
              onPress={() => setTheme(option)}
            />
          ))}
        </View>
      </View>
      <View style={styles.group}>
        <Text variant="heading">Comunidade</Text>
        <Button
          variant="secondary"
          label="Galeria de fotos"
          onPress={() => router.push('/galeria')}
        />
        <Button
          variant="secondary"
          label="Sobre o aplicativo"
          onPress={() => router.push('/sobre')}
        />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  content: { padding: space.lg, gap: space.xxl },
  group: { gap: space.md },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
})
