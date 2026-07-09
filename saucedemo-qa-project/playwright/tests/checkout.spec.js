import { test, expect } from '@playwright/test';

const homeUrl = 'https://sauce-demo.myshopify.com/';

test.describe('Fluxo de compra', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(homeUrl);
  });

  test('Adicionar produto ao carrinho e iniciar o checkout', async ({ page }) => {
    const catalogLink = page.getByRole('link', { name: 'Catalog' });
    const firstProduct = page.locator('a[href*="/products/"]').first();
    const addToCartButton = page.locator('#add');
    const cartDrawerToggle = page.locator('.toggle-drawer');
    const checkoutButton = page.locator('[name="checkout"]').first();

    await expect(catalogLink).toBeVisible();
    await catalogLink.click();
    await expect(page).toHaveURL(/\/collections/);

    await expect(firstProduct).toBeVisible();
    await firstProduct.click();
    await expect(page).toHaveURL(/\/products\//);

    await expect(addToCartButton).toBeVisible();
    await expect(addToCartButton).toBeEnabled();
    await addToCartButton.click();

    await expect(cartDrawerToggle).toBeVisible();
    await cartDrawerToggle.click();

    await expect(checkoutButton).toBeVisible();
    await expect(checkoutButton).toBeEnabled();
    await checkoutButton.click();

    await expect(page).toHaveURL(/\/checkout/);
  });
});
