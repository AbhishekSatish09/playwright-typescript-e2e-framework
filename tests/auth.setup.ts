import { test as setup, expect } from '../src/fixtures/base.fixture';

const authFile = 'playwright/.auth/standard_user.json';

setup('authenticate as standard_user', async ({ loginPage, inventoryPage, page }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(inventoryPage.pageTitle).toBeVisible();
  await page.context().storageState({ path: authFile });
});
