export class Cartpage{
    constructor(page){
        this.page = page
        this.cart = page.locator('//a[@class="toggle-drawer cart desktop "]')
        this.checkoutbox = page.locator('//input[@value="Check Out"]')
        this.clickcheckoutbox = page.locator('//input[@id="checkout"]')
    }
    async myCart(){
        await this.cart.click()
    }
    async navigatecheckoutbox(){
        await this.checkoutbox.click()
    }
    async clickcheckout(){
        await this.clickcheckoutbox.click()
    }
}