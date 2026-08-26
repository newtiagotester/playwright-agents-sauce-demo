const { test, expect } = require('@playwright/test');

test.describe('Core User Operations', () => {
  test('Finish the purchase and confirm the order', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('input[placeholder="Username"]').fill('standard_user');
    await page.locator('input[placeholder="Password"]').fill('secret_sauce');
    await page.locator('input[type="submit"]').click();

    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('button[data-test="checkout"]').click();
    await page.locator('input[data-test="firstName"]').fill('Test');
    await page.locator('input[data-test="lastName"]').fill('User');
    await page.locator('input[data-test="postalCode"]').fill('12345');
    await page.locator('input[data-test="continue"]').click();
    await page.locator('button[data-test="finish"]').click();

    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(page.locator('h2.complete-header')).toHaveText(/THANK YOU FOR YOUR ORDER/i);
    await expect(page.locator('.complete-text')).toContainText(/Your order has been dispatched/i);

    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('input[placeholder="Username"]')).toBeVisible();
  });
});
