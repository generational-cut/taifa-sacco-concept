import { about } from "../../src/data/about";
import { expect, test } from "@playwright/test";
import { leaders } from "../../src/data/leaders";

test("every name on /leadership comes from src/data/leaders", async ({ page }) => {
  await page.goto("/leadership");
  await expect(page.locator("[data-leader-name]")).toHaveCount(leaders.length); // the page loads on demand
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

test("about shows the founding year, mission, vision and PRECIOUS values from src/data", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByText("1974").first()).toBeVisible();
  await expect(page.getByText(about.mission)).toBeVisible();
  await expect(page.getByText(about.vision)).toBeVisible();
  const tiles = page.getByRole("list", { name: `Values: ${about.valuesName}` }).getByRole("listitem");
  await expect(tiles).toHaveCount(about.values.length);
  await expect(tiles).toHaveText(about.values.map((v) => new RegExp(`${v.value}$`)));
  await expect(page.getByRole("link", { name: /taifasacco\.coop\/values/ })).toHaveAttribute("href", about.source);
});
