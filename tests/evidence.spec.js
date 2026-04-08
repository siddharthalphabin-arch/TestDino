import { test, expect } from '@playwright/test';

//test 
test.describe('E2E Checkout Flow Validation', () => {
  test('Verify user can process secure credit card payment @chromium', async ({ page }) => {
    
    await test.step('Initialize checkout session', async () => {
      await page.goto('/');
      // Simulated processing delay
      await page.waitForTimeout(800);
    });

    await test.step('Validate cart totals and taxes', async () => {
      await page.waitForTimeout(500);
      const body = page.locator('body');
      await expect(body).toBeVisible();
    });

    await test.step('Submit payment information to processing gateway', async () => {
      // Injecting a deliberate timeout failure to trigger evidence collection
      // This will capture a screenshot, a video recording, and a full trace
      await page.click('button#confirm-secure-payment-gateway', { timeout: 2000 });
    });

    await test.step('Verify order confirmation receipt', async () => {
      // This step will be skipped because the previous one fails
      await expect(page.locator('.order-success-msg')).toBeVisible();
    });
  });
});
