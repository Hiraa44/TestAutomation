import { test, expect} from '@playwright/test';

import {  BasePage } from '../lib/base.ts';

test ("Clicking the Navbar", async ({page})=>{
    
    await page.goto('https://www.saucedemo.com/');
        await page.waitForTimeout(3000);
        
        const basePage = new BasePage(page);
        await basePage.NavigatetoURL();
     
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        
      const side_menu = page.locator("//button[text()='Open Menu']");
      await side_menu.click();
      await page.waitForTimeout(3000);

      });

      //Clicking all the menus before 


   test ("Selecting the different menus", async ({page})=>{

   });






