import {test} from '@playwright/test'


test('WindowHandling', async({browser}) => {
   const context = await browser.newContext()
   const page = await context.newPage()

   await page.goto('https://www.flipkart.com/')
   await page.locator('//input[@type="text"]').fill("iphone 16 pro")
   await page.locator('//button[@type="submit"]').click()
//    await page.pause()
   
   const [freshPage] = await Promise.all([context.waitForEvent("page"),
    page.click('//div[text()="Relevance"]//ancestor::div[@id="container"]//following-sibling::div[@class="lvJbLV col-12-12"]//descendant::div[@class="ZFwe0M row"]//parent::div[@class="col col-7-12"]//child::div[text()="Apple iPhone 16 Pro (Natural Titanium, 256 GB)"]')
   ])
   
   await freshPage.waitForLoadState()
   const title = await freshPage.title()
   console.log(title)
})