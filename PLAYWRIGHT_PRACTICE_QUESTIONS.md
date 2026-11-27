# 🎭 100 Playwright Practice Questions (TO-DO Tracker)

Track your progress by updating status: `[Open]` ⚪ | `[Doing]` 🟡 | `[Done]` 🟢 (and check the box `[x]`).

---

## Progress Summary
- **Total Questions:** 100
- **Completed:** 5 / 100 (5%)

## ENV URL
URL 1: the-internet.herokuapp.com (best for inputs, alerts, uploads, tables)
URL 2: demo.playwright.dev/todomvc (best for lists, filters, key presses)
---

## 1. Core Basics & Navigation (Questions 1 – 15)

- [x] `[Done]` **001.** Launch a browser, navigate to a target URL, and assert the page title matches expected text.
- [x] `[Done]` **002.** Navigate to a page and assert the current URL using `page.waitForURL()` and `expect(page).toHaveURL()`.
- [x] `[Done]` **003.** Perform browser history navigation: navigate forward, backward, and reload the current page.
- [x] `[Done]` **004.** Set a custom viewport size (e.g. 1280x720 and mobile 375x667) and take a full-page screenshot.
- [x] `[Done]` **005.** Locate an element using `page.getByRole('button', { name: 'Submit' })` and click it.
- [ ] `[Open]` **006.** Locate an input field using `page.getByLabel()`, type text, and assert its value with `toHaveValue()`.
- [ ] `[Open]` **007.** Locate an element using `page.getByPlaceholder()` and enter credentials.
- [ ] `[Open]` **008.** Locate an element using `page.getByText()` with exact matching vs partial matching.
- [ ] `[Open]` **009.** Locate images using `page.getByAltText()` and verify they are visible and loaded.
- [ ] `[Open]` **010.** Locate elements using `page.getByTestId()` and configure custom testIdAttribute in `playwright.config.ts`.
- [ ] `[Open]` **011.** Chain locators using `.filter({ hasText: '...' })` to select a specific row in a table or list item.
- [ ] `[Open]` **012.** Use `.filter({ has: page.getByRole(...) })` to isolate a card containing a specific icon or action button.
- [ ] `[Open]` **013.** Differentiate `locator.fill()` (replaces value instantly) vs `locator.pressSequentially()` (simulates keystroke delays).
- [ ] `[Open]` **014.** Clear an input field using `locator.clear()` and verify the field is empty.
- [ ] `[Open]` **015.** Perform a mouse double-click, right-click (context menu), and middle-click on targeted elements.

---

## 2. Form Inputs, Selections & Gestures (Questions 16 – 30)

- [ ] `[Open]` **016.** Check and uncheck checkboxes, asserting state with `toBeChecked()`.
- [ ] `[Open]` **017.** Select a single radio button from a group and assert all other radio buttons are unchecked.
- [ ] `[Open]` **018.** Select an option in a standard `<select>` dropdown by value, label, and index.
- [ ] `[Open]` **019.** Select multiple options in a multi-select dropdown and assert selected options array.
- [ ] `[Open]` **020.** Interact with a custom React/Vue/Angular search-and-select searchable dropdown (type, wait, click dropdown list item).
- [ ] `[Open]` **021.** Hover over a navigation menu item to reveal a sub-menu and click a nested link.
- [ ] `[Open]` **022.** Drag and drop an element onto a target dropzone using `locator.dragTo()`.
- [ ] `[Open]` **023.** Perform manual drag-and-drop using `mouse.move()`, `mouse.down()`, and `mouse.up()` for canvas/sliders.
- [ ] `[Open]` **024.** Interact with HTML5 range slider (`<input type="range">`) using keyboard arrows (`ArrowRight`, `ArrowLeft`).
- [ ] `[Open]` **025.** Upload a single file using `locator.setInputFiles()` on `<input type="file">`.
- [ ] `[Open]` **026.** Upload multiple files simultaneously and assert file names are rendered in the UI.
- [ ] `[Open]` **027.** Upload a file without an `<input>` element by catching the file chooser event (`page.waitForEvent('filechooser')`).
- [ ] `[Open]` **028.** Focus an element, press hotkey shortcuts (e.g. `Control+A`, `Backspace`, `Enter`, `Escape`), and verify outcome.
- [ ] `[Open]` **029.** Copy text from one input field to clipboard and paste it into another input using keyboard events.
- [ ] `[Open]` **030.** Handle date pickers: typing date string directly vs picking dates through calendar date widgets.

---

## 3. Alerts, Popups, Windows & Iframes (Questions 31 – 42)

