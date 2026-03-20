export class Loginpage{
    constructor(page){
        this.page=page
        this.username = page.locator('//input[@id="username"]')
        this.password = page.locator('//input[@id="password"]')
        this.button = page.locator('//input[@type="Submit"]')
        
    }
    async visitUrl(){
        await this.page.goto('https://adactinhotelapp.com/')
    }
    async enterUsername(){
        await this.username.fill('Vishnuak')
    }
    async enterPassword(){
        await this.password.fill('94SW25')
    }
    async buttonclick(){
        await this.button.click()
    }
}