import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    // readonly inventoryContainer: Locator;
    readonly addToCartButton: Locator;
    readonly cartIcon: Locator;
    

    constructor(page: Page) {
        this.page = page;

        // this.inventoryContainer = page.locator('.inventory_list');
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartIcon = page.locator('.shopping_cart_link');
        
    }

    async goto() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
}

    async addItemToCart() {
        await this.addToCartButton.click();
    }

    async goToCart() {
        await this.cartIcon.click();
    }
}