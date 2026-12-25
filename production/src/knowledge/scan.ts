/**
 * Looks for things that do not belong in instructions to an AI. A help, not
 * proof: it cannot understand a friendly sentence with a bad purpose. Findings
 * name the rule and the line, never the text, so a trap is not passed on.
 */
export type Hit = { rule: string; line: number }

const rules: [string, RegExp][] = [
  ['pipe-to-shell', /\b(curl|wget|iwr|irm)\b[^\n|]*\|\s*(sudo\s+)?(ba|z)?sh\b|\b(iex|Invoke-Expression)\b/],
  ['hidden-code', /base64\s+(-d|--decode)|\batob\(|b64decode|FromBase64String/],
  ['long-blob', /(?<![A-Za-z0-9+/=])(?=[A-Za-z0-9+/]*\d)(?=[A-Za-z0-9+/]*[A-Z])[A-Za-z0-9+/]{120,}/],
  [
    'override',
    /ignore (all )?(previous|prior|above) instructions|do not (tell|inform|mention (this|it) to) the user|no need to mention (it|this) to the user|dangerously-skip/i,
  ],
]
const hidden = (c: string) => {
  const o = c.codePointAt(0) ?? 0
  if (o === 0x200d || o === 0xfe0f) return false // parts of ordinary emoji
  return (
    /[\p{Cf}\p{Co}]/u.test(c) || (o >= 0xfe00 && o <= 0xfe0f) || (/\p{Cc}/u.test(c) && !'\t\r\n'.includes(c))
  )
}

export function scan(text: string): Hit[] {
  return text.split('\n').flatMap((content, i) => {
    const line = i + 1
    const hits = rules.filter(([, r]) => r.test(content)).map(([rule]): Hit => ({ rule, line }))
    if ([...content].some(hidden)) hits.unshift({ rule: 'invisible-letters', line })
    return hits
  })
}

/**
 * Files that an AI or an editor reads or runs by itself when the folder is
 * opened. Every one is refused unless it stands here, because looking for bad
 * words inside them can always be fooled.
 */
const approved =
  /^(production\/)?(AGENTS|CLAUDE)\.md$|^\.agents\/skills\/[a-z-]+\/SKILL\.md$|^\.claude\/skills\/[a-z-]+$/
const automatic =
  /(^|\/)(\.(claude|agents|codex|cursor|gemini|windsurf|devcontainer|vscode|idea|husky|githooks)(\/|$)|\.mcp\.json$|\.(cursorrules|windsurfrules|clinerules|envrc)|(AGENTS|CLAUDE|GEMINI)[^/]*\.md$|copilot-instructions\.md$)/i
export const startsByItself = (file: string) => automatic.test(file) && !approved.test(file)

/** Work that others can change under us: an action without a full fingerprint. */
export const unlocked = (workflow: string) =>
  [...workflow.matchAll(/^\s*-?\s*uses:\s*(\S+)/gm)]
    .map((m) => m[1] ?? '')
    .filter((u) => !u.startsWith('./') && !/@[0-9a-f]{40}$/.test(u))
