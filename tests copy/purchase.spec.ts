import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://impresjakwiaty.pl/');
  await page.locator('a[href*="/sklep"], a[href*="/shop"]').first().click();

  const product = page.locator('a[href*="wieniec-z-kwiatow-zywych-ogromna-splywajaca-lza"]').first();
  await expect(product).toBeVisible();
  await product.click();

  await page.locator('button.single_add_to_cart_button').first().click();
  await page.locator('a.added_to_cart.wc-forward, a[href*="/koszyk"], a[href*="/cart"]').first().click();
  await page.locator('a.checkout-button, a[href*="/zamowienie"], a[href*="/checkout"]').first().click();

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