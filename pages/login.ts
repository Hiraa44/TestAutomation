import { Page} from 'playwright/test';
export class Login{
    page : Page
    usernameInput 
    passwordInput
    submitButton

    constructor(page: Page) {
    this.page = page;
   
   this.usernameInput = page.getByPlaceholder('Username');
   this.passwordInput = page.getByPlaceholder('Password');
   
   this.submitButton = page.getByRole('button', { name: 'Login' });
    }

    async Login(uname : string, password : string){
      await this.usernameInput.waitFor({state: 'visible',timeout: 10000});
      await this.passwordInput.waitFor({state: 'visible', timeout:10000})
      await this.usernameInput.fill(uname);
      await this.passwordInput.fill(password);
      await this.submitButton.click();
    }

         
}