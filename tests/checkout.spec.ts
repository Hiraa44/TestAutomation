import { test, expect } from '@playwright/test'

import { BasePage } from '../lib/base';

test.beforeEach(async ({ page }) => {
  const basePage = new BasePage(page);
  await basePage.NavigatetoURL();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test ("Test Case for Clicking Cart button", async ({page}) =>{


  await page.waitForTimeout(3000);
  const cart_empty = page.getByRole('button', { name: 'Cart, empty' });
  if(await cart_empty.isVisible()){
   await cart_empty.click();
  }
  else {
  const cart_filled =  page.getByRole('button', { name: 'Cart, 1 items' });
  await cart_filled.click();
  }
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  await page.waitForTimeout(10000);

});
test("Test Case for adding All the items into the Cart", async ({page}) =>{
    
     // await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
     await page
  .locator('.inventory_item')
  .filter({ hasText: 'Sauce Labs Bike Light' })
  .getByRole('button', { name: 'Add to cart' })
  .click();
    await page.
    locator('.inventory_item')
    .filter({hasText : 'Sauce Labs Bolt T-Shirt'})
    .getByRole('button', {name : 'Add to cart'}).click();

    })


  

 
