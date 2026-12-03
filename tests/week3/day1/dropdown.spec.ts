import { test } from "@playwright/test";

test('explore the dropdown', async ({ page }) => {

    await page.goto('https://leaftaps.com/opentaps/control/main');

    // Login
    await page.locator('#username').fill('democsr2');
    await page.locator('#password').fill('crmsfa');
    await page.locator('input.decorativeSubmit').click();

    // Navigate to CRM/SFA
    await page.locator('a[href*="/crmsfa/control/main"]')
        .filter({ hasText: 'CRM/SFA' })
        .click();

    // Click Leads
    await page.locator('a[href*="leadsMain"]').click();

    // Click Create Lead
    await page.locator('a[href*="/crmsfa/control/createLeadForm"]').click();

    // Locate Industry dropdown
    const industryDropdown = page.locator('#createLeadForm_industryEnumId');

    await industryDropdown.waitFor({ state: 'visible' });

    // Locate all options
    const options = industryDropdown.locator('option');

    // Count options
    const total = await options.count();

    console.log('Industry Dropdown Options:');

    // Print each option's text and value
    for (let index = 0; index < total; index++) {

        const text = (await options.nth(index).innerText()).trim();
        const value = await options.nth(index).getAttribute('value');

        console.log(`Text: ${text} | Value: ${value}`);
    }

    // Print total number of options
    console.log(`Total number of options: ${total}`);

});