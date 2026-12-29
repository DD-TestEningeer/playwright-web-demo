

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ddtestacademy-practice2.vercel.app/textbox.html');
  await page.getByRole('textbox', { name: 'Full Name:' }).click();
  await page.getByRole('textbox', { name: 'Full Name:' }).fill('Rahul');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('demo@gmail.com');
  await page.getByRole('textbox', { name: 'Current Address:' }).click();
  await page.getByRole('textbox', { name: 'Current Address:' }).fill('Pune');
  await page.getByRole('textbox', { name: 'Permanent Address:' }).click();
  await page.getByRole('textbox', { name: 'Permanent Address:' }).fill('Pune');

  await page.getByRole('button', { name: 'Submit' }).click();
});