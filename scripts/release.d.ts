type Commit = { type: string; breaking: boolean; header: string }
export function parseCommits(messages: string[]): Commit[]
export function nextVersion(lastTag: string | null, commits: Commit[]): string | null
export function releaseNotes(commits: Commit[]): string
