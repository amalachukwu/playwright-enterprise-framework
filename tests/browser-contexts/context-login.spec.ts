import { test, expect } from '@playwright/test';
import { ENV } from '../../config/env';
import { LoginPage } from '../../pages/practiceSoftwareTesting/LoginPage';

test('Alice login does not authenticate Bob in a separate context', async ({
  browser,
}) => {
  const aliceContext = await browser.newContext();
  const bobContext = await browser.newContext();

  try {
    const alicePage = await aliceContext.newPage();
    const bobPage = await bobContext.newPage();

    const aliceLoginPage = new LoginPage(alicePage);
    const bobLoginPage = new LoginPage(bobPage);

    await aliceLoginPage.goto();
    await bobLoginPage.goto();

    await expect(alicePage).toHaveURL(/auth\/login/);
    await expect(bobPage).toHaveURL(/auth\/login/);

    await expect(aliceLoginPage.loginTitle).toHaveText('Login');
    await expect(bobLoginPage.loginTitle).toHaveText('Login');

    await aliceLoginPage.login(
      ENV.ALICE_EMAIL,
      ENV.ALICE_PASSWORD
    );

    await expect(alicePage).toHaveURL(/account/);
    await expect(aliceLoginPage.loginConfirmation).toHaveText('Jane Doe');

    // Bob remains unauthenticated.
    await expect(bobPage).toHaveURL(/auth\/login/);
    await expect(bobLoginPage.loginTitle).toBeVisible();
  } finally {
    await aliceContext.close();
    await bobContext.close();
  }
 
});