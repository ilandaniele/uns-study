import { expect, test } from "@playwright/test";
import { ROOM_SLUG } from "./helpers";

const ANNOUNCEMENT = {
  id: "00000000-0000-4000-8000-0000000000a1",
  roomId: null,
  title: "Horario especial",
  body: "La sala cierra a las 18 el viernes.",
  startsAt: new Date(Date.now() - 60_000).toISOString(),
  endsAt: null,
  active: true,
};

test("an announcement shows in the notifications bell and is marked as seen once opened", async ({ page }) => {
  // Creating a real announcement needs an admin account; the bell only reads this endpoint.
  await page.route(`**/api/v1/rooms/${ROOM_SLUG}/announcements`, (route) => route.fulfill({ json: [ANNOUNCEMENT] }));

  await page.goto(`/sala/${ROOM_SLUG}`);
  const bell = page.getByRole("button", { name: "Novedades" });
  const unseenDot = bell.locator("span");
  await expect(unseenDot).toBeVisible();

  await bell.click();
  const panel = page.getByRole("dialog", { name: "Novedades" });
  await expect(panel.getByText(ANNOUNCEMENT.title)).toBeVisible();
  await expect(panel.getByText(ANNOUNCEMENT.body)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(unseenDot).toHaveCount(0);

  await page.reload();
  await expect(page.locator('g[role="button"][aria-label*="asiento"]').first()).toBeVisible();
  await bell.click();
  await expect(panel.getByText(ANNOUNCEMENT.title)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(unseenDot).toHaveCount(0);
});
