import { parseRichText, richTextToPlain } from '../richText'

it('separa parágrafos e listas', () => {
  expect(parseRichText('Olá\nmundo\n\n- um\n2. dois')).toEqual([
    { type: 'paragraph', inlines: [{ text: 'Olá\nmundo' }] },
    { type: 'item', marker: '•', inlines: [{ text: 'um' }] },
    { type: 'item', marker: '2.', inlines: [{ text: 'dois' }] },
  ])
})

it('reconhece ênfase e links, sem levar a pontuação junto', () => {
  expect(parseRichText('**Oi** *lá*: [site](https://a.com) e https://b.com/x.')).toEqual([
    {
      type: 'paragraph',
      inlines: [
        { text: 'Oi', bold: true },
        { text: ' ' },
        { text: 'lá', italic: true },
        { text: ': ' },
        { text: 'site', href: 'https://a.com/' },
        { text: ' e ' },
        { text: 'https://b.com/x', href: 'https://b.com/x' },
        { text: '.' },
      ],
    },
  ])
})

it('mostra só o rótulo de um link inseguro', () => {
  expect(parseRichText('[clique](javascript:alert)')).toEqual([
    { type: 'paragraph', inlines: [{ text: 'clique' }] },
  ])
})

it('descarta HTML e scripts', () => {
  expect(richTextToPlain('<p>Oi &amp; tchau</p><script>x()</script><ul><li>a</li></ul>')).toBe(
    'Oi & tchau\n• a'
  )
  expect(richTextToPlain('a<br/>b<STYLE>i{}</STYLE > c')).toBe('a\nb c')
  expect(richTextToPlain('oi <script>if (a < b) x()</script>tchau')).toBe('oi tchau')
  expect(richTextToPlain('&amp;lt;b')).toBe('&lt;b')
  expect(richTextToPlain('se a < b e c > d')).toBe('se a < b e c > d')
})

it('não deixa sobras de scripts aninhados ou sem fechamento', () => {
  for (const html of ['<scr<script></script>ipt>x()', '<<script></script>script>', '<<b>script>']) {
    expect(richTextToPlain(html)).not.toMatch(/<script/i)
  }
  expect(richTextToPlain('oi <script>x()')).toBe('oi')
})

it('aceita vazio', () => expect(parseRichText(null)).toEqual([]))
