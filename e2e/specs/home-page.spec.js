import playwright from "@playwright/test";

import { toggleTheme, verifyTheme } from "../support/helpers.js";
import { Selectors } from "../support/utils.js";

const { expect, test } = playwright;

test.describe("[Home] page", () => {
	test.beforeEach(async ({ page }) => {
		await page.addInitScript(() => {
			window.localStorage.setItem("dark-mode", "false");
		});
		await page.goto("/");
	});

	test("Should have the correct title", async ({ page }) => {
		await expect(page).toHaveTitle(/Igor Ivanov \| Software developer/);
	});

	test("Should render navbar with controls", async ({ page }) => {
		const navbar = page.locator(Selectors.common.navbar).first();
		await expect(navbar).toBeVisible();

		const terminalLink = page.locator(Selectors.common.linkIcon("terminal")).first();

		await expect(terminalLink).toBeAttached();
		await expect(terminalLink).toHaveAttribute("href", "/");
		await expect(terminalLink).toHaveAttribute("target", "_self");

		const githubLink = page.locator(Selectors.common.linkIcon("github")).first();

		await expect(githubLink).toBeAttached();
		await expect(githubLink).toHaveAttribute("href", "https://github.com/iivanovw7/iivanovw7-dev");
		await expect(githubLink).toHaveAttribute("target", "_blank");
	});

	test("Should toggle theme", async ({ page }) => {
		await verifyTheme(page, "light");
		await toggleTheme(page);
		await verifyTheme(page, "dark");
		await toggleTheme(page);
		await verifyTheme(page, "light");
	});

	test("Should contain slides", async ({ page }) => {
		const slides = page.locator(Selectors.home.jobs).locator(Selectors.home.slider).locator(Selectors.home.slide);

		await expect(slides.first()).toBeVisible();
		expect(await slides.count()).toBeGreaterThan(2);
	});

	test("Should have social links", async ({ page }) => {
		const socialLinks = page
			.locator(Selectors.home.jobs)
			.locator(Selectors.home.sliderHeaderBottom)
			.locator(Selectors.common.linkIcon());

		await expect(socialLinks.first()).toBeVisible();

		expect(await socialLinks.count()).toBeGreaterThan(4);
	});

	test("Should switch slide and switch back", async ({ page }) => {
		const jobs = page.locator(Selectors.home.jobs);
		const firstSlide = jobs.locator(Selectors.home.slide).first();
		const prevButton = jobs.locator(Selectors.home.buttons).locator("#prevButton");
		const nextButton = jobs.locator(Selectors.home.buttons).locator("#nextButton");

		await expect(prevButton).toBeDisabled();
		await expect(firstSlide).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");

		await expect(nextButton).toBeEnabled();
		await nextButton.click();

		await expect(firstSlide).toHaveCSS("transform", "matrix(1, 0, 0, 1, -635.999, 0)");
		await expect(prevButton).toBeVisible();
		await expect(prevButton).toBeEnabled();

		await prevButton.click();
		await expect(firstSlide).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
		await expect(prevButton).toBeDisabled();
	});
});
