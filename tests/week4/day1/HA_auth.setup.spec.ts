//This is the setup test. It logs in to LeafTaps and saves the browser's authenticated state.
import { test, expect } from '@playwright/test';
test('Login to LeafTaps and save storage state', async ({ page }) => {

     await page.goto('https://leaftaps.com/opentaps/control/main');

     await page.locator('//input[@id="username"]').fill('demoCSR2');

     await page.locator('//input[@id="password"]').fill('crmsfa');

      await page.locator('//input[@class="decorativeSubmit"]').click();

      await page.getByRole('link', {name: "CRM/SFA"}).isVisible();

      await page.context().storageState({path:'auth/user.json'});

})