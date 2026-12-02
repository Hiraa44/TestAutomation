import { test, expect } from '@playwright/test';
import { SelectProducts} from '../pages/SelectProdcuts';
import { addingItemsinCart} from '../pages/addingItemsinCart';

import { BasePage } from '../lib/base.ts';

test ("Test Case 1", async ({page}) =>{
   await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(3000);
    
    const basePage = new BasePage(page);
    basePage.NavigatetoURL();
 //
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    
    const  SelectProdcuts = new SelectProducts(page);
    await SelectProdcuts.GetProductsList();
    const addItems = new addingItemsinCart(page);
    await addItems.AddToCartButton();
    await page.waitForTimeout(10000);
    
    


});









