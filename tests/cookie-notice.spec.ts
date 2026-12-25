// Covers the FFC cookie notice the clone integration injects into every
// copied page (#ffc-cookie-notice), which replaces the template's React
// cookie banner and its cookie-consent.spec.ts.
import { test, expect, type Page } from '@playwright/test'

const notice = (page: Page) => page.locator('#ffc-cookie-notice')

async function consent(page: Page): Promise<Record<string, boolean> | null> {
  const c = (await page.context().cookies()).find((x) => x.name === 'cookie-consent')
  return c ? JSON.parse(decodeURIComponent(c.value)) : null
}

test('notice shows on a first visit', async ({ page }) => {
  await page.goto('/')
  await expect(notice(page)).toBeVisible()
  expect(await consent(page)).toBeNull()
})

test('Accept stores consent and the notice stays hidden on reload and other pages', async ({
  page,
}) => {
  await page.goto('/')
  await notice(page).locator('[data-ffc-consent="accept"]').click()
  await expect(notice(page)).toBeHidden()
  expect(await consent(page)).toMatchObject({ necessary: true, analytics: true, marketing: false })

  await page.reload()
  await expect(notice(page)).toBeHidden()
  await page.goto('/about-us/')
  await expect(notice(page)).toBeHidden()
  await page.goto('/privacy-policy/')
  await expect(notice(page)).toBeHidden()
})

test('Decline stores necessary-only consent and the notice stays hidden', async ({ page }) => {
  await page.goto('/about-us/')
  await notice(page).locator('[data-ffc-consent="decline"]').click()
  await expect(notice(page)).toBeHidden()
  expect(await consent(page)).toMatchObject({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  })

  await page.reload()
  await expect(notice(page)).toBeHidden()
})

test('Cookie settings reopens the notice and a new choice replaces the old one', async ({
  page,
}) => {
  await page.goto('/')
  await notice(page).locator('[data-ffc-consent="accept"]').click()
  await expect(notice(page)).toBeHidden()

  await page.locator('#ffc-cookie-settings').click()
  await expect(notice(page)).toBeVisible()
  await notice(page).locator('[data-ffc-consent="decline"]').click()
  await expect(notice(page)).toBeHidden()
  expect(await consent(page)).toMatchObject({ analytics: false })
})
