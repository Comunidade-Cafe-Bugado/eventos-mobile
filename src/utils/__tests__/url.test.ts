import { eventPublicUrl, toImageUrl, toSafeExternalUrl } from '../url'

it.each([
  ['https://example.com/a?b=1', 'https://example.com/a?b=1'],
  ['http://example.com/', 'http://example.com/'],
  ['www.example.com/x', 'https://www.example.com/x'],
  ['mailto:oi@example.com', 'mailto:oi@example.com'],
])('aceita %s', (input, expected) => expect(toSafeExternalUrl(input)).toBe(expected))

it.each([
  'javascript:alert(1)',
  'intent://x#Intent;end',
  'file:///etc/hosts',
  'tel:123',
  'nada',
  '',
  null,
])('recusa %s', (input) => expect(toSafeExternalUrl(input)).toBeNull())

it('só aceita imagem por HTTPS', () => {
  expect(toImageUrl('https://example.com/a.png')).toBe('https://example.com/a.png')
  expect(toImageUrl('http://example.com/a.png')).toBeNull()
})

it('codifica o slug na URL pública', () => {
  expect(eventPublicUrl('a b/c')).toBe('https://eventos.cafebugado.com.br/eventos/a%20b%2Fc')
})
