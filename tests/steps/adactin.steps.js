import { Given, When, Then } from '@cucumber/cucumber';
import { Loginpage } from '../pages/Loginpage.js';
import { Searchpage } from '../pages/Searchpage.js';
import { Hotelpage } from '../pages/Hotelpage.js';
Given('navigate to adactin application',async function () {
   this.loginpage=new Loginpage(this.page)
    await this.loginpage.visitUrl()
         })
          When('enter the username in username field',async function () {
            await this.loginpage.enterUsername()
         })
         When('enter the password in password field',async function () {
            await this.loginpage.enterPassword()
         })
         Then('click the Login button it navigate to search hotel',async function () {
            await this.loginpage.buttonclick()
         })
         When('navigate to search hotel page in adactin application', async function () {
                 this.searchpage = new Searchpage(this.page)
                 await this.searchpage.visiturl()
                 })
                 When('select the loaction in location check box', async function () {
                    await this.searchpage.selectlocation()
                  })
                   When('select the no of rooms in rooms check box', async function () {
                    await this.searchpage.selectrooms()
                  })
                  Then('click the search button navigate to select hotel', async function () {
                    this.searchpage.searchbutton()
                  })
                  When('navigate to hotel select page in adactin application', async function () {
                     this.hotelpage = new Hotelpage(this.page)   
                     await this.hotelpage.visiturl()
                           })
                           When('show me the text from hotel select page', async function () {
                           await this.hotelpage.welcometxt()
                           })
                           When('select the hotel in hotels check box', async function () {
                           await this.hotelpage.selecthotel()
                           })
                           Then('submit the continue button', async function () {
                           await this.hotelpage.clickbutton()
                           })
                           When('navigate to details fill page', async function () {
                           await this.bookhotelpage.visitUrl()
                           })
                           When('enter the first name in First name field', async function () {
                           await this.bookhotelpage.enterfname()
                           })
                           When('enter the first lastname in Last name field', async function () {
                           await this.bookhotelpage.enterlname()
                           })
                           When('enter the Address in Address field', async function () {
                           await this.bookhotelpage.enterAdrs()
                           })
                           When('enter the sixteen digit card in card number field', async function () {
                           await this.bookhotelpage.entercardno()
                           })
                           When('select the card type in Card type field', async function () {
                           await this.bookhotelpage.entercardtyp()
                           })
                           When('enter the card expiry date of month', async function () {
                           await this.bookhotelpage.enterExpMon()
                           })
                           When('enter the card expiry date of year', async function () {
                           await this.bookhotelpage.enterExpYr()
                           })
                           When('enter the card cvv number in CVV field', async function () {
                           await this.bookhotelpage.entercvv()
                           })
                           Then('click the book now button', async function () {
                           await this.bookhotelpage.clickbook()  
                           })
                           

                           
