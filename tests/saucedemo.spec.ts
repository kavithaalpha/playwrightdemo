import {test,expect} from '@playwright/test'

test('Login1',async({page})=>{
await page.goto('https://www.saucedemo.com/')
await page.locator('#user-name').fill('standard_user')
await page.locator('#password').fill('secret_sauce')
await page.locator('.submit-button.btn_action').click()
await page.locator('#add-to-cart-sauce-labs-backpack').click()
await page.locator('.btn.btn_primary.btn_small.btn_inventory').nth(3).click()
await page.locator('.shopping_cart_link').click()
await page.locator('.btn.btn_action.btn_medium.checkout_button ').click()
await page.locator('#first-name').fill('kavitha')
await page.locator('.input_error.form_input').nth(1).fill('Veerabadran')
await page.locator('.input_error.form_input').nth(2).fill('603202')
await page.locator('#continue').click()
await page.locator('#finish').click()
//await page.locator('#back-to-products').click()
await page.locator('.btn.btn_primary.btn_small').first().click()
})