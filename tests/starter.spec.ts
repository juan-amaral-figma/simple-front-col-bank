import { test, expect } from "@playwright/test";

test("exibe a tela inicial sem erros de recursos ou rolagem horizontal", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("requestfailed", request => errors.push(request.url()));
  page.on("response", response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto("/");
  await expect(page).toHaveTitle("COL BANK · Início");
  await expect(page.getByRole("heading", { name: "Ola, Juan!" })).toBeVisible();
  await expect(page.getByText("R$ 12.480,50", { exact: true })).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(3);
  await expect(page.getByText("+R$ 5.200,00", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("mantém os ícones locais e o layout em larguras de celular", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 932 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    for (const icon of await page.locator("main .col-icon").all()) {
      const geometry = await icon.evaluate(element => {
        const bounds = element.getBoundingClientRect();
        return { width: bounds.width, height: bounds.height, mask: getComputedStyle(element).maskImage };
      });
      expect(geometry.width).toBeGreaterThan(0);
      expect(geometry.width).toBe(geometry.height);
      expect(geometry.mask).toContain("data:image/svg+xml");
    }
  }
  await page.screenshot({ path: `test-results/inicial-${test.info().project.name}.png`, fullPage: true });
});
