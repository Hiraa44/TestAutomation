import {test, Page} from '@playwright/test';
import {Login} from '../pages/login';

export class BasePage{

    page : Page;
    LoginObject : Login;
    
    constructor(page : Page){
       this.page=page;
       this.LoginObject = new Login(this.page);
    }
    
    async NavigatetoURL(){
        await this.page.goto('https://www.saucedemo.com/');
        await this.LoginObject.Login('standard_user', 'secret_sauce');
    }

}