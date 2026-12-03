/*Classroom Activity : Playwright Window Handling

Application: https://www.leafground.com/window.xhtml

Objective: Handle a single child window and interact with elements in the child page.
Steps

1. Launch the URL:
   https://www.leafground.com/window.xhtml
2. Handle the single window scenario.
   - Click Open.
   - Capture the newly opened child page.
   - Print the title of the main page.
   - Print the title of the child page.
3. Switch to the child page.
4. Inspect the Email field and enter your email address.
5. Inspect the Message field and enter:
   "Playwright window handling"*/


import {test} from "@playwright/test"
test('learn window handling',async({page,context})=>    

{
    await page.goto('https://www.leafground.com/window.xhtml')

    let pagePromise= context.waitForEvent("page");

         await page.locator('(//span [@class="ui-button-text ui-c"])[1]').click();

         let childPage=await pagePromise;

         let mainTitle= await page.title();
         console.log(mainTitle);
         let childTitle=await childPage.title();
         console.log(childTitle);


         await childPage.locator('//input[@id="email"]').fill('rashmivjise2023@gmail.com');
         await childPage.getByRole('textbox' ,{name: "Message"}).fill( 'Playwright window handling'
)

})