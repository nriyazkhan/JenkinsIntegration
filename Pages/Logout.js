import { expect } from "@playwright/test"
export class Logout {
    constructor(page) {
        this.page=page
        this.text = page.locator('//p[@class="has-text-align-center"]')
    }

    async verifyResult(textValue) {
        await expect(this.text).toContainText(textValue)
    }
}