import { test, expect } from '@playwright/test';

test('Verify new tab (bug hunting)', async ({ page }) => {

    /**Start listening
          ↓
    Don't wait yet
          ↓
    Click link
          ↓
    New page appears
          ↓
    Now await the Promise
          ↓
    Capture newPage  */

// Tell me when a new page appears anywhere in this context.
    await page.goto('https://practicesoftwaretesting.com');

    const newPagePromise = page.context().waitForEvent('page');
    await page.getByRole('button', { name: ' Bug Hunting' }).click();
    const newPage = await newPagePromise;
    await newPage.waitForLoadState();

    await expect(newPage).toHaveURL(/bug/);

    const bugHuntingTitle =
        newPage.getByRole('heading', { name: /Bug Hunting Session/i });

    await expect(bugHuntingTitle).toBeVisible();
//  we can also use waitforevent('pop')
    /** const popupPromise = page.waitForEvent('popup');

await page.getByRole('button', { name: 'Bug Hunting' }).click();

const bugHuntingPage = await popupPromise;

await expect(
  bugHuntingPage.getByRole('heading')
).toContainText('Bug Hunting'); */

// we use the above when there is a pop up or when there is a new tab that we are sure is their 

}
)