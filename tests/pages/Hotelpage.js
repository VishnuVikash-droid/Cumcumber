export class Hotelpage{
    constructor(page){
        this.page = page
        this.text = page.locator('//td[@class="welcome_menu"][1]')
        this.hotel = page.locator('//input[@id="radiobutton_3"]')
        this.button = page.locator('//input[@id="continue"]')
    }
    async visiturl(){
        await this.page.goto('https://adactinhotelapp.com/SelectHotel.php')
    }
    async welcometxt(){
        const value = await this.text.textContent()
        console.log("Welcome Message:", value)
    }
    async selecthotel(){
        const value = await this.hotel.check()
    }
    async clickbutton(){    
        await this.button.click()
        // await this.page.waitForTimeout(5000)
    }
}