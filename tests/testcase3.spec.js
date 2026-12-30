import { test, expect } from '@playwright/test';

test('Test case 3: Negative password test', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('student');

  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('incorrectPassword');

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.locator('#error')).toBeVisible();
  
  await expect(page.locator('#error')).toContainText('Your password is invalid!');
});