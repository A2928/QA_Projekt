import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://impresjakwiaty.pl/?s=bukiet+tulipanow&post_type=product');
  await expect(page).toHaveURL(/\/\?s=bukiet\+tulipanow/);
});