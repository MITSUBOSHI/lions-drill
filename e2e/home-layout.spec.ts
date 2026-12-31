import { test, expect } from "@playwright/test";

for (const colorScheme of ["light", "dark"] as const) {
  for (const width of [320, 768, 1024, 1440]) {
    test(`${colorScheme}, ${width}px: ふりがな付きでもメニューが収まる`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme });
      await page.goto("/");
      await page
        .getByRole("button", { name: "ふりがなモード切り替え" })
        .click();
      await expect(
        page.getByRole("button", { name: "ふりがなモード切り替え" }),
      ).toHaveAttribute("aria-pressed", "true");
      for (const link of await page
        .locator(".home-drill, .home-menu-link")
        .all()) {
        const box = await link.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(width);
        expect(box!.height).toBeGreaterThanOrEqual(44);
      }
      await expect(page.locator(".home-drill")).toBeInViewport();
      await page.getByRole("button", { name: "メニューを開く" }).click();
      await expect(
        page.getByRole("navigation", { name: "メニュー", exact: true }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(
        page.getByRole("navigation", { name: "メニュー", exact: true }),
      ).not.toBeAttached();
    });
  }
}

test("キーボードで計算ドリルへ移動できる", async ({ page }) => {
  await page.goto("/");
  await page.locator(".home-drill").focus();
  await expect(page.locator(".home-drill")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/number-drill\/\d{4}/);
  await expect(
    page.getByRole("heading", { name: "背番号計算ドリル" }),
  ).toBeVisible();
});
