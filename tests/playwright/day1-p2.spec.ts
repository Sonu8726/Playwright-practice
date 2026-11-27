import { expect, test, Locator } from '@playwright/test';
import { startPracticeServers, stopPracticeServers } from '../helpers/serverLifecycle';

test.describe('Day 1 Practice Tests', () => {

    test.beforeAll('Starting the Local server', async () => {
        await startPracticeServers();
    });

    test('011. Chain locators using .filter({ hasText: "..." }) to select a specific row in a table or list item.', async ({ page }) => {
        await page.goto('http://localhost:5173/core-basics');
        const tableSection = page.locator('[data-testid="card-chained-locators-filters"]');
        const table = tableSection.getByRole('table');
        const tableRows = table.getByRole('row');
        const tableColumn = tableRows.filter({ hasText: 'Bob' });
        await expect(tableColumn).toHaveCount(1);
    });

    test('012. Use .filter({ has: page.getByRole(...) }) to isolate a card containing a specific icon or action button.', async ({ page }) => {
        await page.goto('http://localhost:5173/core-basics');
        const tableSection = page.locator('[data-testid="card-chained-locators-filters"]');
        const table = tableSection.getByRole('table');
        const tableRows = table.getByRole('row');
        const tableColumn = tableRows.filter({has:page.locator('td',{hasText:'Bob'})});
        await expect(tableColumn).toHaveCount(1);
    });

    test('013. Differentiate locator.fill() (replaces value instantly) vs locator.pressSequentially() (simulates keystroke delays).', async ({ page }) => {
        await page.goto('http://localhost:5173/core-basics');
        const emptyInput = page.locator('[aria-label="Typing Demo"]');
        const preFilledInput = page.locator('[aria-label="Clearable Input"]');
        await expect(emptyInput).toHaveCount(1);
        await expect(preFilledInput).toHaveCount(1);
        await emptyInput.scrollIntoViewIfNeeded();
        await emptyInput.fill('Management');
        await preFilledInput.press('End');
        await preFilledInput.pressSequentially('+Manage');
    });

    test('014. Clear an input field using locator.clear() and verify the field is empty.', async ({ page }) => {
        await page.goto('http://localhost:5173/core-basics');
        const emptyInput = page.locator('[aria-label="Typing Demo"]');
        const preFilledInput = page.locator('[aria-label="Clearable Input"]');
        await expect(emptyInput).toHaveCount(1);
        await expect(preFilledInput).toHaveCount(1);
        await emptyInput.scrollIntoViewIfNeeded();
        await preFilledInput.clear();
        await preFilledInput.pressSequentially('Cleared and the typed +Manage');
    });

    test('015. Perform a mouse double-click, right-click (context menu), and middle-click on targeted elements.', async ({ page }) => {
        await page.goto('http://localhost:5173/core-basics');
        const mouseButton = page.getByRole('button', { name: 'Mouse Target' })
        await mouseButton.scrollIntoViewIfNeeded();
        await mouseButton.click();
        let currentLog = await page.getByTestId('mouse-log').textContent();
        console.log(currentLog);
        expect('Last action: None').toEqual(currentLog);
        await mouseButton.dblclick();
        currentLog = await page.getByTestId('mouse-log').textContent();
        console.log(currentLog);
        expect('Last action: double-click').toEqual(currentLog);
        await mouseButton.click({button:'right'});
        currentLog = await page.getByTestId('mouse-log').textContent();
        console.log(currentLog);
        expect('Last action: right-click').toEqual(currentLog);
    });

    test.afterAll('Stopping the Local server', async () => {
        await stopPracticeServers();
    });
}); 
