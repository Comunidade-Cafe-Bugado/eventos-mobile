import { nextVersion, parseCommits, releaseNotes } from '../release'

const version = (tag: string | null, ...messages: string[]) =>
  nextVersion(tag, parseCommits(messages))

it.each([
  [null, ['feat: cria o app'], '0.1.0'],
  ['v0.1.9', ['fix(datas): corrige fuso'], '0.1.10'],
  ['v0.1.9', ['fix: a', 'feat(galeria): b'], '0.2.0'],
  ['v1.2.3', ['feat!: troca o formato'], '2.0.0'],
  ['v1.2.3', ['fix: a\n\nBREAKING CHANGE: muda tudo'], '2.0.0'],
  ['v1.2.3', ['docs: a', 'ci: b', 'sem padrão'], null],
])('depois de %s, %j gera %s', (tag, messages, expected) => {
  expect(version(tag, ...messages)).toBe(expected)
})

it('agrupa as notas e omite o que não interessa a quem usa', () => {
  const commits = parseCommits(['fix: a', 'feat(x): b', 'chore: c'])
  expect(releaseNotes(commits)).toBe('## Novidades\n\n- feat(x): b\n\n## Correções\n\n- fix: a')
})
