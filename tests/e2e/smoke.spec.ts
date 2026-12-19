import { test, expect } from "@playwright/test";
import { contacts } from "../../src/data/contacts";

// Pages from the design paper. Remove a line only if that page is dropped from the plan.
const pages = ["/", "/about", "/leadership", "/products", "/branches", "/membership", "/news", "/contact"];

for (const path of pages) {
  test(`${path} loads cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    const res = await page.goto(path);
    expect(res?.status(), "page should exist").toBeLessThan(400);
    await expect(page.locator("h1").first()).toBeVisible();

    // No sideways scrolling on a phone.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "page is wider than the screen").toBeLessThanOrEqual(1);

    // Never ask for PINs or passwords on a public site.
    await expect(page.locator('input[type="password"], input[name*="pin" i]')).toHaveCount(0);

    // No leftover placeholder text.
    await expect(page.getByText(/\[name|lorem ipsum|TBD\b/i)).toHaveCount(0);

    // Images need alt text.
    await expect(page.locator("img:not([alt])")).toHaveCount(0);

    expect(errors, "browser console errors").toEqual([]);
  });
}

test("home shows the real Paybill from src/data", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(String(contacts.paybill)).first()).toBeVisible();
});

test("branches page shows the map", async ({ page }) => {
  await page.goto("/branches");
  await expect(page.locator(".leaflet-container")).toBeVisible();
});
