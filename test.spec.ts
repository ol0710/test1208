import { test, expect } from '@playwright/test';

test('navigate from Services to Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  await page.getByRole('button', { name: 'Services' }).click();

  const clientWorkLink = page.getByRole('link', {
    name: 'Explore Our Client Work',
  });
  await expect(clientWorkLink).toBeVisible();
  await clientWorkLink.click();

  await expect(
    page.getByRole('heading', { name: 'Client Work' }),
  ).toBeVisible();
});
