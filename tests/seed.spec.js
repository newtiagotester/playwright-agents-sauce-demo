const { test, expect } = require('@playwright/test');

test.describe('Core User Operations', () => {
  test('seed', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.locator('input[placeholder="Username"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Password"]')).toBeVisible();
    await expect(page.locator('input[type="submit"]')).toBeVisible();
  });
});
