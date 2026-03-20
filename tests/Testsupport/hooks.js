import { Before, After } from '@cucumber/cucumber'
import { LoginPractice } from '../Testpages/LoginPractice.js'
Before(async function(){
    await this.openBrowser()
    this.loginpractice = new LoginPractice(this.page)
})
After(async function(){
    await this.closeBrowser()
})