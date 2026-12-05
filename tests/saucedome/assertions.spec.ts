import { test, expect } from '../../fixtures/baseTest';
import { InventoryPage } from '../../pages/saucedemo/InventoryPage';


test.beforeEach(async ({inventoryPage}) => {
     await inventoryPage.goto();

});
test('URL Assertions', async ({ page}) => {

    await expect(page).toHaveURL(/inventory/)
});

test('Inventory Count', async ({ page }) => {

    await expect(page.locator('.inventory_item')).toHaveCount(6);


});

test('Inventory check', async ({ page }) => {
   
    await expect(
        page.locator('.inventory_item_name').first()).toContainText('Sauce');

})
