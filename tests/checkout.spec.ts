import {test, expect} from '@playwright/test'

import { BasePage } from '../lib/base';

test ("Test Case for Clicking Cart button", async ({page}) =>{
   await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(3000);
    
    const basePage = new BasePage(page);
    basePage.NavigatetoURL();
 
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    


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


// })
