import {test, expect} from '@playwright/test';
import { ENV } from '../../config/env';
import { LoginPage } from '../../pages/practiceSoftwareTesting/LoginPage';
import { InvoicePage } from '../../pages/practiceSoftwareTesting/InvoicePage';

test('Download Verification', async ({page})=>{
    // once you do an import of a class you need to call it 
    const loginPage = new LoginPage(page);
    const invoicePage = new InvoicePage(page);

await loginPage.goto();

await loginPage.login(
    ENV.ALICE_EMAIL,
    ENV.ALICE_PASSWORD
);

// open invoice page
invoicePage.openInvoices()
// click on the first invoice available 
invoicePage.openFirstInvoice()

// listen for download
const downloadPromise = page.waitForEvent('download');
// click on download button
await invoicePage.Downloadpdf();
// get responses and hold it 
const download = await downloadPromise;

const fileName = download.suggestedFilename();

expect(fileName).toMatch(/^INV-\d+\.pdf$/);



})