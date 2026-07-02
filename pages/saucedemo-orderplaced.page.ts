import {Page, Locator} from '@playwright/test'

interface Locators {
    firstnameInput      :   Locator
    lastnameInput       :   Locator
    postalcodeInput     :   Locator
    continueBtn         :   Locator
    finshBtn            :   Locator
    orderPlaced         :   Locator
}

export class saucedemooderplacedPage {
    constructor (readonly page: Page) {}

    public locators(): Locators {
        return {
            firstnameInput  :       this.page.getByPlaceholder('First Name'),
            lastnameInput   :       this.page.getByPlaceholder('Last Name'),
            postalcodeInput :       this.page.getByPlaceholder('Zip/Postal Code'),
            continueBtn     :       this.page.getByRole('button', {name: 'Continue'}),
            finshBtn        :       this.page.getByRole('button', {name: 'Finish'}),
            orderPlaced     :       this.page.getByRole('heading', {name: 'Thank you for your order!'})

        }
    }

    public async screenshotFullPageOrderPlaced() {
        await this.page.screenshot({path: './screenshot/saucedemo-orderplaced.png', fullPage: true})
    }


}
