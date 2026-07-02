import {Page, Locator} from '@playwright/test'


interface Locators {
    addtocartProd1          :   Locator
    addtocartProd2          :   Locator
    verifyProd1             :   Locator
    verifyProd2             :   Locator
    removeCartProd          :   Locator
    verifyRemoveCartProd    :   Locator
}

export class saucedemocartitemsPage {
    constructor (readonly page : Page) {}

    public locator(): Locators {
        return {
            addtocartProd1          :   this.page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'}).getByRole('button', {name: 'Add to cart'}),
            addtocartProd2          :   this.page.locator('.inventory_item').filter({hasText: 'Sauce Labs Onesie'}).getByRole('button', {name: 'Add to cart'}),
            verifyProd1             :   this.page.locator('.cart_list').filter({hasText: 'Sauce Labs Bike Light'}),
            verifyProd2             :   this.page.locator('.cart_list').filter({hasText: 'Sauce Labs Onesie'}),
            removeCartProd          :   this.page.locator('.cart_item').filter({hasText: 'Sauce Labs Onesie'}).getByRole('button', {name: 'Remove'}),
            verifyRemoveCartProd    :   this.page.locator('.cart_list').filter({hasText: 'Sauce Labs Onesie'})
        }

    }
    
    public async navigateCartPage() {
        await this.page.locator('.shopping_cart_link').click()
    }

    public async logoutWebsite() {
        await this.page.getByRole('button', {name: 'Open Menu'}).click()
        await this.page.getByRole('link', {name: 'Logout'}).click()
    }

    public async screenshotFullPageCartItem() {
        await this.page.screenshot({path: './screenshot/saucedemo-cartItem.png', fullPage: true})
    }

}