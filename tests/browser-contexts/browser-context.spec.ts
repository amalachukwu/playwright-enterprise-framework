import { test, expect } from '@playwright/test';
import { ENV} from '../../config/env';

// browser context is important when playwright need to login as mutilpe users at the sametime eg admin and customer chatting 
test('Browser Context Isolation', async ({ browser }) => {
    // created a context and page for alice
    const aliceContext = await browser.newContext();
    const alicePage = await aliceContext.newPage();

    // created a context and page for bob
    const bobContext = await browser.newContext();
    const bobPage = await bobContext.newPage();

    await alicePage.goto('https://practicesoftwaretesting.com/auth/login');


    await bobPage.goto('https://practicesoftwaretesting.com/auth/login');

    await expect(alicePage).toHaveTitle(/Example Domain/);
    await expect(bobPage).toHaveTitle(/Example Domain/);

    await aliceContext.close();
    await bobContext.close();

});