import { test, expect } from '@playwright/test';
test.use({
  serviceWorkers: 'block'
});

test('display no products when API returns an empty list', async ({ page }) => {
  await page.route('**/products*', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        current_page: 1,
        data: [],
        from: null,
        last_page: 1,
        per_page: 9,
        to: null,
        total: 0
      })
    });
  });

  await page.goto('https://practicesoftwaretesting.com');

  const products = page.locator('[data-test="product-name"]');

  await expect(products).toHaveCount(0);
});





test('handles a 500 response from the products API', async ({ page }) => {
  await page.route('**/products**', async route => {
    const request = route.request();

    if (request.method() === 'GET') {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Internal Server Error'
        })
      });
    } else {
      await route.continue();
    }
  });

  const productsResponsePromise = page.waitForResponse(response =>
    response.url().includes('/products') &&
    response.request().method() === 'GET'
  );

  await page.goto('https://practicesoftwaretesting.com');

  const productsResponse = await productsResponsePromise;

  expect(productsResponse.status()).toBe(500);

});

test.only('handles a failed products network request', async ({ page }) => {
  await page.route('**/products**', async route => {
    await route.abort();
  });

  await page.goto('https://practicesoftwaretesting.com');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await expect(productCards).toHaveCount(0);
  await page.pause()
});