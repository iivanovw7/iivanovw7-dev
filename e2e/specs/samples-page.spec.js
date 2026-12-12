import playwright from "@playwright/test";

import { HttpStatus } from "../support/utils.js";

const { expect, test } = playwright;

test.describe("[Samples] page", () => {
	test.beforeEach(async ({ page }) => {
		await page.addInitScript(() => {
			window.localStorage.setItem("dark-mode", "false");
		});
	});

	test("Should load alpha sample page without trailing slash", async ({ page }) => {
		const response = await page.goto("/samples/alpha");

		expect(response?.status()).toBe(HttpStatus.OK);
		await expect(page.locator(".pages-alpha")).toBeVisible();
		await expect(page.locator("iframe[title='reports-parser']")).toBeAttached();
	});

	test("Should load alpha sample page with trailing slash", async ({ page }) => {
		const response = await page.goto("/samples/alpha/");

		expect(response?.status()).toBe(HttpStatus.OK);
		await expect(page.locator(".pages-alpha")).toBeVisible();
	});
});
