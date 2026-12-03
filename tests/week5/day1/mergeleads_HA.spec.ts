
import { test, expect } from "@playwright/test";

test('Merge Leads', async ({ page }) => {

    test.setTimeout(60000);

    // 1. Launch application
    await page.goto('http://leaftaps.com/opentaps/control/main');

    // 2. Login
    await page.locator('#username').fill('DemoSalesManager');
    await page.locator('#password').fill('crmsfa');
    await page.locator('.decorativeSubmit').click();

    // 3. Navigate to Merge Leads
    await page.locator("//a[contains(text(),'CRM/SFA')]").click();
    await page.locator("//a[text()='Leads']").click();
    await page.locator("//a[text()='Merge Leads']").click();

    // 4. Click From Lead and capture popup
    const [fromLeadWindow] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//a[contains(@href,'partyIdFrom')]").click()
    ]);

    await fromLeadWindow.waitForLoadState('domcontentloaded');

    // 5. Search From Lead
    await fromLeadWindow.locator("//input[@name='firstName']").fill('A');

    await fromLeadWindow.locator("//button[contains(.,'Find Leads')]").click();

    // 6. Select first Lead ID
    const fromLeadIds = fromLeadWindow.locator(
        "//div[contains(@class,'x-grid3-col-partyId')]//a"
    );

    await expect(fromLeadIds.first()).toBeVisible({ timeout: 15000 });

    console.log("From Lead ID: " + await fromLeadIds.first().innerText());

    await fromLeadIds.first().click();

    // 7. Click To Lead and capture popup
    const [toLeadWindow] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//a[contains(@href,'partyIdTo')]").click()
    ]);

    await toLeadWindow.waitForLoadState('domcontentloaded');

    // 8. Search To Lead
    await toLeadWindow.locator("//input[@name='firstName']").fill('A');

    await toLeadWindow.locator("//button[contains(.,'Find Leads')]").click();

    // 9. Select second Lead ID
    const toLeadIds = toLeadWindow.locator(
        "//div[contains(@class,'x-grid3-col-partyId')]//a"
    );

    await expect(toLeadIds.nth(1)).toBeVisible({ timeout: 15000 });

    console.log("To Lead ID: " + await toLeadIds.nth(1).innerText());

    await toLeadIds.nth(1).click();

    // 10. Handle confirmation alert
    page.once('dialog', async dialog => {

        console.log("Alert Type: " + dialog.type());

        console.log("Alert Message: " + dialog.message());

        await dialog.accept();

    });

    // 11. Click Merge
    await page.locator("//a[text()='Merge']").click();

    // 12. Verify successful merge
    await expect(page).toHaveTitle(/View Lead/, {
        timeout: 30000
    });

    console.log("Merge Leads completed successfully!");

});
