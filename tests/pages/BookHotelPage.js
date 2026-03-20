export class BookHotelPage{
    constructor(page){
        this.page = page
        this.firstname = page.locator('//input[@id="first_name"]')
        this.lastname = page.locator('//input[@id="last_name"]')
        this.address = page.locator('//textarea[@id="address"]')
        this.CardNo = page.locator('//input[@id="cc_num"]')
        this.CardType = page.locator('//select[@id="cc_type"]')
        this.ExpMon = page.locator('//select[@name="cc_exp_month"]')
        this.ExpYr = page.locator('//select[@name="cc_exp_year"]')
        this.Cvv = page.locator('//input[@id="cc_cvv"]')
        this.ClickBook = page.locator('//input[@id="book_now"]')
        
    }
    async visitUrl(){
        await this.page.goto('https://adactinhotelapp.com/BookHotel.php')
    }
    async enterfname(){
        await this.firstname.fill('Vishnu')
    }
    async enterlname(){
        await this.lastname.fill('Vikash')
    }
    async enterAdrs(){
        await this.address.fill('7A, Sangaiya Kovil Street Old Kuyavar Palayam Road Madurai-09')
    }
    async entercardno(){
        await this.CardNo.fill('1945781302768431')
    }
    async entercardtyp(){
        await this.CardType.selectOption({index:3})
    }
    async enterExpMon(){
        await this.ExpMon.selectOption({index:8})
    }
    async enterExpYr(){
        await this.ExpYr.selectOption({index:9})
    }
    async entercvv(){
        await this.Cvv.fill('982')
    }
    async clickbook(){
        await this.ClickBook.click()
        // await this.page.waitForTimeout(5000)
    }
}