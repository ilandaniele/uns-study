import { expect, test } from "@playwright/test";
import { IN_GEOFENCE_LOCATION, ROOM_SLUG, checkInOnOpenSeat, checkoutCurrent, seatLocator, signUpNewUser } from "./helpers";

// Seat reserved for this spec (distinct from other spec files to avoid cross-test collisions).
const SEAT = { table: "12", seatNumber: 5 };

test.use({ viewport: { width: 390, height: 844 } });

test("mobile viewport smoke: room map, bottom sheet, check-in, and bottom nav across pages", async ({ browser }) => {
  const context = await browser.newContext({ permissions: ["geolocation"], geolocation: IN_GEOFENCE_LOCATION });
  const page = await context.newPage();
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));

  try {
    await signUpNewUser(context);
    // The donation prompt waits until the visitor has checked in once; mark that so it shows on this visit.
    await context.addInitScript(() => window.localStorage.setItem("sala.firstCheckInAt", String(Date.now())));
    // The prompt shows on a share of the visits only; this roll always passes.
    await context.addInitScript(() => {
      // Next.js dev mode's floating indicator (not part of the app) sits over the bottom nav.
      document.addEventListener("DOMContentLoaded", () => {
        const style = document.createElement("style");
        style.textContent = "nextjs-portal { display: none }";
        document.head.append(style);
      });
      const random = Math.random;
      Math.random = () => random() * 0.3;
    });

    await page.goto(`/sala/${ROOM_SLUG}`);
    // The donation prompt opens shortly after load on mobile; dismiss it and check it stays away.
    const donate = page.getByRole("dialog", { name: "Ayudanos a mantener la app" });
    await expect(donate).toBeVisible({ timeout: 10_000 });
    await expect(donate.getByText("ilandaniele")).toBeVisible();
    await donate.getByRole("button", { name: "Ahora no" }).click();
    await expect(donate).toBeHidden();

    // On mobile the counters are folded below the map.
    await page.getByText("Estado y detalles de la sala").click();
    await expect(page.getByText("Libres", { exact: true })).toBeVisible();
    await expect(page.getByText("Ocupados", { exact: true })).toBeVisible();

    // Tapping a seat opens the bottom sheet.
    await seatLocator(page, SEAT.table, SEAT.seatNumber).click();
    await expect(page.getByRole("button", { name: "Estoy acá" })).toBeVisible();

    await checkInOnOpenSeat(page);
    await expect(page.getByRole("button", { name: "Me voy" })).toBeVisible();

    // The bottom sheet covers the bottom nav until closed.
    await page.getByRole("button", { name: "Cerrar", exact: true }).click();

    // Bottom nav links load each page without console/page errors.
    for (const [label, heading] of [
      ["Foco", "Un bloque a la vez"],
      ["Jardín", null],
      ["Ranking", "Ranking"],
      ["Más", null],
      ["Sala", null],
    ] as const) {
      const link = page.getByRole("navigation", { name: "Secciones" }).getByRole("link", { name: label, exact: true });
      await link.click();
      await expect(link).toHaveAttribute("aria-current", "page");
      if (heading) await expect(page.getByRole("heading", { name: heading })).toBeVisible();
      else await page.waitForLoadState("networkidle");
    }

    expect(pageErrors, pageErrors.map((e) => e.message).join("\n")).toHaveLength(0);
  } finally {
    await checkoutCurrent(context);
    await context.close();
  }
});

test("mobile: the bottom of a long page scrolls clear of the bottom nav and chat button", async ({ page }) => {
  await page.goto(`/sala/${ROOM_SLUG}`);
  await page.locator("summary", { hasText: "Ayudanos a mantener la app" }).click();
  const alias = page.getByRole("button", { name: /^Copiar alias/ });
  await expect(alias).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const aliasBox = await alias.boundingBox();
  const navBox = await page.getByRole("navigation", { name: "Secciones" }).boundingBox();
  expect(aliasBox && navBox && aliasBox.y + aliasBox.height <= navBox.y).toBeTruthy();
});
