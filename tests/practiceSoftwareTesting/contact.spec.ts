import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/practiceSoftwareTesting/LoginPage';
import { ENV } from '../../config/env';
import { ContactPage } from '../../pages/practiceSoftwareTesting/ContactPage';

test('Contact Page Verification', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const contactPage = new ContactPage(page);

    await loginPage.goto();

    await loginPage.login(
        ENV.ALICE_EMAIL,
        ENV.ALICE_PASSWORD
    );

    contactPage.contactPageOpen();
    await expect (contactPage.contactPageVerfication).toHaveText('Contact')

    await contactPage.selectSubject('payments');
    await contactPage.enterMessage('Hi i have a payment issue, i am here to complian about');
    await contactPage.attachFile('test-data/text.txt');
    await contactPage.send()

    await expect(contactPage.successMessage).toHaveText('Thanks for your message! We will contact you shortly.')

})