import { test, expect } from '@playwright/test';

test.describe('Flaky Test Configuration', () => {
  test('should randomly pass or fail (Intentional Flaky Test) @chromium', async ({ page }) => {
    // Navigate to the test store dashboard
    await page.goto('/');

    // Simulate erratic network/load conditions
    const random = Math.random();
    console.log(`[Diagnostic] Simulated network condition random factor: ${random}`);
    
    if (random > 0.5) {
      // Simulate failure scenario: This element doesn't exist, leading to a timeout failure
      console.log("[Diagnostic] Simulating a component load failure (Flake Scenario)");
      await expect(page.locator('#non-existent-flaky-element-123')).toBeVisible({ timeout: 2000 });
    } else {
      // Simulate success scenario: Verify the page loaded correctly
      console.log("[Diagnostic] Simulating a successful component load");
      await expect(page.locator('body')).toBeVisible();
    }
  });
});
