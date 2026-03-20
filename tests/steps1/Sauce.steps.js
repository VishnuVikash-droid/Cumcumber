import { Given,When,Then } from '@cucumber/cucumber';
import {Login} from '../pages1/Login.js';
import {SelectItems} from '../pages1/SelectItems.js';
import { Cartpage } from '../pages1/Cartpage.js';
Given('navigate to sauce demo application', async function () {
        this.login = new Login(this.page)
        await this.login.visitUrl()
         })
        When('enter the email in email field', async function () {
        await this.login.enterEmail()
         })
        When('enter the password in password field', async function () {
        await this.login.enterPass()
         })
         Then('click the signin button', async function () {
            await this.login.clickbutton()
         })
         When('navigate to the home for select items', async function () {
            this.Selectitems = new SelectItems(this.page)
           await this.Selectitems.homepage()
         })
         When('select the Grey jacket', async function () {
          await this.Selectitems.selectfirstitem()
         })
         When('add to cart the Grey jacket', async function () {
         await this.Selectitems.cartfirstitem()
         })
          When('select the Striped top', async function () {
          await this.Selectitems.selectseconditem()
         })
         Then('add to cart the Striped top', async function () {
           await this.Selectitems.cartseconditem()
         })
          When('navigate to the cart field', async function () {
           this.cartpage = new Cartpage(this.page)
           await this.cartpage.myCart()
         })
          When('navigate to the checkbox field', {timeout: 60000}, async function () {
          await this.cartpage.navigatecheckoutbox()
         })
        When('click the checkbox button', async function () {
           await this.cartpage.clickcheckout()
         })
