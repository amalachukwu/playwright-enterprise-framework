import { test, expect } from '@playwright/test';

test('Observe product request', async ({ page }) => {

    await page.route('**/products*', async (route) => {

        console.log('🎯 Product request intercepted');

        await route.continue();
    });

    await page.goto('https://practicesoftwaretesting.com');
});