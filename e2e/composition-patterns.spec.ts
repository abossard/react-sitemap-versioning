import { test, expect } from '@playwright/test';

test.describe('Composition Patterns — Before (Monolithic)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/composition');
  });

  test('loads the monolithic before page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Before: Monolithic Global Function');
  });

  test('shows production KPIs', async ({ page }) => {
    await expect(page.getByTestId('monolithic-total-output')).toBeVisible();
    await expect(page.getByTestId('monolithic-oee')).toBeVisible();
    await expect(page.getByTestId('monolithic-quality')).toBeVisible();
    await expect(page.getByTestId('monolithic-availability')).toBeVisible();
  });

  test('displays 5 production lines in the table', async ({ page }) => {
    const rows = page.getByTestId('monolithic-table').locator('tbody tr');
    await expect(rows).toHaveCount(5);
    await expect(rows.nth(0)).toContainText('Line 1');
    await expect(rows.nth(4)).toContainText('Line 5');
  });

  test('shows alerts for problem lines', async ({ page }) => {
    const alerts = page.getByTestId('monolithic-alerts');
    await expect(alerts).toBeVisible();
    const items = alerts.locator('.alert-item');
    expect(await items.count()).toBeGreaterThan(0);
  });

  test('shows summary with line count and OEE', async ({ page }) => {
    const summary = page.getByTestId('monolithic-summary');
    await expect(summary).toContainText('lines performing well');
    await expect(summary).toContainText('OEE');
  });
});

test.describe('Composition Patterns — After (Composable)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/composition/after');
  });

  test('loads the composable after page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('After: Composable Primitives');
  });

  test('shows production KPIs', async ({ page }) => {
    await expect(page.getByTestId('composable-total-output')).toBeVisible();
    await expect(page.getByTestId('composable-oee')).toBeVisible();
    await expect(page.getByTestId('composable-quality')).toBeVisible();
    await expect(page.getByTestId('composable-availability')).toBeVisible();
  });

  test('displays 5 production lines in the table', async ({ page }) => {
    const rows = page.getByTestId('composable-table').locator('tbody tr');
    await expect(rows).toHaveCount(5);
  });

  test('shows stratified design diagram', async ({ page }) => {
    await expect(page.locator('.stratum--action')).toBeVisible();
    await expect(page.locator('.stratum--calc')).toBeVisible();
    await expect(page.locator('.stratum--data')).toBeVisible();
  });

  test('both pages produce the same OEE, output, and quality values', async ({ page }) => {
    await page.goto('/composition');
    const beforeOEE = await page.getByTestId('monolithic-oee').innerText();
    const beforeOutput = await page.getByTestId('monolithic-total-output').innerText();
    const beforeQuality = await page.getByTestId('monolithic-quality').innerText();

    await page.goto('/composition/after');
    const afterOEE = await page.getByTestId('composable-oee').innerText();
    const afterOutput = await page.getByTestId('composable-total-output').innerText();
    const afterQuality = await page.getByTestId('composable-quality').innerText();

    expect(afterOEE).toBe(beforeOEE);
    expect(afterOutput).toBe(beforeOutput);
    expect(afterQuality).toBe(beforeQuality);
  });
});

test.describe('Composition Patterns — Tab Navigation', () => {
  test('switches between Before and After tabs', async ({ page }) => {
    await page.goto('/composition');
    await expect(page.locator('h1')).toContainText('Before');

    await page.locator('.tabbed__tab', { hasText: 'After' }).click();
    await expect(page.locator('h1')).toContainText('After');

    await page.locator('.tabbed__tab', { hasText: 'Before' }).click();
    await expect(page.locator('h1')).toContainText('Before');
  });
});

test.describe('Composition Patterns — Role-Based Alerts', () => {
  test('admin sees admin-only alerts on the After page', async ({ page }) => {
    await page.goto('/composition/after');
    await page.locator('.role-switcher select').selectOption('admin');
    await expect(page.getByTestId('composable-alerts').getByText('[Admin]')).toBeVisible();
  });

  test('normal user does not see admin alerts', async ({ page }) => {
    await page.goto('/composition/after');
    await page.locator('.role-switcher select').selectOption('user');
    await expect(page.getByTestId('composable-alerts').getByText('[Admin]')).toBeHidden();
  });
});
