import { test, expect } from '@playwright/test';

test('successful login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username')
    .fill('standard_user');

  await page.locator('[data-test="password"]')
    .fill('secret_sauce');

  await page.locator('[data-test="login-button"]')
    .click();

    await page.getByText('Sauce Labs Backpack').click();
    await page.locator('[data-test="add-to-cart"]')
    .click();
    await page.locator('[data-test="shopping-cart-link"]')
    .click();
    await expect(
  page.getByText('Sauce Labs Backpack')
  ).toBeVisible();
  console.log('✅ Sauce Labs Backpack is present in the cart');
   
});