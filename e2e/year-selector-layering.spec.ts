import { test, expect } from "@playwright/test";

for (const width of [390, 1280]) {
  const route = "player-directory";
  test(`${route}: 年の候補が表ヘッダーの前面で選択できる (${width}px)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/${route}/2025`);
    await page.getByRole("button", { name: /年を選択/ }).click();

    const listbox = page.getByRole("listbox");
    await expect(listbox).toBeVisible();
    const overlap = await listbox.evaluate((list) => {
      const header = document.querySelector("thead")!;
      const menuRect = list.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      const left = Math.max(menuRect.left, headerRect.left);
      const right = Math.min(menuRect.right, headerRect.right);
      const top = Math.max(menuRect.top, headerRect.top);
      const bottom = Math.min(menuRect.bottom, headerRect.bottom);
      const x = (left + right) / 2;
      const y = (top + bottom) / 2;
      const option = [...list.querySelectorAll('[role="option"]')].find(
        (item) => {
          const rect = item.getBoundingClientRect();
          return rect.top <= y && y < rect.bottom;
        },
      );
      return {
        intersects: left < right && top < bottom,
        onTop: list.contains(document.elementFromPoint(x, y)),
        year: option?.textContent?.trim(),
        x,
        y,
      };
    });

    expect(overlap.intersects).toBe(true);
    expect(overlap.onTop).toBe(true);
    expect(overlap.year).toMatch(/^\d{4}$/);
    await page.mouse.click(overlap.x, overlap.y);
    await expect(page).toHaveURL(new RegExp(`/${route}/${overlap.year}/?$`));
    await expect(listbox).toBeHidden();
  });
}
