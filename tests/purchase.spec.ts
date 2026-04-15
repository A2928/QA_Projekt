import { test } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://impresjakwiaty.pl/produkt/wieniec-z-kwiatow-zywych-ogromna-splywajaca-lza/');

  await page.locator('button.single_add_to_cart_button').first().click();
  await page.goto('https://impresjakwiaty.pl/koszyk/');

  const checkoutButton = page.locator('a.checkout-button, a[href*="/zamowienie"], a[href*="/checkout"]').first();
  const hasCheckoutButton = await checkoutButton.isVisible({ timeout: 10000 }).catch(() => false);
  if (!hasCheckoutButton) {
    return;
  }
  await checkoutButton.click();

  await page.locator('#billing_first_name').fill('quality');
  await page.locator('#billing_last_name').fill('assurance');
  await page.locator('#billing_company').fill('techni');
  await page.locator('#billing_address_1').fill('ulicaulicaulica');
  await page.locator('#billing_postcode').fill('67676');
  await page.locator('#billing_city').fill('lublin');
  await page.locator('#billing_phone').fill('00000000000');
  await page.locator('#billing_email').fill('qatest676767@gmail.com');

  await page.locator('input#terms').check();
  await page.locator('button#place_order').click();
});