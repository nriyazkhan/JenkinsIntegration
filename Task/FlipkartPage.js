export class FlipkartPage {


    constructor(page) {
        this.page = page
        // this.browser = browser
        this.sBox = page.locator('//input[@type="text"]')
        this.sClick = page.locator('//button[@type="submit"]')


    }

    async pageBrowser(browser) {
        const context = await browser.newContext()
        this.page = await context.newPage()
    }

    async navigateTo() {
        await this.page.goto('https://www.flipkart.com/')
    }

    async searchBox(productName) {
        await this.sBox.fill(productName)
    }
    async searchClick() {
        await this.sClick.click()
    }
    
}