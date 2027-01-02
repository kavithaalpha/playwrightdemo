// css and palywright are two locators startegies 
// used to identify html elements on a  webpage
// CSS

    //  used to identify html elements based on their tag,Id,class, attributes


    <div class = "login-form">
        {/* <input type ^= 'text' name="username"></input> */}
        <input type ="password" name ='password'></input>
    </div>
   
    await page.locator('input[type="text"').fill() --> text input
    await page.locator('input[type="password"').fill()


    // css   
    id = 'hi'

    await page.locator('#id')
    await page.locator('[id="hi"]')

    class = 'hello';

    await page.locator('.hello')
    await page.locator('[class ="hello"]')

    class = 'hello world'

    await page.locator('.hello.world')
    await page.locator("[class = 'hello world']")
    await page.locator('.world')

    // getnytestId()
    locator('[data- test ="value"]')


    // xpath - xml path language
            //  is used to  havigate  throught html elemenets using their attributes and tags

    // <input id = 'username' type = "text" >

    // id
    await page.locator('//*[@id = "username"]').fill()

    // class 
    await page.locator('//div[@class = "hello"]')


<input id = "username" type = "login">

// css
await page.locator('#username')
await page.locator('[id="username"]')

// xpath

await page.locator('//*[@id="username"]')
