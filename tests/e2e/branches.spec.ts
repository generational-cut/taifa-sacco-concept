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
  await expect(card.getByRole("link", { name: /Call the branch 0733 120 652/ })).toHaveAttribute("href", "tel:+254733120652");
  // A town-centre pin: Google Maps searches for the branch instead of routing to the town centre.
  await expect(card.getByText("Approximate location")).toBeVisible();
  await expect(card.getByRole("link", { name: /Directions/ })).toHaveAttribute("href", "https://www.google.com/maps/dir/?api=1&destination=Taifa%20Sacco%2C%20Karatina");
  await expect(card.getByText(/Open now|Closed/).first()).toBeVisible();
});

test("cards and the list show building and street, flagged to confirm", async ({ page }) => {
  await page.goto("/branches");
  await expect(page.getByRole("button", { name: /^Nairobi\s/ })).toContainText("Aghro House, Moi Avenue");
  await page.getByRole("button", { name: /^Nyeri\s/ }).click();
  const card = page.getByRole("article");
  await expect(card.getByText("NCU Building, Gakere Road, Nyeri", { exact: true })).toBeVisible();
  await expect(card.getByText("Confirm with Taifa")).toBeVisible();
  await expect(card.getByText(/no direct number is published/i)).toBeVisible();
});

test("Nakuru has its own county group, its landmark and calls the head office", async ({ page }) => {
  await page.goto("/branches");
  const group = page.getByRole("region", { name: /Nakuru/ });
  await expect(group.getByRole("button", { name: /^Nakuru\s/ })).toContainText("opposite Nasher market");
  await expect(group.getByRole("button", { name: /^Nakuru\s/ })).toContainText("Call head office");
  await group.getByRole("button", { name: /^Nakuru\s/ }).click();
  const card = page.getByRole("article");
  await expect(card.getByRole("link", { name: /Call head office/ })).toBeVisible();
  await expect(card.getByText("Confirm with Taifa")).toBeVisible();
  await expect(page.locator(".leaflet-marker-icon[title='Nakuru']")).toHaveCount(1);
});

test("the new head office has no pin and says call for directions, with its source", async ({ page }) => {
  await page.goto("/branches");
  await page.getByRole("button", { name: /^Head Office\s/ }).click();
  const card = page.getByRole("article");
  await expect(card.getByText("New building in Nyeri, opened 21 Oct 2024")).toBeVisible();
  await expect(card.getByText("Call for directions")).toBeVisible();
  await expect(card.getByRole("link", { name: "mountkenyatimes.co.ke" })).toBeVisible();
  await expect(page.locator(".leaflet-marker-icon[title='Head Office']")).toHaveCount(0);
});

test("a branch with no county is listed under County to confirm", async ({ page }) => {
  await page.goto("/branches");
  const group = page.getByRole("region", { name: /County to confirm/ });
  await expect(group.getByRole("button", { name: /^Kimahuri\s/ })).toBeVisible();
});

test("tapping a pin opens its card", async ({ page }) => {
  await page.goto("/branches");
  await page.getByRole("button", { name: "Show the map" }).or(page.locator(".leaflet-container")).first().scrollIntoViewIfNeeded();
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
    await expect(page.getByRole("status").filter({ hasText: /Nearest branch: Karatina, about [\d.]+ km to Karatina centre in a straight line/ })).toBeVisible();
    await expect(page.getByRole("article").getByText("About 12 km by road to Karatina centre, about 25 min.")).toBeVisible();
    await expect(page.getByText(/Your location is approximate/)).toHaveCount(0);
  });

  test("keeps working when OSRM is down", async ({ page }) => {
    await page.route("**/router.project-osrm.org/**", (route) => route.abort());
    await page.goto("/branches?nearest=1");
    await expect(page.getByRole("article").getByRole("heading", { name: "Karatina" })).toBeVisible();
    await expect(page.getByRole("article").getByText(/in a straight line to Karatina centre/)).toBeVisible();
    await expect(page).toHaveURL(/\/branches$/);
  });
});

test.describe("with a coarse location", () => {
  test.use({ geolocation: { ...nearKaratina, accuracy: 5000 }, permissions: ["geolocation"] });

  test("says the location is approximate", async ({ page }) => {
    await page.route("**/router.project-osrm.org/**", (route) =>
      route.fulfill({ json: { code: "Ok", routes: [{ distance: 12_345, duration: 1_500 }] } }),
    );
    await page.goto("/branches");
    await page.getByRole("button", { name: "Nearest branch" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Your location is approximate. Try on your phone with GPS on." })).toBeVisible();
    await expect(page.getByRole("article").getByText("Your location is approximate. Try on your phone with GPS on.")).toBeVisible();
  });
});