- [ ] `[Open]` **031.** Handle standard JavaScript `alert()` dialog and assert its message using `page.on('dialog')`.
- [ ] `[Open]` **032.** Handle JavaScript `confirm()` dialog by accepting it; write a companion test that dismisses it.
- [ ] `[Open]` **033.** Handle JavaScript `prompt()` dialog by passing input text before accepting.
- [ ] `[Open]` **034.** Handle a popup browser window opened via `target="_blank"` using `page.waitForEvent('popup')`.
- [ ] `[Open]` **035.** Manage multiple tabs across a `BrowserContext` and switch focus between tabs to perform assertions.
- [ ] `[Open]` **036.** Interact with elements inside a single `<iframe>` using `page.frameLocator()`.
- [ ] `[Open]` **037.** Interact with elements inside nested iframes (iframe within an iframe).
- [ ] `[Open]` **038.** Wait for an iframe to navigate to a new URL and assert internal content.
- [ ] `[Open]` **039.** Handle modal overlays / dialogs (`<dialog>` tag or div modals) and verify backdrop prevents background clicks.
- [ ] `[Open]` **040.** Close dynamic dismissible marketing/newsletter modals if they appear on page load.
- [ ] `[Open]` **041.** Handle new browser window creation via `context.waitForEvent('page')`.
- [ ] `[Open]` **042.** Access window object / execute JavaScript in context of an iframe using `frame.evaluate()`.

---

## 4. Waits, Assertions & Synchronization (Questions 43 – 55)

- [ ] `[Open]` **043.** Demonstrate auto-waiting: click a button that appears only after a 3-second `setTimeout` without manual sleep.
- [ ] `[Open]` **044.** Use custom assertion timeouts `expect(locator).toBeVisible({ timeout: 10000 })`.
- [ ] `[Open]` **045.** Use soft assertions `expect.soft()` so test execution continues even if an intermediate check fails.
- [ ] `[Open]` **046.** Wait for element state explicitly with `locator.waitFor({ state: 'attached' | 'detached' | 'visible' | 'hidden' })`.
- [ ] `[Open]` **047.** Assert element attributes, CSS classes, and inline styles with `toHaveAttribute()`, `toHaveClass()`, `toHaveCSS()`.
- [ ] `[Open]` **048.** Assert text content with exact match (`toHaveText()`) and substring/regex match (`toContainText()`).
- [ ] `[Open]` **049.** Assert element count in a list with `toHaveCount()` and verify values using `locator.allInnerTexts()`.
- [ ] `[Open]` **050.** Assert an element is disabled (`toBeDisabled()`), enabled (`toBeEnabled()`), and editable (`toBeEditable()`).
- [ ] `[Open]` **051.** Implement `expect.poll()` to periodically call a custom getter until condition matches.
- [ ] `[Open]` **052.** Implement `expect(async () => { ... }).toPass()` for complex multi-step retryable assertions.
- [ ] `[Open]` **053.** Wait for network idle state using `page.waitForLoadState('networkidle')` and understand its caveats.
- [ ] `[Open]` **054.** Wait for specific network response using `page.waitForResponse(urlOrPredicate)`.
- [ ] `[Open]` **055.** Detect console errors on the page using `page.on('console')` and fail test if uncaught exceptions occur.

---

## 5. Network Interception, Mocking & APIs (Questions 56 – 70)

- [ ] `[Open]` **056.** Intercept an HTTP request with `page.route()` and abort it (e.g. block third-party analytics/ads).
- [ ] `[Open]` **057.** Abort image requests (`**/*.{png,jpg,jpeg,svg}`) to speed up automated test runs.
- [ ] `[Open]` **058.** Mock an API response with custom JSON payload using `route.fulfill({ status: 200, json: mockData })`.
- [ ] `[Open]` **059.** Mock an API error status (e.g. HTTP 500, 404, 403) and assert the UI displays error banners properly.
- [ ] `[Open]` **060.** Modify API response on the fly: fetch the real response with `route.fetch()`, modify JSON, and return.
- [ ] `[Open]` **061.** Intercept outgoing request headers to inject an authorization Bearer token.
- [ ] `[Open]` **062.** Record HAR network archive using Playwright CLI or browser context options.
- [ ] `[Open]` **063.** Replay network requests from an existing HAR file using `page.routeFromHAR()`.
- [ ] `[Open]` **064.** Trigger direct API calls using Playwright's `request` fixture (`APIRequestContext`) to test REST GET endpoints.
- [ ] `[Open]` **065.** Test a REST POST endpoint with `request.post()` sending JSON payload and validating status & schema.
- [ ] `[Open]` **066.** Test REST PUT, PATCH, and DELETE endpoints using `APIRequestContext`.
- [ ] `[Open]` **067.** Combine API request with UI testing: create a test entity via API fixture before opening UI.
- [ ] `[Open]` **068.** Test file downloads: capture download event using `page.waitForEvent('download')` and save file locally.
- [ ] `[Open]` **069.** Read and assert downloaded CSV / Excel / PDF file contents using Node.js fs.
- [ ] `[Open]` **070.** Simulate slow network conditions (Network Throttling: Slow 3G / Fast 3G) using CDP session or route delay.

