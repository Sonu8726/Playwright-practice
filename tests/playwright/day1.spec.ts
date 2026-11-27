import { expect, test, Locator } from '@playwright/test';

test.describe('Day 1 Practice Tests', () => {
    let linkLocator: Locator;
    test.beforeEach('Open the URL', async ({ page }) => {
        const url = 'https://the-internet.herokuapp.com';
        await page.goto(url, { waitUntil: 'domcontentloaded' });
    })

    test('001. Launch a browser, navigate to a target URL, and assert the page title matches expected text.', async ({ page }) => {
        const urlTitle = "The Internet";
        let currentPageTitle = await page.title();
        console.log('Current Page title', currentPageTitle);
        expect(currentPageTitle).toEqual(urlTitle);
    });

    test('002. Navigate to a page and assert the current URL using page.waitForURL() and expect(page).toHaveURL().', async ({ page }) => {
        linkLocator = page.getByRole('link', { name: 'Drag and Drop' });
        await linkLocator.click();
        await page.waitForURL('https://the-internet.herokuapp.com/drag_and_drop');
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/drag_and_drop');
    })

    test('003. Perform browser history navigation: navigate forward, backward, and reload the current page.', async ({ page }) => {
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

    test('004. Set a custom viewport size (e.g. 1280x720 and mobile 375x667) and take a full-page screenshot.', async ({ page }) => {
        linkLocator = page.getByRole('link', { name: 'Live updates' });
        await expect(linkLocator).toHaveCount(1);
        await page.screenshot({ path: './images/fullPageScreenShot.png', fullPage: true });
        await page.setViewportSize({ width: 1280, height: 720 });
        await page.screenshot({ path: './images/1280x720PageScreenShot.png' });
        await page.setViewportSize({ width: 375, height: 667 });
        await page.screenshot({ path: './images/375x667PageScreenShot.png' });
    });

    test('005. Locate an element using page.getByRole(\'button\', { name: \'Submit\' }) and click it.', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded' });
        const userNameInput: Locator = page.getByRole('textbox', { name: 'username' })
        const passwordInput: Locator = page.getByRole('textbox', { name: 'password' });
        const submitButton: Locator = page.getByRole('button', { name: 'Login' });
        await expect(submitButton).toHaveCount(1);
        await userNameInput.fill('tomsmith');
        await passwordInput.fill('SuperSecretPassword!');
        await submitButton.click();
        const logoutButton: Locator = page.getByRole('link', { name: 'Logout' });
        await expect(logoutButton).toHaveCount(1);
    });

    test('006. Locate an input field using page.getByLabel(), type text, and assert its value with toHaveValue().', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'load' });
        const userNameInput: Locator = page.getByLabel('username');
        const passwordInput: Locator = page.getByLabel('password');
        const submitButton: Locator = page.getByRole('button', { name: 'Login' });
        await expect(userNameInput).toHaveCount(1);
        await expect(passwordInput).toHaveCount(1);
        await expect(submitButton).toHaveCount(1);
    });

    test('007. Locate an element using page.getByPlaceholder() and enter credentials.', async ({ page }) => {
        const searchInput: Locator = page.getByPlaceholder('Type a name or a word from the description');
        await expect(searchInput).toHaveCount(1);
        await searchInput.fill('Drag and Drop');
        const availableCards :Locator = page.locator('li[title*="Drag and Drop"]');
        await expect(availableCards).toHaveCount(1);
    })

    test('008. Locate an element using page.getByText() with exact matching vs partial matching', async ({ page }) => {
        const heading: Locator = page.getByText('Welcome to the-internet');
        await expect(heading).toHaveCount(1);
        const heading2 :Locator = page.getByText('Available Examples');
        await expect(heading2).toHaveCount(1);
    });

    test('009. Locate images using page.getByAltText() and verify they are visible and loaded.', async ({ page }) => {
        const url ='https://playwright.dev/';
        await page.goto (url,{waitUntil:'load'});
        const imageAltTextLocator:Locator = page.getByAltText('Chromium, Firefox, WebKit');
        await imageAltTextLocator.scrollIntoViewIfNeeded();
        await expect(imageAltTextLocator).toHaveCount(1);
    });

    test('010. Locate elements using page.getByTestId() and configure custom testIdAttribute in playwright.config.ts.', async ({ page }) => {
        await page.goto('https://demo.playwright.dev/todomvc', { waitUntil: 'load' });
        const input:Locator = page.getByPlaceholder('What needs to be done?');
        await expect(input).toHaveCount(1);

        await input.fill('random job 1');
        await page.keyboard.press('Enter');

        const list:Locator = page.getByTestId('todo-title');
        await expect(list).toHaveCount(1);
    });
}); 