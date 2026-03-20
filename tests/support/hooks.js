import { Before, After } from '@cucumber/cucumber'
import { Loginpage } from '../pages/Loginpage.js'
import { Searchpage } from '../pages/Searchpage.js'
import { Hotelpage } from '../pages/Hotelpage.js'
import { BookHotelPage } from '../pages/BookHotelPage.js'
Before(async function(){
    await this.openBrowser()
    this.loginpage = new Loginpage(this.page)
    this.searchpage = new Searchpage(this.page)
    this.hotelpage = new Hotelpage(this.page)
    this.bookhotelpage = new BookHotelPage(this.page)
})
After(async function(){
    await this.closeBrowser()
})

