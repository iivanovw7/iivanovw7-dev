import playwright from "@playwright/test";

import { HttpStatus, Selectors } from "../support/utils.js";

const { expect, test } = playwright;

test.describe("[Post Detail] page", () => {
	test.beforeEach(async ({ page }) => {
		await page.addInitScript(() => {
			window.localStorage.setItem("dark-mode", "false");
		});
	});

	test("Should render post details correctly", async ({ page }) => {
		const response = await page.goto("/posts/2024-08-28-website");

		expect(response?.status()).toBe(HttpStatus.OK);

		await expect(page.locator(Selectors.post.title)).toHaveText("This website");
		await expect(page.locator(Selectors.post.description)).toBeVisible();
		await expect(page.locator(Selectors.post.estimation)).toContainText("read");
		await expect(page.locator(Selectors.post.article)).toBeVisible();
	});

	test("Should navigate using breadcrumbs", async ({ page }) => {
		await page.goto("/posts/2024-08-28-website");

		const postsBreadcrumb = page.locator(`${Selectors.post.breadcrumbs} a[href="/posts"]`);

		await expect(postsBreadcrumb).toHaveText("Posts");
		await postsBreadcrumb.click();

		await expect(page).toHaveURL(/\/posts$/);
		await expect(page.locator(Selectors.posts.title)).toHaveText("Latest notes");

		await page.goto("/posts/2024-08-28-website");

		const homeBreadcrumb = page.locator(`${Selectors.post.breadcrumbs} a[href="/"]`);

		await expect(homeBreadcrumb).toHaveText("Home");
		await homeBreadcrumb.click();

		await expect(page).toHaveURL(/\/$/);
		await expect(page.locator(Selectors.common.navbar)).toBeVisible();
	});

	test("Should filter by tag when clicking post tag link", async ({ page }) => {
		await page.goto("/posts/2024-08-28-website");

		const rustTag = page.locator(`${Selectors.post.tags} a[href*="tag=rust"]`);

		await expect(rustTag).toBeVisible();
		await rustTag.click();

		await expect(page).toHaveURL(/.*tag=rust/);
		await expect(page.locator(Selectors.posts.item)).toHaveCount(1);
	});
});
