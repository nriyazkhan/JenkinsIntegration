import { test } from '@playwright/test'
import { FlipkartPage } from '../Task/FlipkartPage'
import { GotoNewPage } from '../Task/GotoNewPage'
import { PageBrowser } from '../Task/PageBrowser'

test('Flipkart Page', async ({ browser }) => {

    const context = await browser.newContext()
    const page = await context.newPage()

    // const pb = new PageBrowser()
    // await pb.pageBrowser(browser)
    // const page = pb.page
    // const context = pb.context

    const fp = new FlipkartPage(page)
   
    await fp.navigateTo()
    await fp.searchBox("iphone 16 pro")
    await fp.searchClick()

    const np = new GotoNewPage(page)
    await np.newPage(context)

    //aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa




})