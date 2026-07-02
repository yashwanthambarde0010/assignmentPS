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
    await saucedemologinflowpage.navigateToHomePage()
    
//Enter the username as "standard_user" and password as "secret_sauce" and click the Login button.
    await saucedemologinflowpage.locators().usernameInput.fill(userName)
    await saucedemologinflowpage.locators().passwordInput.fill(password)
    await saucedemologinflowpage.locators().loginBtn.click()

// Assert successful login by checking for a known element on the success page
    await expect(saucedemologinflowpage.locators().successPage).toBeVisible()

//Add any two products to the cart
    await saucedemocartitemspage.locator().addtocartProd1.click()    
    await saucedemocartitemspage.locator().addtocartProd2.click()

//Navigate to the cart and validate that the selected products are present.
       await saucedemocartitemspage.navigateCartPage()
    await expect(saucedemocartitemspage.locator().verifyProd1).toContainText('Sauce Labs Bike Light')
    await expect(saucedemocartitemspage.locator().verifyProd2).toContainText('Sauce Labs Onesie')

//Remove one product and validate that only one remains.
    await saucedemocartitemspage.locator().removeCartProd.click()
    await expect(saucedemocartitemspage.locator().verifyRemoveCartProd).toBeFalsy
    await saucedemocartitemspage.screenshotFullPageCartItem()

//Logout of the application.
      await saucedemocartitemspage.logoutWebsite()


//Take the screenshot of successfull page
    await saucedemocartitemspage.screenshotFullPageCartItem()

page.pause
})