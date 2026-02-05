export class PageBrowser {
    constructor(page) {
       this.page = page
    }
     async pageBrowser(browser) {
        const context = await browser.newContext()
        this.page = await context.newPage()
    }
}