const assert = require('node:assert/strict')

// Rehearse the same routes in each Studio browser size without a real account.
module.exports = async function checkEvening(page, url) {
  await page.goto(url+'#mer')
  await page.locator('main a[href="#kveldslab"]').click()
  const cards = page.locator('.eveningCard')
  await cards.first().waitFor()
  assert.equal(await cards.count(), 4)
  const back = () => page.locator('.eveningBar a').click()
  for (const id of ['avl','modell','bevegelse','kontroll']) {
    await page.locator('a[href="#kveldslab/'+id+'"]').click()
    if (id === 'avl' || id === 'modell') {
      const view = page.frameLocator('.eveningBody iframe')
      assert.doesNotMatch(await page.locator('.eveningBody iframe').getAttribute('sandbox'), /same-origin/)
      if (id === 'avl') {
        await view.locator('#rule').selectOption('planned')
        const lay = view.locator('#preview button').first()
        if (page.viewportSize().width >= 900) await lay.press('Enter')
        else await lay.tap()
        await view.locator('#egg button').click()
        assert.match(await view.locator('#egg').innerText(), /Egg 1/)
      } else {
        await view.locator('#family').selectOption('mech')
        await view.locator('#record').click()
        await view.locator('#recordDialog [data-close]').click()
      }
      assert.ok(await view.locator('html').evaluate(root => root.scrollWidth <= root.clientWidth+1))
    } else {
      const picker = page.locator('.eveningPrompt input')
      await picker.setInputFiles({name:'test.json',mimeType:'application/json',buffer:Buffer.from('{}')})
      await page.locator('.eveningPrompt [role=status]').filter({hasText:'stemmer ikke'}).waitFor()
      assert.equal(await page.locator('.eveningPane iframe').count(),0)
    }
    await back()
    await cards.first().waitFor()
  }
}
