import playwright from "@playwright/test";

import { HttpStatus } from "../support/utils.js";

const { expect, test } = playwright;

test.describe("[Error] page", () => {
	test.beforeEach(async ({ page }) => {
		await page.addInitScript(() => {
			window.localStorage.setItem("dark-mode", "false");
		});
	});

	test("Should render 404 page for unknown route", async ({ page }) => {
		const response = await page.goto("/unknown-non-existent-route");

		expect(response?.status()).toBe(HttpStatus.NOT_FOUND);
		await expect(page.locator(".pages-error__code-text")).toHaveText("404");
		await expect(page.locator(".pages-error__message-text")).toHaveText("Not found");
	});

	test("Should render 404 page for non-existent post", async ({ page }) => {
		const response = await page.goto("/posts/non-existent-post-slug");

		expect(response?.status()).toBe(HttpStatus.NOT_FOUND);
		await expect(page.locator(".pages-error__code-text")).toHaveText("404");
		await expect(page.locator(".pages-error__message-text")).toContainText("not found");
	});
});
