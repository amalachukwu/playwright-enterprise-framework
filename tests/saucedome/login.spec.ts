import { test, expect } from '../../fixtures/baseTest';
import { ENV } from '../../config/env';

test('Login',{
    tag: '@smoke'
}, async ({ page, loginPage }) => {
    await loginPage.goto();

    await loginPage.login(
        ENV.USERNAME,
        ENV.PASSWORD
    );

    await expect(page).toHaveURL(/inventory/);
    expect(true).toBe(false);
});