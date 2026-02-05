export class GotoNewPage {
    constructor(page) {
        this.page = page
        this.product = page.locator('//div[text()="Relevance"]//ancestor::div[@id="container"]//following-sibling::div[@class="lvJbLV col-12-12"]//descendant::div[@class="ZFwe0M row"]//parent::div[@class="col col-7-12"]//child::div[text()="Apple iPhone 16 Pro (Natural Titanium, 256 GB)"]')
    }

    async newPage(context) {

        const [freshPage] = await Promise.all([context.waitForEvent("page"),
            this.product.click()
        ])

        await freshPage.waitForLoadState()

    }
}