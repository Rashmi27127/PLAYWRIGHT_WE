
import { test, expect } from "@playwright/test";
import path from "path";

test('Upload multiple images', async ({ page }) => {

    // Step 1: Navigate to the URL
    await page.goto("https://www.leafground.com/file.xhtml");

    // Step 2: Locate the Advanced Upload file input
    const fileUploadReference = page.locator('(//input[@type="file"])[2]');

    // Step 3: Upload multiple files
    await fileUploadReference.setInputFiles([
        path.join(__dirname, "../../../Data/rose1.png"),
        path.join(__dirname, "../../../Data/cafe.png")
    ]);

    // Step 4: Verify both files are uploaded
    await expect(page.getByText("rose1.png")).toBeVisible();
    await expect(page.getByText("cafe.png")).toBeVisible();

});