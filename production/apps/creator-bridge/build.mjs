// Writes the portal's Creator page. --check fails when the committed page is stale.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import '../architecture-foundation/build.mjs'
import { page } from '../dragon-creator-ui/build.mjs'

const path = new URL('../../../docs/development-center/creator/', import.meta.url)
const target = new URL('index.html', path)
const css = await readFile(new URL('./studio.css', import.meta.url), 'utf8')
const tokens = await readFile(new URL('../system/tokens.css', path), 'utf8')
const html = (await page('../creator-bridge/entry.mjs')).replace('</style>', () => `${tokens}${css}</style>`)
if (process.argv.includes('--check')) {
  if ((await readFile(target, 'utf8').catch(() => '')) !== html)
    throw new Error('Stale Creator page. Run npm run devcenter.')
} else {
  await mkdir(path, { recursive: true })
  await writeFile(target, html)
}
