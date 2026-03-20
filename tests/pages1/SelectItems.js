export class SelectItems{
    constructor(page){
        this.home = page.locator('//a[text()="Home"]').first()
        this.select = page.locator('//a[@id="product-1"]')
        this.cartfirst = page.locator('//input[@id="add"]')
        this.selectAnother = page.locator('//a[@id="product-3"]')
        this.cartsecond = page.locator('//input[@id="add"]')
    }
    async homepage(){
        await this.home.click()
    }
    async selectfirstitem(){
        await this.select.click()
    }
    async cartfirstitem(){
        await this.cartfirst.click()
    }
    async selectseconditem(){
        await this.selectAnother.click()
    }
    async cartseconditem(){
        await this.cartsecond.click()
    }
}