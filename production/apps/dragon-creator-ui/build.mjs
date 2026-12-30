// One self-contained page: node apps/dragon-creator-ui/build.mjs <out.html>
// The page never contains a model. The owner picks the files on the device.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const here = (name) => new URL(name, import.meta.url)
export async function page(entry = 'entry.mjs') {
  const out = await build({
    entryPoints: [fileURLToPath(here(entry))],
    bundle: true,
    minify: true,
    format: 'esm',
    target: 'es2022',
    write: false,
    logLevel: 'error',
  })
  const [html, css] = await Promise.all([
    readFile(here('index.html'), 'utf8'),
    readFile(here('style.css'), 'utf8'),
  ])
  return html
    .replace('/*STYLE*/', () => css)
    .replace('/*BUNDLE*/', () => out.outputFiles[0].text.replaceAll('</script', '<\\/script'))
}
if (process.argv[1] === fileURLToPath(here('build.mjs'))) {
  const target = process.argv[2]
  if (!target) throw new Error('Usage: node apps/dragon-creator-ui/build.mjs <out.html>')
  const html = await page()
  await writeFile(target, html)
  console.log(`${target} ${Math.round(html.length / 1024)} KB`)
}
