export class Login{
    constructor(page){
        this.page = page
        this.email = page.locator('//input[@id="customer_email"]')
        this.password = page.locator('//input[@id="customer_password"]')
        this.signin = page.locator('//input[@value="Sign In"]')
    }
    async visitUrl(){
        await this.page.goto('https://sauce-demo.myshopify.com/account/login')
    }
    async enterEmail(){
        await this.email.fill('vishnumady24@gmail.com')
    }
    async enterPass(){
        await this.password.fill('Vishnu@24')
    }
    async clickbutton(){
        await this.signin.click()
    }
}