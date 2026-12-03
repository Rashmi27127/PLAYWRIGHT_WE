/*Application URL:
https://login.salesforce.com/

CSV Test Data:

tcid,username,password
tc001,gauthami.vn@testleaf.com,Qeagle@123
tc002,dilipkumar.rajendran@testleaf.com,TestLeaf@2025

Steps:
Create a folder as utils.
Create a CSV file inside the utils folder.
Add the URL, username and password in the CSV file.
Create a Playwright test.
Read the data from the CSV file.
Convert the CSV data into an object.
Launch the Salesforce application using the URL from the CSV file.
Enter the username and password from the CSV file.
Click the Login button.
Validate the login.*/

/*rashmivjise2023.9b9c8a7cff88@agentforce.com
https://orgfarm-06d26c91b6-dev-ed.develop.my.salesforce.com

Krishna@123*/

import { test, expect } from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";

// Global variables
let value = fs.readFileSync('data/logindata.csv', 'utf-8');

let value2: any = parse(value, {
    columns: true,
    skip_empty_lines: true
});

console.log(value2);

// Iterate through CSV records
for (let credentials of value2) {

    test(`Login - ${credentials.tcid}`, async ({ page }) => {

        await page.goto(credentials.url);
       

console.log("Current URL:", page.url());
console.log("Page title:", await page.title());

await page.screenshot({
    path: `screenshots/${credentials.tcid}.png`
});

        await page.locator('#username').fill(credentials.username);


await page.locator('[id="Login"]').click();
        await page.locator('#password').fill(credentials.password);
     await page.locator('//input[@name="Login"]').click();

      

    });

}

  /*value2 = entire array.

credentials = one object (one CSV row) at a time.
4. Difference between the two approaches
for...of	Traditional for
credentials holds one object	i holds the index
credentials.username	value2[i].username
Easy to read	Gives index control
Use for...of for this CSV assignment because you don't need the index. You only need each username, password and URL.*/