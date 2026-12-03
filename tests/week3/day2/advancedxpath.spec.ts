import { test, expect } from "@playwright/test";

test('Learning advanced xpaths', async ({ page }) => {

    await page.goto('https://leaftaps.com/opentaps/control/main');

    // 1. Parent to child
    await page.locator('//p[1]/input').fill('democsr2');

    // 2. Parent to child
    //await page.locator('//p[@class="top"]/input[@class="inputLogin"]')
        //.fill('democsr2');

    // 3. Grandparent to grandchild
    await page.locator('//form[@id="login"]//input[@id="password"]')
        .fill('crmsfa');

    // 4. Grandchild to grandparent, then find Login button
    await page.locator('//input[@class="decorativeSubmit"]/ancestor::form//input[@value="Login"]')
        .click();

    // Verify successful login
    await expect(page.locator('text=CRM/SFA')).toBeVisible();

});