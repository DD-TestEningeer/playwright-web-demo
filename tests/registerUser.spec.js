
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ddtestacademy-practice2.vercel.app/register.html');
  await page.getByRole('textbox', { name: 'User Name:' }).fill('Testuser');
  await page.getByRole('textbox', { name: 'Email:' }).fill('demo@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).fill('test123');
  await page.getByRole('button', { name: 'Register' }).click();
});