import playwright from "@playwright/test";

import { HttpStatus, Selectors } from "../support/utils.js";

const EXPECTED_POSTS_COUNT = 4;
const FILTERED_POSTS_COUNT = 1;

const { expect, test } = playwright;

test.describe("[Posts] page", () => {
	test.beforeEach(async ({ page }) => {
		await page.addInitScript(() => {
			window.localStorage.setItem("dark-mode", "false");
		});
	});

	test("Should load posts page without trailing slash", async ({ page }) => {
		const response = await page.goto("/posts");

		expect(response?.status()).toBe(HttpStatus.OK);
		await expect(page.locator(Selectors.posts.title)).toHaveText("Latest notes");
	});

	test("Should load posts page with trailing slash", async ({ page }) => {
		const response = await page.goto("/posts/");

		expect(response?.status()).toBe(HttpStatus.OK);
		await expect(page.locator(Selectors.posts.title)).toHaveText("Latest notes");
	});

	test("Should display all post cards initially", async ({ page }) => {
		await page.goto("/posts");

		const postItems = page.locator(Selectors.posts.item);

		await expect(postItems.first()).toBeVisible();
		await expect(postItems).toHaveCount(EXPECTED_POSTS_COUNT);
	});

	test("Should filter posts by tag and reset filter on click", async ({ page }) => {
		await page.goto("/posts");

		const rustTag = page.locator(`${Selectors.posts.sidebarList} a[href="/posts?tag=rust"]`);

		await rustTag.click();

		await expect(page).toHaveURL(/.*tag=rust/);

		const filteredPosts = page.locator(Selectors.posts.item);

		await expect(filteredPosts).toHaveCount(FILTERED_POSTS_COUNT);

		const activeTag = page.locator(`${Selectors.posts.sidebarList} a[href="/posts"]`);

		await activeTag.click();

		await expect(page).toHaveURL(/\/posts$/);

		const resetPosts = page.locator(Selectors.posts.item);

		await expect(resetPosts).toHaveCount(EXPECTED_POSTS_COUNT);
	});

	test("Should navigate to post detail page when clicking on post title", async ({ page }) => {
		await page.goto("/posts");

		const firstPostLink = page.locator(Selectors.posts.itemTitle).first();
		const expectedTitle = await firstPostLink.innerText();

		await firstPostLink.click();

		await expect(page).toHaveURL(/\/posts\/.+/);
		await expect(page.locator(Selectors.post.title)).toHaveText(expectedTitle);
	});
});
