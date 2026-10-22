const { test, expect } = require("@playwright/test");
test("bounded replies, celebration, replay, keyboard and layout", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const yes = page.getByRole("button", { name: "Oo, medyo" });
  await yes.click();
  await expect(page.getByRole("status")).not.toBeEmpty();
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
  await expect(page.getByRole("status")).not.toBeEmpty();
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
  await page.goto("http://127.0.0.1:4388");
  await expect(
    page.getByText("Your feelings matter.", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Oo, medyo" })).toBeHidden();
  await context.close();
});

test("all 1,003 notes appear once per cycle, including across replay", async ({
  page,
}) => {
  await page.goto("/");
  const result = await page.evaluate(() => {
    const button = document.getElementById("yes-button");
    const status = document.getElementById("response");
    const shown = [];
    for (let i = 0; i < 1003; i++) {
      if (i === 500) document.getElementById("reset-button").click();
      button.click();
      shown.push(status.textContent);
    }
    button.click();
    const next = status.textContent;
    const secondCycle = [next];
    for (let i = 1; i < 1003; i++) {
      button.click();
      secondCycle.push(status.textContent);
    }
    return { shown, next, secondCycle };
  });
  expect(result.shown).toHaveLength(1003);
  expect(new Set(result.shown).size).toBe(1003);
  expect(result.shown.every((note) => note.trim().length > 0)).toBe(true);
  expect(result.shown).toContain(
    "Sorry, mahal. Salamat sa pagiging honest. Makikinig ako.",
  );
  expect(result.shown).toContain(
    "Take your time. Hindi mo kailangang maging okay agad.",
  );
  expect(result.shown).toContain(
    "Mahalaga sa akin ang nararamdaman mo. Nandito lang ako.",
  );
  expect(result.next).not.toBe(result.shown.at(-1));
  expect(new Set(result.secondCycle).size).toBe(1003);
  expect([...result.secondCycle].sort()).toEqual([...result.shown].sort());
});
