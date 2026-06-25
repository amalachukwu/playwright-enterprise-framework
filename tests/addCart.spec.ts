import { test, expect } from '../fixtures/baseTest';
import { ENV } from '../config/env';

test('user can add item to cart', async ({
    loginPage,
    inventoryPage,
    cartPage
}) => {
    await loginPage.goto();

    await loginPage.login(
        ENV.USERNAME,
        ENV.PASSWORD
    );

    await inventoryPage.addItemToCart();
    await inventoryPage.goToCart();

    await expect(cartPage.cartItem).toBeVisible();
    
});