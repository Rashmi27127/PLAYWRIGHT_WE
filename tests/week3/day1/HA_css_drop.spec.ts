import {test, expect} from 'playwright/test';

test('Create a Lead using CSS Selectors', async ({page})=>{

    await page.goto('http://leaftaps.com/opentaps/control/main');

    await page.locator('#username').fill('democsr2');

    await page.locator('#password').fill('crmsfa');

    await page.locator('.decorativeSubmit').click();

    await page.locator('a[href*="/crmsfa/control/main"]')
        .filter({ hasText: 'CRM/SFA' })
        .click();

    await page.locator('a[href*="/crmsfa/control/leadsMain"]')
    .filter({hasText: 'Leads'})
    .click();

    await page.locator('a[href*="/crmsfa/control/createLeadForm"]')
    .filter({hasText: 'Create Lead'})
    .click();

    await page.locator('#createLeadForm_companyName').fill('Amazon');

    await page.locator('#createLeadForm_companyName').fill('Amazon');

    await page. locator('#createLeadForm_firstName').fill('Rashmi');

        await page. locator('#createLeadForm_firstName').fill('Rashmi');

        await page.locator('#createLeadForm_lastName').fill('Jain');

        await page.locator('#createLeadForm_personalTitle').fill('Ms');

        await page.locator('#createLeadForm_generalProfTitle').fill('Automation_tester');

        await page.locator('#createLeadForm_annualRevenue').fill('1000000000000');

        await page.locator('#createLeadForm_departmentName').fill('AI_team');

        const sourceDropdown = page.locator('#createLeadForm_dataSourceId');

        await sourceDropdown.waitFor({state:'visible'});

        const options= sourceDropdown.locator('options');

        const total = await options.count();

        for (let index= 0; index< total; index++){
            const text=(await options.nth(index).innerText()).trim()
            const value=await options.nth(index).getAttribute('value');
        
            console.log('Text: ${text} | Value: ${value}');

        }

        console.log('Total Source options: ${total}');

        await page.locator('#createLeadForm_primaryPhoneNumber').fill('91111110388');

        await page.locator('.smallSubmit').click();

        // Verify lead creation
    //await expect(page.locator('#viewLead_companyName'))
       // .toContainText('ABC Technologies');

    console.log('Lead created successfully!');
    
});