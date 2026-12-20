// --live rebuilds the browser rig. With no flags, bake the same four species
// into the existing 224 × 192 Cove sprite grid, using the same camera and jaw.
const path = require('node:path')
const fs = require('node:fs/promises')
const { build } = require('esbuild')
const root = path.resolve(__dirname, '..')
const output = path.join(root, 'docs/lab/formation')
const options = {
  absWorkingDir: root, bundle: true, platform: 'browser', target: 'es2020',
  plugins: [{
    name: 'formation-species',
    setup(build) {
      build.onResolve({ filter: /^\.\/brood$/ }, args => {
        if (args.importer === path.join(root, 'src/lab/cove-live.ts'))
          return { path: path.join(root, 'src/lab/shapes.ts') }
      })
    }
  }]
}

// Executed in Chromium. Check the encoded cells before replacing any files.
async function render({ duration, tile, species }) {
  const width = 224, height = 192, frames = 8
  const model = document.createElement('canvas')
  model.width = width * 2
  model.height = height * 2
  const scene = Bake.createScene(model, true)
  const sheet = document.createElement('canvas')
  sheet.width = frames * width
  sheet.height = species * height
  const ctx = sheet.getContext('2d', { willReadFrequently: true })
  ctx.imageSmoothingQuality = 'high'
  const anchors = Array.from({ length: species }, () => [])
  const results = []
  const problems = []
  for (const [mode, seconds] of Object.entries(duration)) {
    ctx.clearRect(0, 0, sheet.width, sheet.height)
    for (let row = 0; row < species; row++) {
      for (let col = 0; col < frames; col++) {
        const phase = col / frames
        const jaw = scene.bake('dragon', row, 3, mode, phase * seconds, phase)
        if (mode === 'strike') {
          if (!jaw?.every(Number.isFinite) || jaw.length !== 2 ||
              jaw[0] <= 0 || jaw[0] >= tile[0] / 2 || Math.abs(jaw[1] - tile[2]) >= tile[1] / 2)
            throw Error('Invalid jaw at ' + [row, col])
          anchors[row].push(jaw.map(v => +v.toFixed(4)))
        }
        ctx.drawImage(model, col * width, row * height, width, height)
      }
    }
    const blob = await new Promise(resolve => sheet.toBlob(resolve, 'image/webp', .93))
    if (blob?.type !== 'image/webp') throw Error('WebP encoder unavailable')
    const bitmap = await createImageBitmap(blob)
    ctx.clearRect(0, 0, sheet.width, sheet.height)
    ctx.drawImage(bitmap, 0, 0)
    bitmap.close()
    let margin = Infinity
    for (let row = 0; row < species; row++) {
      const poses = new Set()
      for (let col = 0; col < frames; col++) {
        const pixels = ctx.getImageData(col * width, row * height, width, height).data
        const jaw = mode === 'strike' && anchors[row][col]
        const mx = jaw && width * (.5 + jaw[0] / tile[0])
        const my = jaw && height * (.5 + (tile[2] - jaw[1]) / tile[1])
        let count = 0, hash = 0, gap = Infinity, mouthGap = Infinity
        for (let i = 0; i < pixels.length; i += 4) {
          const alpha = pixels[i + 3]
          if (alpha <= 12) continue
          const x = i / 4 % width, y = Math.floor(i / 4 / width)
          gap = Math.min(gap, x, y, width - x - 1, height - y - 1)
          if (jaw && alpha >= 128) mouthGap = Math.min(mouthGap, (x + .5 - mx) ** 2 + (y + .5 - my) ** 2)
          hash = Math.imul(hash ^ i ^ alpha, 16777619)
          count++
        }
        if (count < width * height / 100) problems.push('Empty frame ' + [mode, row, col])
        if (gap === 0) problems.push('Clipped frame ' + [mode, row, col])
        // Leave a little room in front of an open mouth for the breath effect.
        if (jaw && mouthGap > 8 ** 2) problems.push('Detached breath origin ' + [row, col])
        margin = Math.min(margin, gap)
        poses.add(hash)
      }
      if (poses.size < 3) problems.push('Static animation ' + [mode, row])
    }
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result.split(',')[1])
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
    results.push({ mode, data, margin })
  }
  scene.dispose()
  if (problems.length) throw Error(problems.join('\n'))
  return { results, anchors }
}

async function main() {
  if (process.argv.includes('--live')) {
    return build({ ...options, entryPoints: ['src/lab/duel-live.ts'], format: 'esm',
      minify: true, outfile: path.join(output, 'rig.mjs') })
  }
  const { chromium } = require('playwright')
  const { DURATION } = await import('../docs/lab/motion.mjs')
  const { tile, breeds } = await import('../docs/lab/cove/world.mjs')
  const bundle = await build({ ...options, entryPoints: ['src/lab/cove-live.ts'],
    write: false, format: 'iife', globalName: 'Bake' })
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH,
    args: ['--no-sandbox', '--enable-unsafe-swiftshader'] })
  try {
    const page = await browser.newPage()
    await page.addScriptTag({ content: bundle.outputFiles[0].text })
    const { results, anchors } = await page.evaluate(render, {
      duration: DURATION, tile: tile.dragon, species: breeds.length
    })
    await fs.mkdir(output, { recursive: true })
    await fs.writeFile(path.join(output, 'breath.mjs'),
      '// Generated by studio/bake-formation.cjs. Projected jaw by species and Strike frame.\n' +
      'export const anchors=' + JSON.stringify(anchors) + '\n')
    for (const { mode, data, margin } of results) {
      const bytes = Buffer.from(data, 'base64')
      await fs.writeFile(path.join(output, 'crew-' + mode + '.webp'), bytes)
      console.log(mode, bytes.length, 'bytes, minimum padding', margin, 'px')
    }
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
