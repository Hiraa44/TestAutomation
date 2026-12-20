import { test, expect } from '@playwright/test';

import { BasePage } from '../lib/base';

test.beforeEach(async ({ page }) => {
  const basePage = new BasePage(page);
  await basePage.NavigatetoURL();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('Place an order', async ({ page }) => {

await page.locator('.shopping_cart_link').click();
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
await page.getByRole('button', { name: 'Checkout' }).click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
await page.getByPlaceholder('First Name').fill('John'); 
await page.getByPlaceholder('Last Name').fill('Doe');
await page.getByPlaceholder('Zip/Postal Code').fill('12345');
await page.getByRole('button', { name: 'Continue' }).click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
await page.getByRole('button', { name: 'Finish' }).click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");

});