const { test, expect } = require('@playwright/test');

test.describe('Core User Operations', () => {
  test('Login and access the product catalog', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.locator('input[placeholder="Username"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Password"]')).toBeVisible();

    await page.locator('input[placeholder="Username"]').fill('standard_user');
    await page.locator('input[placeholder="Password"]').fill('secret_sauce');
    await page.locator('input[type="submit"]').click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page.locator('.shopping_cart_link')).toBeVisible();

    await page.goto('https://www.saucedemo.com/');
    await page.locator('input[placeholder="Username"]').fill('invalid_user');
    await page.locator('input[placeholder="Password"]').fill('wrong_password');
    await page.locator('input[type="submit"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match any user in this service');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
