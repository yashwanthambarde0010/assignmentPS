import {Page, Locator} from '@playwright/test'

interface Locators {
    userNameInput       :   Locator
    passWordInput       :   Locator
    loginBtn            :   Locator
    productAddToCart    :   Locator
    shoppingCartLink    :   Locator
    verifyProductCart   :   Locator
    checkoutBtn         :   Locator
    firstNameInput      :   Locator
    lastNameInput       :   Locator
    postalCodeInput     :   Locator
    continueBtn         :   Locator
    ProductLink         :   Locator
    subtotalLabel       :   Locator
    finishBtn           :   Locator
    orderCompleteHeader :   Locator
    backToProductBtn    :   Locator
    openMenuBtn         :   Locator
    logoutSliderLink    :   Locator
}

export class SaucedemoPage {
    constructor (readonly page: Page) {}

    public locators(): Locators {
        return {
            userNameInput          :    this.page.locator('[data-test="username"]'),
            passWordInput          :    this.page.locator('[data-test="password"]'),
            loginBtn               :    this.page.locator('[data-test="login-button"]'),
            productAddToCart       :    this.page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]'),
            shoppingCartLink       :    this.page.locator('[data-test="shopping-cart-link"]'),
            verifyProductCart      :    this.page.locator('[data-test="item-1-title-link"]'),
            checkoutBtn            :    this.page.locator('[data-test="checkout"]'),
            firstNameInput         :    this.page.locator('[data-test="firstName"]'),
            lastNameInput          :    this.page.locator('[data-test="lastName"]'),
            postalCodeInput        :    this.page.locator('[data-test="postalCode"]'),
            continueBtn            :    this.page.locator('[data-test="continue"]'),
            ProductLink            :    this.page.locator('[data-test="item-1-title-link"]'),
            subtotalLabel          :    this.page.locator('[data-test="subtotal-label"]'),
            finishBtn              :    this.page.locator('[data-test="finish"]'),
            orderCompleteHeader    :    this.page.locator('[data-test="complete-header"]'),
            backToProductBtn       :    this.page.locator('[data-test="back-to-products"]'),
            openMenuBtn            :    this.page.getByRole('button', { name: 'Open Menu' }),
            logoutSliderLink       :    this.page.locator('[data-test="logout-sidebar-link"]')


        
        }
    }

    
    public async navigateToHomePage(): Promise<void> {

    }

}

