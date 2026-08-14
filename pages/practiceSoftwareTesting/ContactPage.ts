import { Page, Location, Locator } from '@playwright/test';
import { ENV } from '../../config/env';

export class ContactPage {
    readonly page: Page;
    readonly contactHeader: Locator;
    readonly contactPageVerfication : Locator;
    readonly subject: Locator;
    readonly message: Locator;
    readonly file: Locator;
    readonly sendButton: Locator
    readonly successMessage : Locator



    constructor(page: Page) {
        this.page = page;
        this.contactHeader = page.getByRole('link', { name: 'Contact' })
        this.contactPageVerfication = page.getByRole('heading', { name: 'Contact' })
        this.subject = page.getByRole('combobox', { name: 'Subject' })
        this.message = page.getByRole('textbox', { name: 'Message *' })
        this.file = page.getByLabel('Attachment')
        this.sendButton = page.locator('[data-test="contact-submit"]')
        this.successMessage = page.getByRole('alert')

    }

    async contactPageOpen(){
        await this.contactHeader.click()
    }

    async selectSubject(subject:string){
        await this.subject.selectOption(subject)
    }

    async enterMessage(message:string){
        await this.message.fill(message)
    }

    async attachFile(filePath: string){
        await this.file.setInputFiles(filePath);

    }

    async send(){
        await this.sendButton.click()
    }


}