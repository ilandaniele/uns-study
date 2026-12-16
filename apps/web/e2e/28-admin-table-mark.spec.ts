import { expect, test } from "@playwright/test";
import { getMyUserId, ROOM_SLUG, seatLocator, signUpNewUser } from "./helpers";

const tableButtons = 'g[data-table-mark]';

test("a regular user does not get the table buttons", async ({ page }) => {
  await page.goto(`/sala/${ROOM_SLUG}`);
  await expect(seatLocator(page, "1", 1)).toBeVisible();
  await expect(page.locator(tableButtons)).toHaveCount(0);
});

for (const viewport of [{ name: "desktop", width: 1280, height: 900 }, { name: "mobile", width: 390, height: 844 }]) {
  test(`an admin marks whole tables from their middle (${viewport.name})`, async ({ context, page }) => {
    await page.setViewportSize(viewport);
    await signUpNewUser(context);
    // Already asked about showing the name, so that dialog does not cover the map.
    const userId = await getMyUserId(context);
    await page.addInitScript((id) => localStorage.setItem(`sala:identity-prompt-seen:v1:${id}`, "1"), userId);
    // No admin account in the test database: only the role shown to the web app is simulated here. The
    // server side of mark-seats is covered by admin-bulk-marks.http.test.ts.
    await page.route("**/api/v1/me", async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, json: { ...(await response.json()), roles: ["ADMIN"] } });
    });
    const requests: { seatIds: string[]; status: string }[] = [];
    await page.route("**/mark-seats", async (route) => {
      const body = route.request().postDataJSON() as { seatIds: string[]; status: string };
      requests.push(body);
      await route.fulfill({ status: 201, json: { count: body.seatIds.length, skipped: 0, expiresAt: new Date().toISOString() } });
    });

    await page.goto(`/sala/${ROOM_SLUG}`);
    await expect(page.locator(tableButtons)).toHaveCount(12);

    const table = (n: number) => page.locator(`${tableButtons}[aria-label*="toda la Mesa ${n} ("]`);
    const map = page.getByRole("region", { name: "Plano interactivo de la sala" }).locator("svg").first();
    const bar = page.getByRole("region", { name: "Selección de varios lugares" });
    const desktop = viewport.name === "desktop";
    if (desktop) await page.evaluate(() => window.scrollTo(0, 600));
    const before = desktop ? await map.boundingBox() : null;
    await table(3).click();
    await expect(table(3)).toHaveAttribute("aria-pressed", "true");
    await expect(bar).toBeInViewport({ ratio: 1 });
    if (before) {
      // The controls go in the right column, so the map keeps its size.
      const after = (await map.boundingBox())!;
      expect(after.width).toBeCloseTo(before.width, 0);
      expect(after.height).toBeCloseTo(before.height, 0);
      expect((await bar.boundingBox())!.x).toBeGreaterThan(after.x + after.width);
      // The page had been scrolled: the controls come into view, below the sticky header.
      const header = (await page.locator("header").first().boundingBox())!;
      await expect.poll(async () => (await bar.boundingBox())!.y).toBeGreaterThanOrEqual(header.y + header.height);
    }
    await expect(page.getByText("8 lugares elegidos")).toBeVisible();

    await table(4).click();
    await table(5).click();
    await seatLocator(page, "6", 1).click();
    await expect(page.getByText("25 lugares elegidos")).toBeVisible();
    // Tapping a chosen table again takes it out.
    await table(5).click();
    await expect(page.getByText("17 lugares elegidos")).toBeVisible();
    // Removing one seat leaves the table incomplete; the next tap completes it.
    await seatLocator(page, "3", 2).click();
    await expect(table(3)).toHaveAttribute("aria-pressed", "false");
    await table(3).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("17 lugares elegidos")).toBeVisible();
    await test.info().attach("seleccion", { body: await page.screenshot(), contentType: "image/png" });
    if (process.env.SHOT_DIR) await page.screenshot({ path: `${process.env.SHOT_DIR}/mesas-${viewport.name}.png` });

    await page.getByRole("button", { name: "Marcar ocupados (17)" }).click();
    await expect(page.getByText("Marcamos 17 lugares como ocupados")).toBeVisible();
    expect(requests).toHaveLength(1);
    expect(requests[0]!.status).toBe("OCCUPIED");
    expect(new Set(requests[0]!.seatIds).size).toBe(17);
  });
}
