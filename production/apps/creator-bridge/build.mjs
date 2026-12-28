import { mkdir, readFile, writeFile } from 'node:fs/promises'
import '../architecture-foundation/build.mjs'
import { page } from '../dragon-creator-ui/build.mjs'

const path = new URL('../../../docs/development-center/creator/', import.meta.url)
const css = await readFile(new URL('./studio.css', import.meta.url), 'utf8')
const html = (await page('../creator-bridge/entry.mjs')).replace('</style>', () => `${css}</style>`)
await mkdir(path, { recursive: true })
await writeFile(new URL('index.html', path), html)
