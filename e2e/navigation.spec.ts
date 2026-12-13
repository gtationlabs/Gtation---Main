import { expect, test } from "@playwright/test";

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "menu button is mobile/tablet only");

  test("opens and closes with the keyboard", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /open menu/i });
    await toggle.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "About Us" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(toggle).toBeFocused();
  });
});

test.describe("search", () => {
  test("search overlay submits to the results page", async ({ page, isMobile }) => {
    await page.goto("/");
    await page
      .getByRole("button", { name: /search/i })
      .first()
      .click();
    const input = page.getByRole("searchbox").first();
    await input.fill("seo");
    await input.press("Enter");
    await expect(page).toHaveURL(/\/search\?q=seo/);
    await expect(page.getByRole("heading", { level: 2 }).first()).toContainText("results for");
    void isMobile;
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no smooth scrolling and no preloader", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => document.documentElement.dataset.smooth)).toBeUndefined();
    await expect(page.locator(".preloader")).toBeHidden();
    // Headings are not split into characters.
    expect(await page.locator(".split-char").count()).toBe(0);
  });
});
