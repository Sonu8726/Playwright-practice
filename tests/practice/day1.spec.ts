import { expect, test, Locator } from '@playwright/test';

test.describe('Day 1 Practice Tests', () => {
    let linkLocator:Locator;
    test.beforeEach('Open the URL', async({page})=>{
        const url = 'https://the-internet.herokuapp.com';
        await page.goto(url,{ waitUntil: 'domcontentloaded' });
    })

    test('001. Launch a browser, navigate to a target URL, and assert the page title matches expected text.', async ({ page }) => {
        const urlTitle = "The Internet";
        let currentPageTitle = await page.title();
        console.log('Current Page title', currentPageTitle);
        expect(currentPageTitle).toEqual(urlTitle);
    });

    test('002. Navigate to a page and assert the current URL using page.waitForURL() and expect(page).toHaveURL().', async({page})=>{
        linkLocator = page.getByRole('link', { name: 'Drag and Drop' });
        await linkLocator.click();
        await page.waitForURL('https://the-internet.herokuapp.com/drag_and_drop');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/drag_and_drop');
    })

    test('003. Perform browser history navigation: navigate forward, backward, and reload the current page.',async({page})=>{
        linkLocator = page.getByRole('link', { name: 'Live updates' });
        await linkLocator.click();
        await page.waitForURL('https://the-internet.herokuapp.com/live_updates');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/live_updates');
        await page.goBack();
        await page.waitForURL('https://the-internet.herokuapp.com/');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
        await page.goForward();
        await page.waitForURL('https://the-internet.herokuapp.com/live_updates');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/live_updates');
        await page.reload();
        await page.waitForURL('https://the-internet.herokuapp.com/live_updates');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/live_updates');
    });

    test('004. Set a custom viewport size (e.g. 1280x720 and mobile 375x667) and take a full-page screenshot.', async({page})=>{
        linkLocator = page.getByRole('link', { name: 'Live updates' });
        await expect(linkLocator).toHaveCount(1);
        await page.screenshot({path:'./images/fullPageScreenShot.png',fullPage:true});
        await page.setViewportSize({width:1280, height:720});
        await page.screenshot({path:'./images/1280x720PageScreenShot.png'});
        await page.setViewportSize({width:375, height:667});
        await page.screenshot({path:'./images/375x667PageScreenShot.png'});
    });

    test('005. Locate an element using page.getByRole(\'button\', { name: \'Submit\' }) and click it.',async({page})=>{
        await page.goto('https://the-internet.herokuapp.com/login',{waitUntil:'domcontentloaded'});
        const userNameInput:Locator = page.getByRole('textbox',{name:'username'})
        const passwordInput:Locator = page.getByRole('textbox',{name:'password'});
        const submitButton:Locator = page.getByRole('button',{name:'Login'});
        await expect(submitButton).toHaveCount(1);
        await userNameInput.fill('tomsmith');
        await passwordInput.fill('SuperSecretPassword!');
        await submitButton.click();
        const logoutButton:Locator = page.getByRole('link', {name:'Logout'});
        await expect(logoutButton).toHaveCount(1);
    });
}); 