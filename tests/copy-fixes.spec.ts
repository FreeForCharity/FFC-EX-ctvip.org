// What WordPress used to do on its server and the copy now does by itself.
import { test, expect } from '@playwright/test'

test('search finds a page by its words', async ({ page }) => {
  await page.goto('/search/?s=privacy')
  const hit = 'a[href$="is-privacy-necessary-in-psychotherapy/"]'
  await expect(page.locator(`#ffc-search-results ${hit}`).first()).toBeVisible()
})

test('search says so when nothing matches', async ({ page }) => {
  await page.goto('/search/?s=zzqqxx')
  await expect(page.locator('body')).toContainText(/No Results Found|Nothing Found/)
})

test('an old short address opens its page', async ({ page }) => {
  await page.goto('/?p=54')
  await expect(page).toHaveURL(/2010\/11\/17\/is\-privacy\-necessary\-in\-psychotherapy\/$/)
})

test('a made-up address shows the not-found page in the site design', async ({ page }) => {
  const res = await page.goto('/zz-check/deeper/')
  expect(res?.status()).toBe(404)
  await expect(page.locator('#ffc-standard-footer')).toHaveCount(1)
  await expect(page.locator('body')).toContainText(/found/)
})

test('the newsletter opens from this site, not from the old server', async ({ page, baseURL }) => {
  await page.goto('/vip-newsletter/')
  const viewer = await page.locator('iframe.ead-iframe').getAttribute('src')
  const pdf = new URL(viewer || '').searchParams.get('url') || ''
  expect(new URL(pdf).origin).toBe(new URL(baseURL || '').origin)
  const res = await page.request.get(pdf)
  expect(res.status()).toBe(200)
  expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF')
})

test('the phone menu opens with links at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.locator('.mobile_menu_bar:visible').first().click()
  await expect(page.locator('.et_mobile_menu a:visible').first()).toBeVisible()
})
