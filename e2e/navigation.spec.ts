import { test, expect } from '@playwright/test';

test.describe('Application Navigation', () => {
  test('loads the app with the dashboard', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Production Dashboard');
  });

  test('sidebar shows all main navigation items', async ({ page }) => {
    await page.goto('/');
    const sidebar = page.locator('.sidebar');
    await expect(sidebar.getByText('Dashboard')).toBeVisible();
    await expect(sidebar.getByText('Support Cases')).toBeVisible();
    await expect(sidebar.getByText('Equipment')).toBeVisible();
    await expect(sidebar.getByText('Analytics')).toBeVisible();
    await expect(sidebar.getByText('Settings')).toBeVisible();
    await expect(sidebar.getByText('Composition Patterns')).toBeVisible();
  });

  test('navigates to Support Cases', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sidebar').getByText('Support Cases').click();
    await expect(page.locator('h1')).toContainText('Active Support Cases');
  });

  test('navigates to Equipment', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sidebar').getByText('Equipment').click();
    await expect(page.locator('h1')).toContainText('Machine Status Overview');
  });

  test('navigates to Analytics', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sidebar').getByText('Analytics').click();
    await expect(page.locator('h1')).toContainText('Production Analytics');
  });

  test('navigates to Settings', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sidebar').getByText('Settings').click();
    await expect(page.locator('h1')).toContainText('General Settings');
  });
});

test.describe('Role Switching', () => {
  test('switches to developer role and shows Dev Tools', async ({ page }) => {
    await page.goto('/');

    // Switch to developer
    const roleSwitcher = page.locator('.role-switcher select');
    await roleSwitcher.selectOption('developer');

    // Dev Tools should now be visible
    await expect(page.locator('.sidebar').getByText('Dev Tools')).toBeVisible();
  });

  test('normal user does not see Dev Tools', async ({ page }) => {
    await page.goto('/');

    // Make sure we're on user role
    const roleSwitcher = page.locator('.role-switcher select');
    await roleSwitcher.selectOption('user');

    // Dev Tools should not be visible
    await expect(page.locator('.sidebar').getByText('Dev Tools')).toBeHidden();
  });
});
