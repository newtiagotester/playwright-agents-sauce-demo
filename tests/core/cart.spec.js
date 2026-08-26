const { test, expect } = require('@playwright/test');

test.describe('Core User Operations', () => {
  test('Add products to the cart and manage cart contents', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('input[placeholder="Username"]').fill('standard_user');
    await page.locator('input[placeholder="Password"]').fill('secret_sauce');
    await page.locator('input[type="submit"]').click();

    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('button[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await expect(page.locator('button[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('button[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();

    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.locator('.cart_item')).toHaveCount(2);
    await expect(page.locator('text=Sauce Labs Backpack')).toBeVisible();
    await expect(page.locator('text=Sauce Labs Bike Light')).toBeVisible();

    await page.locator('button[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('button[data-test="continue-shopping"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });
});
