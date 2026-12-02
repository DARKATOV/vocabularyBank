import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('keep')) localStorage.clear()
  })
  await page.goto('/')
})

test('shows a card per vocabulary with today\'s word', async ({ page }) => {
  await expect(page.locator('.card')).toHaveCount(6)
  await expect(page.locator('.card .today').first()).toBeVisible()
  await expect(page.locator('#summary')).toHaveText('0 de 71 palabras aprendidas')
})

test('reveals the meaning and practises other words', async ({ page }) => {
  const card = page.locator('.card').first()
  const term = await card.locator('.term').textContent()
  await card.getByRole('button', { name: 'Ver significado' }).click()
  await expect(card.locator('.meaning')).toBeVisible()
  await expect(card.getByRole('button', { name: 'Ocultar significado' })).toHaveAttribute('aria-expanded', 'true')
  await card.getByRole('button', { name: 'Otra palabra' }).click()
  await expect(card.locator('.term')).not.toHaveText(term)
  await expect(card.locator('.meaning')).toBeHidden()
  await expect(card.locator('.today')).toBeHidden()
})

test('marks words as learned and remembers them', async ({ page }) => {
  await page.evaluate(() => sessionStorage.setItem('keep', '1'))
  const card = page.locator('.card').nth(2)
  await card.getByRole('button', { name: 'La sé' }).click()
  await expect(card.getByRole('button', { name: '✓ Aprendida' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#summary')).toHaveText('1 de 71 palabras aprendidas')
  await page.reload()
  await expect(page.locator('#summary')).toHaveText('1 de 71 palabras aprendidas')
  page.on('dialog', (dialog) => dialog.accept())
  await page.getByRole('button', { name: 'Reiniciar progreso' }).click()
  await expect(page.locator('#summary')).toHaveText('0 de 71 palabras aprendidas')
})

test('never scrolls sideways', async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})
