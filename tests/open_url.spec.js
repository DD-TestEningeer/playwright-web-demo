

// import => write test case => test => playwright/test

import {test} from '@playwright/test'

// create test case 

test("TC001 - open page url", async({page})=>{


    // test steps 
    await page.goto('https://playwright.dev/');

});


