import { test, expect } from '@playwright/test';

test('customer and manager use separate sessions', async ({ browser }) => {
  const customerContext = await browser.newContext();
  const managerContext = await browser.newContext();

  const customerPage = await customerContext.newPage();
  const managerPage = await managerContext.newPage();

  await customerPage.goto('https://example.com');
  await managerPage.goto('https://example.com');

  await expect(customerPage).toHaveTitle(/Example Domain/);
  await expect(managerPage).toHaveTitle(/Example Domain/);

  await customerContext.close();
  await managerContext.close();
});