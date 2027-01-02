import{test,expect} from '@playwright/test';
import { checkoutData } from '../utils/faker';



test('login',async({page})=>{

    // const checkoutData={
    //     first : fakerEN_IN.person.firstName('male'),
    //     last : fakerEN_IN.person.lastName('female'),
    //     postalcode : fakerEN_IN.location.zipCode('600###')
    // }

  

    await page.goto('https://www.saucedemo.com/')

    await expect(page.locator('[class="login_logo"]')).toHaveText('Swag Labs')
    await expect(page.locator('[class="login_logo"]')).toBeVisible()

    await page.locator('[class="input_error form_input"]').first().fill('standard_user')
    await page.locator('[class="input_error form_input"]').last().fill('secret_sauce')

    await page.locator('[data-test="login-button"]').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    // await expect(page).toHaveURL(/inventory.html/)  //reg exp

    await page.getByText('Sauce Labs Backpack').click()
    await expect(page.getByText('Sauce Labs Backpack')).toHaveText('Sauce Labs Backpack')

    await page.locator('[class="btn btn_primary btn_small btn_inventory"]').click()

    await page.locator('#back-to-products').click()

    await page.getByText('Sauce Labs Bike Light').click()
    await expect(page.getByText('Sauce Labs Bike Light')).toHaveText('Sauce Labs Bike Light')
    await page.getByRole('button',{name:'Add to cart'}).click()

    await page.locator('#back-to-products').click()

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')

    await page.locator('.shopping_cart_link').click()

    await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible()
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible()

    await expect(page.getByRole('button',{name:'Checkout'})).toHaveText('Checkout')
    await page.getByRole('button',{name:'Checkout'}).click()

    await page.getByPlaceholder('First Name').fill(checkoutData.firstname)
    await page.getByPlaceholder('Last Name').fill(checkoutData.lastname)
    await page.getByPlaceholder('Zip/Postal Code').fill(checkoutData.Zipcode)
    await page.locator('#continue').click()
    await page.locator('#finish').click()
    await page.locator('.btn.btn_primary.btn_small').first().click() 

})

