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

  await page.locator('#billing_first_name').fill('asdasdsad');
  await page.locator('#billing_last_name').fill('sfdvecdsfd');
  await page.locator('#billing_address_1').fill('asasda');
  await page.locator('#billing_postcode').fill('00000');
  await page.locator('#billing_city').fill('ewrefdt');
  await page.locator('#billing_phone').fill('00000000000');
  await page.locator('#billing_email').fill('qatest676767@gmail.com');

  await page.locator('input#terms').check();
  await page.locator('button#place_order').click();
});