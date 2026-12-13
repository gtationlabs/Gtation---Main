import { expect, test } from "@playwright/test";

test.describe("every route responds", () => {
  test("all sitemap URLs return 200 with one h1", async ({ page, request, baseURL }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
    expect(paths.length).toBeGreaterThan(20);
    for (const path of [...paths, "/search?q=seo"]) {
      const res = await page.goto(new URL(path, baseURL).toString());
      expect(res?.status(), path).toBe(200);
      await expect(page.locator("h1"), path).toHaveCount(1);
    }
  });

  test("unknown URL shows the 404 page", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });

  test("robots.txt and RSS are served", async ({ request }) => {
    expect((await request.get("/robots.txt")).ok()).toBe(true);
    const rss = await request.get("/blog/rss.xml");
    expect(rss.ok()).toBe(true);
    expect(await rss.text()).toContain("<rss");
  });
});
