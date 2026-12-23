// Every e2e test runs the browser on the same fixed "now" the dev server uses (FAKE_NOW in playwright.config.ts),
// so calendar days, "today" and past-date checks agree on both sides and the suite doesn't age with the real date.
import { test as base, expect } from "@playwright/test";
import { FIXED_NOW } from "../../tests/helpers/clock";

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.clock.install({ time: FIXED_NOW }); // time keeps flowing from FIXED_NOW
    await use(page);
  },
});
export { expect };
