import {test} from '@playwright/test'

test('Dropdown Page', async({ page }) => {
     
    // DropDown

    await page.goto('https://letcode.in/dropdowns');
    const sampleDropDown = await page.locator('//select[@id="fruits"]');
    await sampleDropDown.selectOption({label:"Pine Apple"});
    const check1 = await sampleDropDown.locator('option:checked').textContent();
    console.log("Select Option : ", check1);
    await sampleDropDown.selectOption({value : "3"});
    const check2 = await sampleDropDown.locator('option:checked').textContent();
    console.log("Select Option1 : ", check2);
    await sampleDropDown.selectOption({index : 2});
    const check3 = await sampleDropDown.locator('option:checked').textContent();
    console.log("Select Option2 : ", check3);

    //multiple dropDown

    const multipleDropDown = await page.locator('//select[@id="superheros"]');
    await multipleDropDown.selectOption([{label : "Thor"}, {value : "im"}, {index : 5}]);
    const checkMulti = await multipleDropDown.locator('option:checked').allTextContents();
    console.log("Selected Multi DropDown : ", checkMulti);
    
})