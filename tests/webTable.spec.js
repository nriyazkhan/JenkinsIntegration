import { test, expect } from '@playwright/test'

test('Web Table', async ({ page }) => {
    await page.goto('https://qavbox.github.io/demo/webtable/')

    //Row Values

    const rowValue = await page.locator('//table[@id="table02"]//tbody/tr[1]/td').allTextContents()
    console.log(rowValue)

    await expect(rowValue).toEqual(
        [
            'Tiger Nixon',
            'System Architect',
            'Edinburgh',
            '61',
            '2011/04/25',
            '$320,800'
        ])

    //Column Values

    const colValue = await page.locator('//table[@id="table02"]//tbody/tr/td[1]').allTextContents()
    console.log(colValue)

    await expect(colValue).toContain('Angelica Ramos')

    //Exact values

    const exactValue = await page.locator('//table[@id="table02"]//tbody/tr[26]/td[2]').textContent()
    console.log(exactValue)
    await expect(exactValue).toEqual('Developer')
})