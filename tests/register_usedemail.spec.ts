import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://impresjakwiaty.pl/moje-konto/');

  const emailInput = page.locator('#reg_email');
  const submit = page.locator('button[name="register"]');

  await expect(emailInput).toBeVisible();
  await emailInput.fill('qatest676767@gmail.com');
  await submit.click();
});