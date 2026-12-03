// @ts-check
import {test, expect} from '@playwright/test';

test('after login profile page has username and logout', async ({page}) => {
  // Test with existing user credentials
  const user = {name: 'janed', password: 'secret'};
  await page.goto('http://localhost:5173/login');
  // Fill the login form and submit
  await page.getByRole('textbox', {name: 'Username'}).click();
  await page.getByRole('textbox', {name: 'Username'}).fill(user.name);
  await page.getByRole('textbox', {name: 'Username'}).press('Tab');
  await page.getByRole('textbox', {name: 'Password'}).fill(user.password);
  await page.getByRole('button', {name: 'Login'}).click();
  // After login, navigate to profile page and check for username and logout button
  await page.getByRole('link', {name: 'Profile'}).click();
  await expect(page.getByRole('heading', {name: user.name})).toBeVisible();
  await page.getByRole('button', {name: 'Logout'}).click();
  await expect(page.getByRole('link', {name: 'Login'})).toBeVisible();
  await expect(page.getByRole('heading', {name: 'All cats'})).toBeVisible();
});

