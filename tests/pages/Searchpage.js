export class Searchpage{
    constructor (page){
        this.page = page
        this.location = page.locator('//select[@id="location"]')
        this.rooms = page.locator('//select[@id="room_nos"]')
        this.search = page.locator('//input[@id="Submit"]')
    } 
    async visiturl(){
        await this.page.goto('https://adactinhotelapp.com/SearchHotel.php')
    }
    async selectlocation(){
        await this.location.selectOption({index:2})
    }
    async selectrooms(){
        await this.rooms.selectOption({index:5})
    }
    async searchbutton(){
        await this.search.click()
        
    }
}