---

## 6. Authentication, State & Storage (Questions 71 – 80)

- [ ] `[Open]` **071.** Save browser authentication state to a file using `context.storageState({ path: 'auth.json' })`.
- [ ] `[Open]` **072.** Reuse saved `storageState` in `playwright.config.ts` to skip UI login across 20+ test specs.
- [ ] `[Open]` **073.** Implement Playwright Setup Project (Auth Dependency) in `playwright.config.ts` that runs before test suites.
- [ ] `[Open]` **074.** Manage multi-role authentication in one suite: define 'admin.json' and 'user.json' storage states.
- [ ] `[Open]` **075.** Read, add, and clear cookies programmatically using `context.cookies()` and `context.addCookies()`.
- [ ] `[Open]` **076.** Read, write, and clear `localStorage` items using `page.evaluate()`.
- [ ] `[Open]` **077.** Read, write, and clear `sessionStorage` items using `page.evaluate()`.
- [ ] `[Open]` **078.** Test session expiration: clear auth token from storage/cookie and verify redirect to login.
- [ ] `[Open]` **079.** Bypass login UI by requesting JWT token via `request.post('/api/login')` and setting cookie directly.
- [ ] `[Open]` **080.** Test multi-user concurrent interactions (e.g. User A chats, User B receives) using two separate BrowserContexts.

---

## 7. Advanced Scenarios & Visual Testing (Questions 81 – 90)

- [ ] `[Open]` **081.** Emulate mobile devices using predefined Playwright devices (e.g., `devices['iPhone 13']`, `Pixel 7`).
- [ ] `[Open]` **082.** Emulate Geolocation and grant location permissions via `context.grantPermissions(['geolocation'])`.
- [ ] `[Open]` **083.** Emulate Dark Mode and Light Mode using `page.emulateMedia({ colorScheme: 'dark' })`.
- [ ] `[Open]` **084.** Emulate custom timezone (`timezoneId: 'Asia/Kolkata'`) and locale (`locale: 'fr-FR'`).
- [ ] `[Open]` **085.** Visual regression testing: perform full-page visual comparison using `expect(page).toHaveScreenshot()`.
- [ ] `[Open]` **086.** Component visual regression: capture and compare a single locator screenshot using `expect(locator).toHaveScreenshot()`.
- [ ] `[Open]` **087.** Mask dynamic elements (timestamps, random user avatars) in visual screenshot comparisons with `mask: [...]`.
- [ ] `[Open]` **088.** Configure screenshot comparison tolerances: `maxDiffPixelRatio`, `threshold`, and update baseline via `--update-snapshots`.
- [ ] `[Open]` **089.** Handle infinite scroll or lazy loaded lists: scroll dynamically until item N is rendered.
- [ ] `[Open]` **090.** Run JavaScript inside browser DOM using `page.evaluate()` and pass arguments to DOM functions.

---

## 8. Framework Architecture, POM, CI/CD & Reporting (Questions 91 – 100)

- [ ] `[Open]` **091.** Implement Page Object Model (POM) pattern for a Login Page with clean encapsulation of locators & actions.
- [ ] `[Open]` **092.** Implement POM for a Dashboard / Checkout flow inheriting from a Common/Base Page Object.
- [ ] `[Open]` **093.** Create custom reusable Playwright Fixtures using `test.extend<{ customPage: CustomPage }>()`.
- [ ] `[Open]` **094.** Parameterize tests: run one test case across multiple datasets (data-driven testing with JSON/CSV).
- [ ] `[Open]` **095.** Configure multi-browser cross-browser testing (Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari).
- [ ] `[Open]` **096.** Configure test tags (`@smoke`, `@regression`, `@sanity`) and execute filtered suites via `npx playwright test --grep @smoke`.
- [ ] `[Open]` **097.** Configure Playwright HTML Reporter, List Reporter, and Allure / JUnit reporters in `playwright.config.ts`.
- [ ] `[Open]` **098.** Configure retries, parallel execution workers, and trace recording (`trace: 'on-first-retry'` or `'retain-on-failure'`).
- [ ] `[Open]` **099.** Open and inspect a recorded Playwright trace file using `npx playwright show-trace trace.zip`.
- [ ] `[Open]` **100.** Create a GitHub Actions workflow (`.github/workflows/playwright.yml`) to run tests on push and upload HTML test reports.

---
*Generated for structured Playwright automation mastery.*
