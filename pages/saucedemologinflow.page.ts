import {Page, Locator} from '@playwright/test'

interface Locators {
    usernameInput   :   Locator
    passwordInput   :   Locator
    loginBtn        :   Locator
    successPage     :   Locator
}

export class saucedemologinflowPage {
    constructor (readonly page: Page) {}

    public locators(): Locators {
        return {
            usernameInput   :       this.page.getByRole('textbox', {name: 'username'}),
            passwordInput   :       this.page.getByRole('textbox', {name: 'password'}),
            loginBtn        :       this.page.getByRole('button', {name: 'login'}),
            successPage     :       this.page.locator('[data-test="title"]')
        }
    }

    public async navigateToHomePage() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    public async screenshotFullPageLoginflow() {
        await this.page.screenshot({path: './screenshot/saucedemologinflow.png', fullPage: true})
    }
}
