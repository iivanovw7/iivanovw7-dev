import playwright from "@playwright/test";

import { Selectors } from "./utils.js";

const { expect } = playwright;

/**
 *	Toggles the theme using the theme switch in the navbar.
 *	@async
 *	@param {import("@playwright/test").Page} page - Playwright page instance.
 *	@returns {Promise<void>}
 */
export async function toggleTheme(page) {
	const themeSwitch = page.locator(Selectors.common.navbar).locator(Selectors.common.themeSwitch);

	await themeSwitch.click();
}

/**
 *	Verifies that the html root element has the expected theme data-attribute.
 *	@async
 *	@param {import("@playwright/test").Page} page - Playwright page instance.
 *	@param {string} expectedTheme - The expected data-theme attribute value.
 *	@returns {Promise<void>}
 */
export async function verifyTheme(page, expectedTheme) {
	const html = page.locator("html");

	await expect(html).toHaveAttribute("data-theme", expectedTheme);
}
