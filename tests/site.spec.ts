import { expect, test } from "@playwright/test";

const pages = ["/", "/about", "/products", "/services", "/projects", "/quote", "/contact"];

test("every internal link leads to a page, and every # link to a section", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    for (const href of await page.locator("a[href^='/'], a[href^='#']").evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href))) {
      links.add(href);
    }
    await expect(page.locator("a[href=''], a[href='#'], a:not([href])")).toHaveCount(0);
  }
  for (const href of links) {
    const { hash } = new URL(href);
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    if (hash) expect(await response.text(), href).toContain(`id="${hash.slice(1)}"`);
  }
  expect((await request.get("/no-such-page")).status()).toBe(404);
});

test("each page has its own title, description and single main heading", async ({ page }) => {
  const titles = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    titles.add(await page.title());
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.locator("meta[name=description]").getAttribute("content")).toBeTruthy();
  }
  expect(titles.size).toBe(pages.length);
});

for (const [name, width] of [["phone", 360], ["tablet", 820], ["desktop", 1440]] as const) {
  test(`no page scrolls sideways on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of pages) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
    }
  });
}

test("mobile menu opens, closes with Escape and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("dialog", { name: "Menu" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await menu.getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL("/services");
  await expect(menu).toBeHidden();
});

test("product slabs open and lead to the product", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const onyx = page.getByRole("button", { name: "Onyx" });
  await onyx.focus();
  await page.keyboard.press("Enter");
  await expect(onyx).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: "View more about Onyx" }).click();
  await expect(page).toHaveURL("/products#onyx");
});

test("stone gallery filters by colour and carries the look into the quote form", async ({ page }) => {
  await page.goto("/products");
  await page.getByRole("radio", { name: "Pink" }).check({ force: true });
  await expect(page.getByRole("button", { name: "Blush, translucent" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Deep blue" })).toHaveCount(0);
  await page.getByRole("button", { name: "Blush, translucent" }).click();
  await page.getByRole("radio", { name: "Honed" }).check({ force: true });
  await page.getByRole("link", { name: "Enquire about this look" }).click();
  await expect(page.getByLabel("Preferred stone material")).toHaveValue("Onyx");
  await expect(page.getByLabel("Project description")).toHaveValue(/Blush, translucent, honed finish/);
});

test("project photographs filter, open large and always say where they come from", async ({ page }) => {
  await page.goto("/projects");
  const own = page.getByRole("region", { name: "Our work" });
  expect(await own.locator("li").count()).toBeGreaterThan(8);
  for (const item of await own.locator("li").all()) await expect(item).toContainText("Our work");
  const ideas = page.locator("#ideas");
  for (const item of await ideas.locator("li").all()) await expect(item).toContainText("Illustrative photograph");
  await ideas.getByRole("button", { name: "Memorial stonework" }).click();
  await expect(ideas.locator("li")).toHaveCount(2);
  await ideas.locator("li button").first().click();
  const viewer = page.locator("dialog[open]");
  await expect(viewer).toContainText("Illustrative photograph");
  const first = await viewer.getAttribute("aria-label");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).not.toHaveAttribute("aria-label", first ?? "");
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
});

test("the slideshow can be paused", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pause slideshow" }).click({ timeout: 10_000 });
  await expect(page.getByRole("button", { name: "Play slideshow" })).toBeVisible();
});

test("WhatsApp buttons open a chat with the company, carrying what was typed", async ({ page, context }) => {
  await context.route("https://wa.me/**", (route) => route.fulfill({ body: "chat" }));
  await page.goto("/quote");
  await expect(page.getByRole("link", { name: "WhatsApp us" })).toHaveAttribute("href", /^https:\/\/wa\.me\/27822943718\?text=/);
  await page.locator("[name=name]").fill("Test Visitor");
  const popup = context.waitForEvent("page");
  await page.getByRole("button", { name: "Send on WhatsApp instead" }).click();
  const chat = await popup;
  await chat.waitForURL(/wa\.me/);
  expect(new URL(chat.url()).searchParams.get("text")).toContain("Test Visitor");
});

test("the company email and both phone numbers are on every page", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    await expect(footer.locator('a[href="mailto:info@martinsexquizite.co.za"]')).toBeVisible();
    await expect(footer.locator('a[href="tel:+27833165335"]')).toBeVisible();
    await expect(footer.locator('a[href="tel:+27822943718"]')).toBeVisible();
  }
});
