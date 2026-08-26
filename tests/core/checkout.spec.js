const { test, expect } = require('@playwright/test');

test.describe('Core User Operations', () => {
  test('Complete checkout with valid customer details', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('input[placeholder="Username"]').fill('standard_user');
    await page.locator('input[placeholder="Password"]').fill('secret_sauce');
    await page.locator('input[type="submit"]').click();

    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('button[data-test="checkout"]').click();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.locator('input[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('input[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('input[data-test="postalCode"]')).toBeVisible();

    await page.locator('input[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');

    await page.locator('input[data-test="firstName"]').fill('Test');
    await page.locator('input[data-test="lastName"]').fill('User');
    await page.locator('input[data-test="postalCode"]').fill('12345');
    await page.locator('input[data-test="continue"]').click();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(page.locator('.summary_info')).toBeVisible();
    await expect(page.locator('button[data-test="finish"]')).toBeVisible();
  });
});
