import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPractice } from "../Testpages/LoginPractice.js";
Given('navigate to TestAutomation practice website', async function () {
    this.loginpractice = new LoginPractice(this.page)
    await this.loginpractice.visitUrl()
    })
    When('enter the student username in username field', async function () {
    await this.loginpractice.enterUsername()
    })
    When('enter the student password in password field', async function () {
    await this.loginpractice.enterPassword()
    })
    Then('click the Login button', async function () {
    await this.loginpractice.buttonclick()
    })