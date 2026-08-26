const { test, expect } = require('@playwright/test');

test.describe('Core User Operations', () => {
  test('Browse and sort the product catalog', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('input[placeholder="Username"]').fill('standard_user');
    await page.locator('input[placeholder="Password"]').fill('secret_sauce');
    await page.locator('input[type="submit"]').click();

    await expect(page.locator('.inventory_list')).toBeVisible();

    await page.locator('select[data-test="product-sort-container"]').selectOption('lohi');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');

    await page.locator('.inventory_item_name').first().click();
    await expect(page.locator('.inventory_details_container')).toBeVisible();
    await expect(page.locator('button:has-text("Add to cart")')).toBeVisible();

    await page.goBack();
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
