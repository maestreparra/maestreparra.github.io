import { expect, test } from "@playwright/test";

const variants = [
  { lang: "es", work: "/es/proyectos/", path: "/es/proyectos/vitacrm/", alternate: "/en/work/vitacrm/" },
  { lang: "en", work: "/en/work/", path: "/en/work/vitacrm/", alternate: "/es/proyectos/vitacrm/" },
] as const;

for (const variant of variants) {
  for (const width of [390, 768, 1440]) {
    test(`VitaCRM is reachable and readable in ${variant.lang} at ${width}px`, async ({ page, context }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.setViewportSize({ width, height: 900 });
      await page.goto(variant.work);
      await page.locator(`main a[href="${variant.path}"]`).click();
      await expect(page.locator("html")).toHaveAttribute("lang", variant.lang);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("VitaCRM");
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://maestreparra.github.io${variant.path}`);
      await expect(page.locator(`header a[href="${variant.alternate}"]`).first()).toBeAttached();
      const sections = await page.locator("main section[aria-labelledby]").evaluateAll(
        (nodes) => nodes.map((node) => node.getAttribute("aria-labelledby")),
      );
      expect(sections).toEqual([
        "vitacrm-context", "vitacrm-evolution", "vitacrm-decisions", "vitacrm-screens",
        "vitacrm-evaluation", "vitacrm-verification", "vitacrm-summary",
      ]);
      await expect(page.locator('section[aria-labelledby="vitacrm-screens"] figure')).toHaveCount(4);
      const artwork = page.locator("main img[src*='/vitacrm/']");
      await expect(artwork).toHaveCount(6);
      for (const image of await artwork.all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((node) => (node as HTMLImageElement).decode());
        expect(await image.getAttribute("alt")).toBeTruthy();
      }
      const figure = page.locator("figure a").first();
      await figure.focus();
      const popupPromise = context.waitForEvent("page");
      await figure.press("Enter");
      const popup = await popupPromise;
      await popup.waitForURL("**/images/case-studies/vitacrm/review.png", { waitUntil: "commit" });
      expect(popup.url()).toContain("/images/case-studies/vitacrm/review.png");
      await popup.close();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (width < 768) await page.locator("header summary").click();
      await page.locator(`header a[href="${variant.alternate}"]:visible`).click();
      await expect(page.locator("html")).toHaveAttribute("lang", variant.lang === "es" ? "en" : "es");
      expect(errors).toEqual([]);
    });
  }
}
