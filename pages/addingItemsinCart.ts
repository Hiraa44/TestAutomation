import {Page} from '@playwright/test'

export class addingItemsinCart{
    page : Page
    button

    constructor(page: Page) {
    this.page = page;
    
    this.button = page.getByText('Add to Cart');


    }
    async AddToCartButton(){
        await this.button.first().click();
    }


}