// Real clicks and drags in Chromium against private files on this machine.
// The last word runs one part alone: flow, library or a size such as 320x568. Parts can run side by side.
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
  // One check for each fault the independent reviewers found.
  async function repairs() {
    const page = await screen(844, 390)
    await page.setInputFiles('#model-files', files)
    await loaded(page)
    await four(page)
    const now = () => page.evaluate(() => app.draft())
    const free = () => page.evaluate(() => document.querySelector('.panel').getBoundingClientRect().left)
    const edges = (which) =>
      page.evaluate((w) => {
        app.stage.still()
        const { dragon, camera, canvas } = app.stage.inspect()
        const d = w ? app.stage.inspect().versus.dragon : dragon
        const v = new THREE.Vector3()
        const out = [Infinity, -Infinity]
        for (let i = 0; i < d.region.length; i += 5) {
          d.mesh.getVertexPosition(i, v).applyMatrix4(d.mesh.matrixWorld)
          // Sideways only, so the height of each half does not matter.
          const t = app.stage.versus
          camera.aspect = canvas.clientWidth / (t.mode === 'stack' ? t.tall : canvas.clientHeight)
          camera.updateProjectionMatrix()
          v.project(camera)
          const x = ((v.x + 1) / 2) * canvas.clientWidth
          out[0] = Math.min(out[0], x)
          out[1] = Math.max(out[1], x)
        }
        return out
      }, which)

    // Sideways phone: the line and both dragons stay beside the panel.
    await page.click('[data-start=strong]')
    await page.click('[aria-label="Før og etter"]')
    const right = await free()
    const knob = await page.locator('.grip').boundingBox()
    assert.ok(knob.x + 48 < right - 60, 'the grip is behind a button')
    await drag(page, { x: knob.x + 24, y: knob.y + 24 }, { x: 800, y: knob.y + 24 })
    assert.ok((await page.evaluate(() => app.stage.versus.split)) * 844 <= right)
    // A quick change just before: both sides are finished shapes.
    assert.equal(await page.evaluate(() => app.stage.inspect().state.values.chest), 1)
    // Pictures are made while the line is up.
    await page.click('[aria-label="Seks forslag"]')
    await page.waitForFunction(() => document.querySelectorAll('.idea img').length >= 3)
    await page.click('[aria-label=Lukk]')
    await page.click('[aria-label="Før og etter"]')
    await page.evaluate(() => app.library.add({ name: 'Rolig', draft: { ...app.draft(), size: -0.5 } }))
    await page.click('text=Mine drager')
    await page.click('[aria-label="Vis Rolig"]')
    await page.click('text=Sammenlign med dragen din nå')
    await page.waitForFunction(() => app.stage.versus?.mode === 'stack')
    await shot(page, '844x390-sammenlign')
    for (const w of [0, 1]) {
      const [l, r] = await edges(w)
      assert.ok(l > 0 && r < right, `dragon ${w} is cut: ${l} ${r} of ${right}`)
    }
    await page.click('text=Ferdig')
    log(
      'sideways: line, grip and both dragons stay clear of the panel, pictures work during before and after',
    )

    // Locks hold against starting points.
    await page.click('[data-start=original]')
    await page.click('[data-part=body]')
    await page.click('[aria-label="Lås bryst"]')
    await page.click('[data-part=all]')
    await page.click('[data-start=strong]')
    assert.deepEqual([(await now()).recipe.values.chest, (await now()).recipe.values.muscle], [0, 1])
    // Saving from the main screen, and the tie to the saved dragon through undo and reload.
    await page.click('[aria-label="Lagre dragen"]')
    await page.keyboard.type('Ember')
    await page.locator('.save .chip').dblclick()
    await page.waitForTimeout(200)
    assert.equal(await page.evaluate(() => app.library.list({ text: 'ember' }).length), 1)
    assert.equal(await page.evaluate(() => app.library.size), 2)
    await page.click('[aria-label=Lukk]')
    assert.equal(await page.locator('[aria-label="Lagre dragen"]').isVisible(), false)
    await page.click('[data-start=agile]')
    await page.click('[aria-label="Angre"]')
    await page.click('[aria-label="Gjør om"]')
    await page.click('[aria-label="Lagre dragen"]')
    const ember = () => page.evaluate(() => app.library.list({ text: 'ember' })[0])
    assert.deepEqual((await ember()).draft, await now())
    // Back to the first shape: the dragon on the screen follows, and undo takes both back.
    await page.click('text=Mine drager')
    await page.click('[aria-label="Vis Ember"]')
    await page.fill('[aria-label=Mappe]', 'Ild')
    await page.click('[aria-label=Tilbake]')
    assert.equal((await ember()).folder, 'Ild')
    await page.click('[aria-label="Vis Ember"]')
    await page.click('.version .chip')
    assert.deepEqual([(await now()).recipe.values.muscle, (await ember()).draft], [1, await now()])
    await page.click('.toast button')
    assert.deepEqual([(await now()).recipe.values.muscle, (await ember()).draft], [-1, await now()])
    log(
      'locks hold, saving is one tap, history moves the dragon on the screen too, facts are kept when leaving',
    )

    // A filter never hides its own way out.
    await page.click('[aria-label=Tilbake]')
    await page.selectOption('[aria-label=Mappe]', 'Ild')
    assert.equal(await page.locator('.card').count(), 1)
    await page.click('[aria-label="Vis Ember"]')
    await page.locator('text=Slett').dblclick()
    assert.equal(await page.evaluate(() => app.ui.sheet), 'mine')
    assert.ok(await page.locator('[aria-label=Mappe]').isVisible())
    await page.click('.toast button')
    await page.waitForFunction(() => document.querySelectorAll('.card').length === 1)
    await page.click('[aria-label=Lukk]')
    await page.evaluate(() => app.library.settled())
    // Another set of six can be taken back.
    await page.click('[aria-label="Seks forslag"]')
    const six = () => page.evaluate(() => JSON.stringify(app.ui.idea.list))
    const [first, code] = [await six(), await page.inputValue('[aria-label=Kode]')]
    await page.click('text=Nye seks')
    assert.notEqual(await six(), first)
    await page.click('[aria-label="Forrige seks"]')
    assert.deepEqual([await six(), await page.inputValue('[aria-label=Kode]')], [first, code])
    await page.click('text=Endre: Hele dragen')
    await page.click('[data-choice=wing]')
    await page.waitForFunction(() => document.querySelectorAll('.idea img').length >= 3)
    await shot(page, '844x390-forslag-vinge')
    await page.click('[aria-label=Lukk]')
    log('filters keep their way out, and the last six come back')
    if (ids.includes('adult-parts')) {
      await page.waitForTimeout(300)
      await page.reload()
      await page.waitForFunction(() => window.app)
      await loaded(page)
      await page.click('[data-start=strong]')
      await page.click('[aria-label="Lagre dragen"]')
      await page.waitForTimeout(100)
      assert.equal(
        await page.evaluate(() => app.library.list({ text: 'ember' })[0].draft.recipe.values.muscle),
        1,
      )
      assert.equal((await now()).recipe.values.chest, 0, 'the lock was lost in the reload')
      log('locks and the tie to the saved dragon survive a reload')
    }
    if (ids.includes('adult-parts')) {
      // Another age while the line is up, and turning the phone.
      await page.click('[aria-label="Før og etter"]')
      for (const id of ['baby', 'adult-parts', 'young']) {
        await page.selectOption('.age select', id)
        await page.waitForFunction((x) => app.stage.profile?.id === x && !app.ui.busy, id)
        assert.equal(await page.locator('.empty').isVisible(), false)
      }
      await page.setViewportSize({ width: 390, height: 844 })
      await page.waitForTimeout(200)
      const lines = await page.evaluate(() => [
        app.stage.versus.split * innerWidth,
        document.querySelector('.curtain b').getBoundingClientRect().left + 1.5,
      ])
      assert.ok(Math.abs(lines[0] - lines[1]) < 1, `line ${lines}`)
      await page.click('[aria-label="Før og etter"]')
      // A copy to the dragon on the screen, undone after the comparison is closed.
      await page.click('[data-start=original]')
      const set = () =>
        page.evaluate(() => {
          app.stage.run(false)
          app.stage.seek(0.3)
          app.stage.still()
        })
      await set()
      const shape = await figure(page)
      await page.evaluate(() =>
        app.library.add({
          name: 'Bred',
          draft: {
            size: 0,
            recipe: {
              version: 1,
              profile: 'young',
              values: { muscle: 0, chest: 1, wingSpan: 0, wingFold: 0 },
            },
          },
        }),
      )
      await page.click('text=Mine drager')
      await page.click('[aria-label="Vis Bred"]')
      await page.click('text=Sammenlign med dragen din nå')
      await page.waitForFunction(() => app.stage.versus?.mode === 'stack')
      await page.click('[data-diff=chest] input')
      await page.click('text=Kopier til dragen din')
      await page.waitForFunction(() => app.draft().recipe.values.chest === 1)
      await page.click('text=Ferdig')
      await set()
      assert.notEqual(await figure(page), shape)
      await page.click('.toast button')
      await set()
      assert.deepEqual([(await now()).recipe.values.chest, await figure(page)], [0, shape])
      log('age changes and turning during before and after, and a copy undone after the comparison')
    }
    // An age without a model: the code is refused before anything changes.
    const few = await screen(390, 844)
    await few.setInputFiles(
      '#model-files',
      files.filter((f) => /baby\.glb/.test(f)),
    )
    await loaded(few)
    await few.click('[aria-label="Seks forslag"]')
    await few.fill('[aria-label=Kode]', code)
    await few.click('text=Bruk koden')
    assert.match(await few.locator('.toast').textContent(), /mangler her/)
    assert.equal(await few.evaluate(() => app.ui.age), 'baby')
    await few.click('[aria-label=Lukk]')
    // Opened before its model is here: the dragon waits for the file.
    await few.evaluate(() =>
      app.library.add({
        name: 'Venter',
        draft: {
          size: 0,
          recipe: { version: 1, profile: 'young', values: { muscle: 1, chest: 0, wingSpan: 0, wingFold: 0 } },
        },
      }),
    )
    await few.click('text=Mine drager')
    await few.click('[aria-label="Vis Venter"]')
    await few.click('.chip:text-is("Åpne")')
    await few.setInputFiles(
      '#model-files',
      files.filter((f) => /young\.glb/.test(f)),
    )
    await few.waitForFunction(() => app.stage.profile?.id === 'young' && !app.ui.busy)
    assert.equal(await few.evaluate(() => app.stage.inspect().state.values.muscle), 1)
    await few.context().close()
    await page.context().close()

    // Modules: shapes on top of the model are kept, never doubled, and a broken one steps aside.
    const mod = await screen(390, 844)
    await mod.evaluate(() => {
      const range = (id, category) => ({ id, category, type: 'range', name: id, min: -1, max: 1, neutral: 0 })
      register({
        id: 'lift',
        version: 1,
        replaces: ['chest'],
        supports: (p) => p.id === 'adult',
        features: [range('up', 'body')],
        attach: ({ mesh, material }) => {
          window.lift = { material }
          return {
            apply(v) {
              const p = mesh.geometry.attributes.position
              for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + v.up * 0.2)
            },
          }
        },
      })
      register({
        id: 'bad',
        version: 1,
        supports: (p) => p.id === 'adult',
        features: [range('oops', 'effect')],
        attach: () => ({
          apply(v) {
            if (v.oops > 0.5) throw new Error('broken on purpose')
          },
        }),
      })
    })
    await mod.setInputFiles(
      '#model-files',
      files.filter((f) => /adult\.glb/.test(f)),
    )
    await loaded(mod)
    const y = () => mod.evaluate(() => app.stage.inspect().dragon.mesh.geometry.attributes.position.getY(100))
    const start = await y()
    await mod.click('[data-part=body]')
    assert.equal(await mod.locator('[data-control=chest]').count(), 0)
    await mod.locator('[data-control="lift/up"]').fill('50')
    await still(mod)
    assert.ok(Math.abs((await y()) - start - 0.1) < 1e-5)
    const pull = await mod.evaluate(() => app.stage.direction('lift/up', app.ui.vertex))
    assert.ok(pull.length > 5 && pull.y < -0.9, JSON.stringify(pull))
    assert.ok(Math.abs((await y()) - start - 0.1) < 1e-5)
    assert.ok(await mod.evaluate(() => lift.material === app.stage.inspect().dragon.mesh.material))
    await mod.click('[data-part=effect]')

    await mod.waitForFunction(() => !document.querySelector('[data-part=effect]'))

    assert.ok(Math.abs((await y()) - start - 0.1) < 1e-5)
    await mod.context().close()

    // A module that owns the mesh, one that fails while it binds, and one that fails while moving.
    const own = await screen(390, 844)
    await own.evaluate(() => {
      const knob = { id: 'x', category: 'body', type: 'range', name: 'x', min: -1, max: 1, neutral: 0 }
      const base = {
        version: 1,
        supports: (p) => p.id === 'baby',
        features: [knob],
        attach: () => ({ apply() {} }),
      }
      window.bound = 0
      register({
        ...base,
        id: 'a-owner',
        replaces: ['muscle'],
        bind({ mesh, profile, bindClassic }) {
          bound++
          const c = bindClassic(mesh, profile)
          if (window.failBind) throw new Error('on purpose')
          return c
        },
      })
      register({
        ...base,
        id: 'shaky',
        attach: () => ({
          apply() {},
          afterPose() {
            if (window.failPose) throw new Error('on purpose')
          },
        }),
      })
    })
    const baby = files.filter((f) => /baby\.glb/.test(f))
    await own.setInputFiles('#model-files', baby)
    await loaded(own)
    await own.click('[data-part=body]')
    assert.equal(await own.evaluate(() => bound), 1)
    assert.equal(await own.locator('[data-control="a-owner/x"]').count(), 1)
    await own.evaluate(() => {
      window.failPose = true
      app.stage.step(0.02)
      app.stage.seek(0.3)
      app.stage.step(0.02)
    })
    await own.waitForFunction(() => !document.querySelector('[data-control="shaky/x"]'))
    await own.evaluate(() => {
      window.failBind = true
    })
    await own.click('text=Mine drager')
    await own.click('text=Modellfiler')
    await own.click('text=Fjern fra denne enheten')
    await own.waitForFunction(() => !app.stage.profile)
    await own.setInputFiles('#model-files', baby)
    await loaded(own)
    await own.click('[data-part=leg]')
    await own.locator('[data-control=muscle]').fill('100')
    assert.equal(await own.evaluate(() => app.stage.inspect().dragon.controller.snapshot().values.muscle), 1)
    await own.context().close()
    log('a module shapes on top of the model without adding up, and a broken module is switched off')
  }
  async function library() {
    const page = await screen(390, 844)
    await page.setInputFiles('#model-files', files)
    await loaded(page)
    await four(page)
    const texts = () => page.locator('.toast').textContent()

    // Six suggestions: all different, locks hold, one can be built on, and a code brings them back.
    await page.click('[data-part=horn]')
    await page.locator('[data-control=hornLength]').fill('62')
    await page.click('[aria-label="Lås hornlengde"]')
    await page.click('[aria-label="Seks forslag"]')
    await page.waitForFunction(() => document.querySelectorAll('.idea img').length === 6)
    const shots6 = await page.$$eval('.idea img', (l) => l.map((i) => i.src))
    assert.equal(new Set(shots6).size, 6)
    const six = () => page.evaluate(() => JSON.stringify(app.ui.idea.list))
    const first = await six()
    for (const d of JSON.parse(first)) assert.deepEqual([d.recipe.values.hornLength, d.size], [0.62, 0])
    const code = await page.inputValue('[aria-label=Kode]')
    await page.click('[data-choice=fierce]')
    await page.click('[data-choice=large]')
    await page.waitForFunction(() => document.querySelectorAll('.idea img').length === 6)
    await shot(page, 'forslag')
    assert.notEqual(await six(), first)
    await page.click('[aria-label="Forslag 4"]')
    const chosen = JSON.parse(await six())[3]
    await page.click('text=Bygg videre')
    assert.deepEqual(await page.evaluate(() => app.ui.idea.base), chosen)
    await page.fill('[aria-label=Kode]', code)
    await page.click('text=Bruk koden')
    assert.equal(await six(), first, 'the code gave other suggestions')
    await page.fill('[aria-label=Kode]', `${code}X`)
    await page.click('text=Bruk koden')
    assert.match(await texts(), /kan ikke leses/)
    await page.click('[aria-label="Forslag 2"]')
    const wanted = JSON.stringify(JSON.parse(await six())[1])
    const was = await page.evaluate(() => JSON.stringify(app.draft()))
    await page.click('footer .fire')
    await still(page)
    assert.equal(await draft(page), wanted)
    await page.click('.toast button')
    assert.equal(await draft(page), was)
    await page.click('[aria-label="Gjør om"]')
    log('six suggestions, locks, building on one, and the same six again from a code')

    // Save in the middle of a movement and open it again.
    await page.evaluate(() => {
      app.stage.play('flight')
      app.stage.run(false)
      app.stage.seek(0.37)
      app.stage.still()
    })
    const saved = [await draft(page), await figure(page)]
    await page.click('text=Mine drager')
    await page.fill('[aria-label="Navn på dragen"]', 'Prøve')
    await page.click('.save .chip')
    await page.waitForSelector('.card img')
    await page.click('[aria-label=Lukk]')
    assert.equal(await figure(page), saved[1], 'the list pictures disturbed the dragon')
    await page.click('[data-part=all]')
    await page.click('[data-start=original]')
    await still(page)
    assert.notEqual(await figure(page), saved[1])
    await page.click('text=Mine drager')
    await page.click('[aria-label="Vis Prøve"]')
    await page.click('text=Vis de samme seks igjen')
    assert.equal(await six(), first)
    await page.click('[aria-label=Lukk]')
    await page.click('text=Mine drager')
    await page.click('[aria-label="Vis Prøve"]')
    await page.click('.chip:text-is("Åpne")')
    await page.waitForFunction((d) => JSON.stringify(app.draft()) === d, saved[0])
    assert.equal(await figure(page), saved[1], 'reopened figure differs')
    log('saved mid-flight and reopened as exactly the same figure, with the way back to its suggestions')

    // Change, save over, go back in history.
    await page.click('[data-part=body]')
    await page.locator('[data-control=chest]').fill('-77')
    const newer = await draft(page)
    await page.click('text=Mine drager')
    await page.click('text=Lagre endringer i Prøve')
    await page.click('[aria-label="Vis Prøve"]')
    await page.fill('[aria-label=Mappe]', 'Ild')
    await page.fill('[aria-label=Merkelapper]', 'boss, rød')
    await page.locator('[aria-label=Merkelapper]').blur()
    await shot(page, 'en-drage')
    await page.click('.version .chip')
    const item = () => page.evaluate(() => app.library.list({ text: 'prøve' })[0])
    assert.deepEqual([JSON.stringify((await item()).draft), (await item()).versions], [saved[0], 1])
    await page.click('.toast button')
    assert.equal(JSON.stringify((await item()).draft), newer)
    assert.deepEqual([(await item()).folder, (await item()).tags], ['Ild', ['boss', 'rød']])
    log('history, folder and tags are kept, going back can be undone')

    // Compare two: same moment, same camera, chosen traits copied.
    await page.evaluate((d) => app.library.add({ name: 'Andre', draft: JSON.parse(d), tags: ['is'] }), was)
    await page.evaluate(() => app.draw())
    await page.click('text=Sammenlign med en annen')
    await page.click('[aria-label="Sammenlign med Andre"]')
    await page.waitForFunction(() => app.stage.versus?.mode === 'stack')
    await still(page)
    await shot(page, 'sammenlign')
    const same = await page.evaluate(() => {
      const { dragon, versus } = app.stage.inspect()
      const bones = (d) =>
        JSON.stringify(d.mesh.skeleton.bones.map((b) => b.quaternion.toArray().map((x) => x.toFixed(4))))
      return bones(dragon) === bones(versus.dragon)
    })
    assert.ok(same, 'the two are not in step')
    await page.click('[data-diff=chest] input')
    const keep = await item()
    await page.click('text=Kopier til Prøve')
    await page.waitForFunction(
      () => app.library.list({ text: 'prøve' })[0].draft.recipe.values.chest !== -0.77,
    )
    const after = await item()
    assert.deepEqual({ ...after.draft.recipe.values, chest: -0.77 }, keep.draft.recipe.values)
    assert.equal(await page.locator('[data-diff=chest]').count(), 0)
    await page.click('text=Ferdig')
    await still(page)
    assert.equal(await page.evaluate(() => app.stage.versus), null)
    assert.equal(await draft(page), newer, 'comparing changed the dragon on the screen')
    log('two dragons side by side in step, one trait copied, the open dragon untouched')

    if (ids.length > 2) {
      // Ages of different size, and only two figures in memory.
      await page.evaluate(() =>
        app.library.add({
          name: 'Liten',
          draft: {
            size: 0,
            recipe: { version: 1, profile: 'baby', values: { muscle: 0, chest: 1, wingSpan: 0 } },
          },
        }),
      )
      await page.click('text=Mine drager')
      await page.click('[aria-label="Vis Liten"]')
      await page.click('text=Sammenlign med dragen din nå')
      await page.waitForFunction(() => app.stage.versus?.id === 'baby')
      await shot(page, 'sammenlign-aldre')
      assert.ok(await page.locator('[data-diff=hornLength] input').isDisabled())
      await page.click('text=Ferdig')
      for (const id of ['baby', 'young', 'adult']) {
        await page.selectOption('.age select', id)
        await page.waitForFunction((x) => app.stage.profile?.id === x && !app.ui.busy, id)
        assert.ok((await page.evaluate(() => app.stage.inspect().live)) <= 2)
      }
      assert.equal(
        await page.evaluate(() => JSON.stringify(app.draft().recipe.values)),
        JSON.stringify({ muscle: 0, chest: 0, wingSpan: 0, wingFold: 0 }),
      )
      // Drafts stay with their age, and the last quick choice wins.
      await page.evaluate(() => {
        const s = document.querySelector('.age select')
        for (const id of ['young', 'adult', 'baby', 'young', 'adult', 'baby']) {
          s.value = id
          s.dispatchEvent(new Event('change'))
        }
      })
      await page.waitForFunction(() => app.stage.profile?.id === 'baby' && !app.ui.busy)
      await page.click('[data-part=wing]')
      assert.equal(await page.locator('[data-control=wingFold]').count(), 0)
      await still(page)
      await shot(page, 'baby')
      log('ages compared, at most two figures in memory, Baby has no wing position, quick switches settle')
    }

    // Hostile and valid files.
    const good = await page.evaluate(() =>
      JSON.stringify({
        kind: 'dragon-creator-draft',
        version: 1,
        status: 'utkast',
        name: '<img src=x onerror=alert(1)>',
        ...app.draft(),
      }),
    )
    const count = () => page.evaluate(() => app.library.size)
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
    await page.waitForFunction((k) => app.library.size === k, n + 1)
    assert.equal(await page.locator('.cover strong img').count(), 0)
    log('import refuses an approval and treats names as text')

    // A thousand dragons: only what is in view is built, search answers at once.
    const slow = await page.evaluate(async () => {
      for (let i = 0; i < 1000; i++)
        app.library.add({
          name: `Drage ${i}`,
          draft: {
            size: 0,
            recipe: {
              version: 1,
              profile: 'baby',
              values: { muscle: (i % 200) / 100 - 1, chest: 0, wingSpan: 0 },
            },
          },
          tags: [`t${i % 7}`],
        })
      await app.library.settled()
      const from = performance.now()
      app.draw()
      const open = performance.now() - from
      const box = document.querySelector('[aria-label=Søk]')
      box.focus()
      box.value = 'drage 77'
      const at = performance.now()
      box.dispatchEvent(new Event('input'))
      return { open, search: performance.now() - at, cards: document.querySelectorAll('.card').length }
    })
    assert.equal(slow.cards, 19)
    assert.ok(slow.open < 400 && slow.search < 200, JSON.stringify(slow))
    assert.equal(await page.evaluate(() => document.activeElement.ariaLabel), 'Søk')
    await page.fill('[aria-label=Søk]', '')
    assert.ok((await page.locator('.card').count()) < 200)
    await page.waitForTimeout(600)
    await shot(page, 'mange')
    log(`1000 dragons: list in ${slow.open.toFixed(0)} ms, search in ${slow.search.toFixed(0)} ms`)
    await page.context().close()

    // A module nobody has seen before gets its own category and controls.
    const next = await screen(390, 844)
    await next.evaluate(() => {
      window.calls = []
      register({
        id: 'paint',
        version: 1,
        supports: (p) => p.id === 'adult',
        attach: ({ mesh }) => ({ apply: (v) => calls.push([mesh.name, v]) }),
        features: [
          {
            id: 'pattern',
            category: 'pattern',
            type: 'choice',
            name: 'Mønster',
            neutral: 'a',
            options: [
              { id: 'a', name: 'Uten' },
              { id: 'b', name: 'Prikker' },
            ],
          },
          {
            id: 'shine',
            category: 'material',
            type: 'range',
            name: 'Glans',
            min: 0,
            max: 1,
            neutral: 0,
            low: 'Matt',
            high: 'Blank',
          },
        ],
      })
    })
    await next.setInputFiles(
      '#model-files',
      files.filter((f) => /adult\.glb/.test(f)),
    )
    await loaded(next)
    await next.click('[data-part=pattern]')
    await next.click('[data-option="paint/b"], [data-option="paint/pattern/b"]')
    assert.deepEqual(await next.evaluate(() => calls.at(-1)), ['body', { pattern: 'b', shine: 0 }])
    await next.click('[data-part=material]')
    await next.locator('[data-control="paint/shine"]').fill('40')
    assert.deepEqual(await next.evaluate(() => calls.at(-1)), ['body', { pattern: 'b', shine: 0.4 }])
    await shot(next, 'ny-modul')
    await next.context().close()
    log('a new module brings its own category and controls without a change in the page')
  }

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
    page.on(
      'console',
      (m) => m.type() === 'error' && !/on purpose|bad/.test(m.text()) && errors.push(m.text()),
    )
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
      ['adult-parts', 'baby', 'young', 'adult'].filter(
        (id) => app.stage.ready(id) || document.querySelector(`.age option[value=${id}]`),
      ),
    )
    let checks = 0
    let worst = -Infinity
    for (const id of list) {
      const out = await p.evaluate(async (age) => {
        await app.open(age)
        app.stage.run(false)
        const { dragon, camera, canvas } = app.stage.inspect()
        document.querySelector('[data-part=all]').click()
        if (!document.querySelector('.tray').offsetHeight) document.querySelector('[data-part=all]').click()
        app.stage.still()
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
                over = Math.max(over, -x, x - right, 52 - y, y - bottom)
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
  // The real file is used when it is there. Otherwise a stand-in with the same point numbers.
  const four = async (p) => {
    if (ids.includes('adult-parts')) return
    await p.evaluate(async () => {
      await app.open('adult')
      const made = app.stage.inspect().dragon
      app.stage.show(null)
      app.stage.forget()
      app.stage.adopt('adult-parts', standIn(made))
      await app.open('adult-parts')
    })
    log('NB: adult with parts is a simulated stand-in')
  }
  let page
  if (!only || only === 'flow') {
    // Without any model the panel still works, and says what is missing.
    page = await screen(390, 844)
    assert.match(await page.textContent('.empty'), /Hent dragen din/)
    assert.equal(await page.locator('.panel').isVisible(), false)
    const [title, bar1] = [
      await page.locator('.empty h1').boundingBox(),
      await page.locator('.top').boundingBox(),
    ]
    assert.ok(title.y > bar1.y + bar1.height + 40, 'the welcome lies under the buttons')
    await page.setInputFiles('#model-files', {
      name: 'feil.glb',
      mimeType: 'model/gltf-binary',
      buffer: Buffer.from('glTF'),
    })
    await page.waitForFunction(() =>
      /ikke en av de avtalte/.test(document.querySelector('.toast').textContent),
    )
    await shot(page, 'uten-modell')
    await page.setViewportSize({ width: 844, height: 390 })
    await page.waitForTimeout(200)
    const [note, low] = [
      await page.locator('.toast').boundingBox(),
      await page.locator('.empty h1').boundingBox(),
    ]
    assert.ok(note.y + note.height < low.y, 'sideways the message covers the welcome')
    await shot(page, 'uten-modell-liggende')
    await page.setViewportSize({ width: 390, height: 844 })
    log('nothing to shape without a model, wrong file refused')
    if (!files.length) {
      console.log('No models. The rest was not tried.')
      return finish()
    }

    await page.setInputFiles('#model-files', files)
    await loaded(page)
    await four(page)
    await still(page)
    await shot(page, 'voksen')

    // Each part can be found by touch, dragged, and undone to the exact figure.
    for (const [part, control] of [
      ['wing', 'wingSpan'],
      ['leg', 'muscle'],
      ['body', 'chest'],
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
    await page.click('[data-part=body]')
    await page.evaluate(() => {
      const s = document.querySelector('[data-control=chest]')
      s.value = 30
      s.dispatchEvent(new Event('input'))
      s.dispatchEvent(new Event('blur'))
    })
    assert.equal(await page.evaluate(() => app.ui.live), null)
    assert.equal(JSON.parse(await draft(page)).recipe.values.chest, 0.3)
    await page.click('.row .name')
    assert.equal(JSON.parse(await draft(page)).recipe.values.chest, 0)
    log('interrupted slider is kept, one trait can be reset')

    // A thumb on the slider: relative, never jumping, and finer when pulled away from it.
    const bar = await page.locator('.pull').boundingBox()
    const mid = { x: bar.x + 30, y: bar.y + bar.height / 2 }
    const chest = async () => JSON.parse(await draft(page)).recipe.values.chest
    await page.mouse.move(mid.x, mid.y)
    await page.mouse.down()
    await page.mouse.move(mid.x + 6, mid.y)
    await page.mouse.move(mid.x + 36, mid.y, { steps: 4 })
    const coarse = await chest()
    assert.ok(coarse > 0.2 && coarse < 0.8, `slider jumped to ${coarse}`)
    await page.mouse.move(mid.x + 36, mid.y - 130)
    await page.mouse.move(mid.x + 66, mid.y - 130, { steps: 4 })
    const fine = (await chest()) - coarse
    assert.ok(fine > 0 && fine < coarse / 4, `fine step was ${fine}`)
    await page.mouse.up()
    await page.click('[aria-label="Bryst litt opp"]')
    assert.equal(Math.round((await chest()) * 100), Math.round((coarse + fine) * 100) + 1)
    await page.click('[aria-label="Angre"]')
    await page.click('[aria-label="Angre"]')
    assert.equal(await chest(), 0)
    log('slider follows the thumb, goes fine when pulled away, one tap is one step')

    // Picking a part in the menu moves in on it. Going back shows the whole dragon.
    for (const part of ['horn', 'tail', 'ridge', 'mane', 'leg']) {
      await page.click(`[data-part=${part}]`)
      await still(page)
      const seen = await page.evaluate((id) => {
        const { dragon, canvas } = app.stage.inspect()
        const panel = document.querySelector('.panel').getBoundingClientRect().top
        const box = [Infinity, -Infinity, Infinity, -Infinity]
        for (let i = 0; i < dragon.region.length; i += 3) {
          if (dragon.region[i] !== id) continue
          const p = app.stage.where(i)
          box[0] = Math.min(box[0], p.x)
          box[1] = Math.max(box[1], p.x)
          box[2] = Math.min(box[2], p.y)
          box[3] = Math.max(box[3], p.y)
        }
        return { box, zoom: app.stage.view.zoom, w: canvas.clientWidth, h: panel }
      }, part)
      const [l, rr, t, b] = seen.box
      assert.ok(l > -30 && rr < seen.w + 30 && t > 0 && b < seen.h + 30, `${part} is outside: ${seen.box}`)
      if (part === 'horn' || part === 'tail') await shot(page, `fokus-${part}`)
      if (part === 'horn') assert.ok(seen.zoom > 1.1, 'horns were not brought closer')
    }
    await page.click('[data-part=all]')
    assert.equal(JSON.parse(await camera(page))[2], 1)
    log('the camera moves in on the chosen part and back again')

    // Every movement picked while another one plays must take over completely.
    await page.click('[aria-label=Bevegelse]')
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
    await page.click('[data-part=all]')
    await still(page)
    log(`${seenPoses.size / 2} movements take over while playing, each with its own poses`)

    // Close up, the picture stays where it is while a part follows the finger.
    await page.click('[data-part=body]')
    await still(page)
    const closeAt = await spot(page, 'body')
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
    await page.click('[data-part=all]')
    await still(page)
    log('close up, the picture stays still while a part is shaped')

    // The background only turns.
    const quiet = await draft(page)
    const was = await camera(page)
    await drag(page, { x: 30, y: 150 }, { x: 130, y: 170 })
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

    // Before and after: the same moment and angle on each side of the line.
    await page.click('[data-part=all]')
    await page.click('text=Kraftig')
    await still(page)
    await page.click('[aria-label="Før og etter"]')
    const two = await page.evaluate(() => {
      app.stage.play('flight')
      app.stage.run(false)
      app.stage.seek(0.37)
      app.stage.still()
      const { dragon, versus } = app.stage.inspect()
      const bones = (d) =>
        JSON.stringify(d.mesh.skeleton.bones.map((b) => b.quaternion.toArray().map((x) => x.toFixed(4))))
      return {
        pose: bones(dragon) === bones(versus.dragon),
        shape: dragon.mesh.geometry.attributes.position.array.some(
          (x, i) => x !== versus.dragon.mesh.geometry.attributes.position.array[i],
        ),
      }
    })
    assert.deepEqual(two, { pose: true, shape: true })
    const knob = await page.locator('.grip').boundingBox()
    await drag(page, { x: knob.x + 24, y: knob.y + 24 }, { x: 100, y: knob.y + 24 })
    assert.ok(Math.abs((await page.evaluate(() => app.stage.versus.split)) - 100 / 390) < 0.02)
    await shot(page, 'for-etter')
    const keptFigure = await figure(page)
    await page.click('[aria-label="Før og etter"]')
    assert.equal(await page.evaluate(() => app.stage.versus), null)
    await still(page)
    assert.equal(await figure(page), keptFigure, 'before and after disturbed the dragon')
    log('before and after stand in the same pose, the line can be moved')

    await frames(page, '390 x 844')

    // Files and drafts come back after a reload.
    await page.evaluate(() => app.library.add({ name: 'Etter omstart', draft: app.draft() }))
    await page.evaluate(() => app.library.settled())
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
    const size = await twin.evaluate(() => app.library.size)
    await page.evaluate(() => app.library.add({ name: 'Fane A', draft: app.draft() }))
    await twin.evaluate(() => app.library.add({ name: 'Fane B', draft: app.draft() }))
    for (const p of [page, twin]) await p.waitForFunction((k) => app.library.size === k, size + 2)
    log('two tabs keep each other’s drafts')
    await page.context().close()
  }
  if (!files.length) return finish()
  if (!only || only === 'library') await library()
  if (!only || only === 'repairs') await repairs()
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
    for (const tab of ['shape', 'move', 'suggest', 'mine', 'item']) {
      if (tab === 'shape') await page.click('[data-part=wing]')
      if (tab === 'move') await page.click('[aria-label=Bevegelse]')
      if (tab === 'suggest') await page.click('[aria-label="Seks forslag"]')
      if (tab === 'mine') {
        await page.click('[aria-label=Lukk]')
        await page.evaluate(() =>
          app.library.add({
            name: 'W'.repeat(40),
            draft: app.draft(),
            folder: 'M'.repeat(30),
            tags: ['X'.repeat(24)],
          }),
        )
        await page.click('text=Mine drager')
      }
      if (tab === 'item') await page.click('.card .head')
      await page.waitForTimeout(500)
      await shot(page, `${w}x${h}-${tab}`)
      const bad = await page.evaluate(() => {
        const out = []
        if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways')
        const list = document.querySelector('.scroll')
        if (list && list.scrollWidth > list.clientWidth) out.push('sheet scrolls sideways')
        for (const b of document.querySelectorAll('button')) {
          const r = b.getBoundingClientRect()
          if (b.closest('[inert]')) continue
          if (!r.width) continue
          if (r.height < 40 || r.width < 40)
            out.push(`${b.textContent || b.ariaLabel} ${r.width}x${r.height}`)
          if (
            !b.closest('.strip, .rail, .scroll') &&
            (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight)
          )
            out.push(`${b.textContent || b.ariaLabel} outside`)
          const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
          if (!b.closest('.strip, .rail, .scroll, .panel') && !b.disabled && !b.contains(top))
            out.push(`${b.textContent || b.ariaLabel} covered`)
        }
        return out
      })
      assert.deepEqual(bad, [], `${w}x${h} ${tab}`)
    }
    await still(page)
    await page.click('[aria-label=Lukk]')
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
