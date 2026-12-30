import { test, expect } from '@playwright/test';

test('Test case 1: Positive LogIn test', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');


  // await page.getByRole('textbox', { name: 'Username' }).click();

  await page.locator('#username').click();
  await page.locator('#username').fill('student');

  // screenshots 
  await page.screenshot({ path: 'full_page_screenshot.png' , fullPage : true});

  await page.locator('#username').screenshot({ path: 'element_screenshot.png' });
  
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
  await expect(page.getByRole('strong')).toContainText('Congratulations student. You successfully logged in!');
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.getByRole('heading', { name: 'Test login' })).toBeVisible();
});