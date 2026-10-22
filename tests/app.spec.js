const { test, expect } = require("@playwright/test");
test("bounded replies, celebration, replay, keyboard and layout", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const yes = page.getByRole("button", { name: "Oo, medyo" });
  await yes.click();
  await expect(page.getByRole("status")).toContainText(
    "Salamat sa pagiging honest",
  );
  for (let i = 0; i < 20; i++) await yes.click();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Hindi na" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Yehey, mahal!",
  );
  await expect(yes).toBeHidden();
  const replay = page.getByRole("button", { name: "Ulit tayo?" });
  await expect(replay).toBeFocused();
  await replay.press("Enter");
  await expect(yes).toBeFocused();
  await expect(page.locator("#response")).toBeEmpty();
  await yes.press("Enter");
  await expect(page.getByRole("status")).toContainText(
    "Salamat sa pagiging honest",
  );
  expect(errors).toEqual([]);
});
test("reduced motion stays still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#banner")).toHaveAttribute(
    "src",
    "images/heart.svg",
  );
  await page.getByRole("button", { name: "Oo, medyo" }).click();
  await page.getByRole("button", { name: "Hindi na" }).click();
  await expect(page.locator("#banner")).toHaveAttribute(
    "src",
    "images/heart.svg",
  );
});
test("useful fallback without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4387");
  await expect(
    page.getByText("Your feelings matter.", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Oo, medyo" })).toBeHidden();
  await context.close();
});
