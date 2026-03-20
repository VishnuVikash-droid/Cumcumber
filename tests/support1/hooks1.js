import { Before,After } from '@cucumber/cucumber'
import { Login } from '../pages1/Login.js'
import { SelectItems } from '../pages1/SelectItems.js'
import { Cartpage } from '../pages1/Cartpage.js'
Before(async function(){
    await this.openBrowser()
    this.login = new Login(this.page)
    this.Selectitems = new SelectItems(this.page)
    this.cartpage = new Cartpage(this.page)
})
After(async function(){
    await this.closeBrowser();
})