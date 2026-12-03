
import { test, expect } from '@playwright/test';

test('Validate textboxes using assertions', async ({ page }) => {

    // Part 1: Navigate to the page
    await page.goto('https://leafground.com/input.xhtml');

    // Part 2: Validate Disabled Textbox
    await expect(
        page.locator('//div[@class="col-12"]//input[@placeholder="Disabled"]')
    ).toBeDisabled();

    // Part 3: Validate Enabled Textbox - Type your name
    await expect(
        page.locator('//input[@id="j_idt88:name"]')
    ).toBeEditable();

    await page.locator('//input[@id="j_idt88:name"]').fill('Rashmi');

    // Part 4: Soft Assertion Practice
    await expect.soft(
        page.locator('//input[@id="j_idt88:name"]')
    ).toBeDisabled();

    // Part 5: Fill Data in the textbox
    await page.locator('//input[@value="Can you clear me, please?"]')
        .fill('Playwright Learning');

});
