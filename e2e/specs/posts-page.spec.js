import playwright from "@playwright/test";

const STATUS_OK = 200;

const { expect, test } = playwright;

test.describe("[Posts] page", () => {
	test("Should load posts page without trailing slash", async ({ page }) => {
		const response = await page.goto("/posts");

		expect(response?.status()).toBe(STATUS_OK);
		await expect(page.locator("h1")).toHaveText("Latest notes");
	});

	test("Should load posts page with trailing slash", async ({ page }) => {
		const response = await page.goto("/posts/");

		expect(response?.status()).toBe(STATUS_OK);
		await expect(page.locator("h1")).toHaveText("Latest notes");
	});
});
