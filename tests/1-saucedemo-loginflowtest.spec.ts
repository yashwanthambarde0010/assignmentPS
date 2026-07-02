import {test, expect } from '@playwright/test'
import { saucedemologinflowPage } from '../pages/saucedemologinflow.page.js'

let saucedemologinflowpage       : saucedemologinflowPage

let userName            =   'standard_user'
let password            =   'secret_sauce'

test.beforeEach (async ({page}) => {
    saucedemologinflowpage = new saucedemologinflowPage(page)
})

test ('test website saucedemo login flow', async({page}) =>{

//Open a browser and navigate to https://www.saucedemo.com/
    await saucedemologinflowpage.navigateToHomePage()
    
//Enter the username as "standard_user" and password as "secret_sauce" and click the Login button.
    await saucedemologinflowpage.locators().usernameInput.fill(userName)
    await saucedemologinflowpage.locators().passwordInput.fill(password)
    await saucedemologinflowpage.locators().loginBtn.click()

// Assert successful login by checking for a known element on the success page
    await expect(saucedemologinflowpage.locators().successPage).toBeVisible()

//Take the screenshot of successfull page
    await saucedemologinflowpage.screenshotFullPageLoginflow()
    
})