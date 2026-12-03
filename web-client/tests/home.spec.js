// @ts-check
import {test, expect} from '@playwright/test';

test('front page has a table', async ({page}) => {
  await page.goto('http://localhost:5173/');
  // Expect a table to be visible on the front page.
  await expect(page.getByRole('table', {})).toBeVisible();
});

test('login page link', async ({page}) => {
  await page.goto('http://localhost:5173/');
  // Click the get login page link.
  await page.getByRole('link', {name: 'Login'}).click();
  // Expects page to have a login heading after clicking the link.
  await expect(page.getByRole('heading', {name: 'Login'})).toBeVisible();
});
