import { test, expect } from '../src/fixtures/base.fixture';

test.describe('Authenticated E-Commerce Checkout Flow', () => {
  test('add item to cart and complete order', async ({ inventoryPage, checkoutPage }) => {
    // Starts already logged in via storageState!
    await inventoryPage.goto();
    await expect(inventoryPage.pageTitle).toBeVisible();

    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await checkoutPage.completeCheckout('Satish', 'Kumar', '110001');

    await expect(checkoutPage.confirmationHeader).toBeVisible();


    // abhishek tests
  });
});
