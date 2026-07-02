import {test, expect} from '@playwright/test'
import { saucedemologinflowPage } from '../pages/saucedemologinflow.page.js'
import {saucedemocartitemsPage} from '../pages/saucedemocartitems.page.js'
import {saucedemooderplacedPage} from '../pages/saucedemo-orderplaced.page.js'

let saucedemologinflowpage      :   saucedemologinflowPage
let saucedemocartitemspage      :   saucedemocartitemsPage   
let saucedemooderplacedpage     :   saucedemooderplacedPage

let userName            =   'standard_user'
let password            =   'secret_sauce'

let firstnameText      =   'Test-FirstName'
let lastnameText       =   'Test-LastName'
let postalcodeText     =   '112233'



test.beforeEach (async ({page}) => {
    saucedemologinflowpage = new saucedemologinflowPage(page)
    saucedemocartitemspage = new saucedemocartitemsPage(page)
    saucedemooderplacedpage = new saucedemooderplacedPage(page)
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

//Navigate to the cart and proceed to checkout.
    await saucedemocartitemspage.navigateCartPage()
    await expect(saucedemocartitemspage.locator().verifyProd1).toContainText('Sauce Labs Bike Light')
    await expect(saucedemocartitemspage.locator().verifyProd2).toContainText('Sauce Labs Onesie')
    await page.getByRole('button', {name: 'Checkout'}).click()

//Enter First Name, Last Name, and Postal Code in the checkout form.
   // await page.getByPlaceholder('First Name').fill('Test-FirstName')
    //await page.getByPlaceholder('Last Name').fill('Test-FirstName')
    //await page.getByPlaceholder('Zip/Postal Code').fill('Test-FirstName')
    //await page.getByRole('button', {name: 'Continue'}).click()
    await saucedemooderplacedpage.locators().firstnameInput.fill(firstnameText)
    await saucedemooderplacedpage.locators().lastnameInput.fill(lastnameText)
    await saucedemooderplacedpage.locators().postalcodeInput.fill(postalcodeText)
    await saucedemooderplacedpage.locators().continueBtn.click()

//await saucedemocartitemspage.navigateCartPage()
//    await expect(page.locator('.header_secondary_container')).toContainText('Checkout: Overview')
    await expect(saucedemocartitemspage.locator().verifyProd1).toContainText('Sauce Labs Bike Light')
    await expect(saucedemocartitemspage.locator().verifyProd2).toContainText('Sauce Labs Onesie')

//Click the Finish button and validate the order confirmation message.
    //await page.getByRole('button', {name: 'Finish'}).click()
    //expect(page.getByRole('heading', {name: 'Thank you for your order!'})).toContainText('Thank you for your order!')
    saucedemooderplacedpage.locators().finshBtn.click()
    expect(saucedemooderplacedpage.locators().orderPlaced).toContainText('Thank you for your order!')

//Take the screenshot of successfull page
    //await page.screenshot({path: './screenshot/saucedemo-cartitems-success.png', fullPage: true})
    await saucedemooderplacedpage.screenshotFullPageOrderPlaced()

//Logout of the application.
    //await page.getByRole('button', {name: 'Open Menu'}).click()
    //await page.getByRole('link', {name: 'Logout'}).click()
    await saucedemocartitemspage.logoutWebsite()


page.pause
})