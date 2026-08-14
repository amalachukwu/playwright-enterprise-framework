import { test as setup } from '@playwright/test';
import { LoginPage } from '../../pages/saucedemo/LoginPage';
import { ENV } from '../../config/env';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
        ENV.USERNAME,
        ENV.PASSWORD
    );

    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });
});