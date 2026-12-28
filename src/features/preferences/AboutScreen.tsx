import Constants from 'expo-constants'
import { Image } from 'expo-image'
import { ScrollView, StyleSheet } from 'react-native'

import logo from '@assets/logo.png'

import { Button } from '@/components/Button'
import { ExternalLink } from '@/components/icons'
import { Text } from '@/components/Text'
import { env } from '@/config/env'
import { space } from '@/theme/tokens'
import { openExternalUrl } from '@/utils/openUrl'

const LINKS = [
  { label: 'Conhecer a comunidade', url: 'https://cafebugado.com.br' },
  { label: 'Abrir o portal de eventos', url: env.siteUrl },
  {
    // A Google Play exige a política também dentro do aplicativo.
    label: 'Política de privacidade',
    url: 'https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/blob/main/PRIVACIDADE.md',
  },
  { label: 'Ver o código do portal', url: 'https://github.com/Comunidade-Cafe-Bugado/eventos' },
]

export function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Image
        source={logo}
        style={styles.logo}
        contentFit="contain"
        accessibilityLabel="Eventos Café Bugado"
      />
      <Text>
        A agenda da Comunidade Café Bugado reúne meetups, workshops, hackathons e conferências de
        tecnologia.
      </Text>
      <Text>
        Seus favoritos e o tema escolhido ficam só neste aparelho. O aplicativo não pede cadastro.
      </Text>
      {LINKS.map(({ label, url }) => (
        <Button
          key={url}
          variant="secondary"
          icon={ExternalLink}
          label={label}
          accessibilityHint="Abre no navegador"
          onPress={() => void openExternalUrl(url)}
        />
      ))}
      <Text variant="label" tone="textMuted">
        Versão {Constants.expoConfig?.version ?? 'desconhecida'}
      </Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  content: { padding: space.lg, gap: space.lg },
  logo: { height: 140, width: '100%' },
})
