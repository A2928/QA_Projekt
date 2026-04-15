import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://impresjakwiaty.pl/');
  await page.locator('button[aria-label*="wyszukiwania"], .search-toggle').first().click();

  const searchInput = page.locator('input.search-field[name="s"]').first();
  await expect(searchInput).toBeVisible();
  await searchInput.fill('bukiet tulipanów');
  await searchInput.press('Enter');
});