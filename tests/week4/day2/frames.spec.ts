//Classroom Activity:

//Launch the browser
//Navigate to the URL- https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm
//Switch to the iFrame containing the "Try it" button
//Ensure the webpage elements are fully loaded (Playwright auto-waits)
//Click the "Try It" button inside the frame
//Handle the Confirm Alert by clicking either "OK" or "Cancel"
//Verify that the appropriate message is displayed on the webpage "You pressed OK!"


import { test, expect } from '@playwright/test';

test('Handle confirm alert inside iframe', async ({ page }) => {

  await page.goto(
    'https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm');
const outerframe =await page.frame({name:"iframeResult"})


page.once('dialog',async (alert)=> {

console.log(alert.type());
console.log(alert.message());

await alert.accept();//accepts the alert clicks on ok
})
await outerframe?.locator('//button[text()="Try it"]').click();

  // Verify the result
 await expect(outerframe!.locator('//p[text()="You pressed OK!"]')).toBeVisible();

});
  