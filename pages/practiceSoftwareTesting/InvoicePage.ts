import { Page, Locator } from '@playwright/test';

export class InvoicePage {
    readonly page: Page;
    readonly invocieButton: Locator;
    readonly invoiceDetails: Locator;
    readonly downloadButton: Locator



    constructor(page: Page) {
        this.page = page;
        this.invocieButton = page.getByRole('button', { name: 'Invoices' })
        this.invoiceDetails = page.getByRole('link', { name: 'Details' });
        this, this.downloadButton = page.getByRole('button', { name: 'Download PDF' })

    }

    async openInvoices() {
        await this.invocieButton.click()
    }

    async openFirstInvoice() {
        await this.invoiceDetails.first().click()
    }

    async Downloadpdf() {
        await this.downloadButton.click();
    }

}