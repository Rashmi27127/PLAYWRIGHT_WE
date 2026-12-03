import {test} from "@playwright/test"
test('logining in salesforce', async({page})=>{
    await page.goto("https://login.salesforce.com/?locale=in")
    await page.locator('#username'). fill('dilipkumar.rajendran@testleaf.com');
    await page.locator('[name ="Login"]').click();
    await page.locator('input[id=password]').fill("TestLeaf@2025");
    await page.locator('[name ="Login"]').click();
    const pageTitle= await page.title()
    console.log(pageTitle);
});