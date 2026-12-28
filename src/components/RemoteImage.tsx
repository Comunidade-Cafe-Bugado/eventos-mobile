import { Image, type ImageContentFit } from 'expo-image'
import { useState } from 'react'
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native'

import { useTheme } from '@/theme/useTheme'

import { Ticket } from './icons'

type Props = {
  url: string | null
  style?: StyleProp<ViewStyle>
  /** Sem descrição, a imagem é decorativa e o leitor de tela a ignora. */
  label?: string
  contentFit?: ImageContentFit
}

export function RemoteImage({ url, style, label, contentFit = 'cover' }: Props) {
  const { colors } = useTheme()
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const showImage = url !== null && url !== failedUrl

  return (
    <View
      style={[styles.frame, { backgroundColor: colors.accentSoft }, style]}
      accessible={label !== undefined}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
    >
      {showImage ? (
        <Image
          source={url}
          style={StyleSheet.absoluteFill}
          contentFit={contentFit}
          recyclingKey={url}
          onError={() => setFailedUrl(url)}
        />
      ) : (
        <Ticket size={40} color={colors.accent} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  frame: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
})
