//Classroom 2: 

//Launch the URL: https://www.leafground.com/alert.xhtml
//Click on Prompt Dialog.
//Switch to the JavaScript prompt alert.
//Enter a value using accept("Testleaf").

//no need of switchto() unlike selenium to handle the prompt since dialgo handles detcst javascript dialog
import {test} from '@playwright/test'

test ("learn alert", async ({page})=>  {

    await page.goto('https://www.leafground.com/alert.xhtml');

    page.once('dialog',async(alert)=>{
        alert.type// property
        console.log(alert.type)

        alert.message()//method
        console.log(alert.message)

      await  alert.accept('Testleaf')
      
    })

    //click the prompt diagloge button 

    await page.locator('//button[@id="j_idt88:j_idt104"]'). click();



}
)

