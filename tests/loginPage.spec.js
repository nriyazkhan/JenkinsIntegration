// @ts-check
import { test, expect } from '@playwright/test';

test('Login Page', async ({ page }) => {
  // await page.goto('https://playwright.dev/');    
     await page.goto('https://www.instagram.com/');
     await page.locator('//input[@type="text"]').fill('riyaz');
     await page.locator('//input[@type="password"]').fill('riyazkhan123');
     await page.locator('//div[text()="Log in"]').click()
     await page.waitForTimeout(5000);
});
