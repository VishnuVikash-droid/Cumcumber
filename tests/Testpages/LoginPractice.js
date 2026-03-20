export class LoginPractice{
    constructor(page){
        this.page=page
        this.username = page.locator('//input[@id="username"]')
        this.password = page.locator('//input[@id="password"]')
        this.button = page.locator('//button[@id="submit"]')
        
    }
    async visitUrl(){
        await this.page.goto('https://practicetestautomation.com/practice-test-login/')
    }
    async enterUsername(){
        await this.username.fill('student')
    }
    async enterPassword(){
        await this.password.fill('Password123')
    }
    async buttonclick(){
        await this.button.click()
    }
}