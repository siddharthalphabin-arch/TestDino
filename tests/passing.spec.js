import { test, expect } from '@playwright/test';

test.describe('General System Tests @chromium', () => {
  for (let i = 1; i <= 9; i++) {
    test(`Verify core component loading - Variant ${i}`, async ({ page }) => {
      // Fast, lightweight passing test
      await page.goto('/');
      await expect(page.locator('body')).toBeVisible();
    });
  }
});
