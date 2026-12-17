import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const server = await preview({ preview: { host: '127.0.0.1', port: 4183 } })
const b = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
const errors = []
try {
  const page = await b.newPage({ reducedMotion: 'reduce' })
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(e.message)
  })
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) errors.push(m.text())
  })
  page.on('response', (r) => {
    if (r.status() >= 400 || !r.url().startsWith(server.resolvedUrls.local[0])) errors.push(r.url())
  })
  page.setDefaultTimeout(4000)
  const loc = (s) => page.locator(s),
    click = (s) => loc(s).first().click()
  const button = (name, scope = 'body') =>
    loc(scope).getByRole('button', { name, exact: true }).first().click()
  const close = async () => {
    await page.keyboard.press('Escape')
    await loc('dialog').waitFor({ state: 'detached' })
  }
  await page.goto(server.resolvedUrls.local[0], { waitUntil: 'networkidle' })
  for (const width of [1920, 1440, 1280, 1024, 768, 390, 360]) {
    await page.setViewportSize({
      width,
      height: width > 1440 ? 1080 : width === 768 ? 1024 : width === 360 ? 740 : 850,
    })
    await page.evaluate(async () => {
      for (const img of document.images) img.loading = 'eager'
      await Promise.all([...document.images].map((i) => i.decode()))
    })
    await page.screenshot({ fullPage: true, path: 'test-results/page' + width + '.jpg', quality: 72 })
    assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth))
    console.log(
      width,
      await page.evaluate(() => [...document.querySelectorAll('section')].map((s) => s.offsetHeight)),
    )
  }
  await click('.menu-toggle')
  await click('dialog a')
  await page.waitForFunction(() => scrollY > 800)
  for (const [i, n] of [6, 1, 1, 1, 1, 2, 6].entries()) {
    await loc('.shelf .choices button')
      .nth(i % 6)
      .click()
    assert.equal(await loc('article').count(), n)
  }
  for (let i = 0; i < 6; i++) {
    await loc('.pack').nth(i).click()
    await button('Texture', 'dialog')
    await button('Ingredient', 'dialog')
    await click('dialog .buy .primary')
    await close()
  }
  await click('article .icon-button')
  await page.reload({ waitUntil: 'networkidle' })
  await click('.menu-toggle')
  await button('Wishlist', 'dialog')
  assert.equal(await loc('dialog li').count(), 1)
  await close()
  await click('.tools button')
  await loc('input[type=search]').fill('oil')
  await click('dialog li button')
  await close()
  await click('.tools button:last-child')
  assert.equal(await loc('dialog li').count(), 6)
  await click('dialog .quantity button:last-child')
  await click('dialog .quantity button')
  await click('dialog .underline')
  await button('Demo Checkout')
  await button('Confirm demo order')
  assert(await loc('form input:invalid').count())
  for (const [i, v] of ['Demo', 'demo@example.com', 'Test Road', 'Mumbai', '400001', 'India'].entries())
    await loc('dialog input').nth(i).fill(v)
  await button('Confirm demo order')
  await loc('dialog')
    .getByText(/Demo complete/)
    .waitFor()
  await close()
  console.log('Commerce passed')
  for (let i = 0; i < 5; i++) {
    await loc('.herbs button').nth(i).click()
    await loc('.swatches button').nth(i).click()
    await loc('.ritual .choices').first().locator('button').nth(i).click()
    for (const t of ['Morning Ritual', 'Evening Ritual']) {
      await button(t)
    assert.equal(await loc('.ritual h2').count(), 1)
      assert((await loc('.ritual .step').count()) >= 2)
    }
  }
  await click('.ritual .primary')
  assert.equal(await loc('dialog li').count(), 2)
  await close()
  await loc('footer input').fill('demo@example.com')
  await button('Join ↗')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(server.resolvedUrls.local[0], { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  await page.screenshot({ path: 'test-results/phase2.png' })
  await button('Pause animation')
  await button('Play animation')
  await click('.hero .primary')
  await page.waitForTimeout(1500)
  await page.screenshot({ path: 'test-results/pinned.png' })
  await button('Next products')
  await page.waitForTimeout(500)
  assert(await loc('.rail').evaluate((r) => r.scrollLeft > 0))
  await button('Serums', '.shelf')
  await button('All Products', '.shelf')
  await click('.dock a:nth-child(2)')
  await page.waitForTimeout(1400)
  await page.screenshot({ path: 'test-results/ritual.png' })
  for (const id of ['story', 'ingredients', 'signature', 'home']) {
    await page.evaluate((id) => document.querySelector('a[href="#' + id + '"]').click(), id)
    await page.waitForFunction(
      (id) => Math.abs(document.getElementById(id).getBoundingClientRect().top) < 4,
      id,
    )
  }
  assert.deepEqual(errors, [])
  console.log('Passed', server.resolvedUrls.local[0])
} finally {
  await b.close()
  await server.close()
}
