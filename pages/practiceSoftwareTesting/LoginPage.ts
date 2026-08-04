import { Page, Locator } from '@playwright/test';
import { ENV } from '../../config/env';



export class LoginPage {
    readonly page: Page;
    readonly loginTitle: Locator;
    readonly email: Locator;
    readonly password: Locator
    readonly loginButton: Locator;
    readonly loginConfirmation: Locator


    constructor(page: Page) {
        this.page = page;
        this.loginTitle = page.getByRole('heading', {name: 'Login'})
        this.email = page.getByRole('textbox', { name: 'Email address *' })
        this.password = page.getByLabel('Password *')
        this.loginButton = page.getByRole('button', { name: 'Login' })
        this.loginConfirmation = page.getByRole('button', { name: 'Jane Doe' })

    }

    async goto() {
        await this.page.goto(`${ENV.PRACTICE_BASE_URL}/auth/login`)

    }

    async login(emailAddress: string, password: string) {
        await this.email.fill(emailAddress);
        await this.password.fill(password);
        await this.loginButton.click()
    }



}