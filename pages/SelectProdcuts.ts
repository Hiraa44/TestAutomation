import { Page} from '@playwright/test';

export class SelectProducts{

    page : Page;
    productname : string[] =[];
   



    constructor(page: Page){
        this.page=page;
        this.productname=this.productname;




    }
    async GetProductsList(){

        
        
   const products = this.page.locator('[data-test="inventory-item-name"]');

    await products.first().waitFor({
        state: 'visible',
        timeout: 10000
    });
        this.productname = await products.allTextContents();
        console.log(this.productname);

    }

}


