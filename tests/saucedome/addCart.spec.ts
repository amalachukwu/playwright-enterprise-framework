import { test, expect } from '../../fixtures/baseTest';

test('user can add item to cart', async ({
    inventoryPage,
    cartPage
}) => {
    await inventoryPage.goto();

    await inventoryPage.addItemToCart();
    await inventoryPage.goToCart();

    await expect(cartPage.cartItem).toBeVisible();
});