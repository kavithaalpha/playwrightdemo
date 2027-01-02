import { test, expect } from '@playwright/test';

test('catalog items', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('problem_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByTestId('dynamic-catalog-sidebar-link').click();
  await page.getByTestId('dynamic-catalog-spinner-link').click();

  // Target the child cards inside the container using CSS selectors
  const productCards = page.locator('.dynamic_catalog_spinner_grid');
  await expect(productCards.first()).toBeVisible(); // Ensure items are loaded before counting

  const count = await productCards.count();
  for (let i = 0; i < count; i++) {
    const card = productCards.nth(i);
    const name = await card.locator('.dynamic_catalog_card_name').innerText();
    const price = await card.locator('.dynamic_catalog_card_price').innerText();
    console.log(`${name} & ${price}`); // Use backticks for template literals
  }
}
)