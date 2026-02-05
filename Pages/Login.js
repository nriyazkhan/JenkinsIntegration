export class Login {
    constructor(page) {
        this.page=page
        this.uname=page.locator('//input[@name="username"]')
        this.upassword=page.locator('//input[@name="password"]')
        this.clkBtn=page.locator('//button[@id="submit"]')
    }

    async launchTo() {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/')
    }


    async credentials(username,password) {
        await this.uname.fill(username)
        await this.upassword.fill(password)
    }

    async clickButton() {
        await this.clkBtn.click()
    }
}