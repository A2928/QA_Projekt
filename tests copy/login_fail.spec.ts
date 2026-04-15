import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://impresjakwiaty.pl/');
  await page.locator('a[href*="moje-konto"], a[href*="my-account"]').first().click();

  const username = page.locator('#username');
  const password = page.locator('#password');
  const submit = page.locator('button[name="login"]');

  await expect(username).toBeVisible();
  await username.fill('qatest676767@gmail.com');
  await password.fill('laskhfasdkjahfalkfdh');
  await submit.click();
});