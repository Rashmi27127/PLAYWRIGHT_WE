//Write the typescript code to login to Leaftaps application using Playwright locators.


//URL : https://leaftaps.com/opentaps/control/main
//Username: //democsr2
//Password: //crmsfa

import {test} from "@playwright/test"
test('login to testleaf', async ({page})=>{

    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.getByRole('textbox', {name:"Username"}).fill('democsr2');
    await page.getByRole('textbox', {name:"Password"}).fill('crmsfa');
    await page.getByRole('button',{name:"Login"}).click();

})




