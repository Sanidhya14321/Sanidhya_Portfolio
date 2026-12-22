import { test, expect } from "@playwright/test";

test("hero intro waits for loader, and sticky reveal finishes inside the viewport", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  await expect(page.locator(".hero-char").first()).toHaveClass(/visible/);
  const scene = page.locator("[data-hero-scene]");
  expect((await scene.boundingBox())!.height).toBeLessThanOrEqual(900);
  const initialMedia = await page.locator("[data-hero-media]").boundingBox();
  await page.locator("[data-hero-scroll]").evaluate(element => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + element.clientHeight - window.innerHeight - 1, behavior: "instant" });
  });
  await expect.poll(() => page.locator("[data-hero-media]").evaluate(element => Number(getComputedStyle(element).clipPath.match(/[\d.]+/)?.[0]))).toBeLessThan(0.1);
  const finalMedia = await page.locator("[data-hero-media]").boundingBox();
  expect(finalMedia!.width).toBeCloseTo(initialMedia!.width, 0);
  expect(finalMedia!.height).toBeCloseTo(initialMedia!.height, 0);
  expect(finalMedia!.y).toBeGreaterThanOrEqual(0);
  expect(finalMedia!.y + finalMedia!.height).toBeLessThanOrEqual(901);
  expect(errors).toEqual([]);
});

test("route veil waits for a delayed destination, then releases navigation", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/about?*", async route => {
    await gate;
    await route.continue();
  });
  await page.goto("/");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  await page.locator('header a[href="/about"]').click();
  const veil = page.locator("[data-page-transition]");
  await expect(veil).toBeVisible();
  // The previous implementation revealed after a fixed ~1s even with the route blocked.
  await page.waitForTimeout(1500);
  await expect(veil).toBeVisible();
  release();
  await expect(page).toHaveURL(/\/about$/);
  await expect(veil).toBeHidden();
  await page.locator('header a[href="/works"]').click();
  await expect(page).toHaveURL(/\/works$/);
  await expect(veil).toBeHidden();
});

test("event prints settle after rapid browsing and support keyboard input", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  const buttons = page.locator("#events .event-index button");
  const fallen = page.locator('#events .event-print[data-down="true"]');
  await page.locator("#events .event-stage").scrollIntoViewIfNeeded();
  await buttons.nth(1).hover();
  await buttons.nth(4).hover();
  await buttons.nth(3).hover();
  await expect(buttons.nth(3)).toHaveAttribute("aria-pressed", "true");
  await expect(fallen).toHaveCount(3);
  await expect(page.locator('#events .event-note[data-active="true"] h3')).toHaveText((await buttons.nth(3).getAttribute("aria-label"))!);
  const stage = (await page.locator("#events .event-stage").boundingBox())!;
  await page.mouse.move(stage.x + stage.width * 0.1, stage.y + stage.height / 2);
  await expect(fallen).toHaveCount(0);
  await buttons.nth(2).focus();
  await page.keyboard.press("Enter");
  await expect(buttons.nth(2)).toHaveAttribute("aria-pressed", "true");
  await expect(fallen).toHaveCount(2);
});

test("continuous decoration pauses when outside the viewport", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  const marquee = page.locator(".marquee-inner").first();
  await expect(marquee).toHaveCSS("animation-play-state", "paused");
  await marquee.scrollIntoViewIfNeeded();
  await expect(marquee).toHaveCSS("animation-play-state", "running");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(marquee).toHaveCSS("animation-play-state", "paused");
});

test("mobile layout stays within the viewport and uses a readable experience list", async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto("http://127.0.0.1:3100/");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  expect((await page.locator("[data-hero-scene]").boundingBox())!.height).toBeLessThanOrEqual(844);
  await expect(page.locator("[data-experience-track]")).toBeHidden();
  await page.locator('header a[href="/works"]').click();
  await expect(page).toHaveURL(/\/works$/);
  await expect(page.locator("[data-page-transition]")).toBeHidden();
  await page.close();
});

test("reduced motion removes sticky choreography and continuous decoration", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  await expect(page.locator("[data-hero-scene]")).toHaveCSS("position", "relative");
  await expect(page.locator("[data-hero-media]")).toHaveCSS("clip-path", "none");
  await expect(page.locator("[data-experience-track]")).toBeHidden();
  await expect(page.locator(".rotating-stamp")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".marquee-inner").first()).toHaveCSS("animation-name", "none");
  await page.locator('header a[href="/works"]').click();
  await expect(page).toHaveURL(/\/works$/);
  await expect(page.locator("[data-page-transition]")).toBeHidden();
});

