// Calcula a próxima versão pelos Conventional Commits desde a última tag.
// Uso no CI: node scripts/release.js <arquivo-de-notas>
const { execFileSync } = require('node:child_process')
const { appendFileSync, writeFileSync } = require('node:fs')

const FIRST_VERSION = '0.1.0'
const HEADER = /^(\w+)(?:\([^)]*\))?(!)?: (.+)$/
const SECTIONS = [
  ['Mudanças incompatíveis', (commit) => commit.breaking],
  ['Novidades', (commit) => !commit.breaking && commit.type === 'feat'],
  ['Correções', (commit) => !commit.breaking && commit.type === 'fix'],
  ['Desempenho', (commit) => !commit.breaking && commit.type === 'perf'],
]

/** Mensagens fora do padrão são ignoradas. */
function parseCommits(messages) {
  return messages.flatMap((message) => {
    const [header = '', ...body] = message.trim().split('\n')
    const match = HEADER.exec(header)
    if (!match) return []
    const breaking = Boolean(match[2]) || body.some((line) => /^BREAKING[ -]CHANGE:/.test(line))
    return [{ type: match[1], breaking, header }]
  })
}

/** Devolve `null` quando nada muda para quem usa o app (docs, ci, testes...). */
function nextVersion(lastTag, commits) {
  const isRelevant = commits.some((commit) => SECTIONS.some(([, matches]) => matches(commit)))
  if (!isRelevant) return null
  if (!lastTag) return FIRST_VERSION
  const [major, minor, patch] = lastTag.replace(/^v/, '').split('.').map(Number)
  if (commits.some((commit) => commit.breaking)) return `${major + 1}.0.0`
  if (commits.some((commit) => commit.type === 'feat')) return `${major}.${minor + 1}.0`
  return `${major}.${minor}.${patch + 1}`
}

function releaseNotes(commits) {
  return SECTIONS.flatMap(([title, matches]) => {
    const items = commits.filter(matches).map((commit) => `- ${commit.header}`)
    return items.length ? [`## ${title}\n\n${items.join('\n')}`] : []
  }).join('\n\n')
}

function main(notesFile) {
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
  const tags = git('tag', '--list', 'v[0-9]*', '--merged', 'HEAD', '--sort=-version:refname')
  const lastTag = tags.split('\n')[0] || null
  const range = lastTag ? `${lastTag}..HEAD` : 'HEAD'
  const messages = git('log', '--no-merges', '--format=%B%x00', range).split('\0')
  const commits = parseCommits(messages)
  const version = nextVersion(lastTag, commits) ?? ''

  writeFileSync(notesFile, `${releaseNotes(commits)}\n`)
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `version=${version}\n`)
  console.log(version ? `Próxima versão: ${version}` : 'Nada a lançar.')
}

if (require.main === module) main(process.argv[2] ?? 'notas.md')

module.exports = { parseCommits, nextVersion, releaseNotes }
