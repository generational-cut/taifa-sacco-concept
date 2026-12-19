import { expect, test, type Page } from "@playwright/test";

// Karatina branch is at -0.4836, 37.127; stand just outside town.
const nearKaratina = { latitude: -0.49, longitude: 37.12 };

async function refuseLocation(page: Page) {
  await page.addInitScript(() => {
    navigator.geolocation.getCurrentPosition = (_ok, fail) =>
      fail?.({ code: 1, PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3, message: "denied" } as GeolocationPositionError);
  });
}

test("tapping a branch in the list opens its card", async ({ page }) => {
  await page.goto("/branches");
  await page.getByRole("button", { name: /^Karatina\s/ }).click();
  const card = page.getByRole("article");
  await expect(card.getByRole("heading", { name: "Karatina" })).toBeVisible();
  await expect(card.getByRole("link", { name: /Call 0733 120 652/ })).toHaveAttribute("href", "tel:+254733120652");
  await expect(card.getByRole("link", { name: /Directions/ })).toHaveAttribute("href", /google\.com\/maps\/dir\/\?api=1&destination=-0\.4836,37\.127/);
  await expect(card.getByText(/Open now|Closed/).first()).toBeVisible();
});

test("tapping a pin opens its card", async ({ page }) => {
  await page.goto("/branches");
  await page.locator(".leaflet-marker-icon[title='Othaya']").click();
  await expect(page.getByRole("article").getByRole("heading", { name: "Othaya" })).toBeVisible();
});

test("a branch without coordinates says call for directions", async ({ page }) => {
  await page.goto("/branches");
  await page.getByRole("button", { name: /^Kimahuri\s/ }).click();
  const card = page.getByRole("article");
  await expect(card.getByText("Call for directions")).toBeVisible();
  await expect(card.getByRole("link", { name: /Directions/ })).toHaveCount(0);
});

test("search filters the list", async ({ page }) => {
  await page.goto("/branches");
  await page.getByLabel("Search branches").fill("laikipia");
  await expect(page.getByRole("button", { name: /^Nanyuki\s/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /^Othaya\s/ })).toHaveCount(0);
  await page.getByLabel("Search branches").fill("zzz");
  await expect(page.getByText(/No branch matches/)).toBeVisible();
});

test("refusing location shows a friendly message, not an error", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await refuseLocation(page);
  await page.goto("/branches");
  await page.getByRole("button", { name: "Nearest branch" }).click();
  await expect(page.getByRole("status").filter({ hasText: /Location is turned off/ })).toBeVisible();

  await page.getByRole("button", { name: /^Karatina\s/ }).click();
  await page.getByRole("button", { name: "Distance from me" }).click();
  await expect(page.getByRole("article").getByText(/Location is turned off/)).toBeVisible();
  expect(errors).toEqual([]);
});

test.describe("with location", () => {
  test.use({ geolocation: nearKaratina, permissions: ["geolocation"] });

  test("nearest branch uses OSRM driving distance", async ({ page }) => {
    await page.route("**/router.project-osrm.org/**", (route) =>
      route.fulfill({ json: { code: "Ok", routes: [{ distance: 12_345, duration: 1_500 }] } }),
    );
    await page.goto("/branches");
    await page.getByRole("button", { name: "Nearest branch" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Nearest branch: Karatina" })).toBeVisible();
    await expect(page.getByRole("article").getByText("12 km by road, about 25 min")).toBeVisible();
  });

  test("keeps working when OSRM is down", async ({ page }) => {
    await page.route("**/router.project-osrm.org/**", (route) => route.abort());
    await page.goto("/branches?nearest=1");
    await expect(page.getByRole("article").getByRole("heading", { name: "Karatina" })).toBeVisible();
    await expect(page.getByRole("article").getByText(/in a straight line/)).toBeVisible();
    await expect(page).toHaveURL(/\/branches$/);
  });
});
