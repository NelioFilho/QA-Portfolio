import { test, expect } from '@playwright/test';

const loginUrl = 'https://sauce-demo.myshopify.com/account/login';
const user = {
  email: 'kakod40594@epaynine.com',
  password: 'Teste123$',
};

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl);
  });

  test('Login realizado com sucesso', async ({ page }) => {
    const loginForm = page.locator('form#customer_login');
    const emailInput = page.locator('[name="customer[email]"]');
    const passwordInput = page.locator('[name="customer[password]"]');
    const submitButton = loginForm.locator('[type="submit"]');

    await expect(loginForm).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(submitButton).toBeVisible();

    await emailInput.fill(user.email);
    await passwordInput.fill(user.password);
    await submitButton.click();

    await expect(page).toHaveURL(/\/account/);
    await expect(page.locator('body')).not.toContainText('Incorrect email or password');
  });
});
