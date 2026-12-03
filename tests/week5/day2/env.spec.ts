/*Classroom Activity: Data Parameterization Using .env
Credentials
-----------
prod.env
URL: https://leaftaps.com/opentaps/control/login
Username: demosalesmanager
Password: crmsfa

qa.env
URL: https://leaftaps.com/opentaps/control/login
Username: democsr2
Password: crmsfa

uat.env
URL: https://leaftaps.com/opentaps/control/login
Username: democsr2
Password: crmsfa*/


import { test } from "@playwright/test";
import dotenv from "dotenv";

// Select environment
let filename = process.env.envfile || 'qa';

// Load selected environment file
dotenv.config({ path: `Data/${filename}.env` });

console.log(process.env.id_Username);
console.log(process.env.id_Password);
console.log(process.env.URL);

// Using type assertion
let url = process.env.URL as string;
let username = <string>process.env.id_Username;
let password = process.env.id_Password!;

test('learn to read data from the env file', async ({ page }) => {

    await page.goto(url);

    await page.locator('//input[@id="username"]').fill(username);

    await page.locator('//input[@id="password"]').fill(password);

    await page.locator('//input[@class="decorativeSubmit"]').click();

});
