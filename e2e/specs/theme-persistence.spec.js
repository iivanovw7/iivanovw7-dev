import playwright from "@playwright/test";

import { toggleTheme, verifyTheme } from "../support/helpers.js";

const { test } = playwright;

test.describe("[Theme] persistence", () => {
	test("Should persist selected theme across page navigations", async ({ page }) => {
		await page.goto("/");
		await page.evaluate(() => {
			window.localStorage.setItem("dark-mode", "false");
		});
		await page.reload();
		await verifyTheme(page, "light");

		await toggleTheme(page);
		await verifyTheme(page, "dark");

		await page.goto("/posts");
		await verifyTheme(page, "dark");

		await page.goto("/posts/2024-08-28-website");
		await verifyTheme(page, "dark");

		await toggleTheme(page);
		await verifyTheme(page, "light");

		await page.goto("/");
		await verifyTheme(page, "light");
	});
});
