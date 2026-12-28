import { useMemo } from 'react'
import { StyleSheet, View } from 'react-native'

import { space, type } from '@/theme/tokens'
import { openExternalUrl } from '@/utils/openUrl'
import { parseRichText, type Inline } from '@/utils/richText'

import { Text } from './Text'

function InlineText({ inline }: { inline: Inline }) {
  const { href } = inline
  if (href) {
    return (
      <Text
        tone="accent"
        accessibilityRole="link"
        style={styles.link}
        onPress={() => void openExternalUrl(href)}
      >
        {inline.text}
      </Text>
    )
  }
  return (
    <Text style={[inline.bold && type.bold, inline.italic && styles.italic]}>{inline.text}</Text>
  )
}

export function RichText({ value }: { value: string }) {
  const blocks = useMemo(() => parseRichText(value), [value])
  return (
    <View style={styles.blocks}>
      {blocks.map((block, index) => {
        const content = block.inlines.map((inline, i) => <InlineText key={i} inline={inline} />)
        return block.type === 'item' ? (
          <View key={index} style={styles.item}>
            <Text tone="accent">{block.marker}</Text>
            <Text style={styles.itemText}>{content}</Text>
          </View>
        ) : (
          <Text key={index}>{content}</Text>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  blocks: { gap: space.md },
  item: { flexDirection: 'row', gap: space.sm },
  itemText: { flex: 1 },
  link: { textDecorationLine: 'underline' },
  italic: { fontStyle: 'italic' },
})
