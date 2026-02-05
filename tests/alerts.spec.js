import { test,expect } from '@playwright/test'

test('Alerts Handling', async({ page })=> {
    await page.goto('https://demo.automationtesting.in/Alerts.html')

    //Simple Alerts

    await page.once('dialog', async(dialog) => {
    console.log('Simple Alerts : ', dialog.message())
    await dialog.accept()
    })
    await page.locator('//button[@onclick="alertbox()"]').click()
    await page.waitForTimeout(5000);

    // Confirm Alerts 

    await page.locator('(//a[@class="analystic"])[2]').click()

    await page.once('dialog' , async(dialog) => {
        console.log('Confirm ALerts : ', dialog.message())
        await dialog.dismiss();
    })
    await page.locator('//button[@onclick="confirmbox()"]').click()

    //Prompt Alerts 

    await page.locator('(//a[@class="analystic"])[3]').click()
    await page.once('dialog' , async(dialog) => {
        console.log('Prompt Alerts : ', dialog.message());
        console.log('Default Message : ', dialog.defaultValue())
        await dialog.accept('Riyaz');
    })
    await page.locator('//button[@onclick="promptbox()"]').click();

   const pM = await page.locator('//p[@id="demo1"]').textContent();
   await expect(pM).toContain('Riyaz');
   console.log('Prompt Message : ', pM);
})