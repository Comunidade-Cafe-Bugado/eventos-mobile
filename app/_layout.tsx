import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
  useFonts,
} from '@expo-google-fonts/dm-sans'
import { QueryClientProvider } from '@tanstack/react-query'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'

import { useReducedMotion } from '@/components/useReducedMotion'
import { connectQueryToDevice, createQueryClient } from '@/providers/queryClient'
import { initMonitoring } from '@/services/monitoring'
import { type } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

initMonitoring()
void SplashScreen.preventAutoHideAsync()

export const unstable_settings = { initialRouteName: '(tabs)' }

export { RouteErrorBoundary as ErrorBoundary } from '@/components/RouteErrorBoundary'

export default function RootLayout() {
  const [queryClient] = useState(createQueryClient)
  const { colors, isDark } = useTheme()
  const reduceMotion = useReducedMotion()
  const [fontsLoaded, fontError] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  })
  // Sem a fonte o app segue com a do sistema.
  const ready = fontsLoaded || fontError !== null

  useEffect(connectQueryToDevice, [])
  useEffect(() => {
    if (ready) void SplashScreen.hideAsync()
  }, [ready])

  if (!ready) return null

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          animation: reduceMotion ? 'none' : 'default',
          contentStyle: { backgroundColor: colors.background },
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.accent,
          headerTitleStyle: { fontFamily: type.heading.fontFamily, color: colors.text },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Início' }} />
        <Stack.Screen name="eventos/[slug]" options={{ title: 'Evento' }} />
        <Stack.Screen name="galeria/index" options={{ title: 'Galeria' }} />
        <Stack.Screen name="galeria/[id]" options={{ title: 'Álbum' }} />
        <Stack.Screen name="preferencias" options={{ title: 'Preferências' }} />
        <Stack.Screen name="sobre" options={{ title: 'Sobre' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Página não encontrada' }} />
      </Stack>
    </QueryClientProvider>
  )
}
