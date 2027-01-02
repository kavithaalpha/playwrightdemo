import{test,expect} from '@playwright/test'
test('xpathlocator',async({page})=>{
await page.goto('https://www.saucedemo.com/')
await page.locator("//input[@id='user-name']").fill('problem_user')
await page.locator("//*[@id='password']").fill('secret_sauce')
await page.locator("//input[@type='submit']").click()
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
await page.locator("//button[@id='react-burger-menu-btn']").click()
await page.locator("//a[@data-test='dynamic-catalog-sidebar-link']").click()
await page.locator("//*[@data-test='dynamic-catalog-spinner-link']").click()  
// const productName = await page.locator('.dynamic_catalog_card_name').first().innerText()
// console.log(productName); 

}
)