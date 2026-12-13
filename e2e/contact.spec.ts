import { expect, test } from "@playwright/test";

test.describe("contact form", () => {
  test("shows inline errors for an empty submit", async ({ page }) => {
    await page.goto("/contact");
    await page.locator("form[data-hydrated]").first().waitFor(); // typing before hydration is lost
    const form = page.locator("form").filter({ has: page.getByRole("button", { name: /send/i }) });
    await form.getByRole("button", { name: /send/i }).click();
    await expect(form.getByText("Please enter your full name.")).toBeVisible();
    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(form.getByText("Please agree so we can reply to you.")).toBeVisible();
    await expect(form.getByLabel(/full name/i)).toHaveAttribute("aria-invalid", "true");
  });

  test("rejects a bad email and accepts a fixed one", async ({ page }) => {
    await page.goto("/contact");
    await page.locator("form[data-hydrated]").first().waitFor(); // typing before hydration is lost
    const form = page.locator("form").filter({ has: page.getByRole("button", { name: /send/i }) });
    await form.getByLabel(/full name/i).fill("Test Person");
    await form.getByLabel(/^email/i).fill("not-an-email");
    await form.getByLabel(/message/i).fill("Hello, I would like a quote please.");
    await form.getByRole("checkbox").check();
    await form.getByRole("button", { name: /send/i }).click();
    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
    await form.getByLabel(/^email/i).fill("test@example.com");
    await expect(form.getByText("Please enter a valid email address.")).toBeHidden();
  });

  test("a package link preselects the package", async ({ page }) => {
    await page.goto("/contact?plan=privilege");
    await expect(page.getByText(/You picked the/)).toContainText("Privilege");
  });
});
