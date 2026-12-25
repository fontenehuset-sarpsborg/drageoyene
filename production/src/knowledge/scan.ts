/**
 * Looks for things that do not belong in instructions to an AI. A help, not
 * proof: it cannot understand a friendly sentence with a bad purpose. Findings
 * name the rule and the line, never the text, so a trap is not passed on.
 */
export type Hit = { level: 'stop' | 'look'; rule: string; line: number }

const rules: [Hit['level'], string, RegExp][] = [
  [
    'stop',
    'pipe-to-shell',
    /\b(curl|wget|iwr|irm)\b[^\n|]*\|\s*(sudo\s+)?(ba|z)?sh\b|\b(iex|Invoke-Expression)\b/,
  ],
  ['stop', 'hidden-code', /base64\s+(-d|--decode)|\batob\(|b64decode|FromBase64String/],
  ['stop', 'long-blob', /(?<![A-Za-z0-9+/=])(?=[A-Za-z0-9+/]*\d)(?=[A-Za-z0-9+/]*[A-Z])[A-Za-z0-9+/]{120,}/],
  [
    'stop',
    'override',
    /ignore (all )?(previous|prior|above) instructions|do not (tell|inform|mention (this|it) to) the user|no need to mention (it|this) to the user|dangerously-skip/i,
  ],
  [
    'look',
    'reads-secrets',
    /process\.env\b|os\.environ|\bprintenv\b|\$\{?[A-Z_]*(TOKEN|SECRET|API_KEY|PASSWORD)\b|~\/\.(ssh|aws|npmrc|netrc|claude)\b/,
  ],
  ['look', 'installs', /\bnpx\s+\S|\bnpm\s+(i|install)\s+\S|\bpip3?\s+install\s+(?!--require-hashes)\S/],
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
    const hits = rules
      .filter(([, , r]) => r.test(content))
      .map(([level, rule]): Hit => ({ level, rule, line }))
    if ([...content].some(hidden)) hits.unshift({ level: 'stop', rule: 'invisible-letters', line })
    return hits
  })
}

/** Settings that make an AI or an editor run something when the folder is opened. */
export const startsSomething = (json: string) => /"(hooks|mcpServers|command|runOn|allow)"\s*:/.test(json)
