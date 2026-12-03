
import { test } from "@playwright/test";

test.describe('Lead Management', {
    tag: "@crmlead"
}, async () => {

    // Configure parallel execution and retries
    // test.describe.configure({ mode: "parallel", retries: 2 });

    // Normal test with annotation
    test('create lead', {
        annotation: {
            type: 'requirement',
            description: 'issueid: 23180',
        },
    }, async ({ page }) => {

        await page.goto('https://leaftaps.com/opentaps/control/main');
        console.log("lead is created");

    });

    // Expected failure
    test.fail('Edit lead', async ({ page }) => {

        await page.goto('https://leaftaps.com/opentaps/control/main');
        console.log("lead is edited");

        throw new Error("Edit lead is failed");

    });

    // Skip test
    test.skip('duplicate lead', async ({ page }) => {

        await page.goto('https://leaftaps.com/opentaps/control/main');
        console.log("lead is duplicated");

    });

    // Test needs fixing
    test.fixme('Delete lead', async ({ page }) => {

        await page.goto('https://leaftaps.com/opentaps/control/main');
        console.log("lead is deleted");

    });

    // Slow test
    test('sample test', async () => {

        test.slow();

        console.log(test.info().timeout);

    });

});
