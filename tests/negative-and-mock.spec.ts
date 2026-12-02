import { test, expect } from '../src/fixtures/base.fixture';

// Override storageState so this test starts logged OUT
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Negative Login & Network Control', () => {
  test('shows error message for locked_out_user', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorBanner).toContainText('Sorry, this user has been locked out.');
  });

  test('blocks heavy image assets for faster execution', async ({ page, loginPage, inventoryPage }) => {
    // Abort all image requests
    await page.route('**/*.{png,jpg,jpeg,webp}', (route) => route.abort());

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.pageTitle).toBeVisible();
  });
});
