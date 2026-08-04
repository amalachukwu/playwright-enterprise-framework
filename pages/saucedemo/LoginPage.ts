import {Page, Locator} from '@playwright/test';
import { ENV } from '../../config/env';

export class LoginPage{
    readonly page: Page;
    readonly username :Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor (page:Page){
    this.page = page;
    this.username= page.getByPlaceholder('Username');
    this.password = page.locator('#password');
    this.loginButton= page.locator('input[type="submit"]')

}
    async goto(){
         await this.page.goto(ENV.BASE_URL);

    }

    async login(user: string, pass: string){
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }

}

