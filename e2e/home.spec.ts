import { expect, test } from "@playwright/test";

test("홈 페이지가 정상적으로 렌더링된다", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Create Next App/);
  await expect(
    page.getByRole("heading", { name: /To get started, edit the/i })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Deploy Now/i })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Documentation/i })
  ).toBeVisible();
});
