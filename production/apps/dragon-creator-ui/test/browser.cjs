// Real clicks and drags in Chromium against private files on this machine.
// The last word runs one part alone: flow or a size such as 320x568. Parts can run side by side.
// Usage: node apps/dragon-creator-ui/test/browser.cjs <folder with models> [folder for pictures] [part]
// This is a simulated screen. It says nothing about speed on a physical phone.
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const http = require('node:http')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')

const [folder, shots, only] = process.argv.slice(2)
const has = (n) => folder && existsSync(path.join(folder, n))
const ids = ['baby', 'young', 'adult', 'adult-parts'].filter((id) => has(`${id}.glb`))
const files = ids.map((id) => path.join(folder, `${id}.glb`))
if (has('01-1024.jpg')) files.push(path.join(folder, '01-1024.jpg'))

async function main() {
  const { page: make } = await import(pathToFileURL(path.join(__dirname, '../build.mjs')))
  const html = await make('test/harness.mjs')
  const server = http
    .createServer((_, r) => {
      r.setHeader('content-type', 'text/html')
      r.end(html)
    })
    .listen(0)
  const url = `http://localhost:${server.address().port}`
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] })
  const errors = []
  async function finish() {
    assert.deepEqual(errors, [])
    console.log('✓ no errors on any page')
    await browser.close()
    server.close()
  }
  async function screen(width, height, extra = {}) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
      ...extra,
    })
    const page = await context.newPage()
    page.on('pageerror', (e) => errors.push(e.stack))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto(url)
    await page.waitForFunction(() => window.app)
    await page.evaluate(() => app.begun)
    return page
  }
  const loaded = (page) =>
    page.waitForFunction(() => app.stage.profile && !app.ui.busy, null, { timeout: 60_000 })
  const still = (page) =>
    page.evaluate(() => {
      app.stage.run(false)
      app.stage.still()
    })
  const draft = (page) => page.evaluate(() => JSON.stringify(app.draft()))
  const camera = (page) =>
    page.evaluate(() => JSON.stringify([app.stage.view.yaw, app.stage.view.pitch, app.stage.view.zoom]))
  // Every coordinate the graphics card receives, plus size and skeleton.
  const figure = (page) =>
    page.evaluate(async () => {
      const { dragon } = app.stage.inspect()
      const parts = [
        dragon.mesh.geometry.attributes.position.array,
        dragon.mesh.geometry.attributes.normal.array,
        Float64Array.from(dragon.mesh.skeleton.bones.flatMap((b) => b.matrixWorld.elements)),
        Float64Array.of(dragon.wrapper.scale.x),
      ]
      const all = new Uint8Array(await new Blob(parts).arrayBuffer())
      return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', all))).join()
    })
  const drag = async (page, from, to, steps = 6) => {
    await page.mouse.move(from.x, from.y)
    await page.mouse.down()
    for (let i = 1; i <= steps; i++)
      await page.mouse.move(from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps)
    await page.mouse.up()
  }
  const spot = (page, part) =>
    page.evaluate((id) => {
      const { canvas, dragon } = app.stage.inspect()
      for (let i = 0; i < dragon.region.length; i += 23) {
        if (dragon.region[i] !== id) continue
        const p = app.stage.where(i)
        const x = Math.round(p.x)
        const y = Math.round(p.y)
        if (x < 20 || y < 70 || document.elementFromPoint(x, y) !== canvas) continue
        if (app.stage.touch(x, y)?.part === id && app.stage.touch(x + 3, y + 3)?.part === id) return { x, y }
      }
      return null
    }, part)
  const shot = async (page, name) => shots && page.screenshot({ path: path.join(shots, `${name}.png`) })
  const log = (text) => console.log(`✓ ${text}`)

  // The whole figure at its largest, in every movement, from all sides.
  const frames = async (p, name) => {
    const list = await p.evaluate(() =>
      ['baby', 'young', 'adult', 'adult-parts'].filter((id) => app.stage.ready(id)),
    )
    let checks = 0
    let worst = -Infinity
    for (const id of list) {
      const out = await p.evaluate(async (age) => {
        await app.open(age)
        app.stage.run(false)
        const { dragon, camera, canvas } = app.stage.inspect()
        const panel = document.querySelector('.panel').getBoundingClientRect()
        const beside = panel.left > 40
        const [w, h] = [canvas.clientWidth, canvas.clientHeight]
        const [right, bottom] = beside ? [panel.left, h] : [w, panel.top]
        const v = new THREE.Vector3()
        let n = 0
        let over = -Infinity
        const all = Object.fromEntries(dragon.profile.controls.map((c) => [c, 1]))
        const sets = [
          all,
          { ...all, ...(all.wingFold ? { wingFold: -1 } : {}) },
          { ...all, muscle: -1, ...(all.hornWidth ? { hornWidth: -1 } : {}) },
        ]
        for (const clip of app.stage.clips) {
          app.stage.play(clip)
          for (const values of sets)
            for (let k = 0; k < 6; k++) {
              app.stage.set({ size: 1, recipe: { values } })
              app.stage.view.yaw = k * 1.05
              app.stage.view.pitch = [0.13, 0.6, -0.1][k % 3]
              app.stage.seek((k + 0.35) / 6)
              app.stage.still()
              for (let i = k; i < dragon.mesh.geometry.attributes.position.count; i += 7) {
                dragon.mesh.getVertexPosition(i, v).applyMatrix4(dragon.mesh.matrixWorld).project(camera)
                const x = ((v.x + 1) / 2) * w
                const y = ((1 - v.y) / 2) * h
                over = Math.max(over, -x, x - right, 60 - y, y - bottom)
              }
              n++
            }
        }
        await app.open(age)
        return { n, over }
      }, id)
      checks += out.n
      worst = Math.max(worst, out.over)
      assert.ok(out.over < 0, `${name} ${id}: ${out.over.toFixed(1)} px outside`)
    }
    log(`${name}: whole dragon in ${checks} of ${checks} frames, nearest edge ${(-worst).toFixed(1)} px`)
  }
  let page
  if (!only || only === 'flow') {
    // Without any model the panel still works, and says what is missing.
    page = await screen(390, 844)
    assert.match(await page.textContent('.empty'), /Hent dragen din/)
    await page.click('[data-part=horn]')
    await page.locator('[data-control=hornLength]').fill('40')
    assert.equal(JSON.parse(await draft(page)).recipe.values.hornLength, 0.4)
    await page.click('[aria-label="Angre"]')
    assert.equal(JSON.parse(await draft(page)).recipe.values.hornLength, 0)
    await page.setInputFiles('#model-files', {
      name: 'feil.glb',
      mimeType: 'model/gltf-binary',
      buffer: Buffer.from('glTF'),
    })
    await page.waitForFunction(() =>
      /ikke en av de avtalte/.test(document.querySelector('.toast').textContent),
    )
    await shot(page, 'uten-modell')
    log('menus without a model, wrong file refused')
    if (!files.length) {
      console.log('No models. The rest was not tried.')
      return finish()
    }

    await page.setInputFiles('#model-files', files)
    await loaded(page)
    if (!ids.includes('adult-parts')) {
      await page.evaluate(async () => {
        const profile = 'adult'
        await app.open(profile)
        const made = app.stage.inspect().dragon
        app.stage.show(null)
        app.stage.forget()
        app.stage.adopt('adult-parts', standIn(made))
        await app.open('adult-parts')
      })
      log('NB: adult with parts is a simulated stand-in')
    }
    await still(page)
    await shot(page, 'voksen')

    // Each part can be found by touch, dragged, and undone to the exact figure.
    for (const [part, control] of [
      ['wing', 'wingSpan'],
      ['muscle', 'muscle'],
      ['chest', 'chest'],
      ['horn', 'hornLength'],
    ]) {
      await still(page)
      const at = await spot(page, part)
      assert.ok(at, `no visible ${part}`)
      await page.mouse.click(at.x, at.y)
      assert.equal(await page.getAttribute(`[data-part=${part}]`, 'aria-pressed'), 'true')
      await still(page)
      const from = await spot(page, part)
      const before = [await draft(page), await camera(page), await figure(page)]
      const way = await page.evaluate(
        ([x, y, c]) => app.stage.direction(c, app.stage.touch(x, y).vertex),
        [from.x, from.y, control],
      )
      await drag(page, from, { x: from.x + way.x * 70, y: from.y + way.y * 70 })
      const after = JSON.parse(await draft(page))
      assert.ok(after.recipe.values[control] > 0.25, `${part} did not grow`)
      const others = Object.entries(after.recipe.values).filter(([k, v]) => k !== control && v)
      assert.deepEqual(others, [], `${part} changed something else`)
      assert.equal(await camera(page), before[1], `${part} turned the camera`)
      const changed = await figure(page)
      assert.notEqual(changed, before[2])
      if (part === 'horn') await shot(page, 'horn')
      await page.click('[aria-label="Angre"]')
      assert.equal(await draft(page), before[0])
      assert.equal(await figure(page), before[2], `${part}: undo is not exact`)
      await page.click('[aria-label="Gjør om"]')
      assert.equal(await figure(page), changed, `${part}: redo is not exact`)
      await page.click('[aria-label="Angre"]')
    }
    log('touch and drag on wing, legs, chest and horn. The camera stays, undo is exact')

    // A slider let go by the system still counts as one finished change.
    await page.click('[data-part=chest]')
    await page.evaluate(() => {
      const s = document.querySelector('[data-control=chest]')
      s.value = 30
      s.dispatchEvent(new Event('input'))
      s.dispatchEvent(new Event('pointercancel'))
    })
    assert.equal(await page.evaluate(() => app.ui.live), null)
    assert.equal(JSON.parse(await draft(page)).recipe.values.chest, 0.3)
    await page.click('[aria-label="Nullstill bryst"]')
    assert.equal(JSON.parse(await draft(page)).recipe.values.chest, 0)
    log('interrupted slider is kept, one part can be reset')

    // Every movement picked while another one plays must take over completely.
    await page.click('#tab-move')
    await page.evaluate(() => app.stage.run(true))
    const seenPoses = new Set()
    for (const id of await page.evaluate(() => app.stage.clips)) {
      await page.click(`[data-clip=${id}]`)
      const weights = await page.evaluate(() => {
        for (let i = 0; i < 8; i++) app.stage.step(0.05)
        const { dragon } = app.stage.inspect()
        return [...dragon.actions].map(([k, a]) => [k, a.isRunning() ? a.getEffectiveWeight() : 0])
      })
      const clip = await page.evaluate(() => app.stage.clip)
      for (const [k, w] of weights) assert.ok(k === clip ? w > 0.99 : w < 0.01, `${id}: ${k} has weight ${w}`)
      for (const t of [0.2, 0.6]) {
        await page.evaluate((x) => app.stage.seek(x), t)
        seenPoses.add(await figure(page))
      }
    }
    assert.equal(seenPoses.size, 2 * (await page.evaluate(() => app.stage.clips.length)))
    await page.click('[data-clip=idle]')
    await page.click('#tab-shape')
    await page.click('[data-part=body]')
    await still(page)
    log(`${seenPoses.size / 2} movements take over while playing, each with its own poses`)

    // Close up, the picture stays where it is while a part follows the finger.
    await page.click('[data-part=chest]')
    await still(page)
    const closeAt = await spot(page, 'chest')
    const eye = () => page.evaluate(() => app.stage.inspect().camera.position.toArray())
    await page.mouse.move(closeAt.x, closeAt.y)
    await page.mouse.down()
    const eyeWas = await eye()
    for (let i = 1; i < 8; i++) await page.mouse.move(closeAt.x + i * 9, closeAt.y + i * 2)
    await page.evaluate(() => {
      for (let i = 0; i < 12; i++) app.stage.step(0.05)
    })
    const eyeIs = await eye()
    await page.mouse.up()
    await page.evaluate(() => {
      for (let i = 0; i < 12; i++) app.stage.step(0.05)
    })
    for (const now of [eyeIs, await eye()])
      assert.ok(Math.hypot(...now.map((v, i) => v - eyeWas[i])) < 1e-3, 'the picture slid during a drag')
    await page.click('[aria-label="Angre"]')
    await page.click('[data-part=body]')
    await still(page)
    log('close up, the picture stays still while a part is shaped')

    // The background only turns.
    const quiet = await draft(page)
    const was = await camera(page)
    await drag(page, { x: 30, y: 130 }, { x: 130, y: 150 })
    assert.equal(await draft(page), quiet)
    assert.notEqual(await camera(page), was)
    log('background turns the dragon and changes nothing else')

    // A second finger cancels a half-finished shape.
    await still(page)
    const wing = await spot(page, 'wing')
    await page.evaluate(({ x, y }) => {
      const c = document.getElementById('view')
      const send = (type, id, px, py) =>
        c.dispatchEvent(
          new PointerEvent(type, {
            pointerId: id,
            clientX: px,
            clientY: py,
            pointerType: 'touch',
            bubbles: true,
            cancelable: true,
          }),
        )
      send('pointerdown', 11, x, y)
      for (let i = 1; i < 8; i++) send('pointermove', 11, x - i * 9, y - i * 9)
      window.half = JSON.stringify(app.draft())
      send('pointerdown', 12, x + 90, y + 90)
      send('pointermove', 12, x + 120, y + 120)
      send('pointerup', 12, x + 120, y + 120)
      send('pointerup', 11, x, y)
    }, wing)
    assert.notEqual(await page.evaluate(() => half), quiet)
    assert.equal(await draft(page), quiet)
    assert.ok(JSON.parse(await camera(page))[2] > 1)
    await page.click('[aria-label="Vis hele dragen"]')
    log('two fingers zoom and drop the unfinished change')

    // Save in the middle of a movement and open it again.
    await page.click('[data-part=body]')
    await page.click('text=Kraftig')
    await page.locator('[data-control=size]').fill('55')
    await page.click('#tab-move')
    await page.click('[data-clip=flight]')
    await page.evaluate(() => {
      app.stage.run(false)
      app.stage.seek(0.37)
      app.stage.still()
    })
    const saved = [await draft(page), await figure(page)]
    await page.click('#tab-mine')
    await page.fill('[aria-label="Navn på dragen"]', 'Prøve')
    await page.click('.sheet .fire')
    await page.waitForSelector('.card')
    await shot(page, 'mine')
    await page.click('[aria-label="Lukk"]')
    assert.equal(await figure(page), saved[1], 'the list pictures disturbed the dragon')
    await page.click('#tab-shape')
    await page.click('[aria-label="Nullstill alt"]')
    await still(page)
    assert.notEqual(await figure(page), saved[1])
    await page.click('#tab-mine')
    await page.click('[aria-label="Åpne Prøve"]')
    await page.waitForFunction((d) => JSON.stringify(app.draft()) === d, saved[0])
    assert.equal(await figure(page), saved[1], 'reopened figure differs')
    log('saved mid-flight and reopened as exactly the same figure')

    // The longest possible name still leaves every button within reach.
    await page.evaluate(() => {
      const id = app.library.list()[0].id
      app.library.rename(id, 'W'.repeat(40))
    })
    await page.locator('#tab-shape').click()
    await page.click('[data-part=chest]')
    await page.locator('[data-control=chest]').fill('-77')
    await page.click('#tab-mine')
    await page.click('.more')
    const wide = await page.evaluate(() => {
      const box = document.querySelector('.scroll')
      return box.scrollWidth - box.clientWidth
    })
    assert.equal(wide, 0, 'the list scrolls sideways')
    await shot(page, 'mine-valg')
    await page.click('.danger')
    await page.click('.toast button')
    assert.equal(await page.evaluate(() => app.library.list()[0].name), 'W'.repeat(40))
    await page.click('[aria-label="Lukk"]')
    await page.click('[aria-label="Angre"]')
    await still(page)
    log('long names fit, a deleted draft comes back')

    // Original: same moment, same angle, and back again.
    const angle = await camera(page)
    const moment = await page.evaluate(() => app.stage.progress)
    await page.click('[aria-label="Vis original"]')
    assert.equal(await page.isVisible('.badge'), true)
    assert.equal(await camera(page), angle)
    assert.equal(await page.evaluate(() => app.stage.progress), moment)
    assert.notEqual(await figure(page), saved[1])
    await page.click('[aria-label="Vis original"]')
    assert.equal(await figure(page), saved[1])
    // A model without its colour map can only be shown plain.
    if (await page.isEnabled('[aria-label="Bare form"]')) {
      await page.click('[aria-label="Bare form"]')
      await still(page)
      await shot(page, 'uten-farger')
      await page.click('[aria-label="Bare form"]')
    }
    log('original and plain surface at the same moment and angle')

    // Hostile and valid drafts.
    const good = await page.evaluate(() =>
      JSON.stringify({
        kind: 'dragon-creator-draft',
        version: 1,
        status: 'utkast',
        name: '<img src=x onerror=alert(1)>',
        ...app.draft(),
      }),
    )
    const count = () => page.evaluate(() => app.library.list().length)
    const n = await count()
    const give = (text) =>
      page.setInputFiles('#draft-files', {
        name: 'x.json',
        mimeType: 'application/json',
        buffer: Buffer.from(text),
      })
    await give(good.replace('"utkast"', '"godkjent"'))
    await page.waitForFunction(() => /ukjent innhold/.test(document.querySelector('.toast').textContent))
    assert.equal(await count(), n)
    await give(good)
    await page.waitForFunction((k) => app.library.list().length === k, n + 1)
    assert.equal(await page.locator('.sheet strong img').count(), 0)
    await page.click('[aria-label="Lukk"]')
    log('import refuses an approval and treats names as text')

    // Drafts stay with their age, and the last quick choice wins.
    if (ids.length > 2) {
      await page.click('[data-age=baby]')
      await page.waitForFunction(() => app.stage.profile?.id === 'baby')
      assert.equal(JSON.parse(await draft(page)).size, 0)
      await page.click('[data-part=wing]')
      assert.equal(await page.locator('[data-control=wingFold]').count(), 0)
      await page.locator('[data-control=wingSpan]').fill('70')
      await page.evaluate(() => {
        for (const id of ['young', 'adult-parts', 'baby', 'young', 'adult-parts', 'young'])
          document.querySelector(`[data-age=${id}]`).click()
      })
      await page.waitForFunction(() => app.stage.profile?.id === 'young' && !app.ui.busy)
      await page.waitForTimeout(500)
      assert.equal(await page.evaluate(() => app.stage.profile.id), 'young')
      await page.click('[data-age=baby]')
      assert.equal(JSON.parse(await draft(page)).recipe.values.wingSpan, 0.7)
      await still(page)
      await shot(page, 'baby')
      log('ages keep their own drafts, Baby has no wing position, quick switches settle')
    }

    await frames(page, '390 x 844')

    // Files and drafts come back after a reload.
    const kept = await page.evaluate(() => JSON.stringify(app.library.list()))
    await page.reload()
    await page.waitForFunction(() => window.app)
    await page.evaluate(() => app.begun)
    await loaded(page)
    assert.equal(await page.evaluate(() => JSON.stringify(app.library.list())), kept)
    log('models and drafts return after a reload')

    // Two open tabs add to one library.
    const twin = await page.context().newPage()
    await twin.goto(url)
    await twin.waitForFunction(() => window.app)
    await twin.evaluate(() => app.begun)
    const size = await twin.evaluate(() => app.library.list().length)
    await page.evaluate(() => app.library.add('Fane A', app.draft()))
    await twin.evaluate(() => app.library.add('Fane B', app.draft()))
    await page.waitForFunction((k) => app.library.list().length === k, size + 2)
    log('two tabs keep each other’s drafts')
    await page.context().close()
  }
  if (!files.length) return finish()
  // Smaller, sideways and wide screens. Buttons are large enough and stay inside.
  for (const [w, h] of [
    [320, 568],
    [360, 640],
    [844, 390],
    [1280, 800],
  ]) {
    if (only && only !== `${w}x${h}`) continue
    page = await screen(w, h, { reducedMotion: 'reduce' })
    await page.setInputFiles(
      '#model-files',
      files.filter((f) => !/adult-parts|jpg/.test(f)),
    )
    await loaded(page)
    assert.equal(await page.evaluate(() => app.stage.playing), false, 'reduced motion must start still')
    for (const tab of ['shape', 'move']) {
      await page.click(`#tab-${tab}`)
      const bad = await page.evaluate(() => {
        const out = []
        if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways')
        for (const b of document.querySelectorAll('button')) {
          const r = b.getBoundingClientRect()
          if (!r.width) continue
          if (r.height < 40 || r.width < 40)
            out.push(`${b.textContent || b.ariaLabel} ${r.width}x${r.height}`)
          if (
            !b.closest('.strip') &&
            (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight)
          )
            out.push(`${b.textContent || b.ariaLabel} outside`)
          const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
          if (!b.closest('.strip') && !b.disabled && !b.contains(top))
            out.push(`${b.textContent || b.ariaLabel} covered`)
        }
        return out
      })
      assert.deepEqual(bad, [], `${w}x${h} ${tab}`)
    }
    await still(page)
    await page.click('#tab-shape')
    await page.click('[data-part=wing]')
    await still(page)
    await shot(page, `${w}x${h}`)
    if (w !== 360) await frames(page, `${w} x ${h}`)
    await page.context().close()
  }
  await finish()
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
