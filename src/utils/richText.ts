import { toSafeExternalUrl } from './url'

/** Texto da API convertido em dados; nada é interpretado como HTML. */
export type Inline = { text: string; bold?: true; italic?: true; href?: string }
export type Block =
  { type: 'paragraph'; inlines: Inline[] } | { type: 'item'; marker: string; inlines: Inline[] }

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&amp;': '&',
}

// Script e estilo saem com o conteúdo. `<+` impede que um "<" solto forme uma tag com o resto.
const TAG = /<+(?:(script|style)\b[\s\S]*?(?:<\/\1\s*>|$)|(\/?)([a-z][a-z0-9]*)[^>]*>)/gi
const LINE_BREAK_AFTER = /^(p|div|li|ul|ol|h[1-6])$/

/** Lê as tags em uma só passada: remover em etapas pode montar uma tag nova com as sobras. */
function htmlToText(value: string): string {
  const source = value.replace(/\r\n?/g, '\n')
  let text = ''
  let cursor = 0
  for (const match of source.matchAll(TAG)) {
    text += source.slice(cursor, match.index)
    const [whole, , slash, rawName = ''] = match
    const name = rawName.toLowerCase()
    if (name === 'li' && !slash) text += '\n- '
    else if (name === 'br' || (slash && LINE_BREAK_AFTER.test(name))) text += '\n'
    cursor = match.index + whole.length
  }
  text += source.slice(cursor)
  return text.replace(/&(nbsp|lt|gt|quot|#39|amp);/g, (entity) => ENTITIES[entity] ?? entity)
}

const INLINE =
  /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^\n]+?)\*\*|\*(?!\s)([^*\n]+?)\*|((?:https?:\/\/|www\.)[^\s<>]+)/g

function parseInlines(text: string): Inline[] {
  const result: Inline[] = []
  const push = (inline: Inline) => inline.text && result.push(inline)
  const link = (label: string, target: string) => {
    const href = toSafeExternalUrl(target)
    push(href ? { text: label, href } : { text: label })
  }

  let cursor = 0
  for (const match of text.matchAll(INLINE)) {
    push({ text: text.slice(cursor, match.index) })
    const [whole, label, target, bold, italic, bareUrl] = match
    if (label && target) link(label, target)
    else if (bold) push({ text: bold, bold: true })
    else if (italic) push({ text: italic, italic: true })
    else if (bareUrl) {
      const url = bareUrl.replace(/[.,;:!?)\]'"]+$/, '')
      link(url, url)
      push({ text: bareUrl.slice(url.length) })
    }
    cursor = match.index + whole.length
  }
  push({ text: text.slice(cursor) })
  return result
}

export function parseRichText(value: string | null | undefined): Block[] {
  if (!value) return []
  const blocks: Block[] = []
  let paragraph: string[] = []
  const flush = () => {
    if (paragraph.length) {
      blocks.push({ type: 'paragraph', inlines: parseInlines(paragraph.join('\n')) })
      paragraph = []
    }
  }

  for (const rawLine of htmlToText(value).split('\n')) {
    const line = rawLine.trim()
    const item = /^(?:[-*•]|(\d+)[.)])\s+(.+)$/.exec(line)
    if (item?.[2]) {
      flush()
      blocks.push({
        type: 'item',
        marker: item[1] ? `${item[1]}.` : '•',
        inlines: parseInlines(item[2]),
      })
    } else if (line) paragraph.push(line)
    else flush()
  }
  flush()
  return blocks
}

export const richTextToPlain = (value: string | null | undefined) =>
  parseRichText(value)
    .map((block) => {
      const text = block.inlines.map((inline) => inline.text).join('')
      return block.type === 'item' ? `${block.marker} ${text}` : text
    })
    .join('\n')
