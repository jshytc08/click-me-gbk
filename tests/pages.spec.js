const { test, expect } = require("@playwright/test");

test("GitHub Pages project path loads all assets and interactions", async ({
  page,
}) => {
  const failures = [];
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("requestfailed", (request) => failures.push(request.url()));
  page.on("response", (response) => {
    if (response.status() >= 400) failures.push(response.url());
  });
  await page.goto("http://127.0.0.1:4389/click-me-gbk/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Galit ka ba?",
  );
  await expect
    .poll(() =>
      page
        .locator("#banner")
        .evaluate((image) => image.complete && image.naturalWidth > 0),
    )
    .toBe(true);
  await page.getByRole("button", { name: "Oo, medyo" }).click();
  await expect(page.getByRole("status")).not.toBeEmpty();
  await page.getByRole("button", { name: "Hindi na" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Yehey, mahal!",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#banner")).toHaveAttribute(
    "src",
    "images/heart.svg",
  );
  await page.getByRole("button", { name: "Ulit tayo?" }).click();
  await expect(page.getByRole("button", { name: "Oo, medyo" })).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        document.fonts.check("16px Lora") &&
        document.fonts.check("16px Manrope"),
    ),
  ).toBe(true);
  expect(failures).toEqual([]);
});
