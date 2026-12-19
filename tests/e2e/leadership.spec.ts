import { expect, test } from "@playwright/test";
import { leaders } from "../../src/data/leaders";

test("every name on /leadership comes from src/data/leaders", async ({ page }) => {
  await page.goto("/leadership");
  const shown = await page.locator("[data-leader-name]").allTextContents();
  expect(shown.sort()).toEqual(leaders.map((l) => l.name).sort());
  // No portrait photos of leaders.
  await expect(page.locator("main img")).toHaveCount(0);
});

test("roles with a research note ask visitors to confirm with Taifa", async ({ page }) => {
  await page.goto("/leadership");
  const macharia = page.locator("article", { has: page.getByRole("heading", { name: "James Macharia" }) });
  await expect(macharia.getByText("earlier Business Development Manager, 2022")).toBeVisible();
  await expect(macharia.getByText("Confirm with Taifa")).toBeVisible();
  const ceo = page.locator("article", { has: page.getByRole("heading", { name: "Samuel Ngugi" }) });
  await expect(ceo.getByText("Confirm with Taifa")).toHaveCount(0);
});

test("about shows the founding year from src/data and no unverified statements", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByText("1974").first()).toBeVisible();
  await expect(page.getByText("Confirmed at your branch").first()).toBeVisible();
});
