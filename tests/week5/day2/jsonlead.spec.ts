
import { test } from "@playwright/test";
import data from "../../../Data/leaddata.json";

test("Create Lead using JSON data", async ({ page }) => {

    // 1. Login to Leaftaps
    await page.goto("http://leaftaps.com/opentaps/control/main");

    await page.locator("#username").fill("democsr2");
    await page.locator("#password").fill("crmsfa");
    await page.locator(".decorativeSubmit").click();

    // 2. Navigate to CRM/SFA
    await page.locator('//a[normalize-space()="CRM/SFA"]').click();

    // 3. Navigate to Leads
    await page.locator('//a[text()="Leads"]').click();

    // 4. Click Create Lead
    await page.locator('//a[text()="Create Lead"]').click();

    // 5. Fill mandatory fields using JSON data
    await page.locator("#createLeadForm_companyName")
        .fill(data.companyName);

    await page.locator("#createLeadForm_firstName")
        .fill(data.firstName);

    await page.locator("#createLeadForm_lastName")
        .fill(data.lastName);

    // 6. Select Data Source using label
    await page.locator("#createLeadForm_dataSourceId")
        .selectOption({ label: "Direct Mail" });

    // 7. Select Marketing Campaign using label
    await page.locator("#createLeadForm_marketingCampaignId")
        .selectOption({ label: "Demo Marketing Campaign" });

    // 8. Count and print Marketing Campaign options
    let campaignDropdown = page.locator("#createLeadForm_marketingCampaignId");

    let campaignCount = await campaignDropdown.locator("option").count();

    console.log("Total Marketing Campaigns:", campaignCount);

    for (let i = 0; i < campaignCount; i++) {
        let campaignName = await campaignDropdown.locator("option").nth(i).innerText();
        console.log(campaignName);
    }

    // 9. Select Industry using index
    let industryDropdown = page.locator("#createLeadForm_industryEnumId");

    let industryCount = await industryDropdown.locator("option").count();

    console.log("Total Industries:", industryCount);

    for (let i = 0; i < industryCount; i++) {
        let industryName = await industryDropdown.locator("option").nth(i).innerText();
        console.log(industryName);
    }

    // Real Estate is at index 10 in your printed options
    await industryDropdown.selectOption({ index: 10 });

    // 10. Count and print Currency options
    let currencyDropdown = page.locator("#createLeadForm_currencyUomId");

    let currencyCount = await currencyDropdown.locator("option").count();

    console.log("Total Currencies:", currencyCount);

    for (let i = 0; i < currencyCount; i++) {
        let currencyName = await currencyDropdown.locator("option").nth(i).innerText();
        console.log(currencyName);
    }
await currencyDropdown.selectOption({
    label: "INR - Indian Rupee"
});
   // 11. Select Country
await page.locator("#createLeadForm_generalCountryGeoId")
    .selectOption({ label: "India" });

// 12. Wait until the State dropdown is updated
let stateDropdown = page.locator("#createLeadForm_generalStateProvinceGeoId");

await page.waitForFunction(() => {
    const dropdown = document.querySelector(
        "#createLeadForm_generalStateProvinceGeoId"
    ) as HTMLSelectElement;

    return dropdown && Array.from(dropdown.options)
        .some(option => option.text.trim() === "KARNATAKA");
});

// 13. Count and print State options
let stateCount = await stateDropdown.locator("option").count();

console.log("Total States:", stateCount);

for (let i = 0; i < stateCount; i++) {
    let stateName = await stateDropdown.locator("option").nth(i).innerText();
    console.log(stateName);
}

// 14. Select State
await stateDropdown.selectOption({ label: "KARNATAKA" });

console.log("State selected successfully");

// 15. Create Lead
await page.locator('[name="submitButton"]').click();

// 16. Verify lead creation
await page.getByText("View Lead").waitFor({
    state: "visible",
    timeout: 15000
});

console.log("Lead created successfully!");
})