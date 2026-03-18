import { test, expect } from '@playwright/test';

test.describe('Composition Patterns — Before (Monolithic)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/composition');
  });

  test('loads the monolithic before page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Before: Monolithic Global Function');
  });

  test('displays the problem callout', async ({ page }) => {
    await expect(page.getByText("What's Wrong Here?")).toBeVisible();
    await expect(page.getByText('processProductionData()')).toBeVisible();
  });

  test('shows production summary with KPIs', async ({ page }) => {
    const summary = page.getByTestId('monolithic-summary');
    await expect(summary).toBeVisible();
    await expect(summary.getByText('lines performing well')).toBeVisible();

    // KPI cards
    await expect(page.getByTestId('monolithic-total-output')).toBeVisible();
    await expect(page.getByTestId('monolithic-oee')).toBeVisible();
    await expect(page.getByTestId('monolithic-quality')).toBeVisible();
    await expect(page.getByTestId('monolithic-availability')).toBeVisible();
  });

  test('displays production line details table', async ({ page }) => {
    const table = page.getByTestId('monolithic-table');
    await expect(table).toBeVisible();

    // Should have rows for all 5 lines
    const rows = table.locator('tbody tr');
    await expect(rows).toHaveCount(5);

    // Check line names
    await expect(rows.nth(0)).toContainText('Line 1');
    await expect(rows.nth(4)).toContainText('Line 5');
  });

  test('shows alerts for problem lines', async ({ page }) => {
    const alerts = page.getByTestId('monolithic-alerts');
    await expect(alerts).toBeVisible();

    // Line 3 is fully down (480min downtime) and Line 5 has quality issues
    const alertItems = alerts.locator('.alert-item');
    const count = await alertItems.count();
    expect(count).toBeGreaterThan(0);
  });

  test('shows Grokking Simplicity explanation', async ({ page }) => {
    await expect(page.getByText('Grokking Simplicity — The Problem')).toBeVisible();
    await expect(page.getByText('Eric Normand')).toBeVisible();
  });
});

test.describe('Composition Patterns — After (Composable)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/composition/after');
  });

  test('loads the composable after page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('After: Composable Primitives');
  });

  test('displays the solution callout', async ({ page }) => {
    await expect(page.getByText("What's Better Here?")).toBeVisible();
    await expect(page.getByText('composable primitives')).toBeVisible();
  });

  test('shows stratified design diagram', async ({ page }) => {
    await expect(page.getByText('Stratified Design (Grokking Simplicity)')).toBeVisible();
    await expect(page.locator('.stratum--action')).toBeVisible();
    await expect(page.locator('.stratum--calc')).toBeVisible();
    await expect(page.locator('.stratum--data')).toBeVisible();
  });

  test('shows production summary with KPIs', async ({ page }) => {
    const summary = page.getByTestId('composable-summary');
    await expect(summary).toBeVisible();
    await expect(summary.getByText('lines performing well')).toBeVisible();

    // KPI cards
    await expect(page.getByTestId('composable-total-output')).toBeVisible();
    await expect(page.getByTestId('composable-oee')).toBeVisible();
    await expect(page.getByTestId('composable-quality')).toBeVisible();
    await expect(page.getByTestId('composable-availability')).toBeVisible();
  });

  test('displays production line details table', async ({ page }) => {
    const table = page.getByTestId('composable-table');
    await expect(table).toBeVisible();

    const rows = table.locator('tbody tr');
    await expect(rows).toHaveCount(5);
  });

  test('both pages produce equivalent results', async ({ page }) => {
    // Go to "Before" page and capture KPIs
    await page.goto('/composition');
    const beforeOEE = await page.getByTestId('monolithic-oee').innerText();
    const beforeOutput = await page.getByTestId('monolithic-total-output').innerText();
    const beforeQuality = await page.getByTestId('monolithic-quality').innerText();

    // Go to "After" page and capture KPIs
    await page.goto('/composition/after');
    const afterOEE = await page.getByTestId('composable-oee').innerText();
    const afterOutput = await page.getByTestId('composable-total-output').innerText();
    const afterQuality = await page.getByTestId('composable-quality').innerText();

    // They should produce the same values — same data, same math
    expect(beforeOEE).toBe(afterOEE);
    expect(beforeOutput).toBe(afterOutput);
    expect(beforeQuality).toBe(afterQuality);
  });

  test('shows Grokking Simplicity solution explanation', async ({ page }) => {
    await expect(page.getByText('Grokking Simplicity — The Solution')).toBeVisible();
    await expect(page.getByText('Separate calculations from actions')).toBeVisible();
    await expect(page.getByText('Stratified design')).toBeVisible();
    await expect(page.getByText('Composition over inheritance')).toBeVisible();
  });
});

test.describe('Composition Patterns — Tab Navigation', () => {
  test('navigates between Before and After tabs', async ({ page }) => {
    await page.goto('/composition');

    // Should start on Before tab
    await expect(page.locator('h1')).toContainText('Before: Monolithic Global Function');

    // Click After tab
    await page.getByRole('link', { name: /After.*Composable/i }).click();
    await expect(page.locator('h1')).toContainText('After: Composable Primitives');

    // Click Before tab
    await page.getByRole('link', { name: /Before.*Monolithic/i }).click();
    await expect(page.locator('h1')).toContainText('Before: Monolithic Global Function');
  });
});

test.describe('Composition Patterns — Role-Based Alerts', () => {
  test('admin sees additional admin-only alerts on After page', async ({ page }) => {
    await page.goto('/composition/after');

    // Switch to admin role
    const roleSwitcher = page.locator('.role-switcher select');
    await roleSwitcher.selectOption('admin');

    // Should see admin-specific alert for Line 5 (22 defects > 15 threshold)
    const alerts = page.getByTestId('composable-alerts');
    await expect(alerts.getByText('[Admin]')).toBeVisible();
  });

  test('normal user does not see admin alerts', async ({ page }) => {
    await page.goto('/composition/after');

    // Ensure user role
    const roleSwitcher = page.locator('.role-switcher select');
    await roleSwitcher.selectOption('user');

    // Should NOT see admin-specific alerts
    const alerts = page.getByTestId('composable-alerts');
    await expect(alerts.getByText('[Admin]')).toBeHidden();
  });
});
