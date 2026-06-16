import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import loginData from '../test-data/loginData.json'

test('successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    loginData.valid_user.username,
    loginData.valid_user.password
  );

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  
});


test('invalid login', async ({page})=>{
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    loginData.invalid_user.username,
    loginData.invalid_user.password
  );

  await expect(loginPage.errorMessage).toBeVisible();

});