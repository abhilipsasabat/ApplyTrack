import { test, expect } from '@playwright/test';

test('register, add application, search, logout and login', async ({ page }) => {
  const email = `playwright${Date.now()}@example.com`;

  await page.goto('/register');
  await page.getByLabel('Full name').fill('Playwright User');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill('StrongPass1');
  await page.getByLabel('Confirm password').fill('StrongPass1');
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.goto('/applications/new');
  await page.getByLabel(/Company name/).fill('Playwright Systems');
  await page.getByLabel(/Job role/).fill('Software Developer Intern');
  await page.getByRole('button', { name: 'Save application' }).click();
  await expect(page).toHaveURL(/\/applications$/);
  await expect(page.getByText('Playwright Systems')).toBeVisible();

  await page.goto('/applications');
  await page.getByLabel('Search').fill('Playwright');
  await expect(page.getByText('Playwright Systems')).toBeVisible();

  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page).toHaveURL(/\/login$/);

  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill('StrongPass1');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
});
