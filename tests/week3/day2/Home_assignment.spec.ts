/*Assignment: 1 Create Lead
1. Login to https://login.salesforce.com
2. Click on toggle menu button from the left corner
3. Click view All and click Sales from App Launcher
4. Click on Leads tab
5. Click on New button
6. Select Salutation dropdown
7. Enter the Last Name
8. Enter the Company Name
9. Click Save and Verify Leads name created*/

import {test, expect} from '@playwright/test';
test ('creating lead', async({page}) =>{

    await page.goto ('https://orgfarm-884aaf3bfb-dev-ed.develop.my.salesforce.com/');

    await page.locator('//div[@id="username_container"]/input[@name="username"]').fill('rashmivjise2023@gmail.com')

    await page.locator('//form[@name="login"]/input[@id="Login"]').click();

    await page.locator('//form[@name="login"]/input[@id="password"]').fill('Radha@271')

    await page.locator('//form[@name="login"]/input[@name="Login"]').click();

})



