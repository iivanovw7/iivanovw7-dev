import playwright from "@playwright/test";

const { defineConfig, devices } = playwright;

const DEFAULT_PORT = 8080;
const VIEWPORT = {
	height: 1080,
	width: 1920,
};

const baseUrl = `http://${process.env.SERVER || `localhost:${DEFAULT_PORT}`}`;

// eslint-disable-next-line import/no-default-export
export default defineConfig({
	forbidOnly: Boolean(process.env.CI),
	fullyParallel: true,
	projects: [
		{
			name: "chromium",
			use: {
				...devices["Desktop Chrome"],
				viewport: VIEWPORT,
			},
		},
	],
	reporter: "html",
	retries: process.env.CI ? 2 : 0,
	testDir: "./e2e/specs",
	use: {
		baseURL: baseUrl,
		trace: "on-first-retry",
		viewport: VIEWPORT,
	},
	webServer: {
		command: "cargo run",
		port: DEFAULT_PORT,
		reuseExistingServer: true,
	},
	workers: process.env.CI ? 1 : undefined,
});
