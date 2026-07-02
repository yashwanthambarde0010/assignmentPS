import {test, expect} from '@playwright/test'
import { saucedemologinflowPage } from '../pages/saucedemologinflow.page.js'
import {saucedemocartitemsPage} from '../pages/saucedemocartitems.page.js'


let saucedemologinflowpage      :   saucedemologinflowPage
let saucedemocartitemspage      :   saucedemocartitemsPage   

let userName            =   'standard_user'
let password            =   'secret_sauce'


test.beforeEach (async ({page}) => {
    saucedemologinflowpage = new saucedemologinflowPage(page)
    saucedemocartitemspage = new saucedemocartitemsPage(page)
})

test ('test website saucedemo - Add and Remove Items from Cart', async({page}) =>{

//Open a browser and navigate to https://www.saucedemo.com/
    //await page.goto('https://www.saucedemo.com/')
    await saucedemologinflowpage.navigateToHomePage()
    
//Enter the username as "standard_user" and password as "secret_sauce" and click the Login button.
    await saucedemologinflowpage.locators().usernameInput.fill(userName)
    await saucedemologinflowpage.locators().passwordInput.fill(password)
    await saucedemologinflowpage.locators().loginBtn.click()

// Assert successful login by checking for a known element on the success page
    await expect(saucedemologinflowpage.locators().successPage).toBeVisible()


//Select the sorting dropdown (.product_sort_container) and sort products by Price (low to high).
    let dropdownPrice = await page.locator('.product_sort_container').selectOption('lohi')
    console.log(dropdownPrice)

//Verify that the products are sorted correctly by checking their displayed prices.
    const priceStrings = await page.locator('.inventory_item_price').allTextContents();
    const prices = priceStrings.map(p => parseFloat(p.replace('$', '')))

   // Create a copy and sort it numerically to find the expected order
    const expectedSortedPrices = [...prices].sort((a, b) => a - b);

    console.log(expectedSortedPrices)
    console.log(prices)

   // Assert that the displayed prices match the mathematically sorted order
    expect(prices).toEqual(expectedSortedPrices);


//Take a screenshot after sorting.
    await saucedemocartitemspage.screenshotFullPageCartItem()


//Logout from the application. 
    await saucedemocartitemspage.logoutWebsite()


/*
//Add any two products to the cart
   // await page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'}).getByRole('button', {name: 'Add to cart'}).click()
    //await page.locator('.inventory_item').filter({hasText: 'Sauce Labs Onesie'}).getByRole('button', {name: 'Add to cart'}).click()
    await saucedemocartitemspage.locator().addtocartProd1.click()    
    await saucedemocartitemspage.locator().addtocartProd2.click()

//Navigate to the cart and validate that the selected products are present.
    //await page.locator('.shopping_cart_link').click()
    //expect(page.locator('.cart_list').filter({hasText: 'Sauce Labs Bike Light'})).toContainText('Sauce Labs Bike Light')
    //expect(page.locator('.cart_list').filter({hasText: 'Sauce Labs Onesie'})).toContainText('Sauce Labs Onesie')
    await saucedemocartitemspage.navigateCartPage()
    await expect(saucedemocartitemspage.locator().verifyProd1).toContainText('Sauce Labs Bike Light')
    await expect(saucedemocartitemspage.locator().verifyProd2).toContainText('Sauce Labs Onesie')

//Remove one product and validate that only one remains.
    await saucedemocartitemspage.locator().removeCartProd.click()
    await expect(saucedemocartitemspage.locator().verifyRemoveCartProd).toBeFalsy
    await saucedemologinflowpage.screenshotFullPage()

//Logout of the application.
    //await page.getByRole('button', {name: 'Open Menu'}).click()
    //await page.getByRole('link', {name: 'Logout'}).click()
    await saucedemocartitemspage.logoutWebsite()


//Take the screenshot of successfull page
    //await page.screenshot({path: './screenshot/saucedemo-cartitems-success.png', fullPage: true})
    await saucedemologinflowpage.screenshotFullPage()


page.pause

*/
})