test("project grid settles after rapid filtering and restores all cards", async ({ page }) => {
  await page.goto("/works");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  await page.getByRole("button", { name: "grid", exact: true }).click();
  const cards = page.locator("[data-project-card]");
  await expect(cards).toHaveCount(18);
  await page.getByRole("button", { name: /^AGENTIC AI/i }).click();
  await page.getByRole("button", { name: /^WEB DEV/i }).click();
  await expect(cards).toHaveCount(4);
  await expect.poll(() => cards.evaluateAll(elements => elements.every(element => getComputedStyle(element).opacity === "1" && getComputedStyle(element).transform === "none"))).toBe(true);
  await page.getByRole("button", { name: /^ALL/i }).click();
  await expect(cards).toHaveCount(18);
  await expect.poll(() => cards.evaluateAll(elements => elements.every(element => getComputedStyle(element).opacity === "1" && getComputedStyle(element).transform === "none"))).toBe(true);
});

test("project figures answer the pointer and rest when it leaves", async ({ page }) => {
  await page.goto("/works");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  const figure = page.locator('.project-card [data-figure="terminal"]');
  await figure.scrollIntoViewIfNeeded();
  await expect(figure.locator("svg")).toBeVisible();
  await page.mouse.move(0, 0);
  const drawing = () => figure.locator("svg").evaluate(element => element.innerHTML);
  const settled = async () => {
    let last = "";
    await expect.poll(async () => { const now = await drawing(); const same = now === last; last = now; return same; }, { intervals: [400] }).toBe(true);
    return last;
  };
  const rest = await settled();
  const box = (await figure.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.4, { steps: 5 });
  await expect.poll(drawing).not.toBe(rest);
  await page.mouse.move(0, 0);
  await expect.poll(settled).toBe(rest);
});

test("nothing is cut off on small phones", async ({ browser }) => {
  for (const width of [320, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 780 }, isMobile: true, hasTouch: true });
    for (const path of ["/", "/works", "/about", "/projects/DataPipeline"]) {
      await page.goto(`http://127.0.0.1:3100${path}`);
      await expect(page.locator(".loader-overlay")).toHaveCount(0);
      const clipped = await page.evaluate(() => [...document.querySelectorAll("h1, h2, h3, header a")]
        .filter(element => element.getClientRects().length && !element.closest("[data-experience-track]"))
        .filter(element => element.getBoundingClientRect().right > innerWidth + 1 || element.scrollWidth > element.clientWidth + 2 && getComputedStyle(element).display !== "inline")
        .map(element => element.textContent));
      expect(clipped, `${path} at ${width}px`).toEqual([]);
    }
    await page.close();
  }
});

test("the desk scene types from the keyboard and moves the cursor with the mouse", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  const desk = page.locator('[data-figure="desk"] svg');
  const box = (await desk.boundingBox())!;
  const at = (x: number, y: number) => page.mouse.move(box.x + box.width * x, box.y + box.height * y, { steps: 6 });
  const typed = desk.locator("text");
  const cursor = desk.locator("path.sil.hi").nth(1);
  await at(0.25, 0.63);
  await expect(typed).toHaveText(/_$/);
  const before = await typed.textContent();
  await at(0.4, 0.72);
  await expect(typed).not.toHaveText(before!);
  await at(0.82, 0.85);
  await page.waitForTimeout(800);
  const left = await cursor.getAttribute("d");
  await at(0.9, 0.9);
  await expect.poll(() => cursor.getAttribute("d")).not.toBe(left);
});

test("project captions choose the screenshot", async ({ page }) => {
  await page.goto("/projects/goharness");
  await expect(page.locator(".loader-overlay")).toHaveCount(0);
  const caption = page.getByRole("button", { name: "The command palette" });
  await caption.click();
  await expect(caption).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".shot-image img")).toHaveAttribute("alt", "The command palette");
});

test("the picture opens evenly with the scroll at every screen size", async ({ browser }) => {
  test.setTimeout(60_000);
  for (const [width, height] of [[320, 640], [390, 844], [844, 390], [768, 1024], [1920, 1080]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto("http://127.0.0.1:3100/");
    await expect(page.locator(".loader-overlay")).toHaveCount(0);
    const inset = () => page.locator("[data-hero-media]").evaluate(element => parseFloat(getComputedStyle(element).clipPath.slice(6)));
    for (const [share, expected] of [[0, 50], [0.45, 25], [0.9, 0]]) {
      await page.locator("[data-hero-scroll]").evaluate((element, share) => {
        window.scrollTo({ top: element.getBoundingClientRect().top + scrollY + (element.clientHeight - innerHeight) * share, behavior: "instant" });
      }, share);
      await expect.poll(async () => Math.abs(await inset() - expected), { message: `${width}x${height} at ${share}` }).toBeLessThan(0.5);
    }
    await page.close();
  }
});
