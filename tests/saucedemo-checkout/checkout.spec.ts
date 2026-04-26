import { test, expect } from '@playwright/test';

const APP_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

async function login(page) {
  await page.goto(APP_URL);
  await page.locator('#user-name').fill(USERNAME);
  await page.locator('#password').fill(PASSWORD);
  await page.locator('#login-button').click();
  await expect(page.locator('.inventory_list')).toBeVisible();
}

async function addItemToCart(page, itemId: string) {
  await page.locator(`button[data-test="add-to-cart-${itemId}"]`).click();
}

async function addStandardItems(page) {
  await addItemToCart(page, 'sauce-labs-backpack');
  await addItemToCart(page, 'sauce-labs-bike-light');
}

async function openCart(page) {
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.cart_list')).toBeVisible();
}

async function startCheckout(page) {
  await page.locator('button[data-test="checkout"]').click();
  await expect(page.locator('.checkout_info_container')).toBeVisible();
}

async function fillCheckoutInformation(page, firstName = 'Test', lastName = 'User', postalCode = '90210') {
  await page.locator('#first-name').fill(firstName);
  await page.locator('#last-name').fill(lastName);
  await page.locator('#postal-code').fill(postalCode);
  await page.locator('input[data-test="continue"]').click();
}

async function completeCheckout(page) {
  await page.locator('button[data-test="finish"]').click();
  await expect(page.locator('.checkout_complete_container')).toBeVisible();
}

async function verifyCartItemCount(page, count: number) {
  const badge = page.locator('.shopping_cart_badge');
  if (count > 0) {
    await expect(badge).toHaveText(String(count));
  } else {
    await expect(badge).toHaveCount(0);
  }
}

async function verifyCartHasItems(page) {
  await expect(page.locator('.cart_item')).toHaveCount(2);
  await expect(page.locator('.inventory_item_name')).toContainText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
  await expect(page.locator('.inventory_item_price')).toHaveCount(2);
}

async function verifyOverviewContainsSummary(page) {
  await expect(page.locator('.checkout_summary_container')).toBeVisible();
  await expect(page.locator('.inventory_item_name')).toContainText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
  await expect(page.locator('.summary_subtotal_label')).toContainText('Item total');
  await expect(page.locator('.summary_tax_label')).toContainText('Tax');
  await expect(page.locator('.summary_total_label')).toContainText('Total');
}

async function verifyOrderComplete(page) {
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  await expect(page.locator('.complete-text')).toBeVisible();
}

async function returnHome(page) {
  await page.locator('button[data-test="back-to-products"]').click();
  await expect(page.locator('.inventory_list')).toBeVisible();
}

async function openCartAndVerifyEmpty(page) {
  await openCart(page);
  await expect(page.locator('.cart_item')).toHaveCount(0);
}

test.describe('SauceDemo checkout workflow', () => {
  test('Cart review and checkout navigation', async ({ page }) => {
    await login(page);
    await addStandardItems(page);
    await verifyCartItemCount(page, 2);
    await openCart(page);
    await verifyCartHasItems(page);
    await page.locator('button[data-test="checkout"]').click();
    await expect(page.locator('#first-name')).toBeVisible();
    await expect(page.locator('#last-name')).toBeVisible();
    await expect(page.locator('#postal-code')).toBeVisible();
  });

  test('Checkout information validation requires all fields', async ({ page }) => {
    await login(page);
    await addStandardItems(page);
    await openCart(page);
    await startCheckout(page);
    await page.locator('input[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText(/First Name is required|Error: First Name is required/);
    await page.locator('#first-name').fill('Test');
    await page.locator('input[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText(/Last Name is required|Error: Last Name is required/);
  });

  test('Order overview and completion happy path', async ({ page }) => {
    await login(page);
    await addStandardItems(page);
    await openCart(page);
    await startCheckout(page);
    await fillCheckoutInformation(page);
    await verifyOverviewContainsSummary(page);
    await completeCheckout(page);
    await verifyOrderComplete(page);
    await returnHome(page);
    await verifyCartItemCount(page, 0);
  });

  test('Cancel during checkout overview returns to inventory and preserves cart contents', async ({ page }) => {
    await login(page);
    await addStandardItems(page);
    await openCart(page);
    await startCheckout(page);
    await fillCheckoutInformation(page);
    await expect(page.locator('.checkout_summary_container')).toBeVisible();
    await page.locator('button[data-test="cancel"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await openCart(page);
    await verifyCartHasItems(page);
  });

  test('Order confirmation clears cart after checkout', async ({ page }) => {
    await login(page);
    await addStandardItems(page);
    await openCart(page);
    await startCheckout(page);
    await fillCheckoutInformation(page);
    await completeCheckout(page);
    await returnHome(page);
    await verifyCartItemCount(page, 0);
    await openCart(page);
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });
});
