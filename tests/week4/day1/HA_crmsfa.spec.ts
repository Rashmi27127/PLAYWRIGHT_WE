import { test, expect } from '@playwright/test';
test.use({
    storageState:'auth/user.json'
})
test('skip login using storage state', async ({ page }) => {

    await page.goto('https://leaftaps.com/opentaps/control/login;jsessionid=27A98577DE3D3AFD8D021837760F8D33.jvm1')

}
)