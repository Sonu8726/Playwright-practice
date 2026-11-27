# 🎭 100 Playwright Practice Questions (TO-DO Tracker)

Track your progress by updating status: `[Open]` ⚪ | `[Doing]` 🟡 | `[Done]` 🟢 (and check the box `[x]`).

---

## Progress Summary
- **Total Questions:** 140
- **Completed:** 15 / 140 (11%)

## ENV URL
URL 1: http://localhost:5173 (Local React + Express Practice Lab)
URL 2: the-internet.herokuapp.com (best for inputs, alerts, uploads, tables)
URL 3: demo.playwright.dev/todomvc (best for lists, filters, key presses)
---

## 1. Core Basics & Navigation (Questions 1 – 15)

- [x] `[Done]` **001.** Launch a browser, navigate to a target URL, and assert the page title matches expected text.
- [x] `[Done]` **002.** Navigate to a page and assert the current URL using `page.waitForURL()` and `expect(page).toHaveURL()`.
- [x] `[Done]` **003.** Perform browser history navigation: navigate forward, backward, and reload the current page.
- [x] `[Done]` **004.** Set a custom viewport size (e.g. 1280x720 and mobile 375x667) and take a full-page screenshot.
- [x] `[Done]` **005.** Locate an element using `page.getByRole('button', { name: 'Submit' })` and click it.
- [x] `[Done]` **006.** Locate an input field using `page.getByLabel()`, type text, and assert its value with `toHaveValue()`.
- [x] `[Done]` **007.** Locate an element using `page.getByPlaceholder()` and enter credentials.
- [x] `[Done]` **008.** Locate an element using `page.getByText()` with exact matching vs partial matching.
- [x] `[Done]` **009.** Locate images using `page.getByAltText()` and verify they are visible and loaded.
- [x] `[Done]` **010.** Locate elements using `page.getByTestId()` and configure custom testIdAttribute in `playwright.config.ts`.
- [x] `[Done]` **011.** Chain locators using `.filter({ hasText: '...' })` to select a specific row in a table or list item.
- [x] `[Done]` **012.** Use `.filter({ has: page.getByRole(...) })` to isolate a card containing a specific icon or action button.
- [x] `[Done]` **013.** Differentiate `locator.fill()` (replaces value instantly) vs `locator.pressSequentially()` (simulates keystroke delays).
- [x] `[Done]` **014.** Clear an input field using `locator.clear()` and verify the field is empty.
- [x] `[Done]` **015.** Perform a mouse double-click, right-click (context menu), and middle-click on targeted elements.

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

## 9. Advanced Playwright Browser & Protocol Scenarios (Questions 101 – 110)

- [ ] `[Open]` **101.** Locate and interact with elements inside an open Shadow DOM (`attachShadow({ mode: 'open' })`) using Playwright's shadow-piercing locators.
- [ ] `[Open]` **102.** Intercept, mock, and assert real-time WebSocket frames using `page.routeWebSocket()`.
- [ ] `[Open]` **103.** Mock browser time and timers using `page.clock.install()` and `page.clock.fastForward()` to test countdowns, debounced inputs, and session expiry instantly.
- [ ] `[Open]` **104.** Simulate offline mode with `context.setOffline(true)` and verify offline fallback UI and automatic recovery when back online.
- [ ] `[Open]` **105.** Perform automated accessibility (a11y) audits using `@axe-core/playwright`, keyboard-only `Tab` navigation, and focus-trap verification.
- [ ] `[Open]` **106.** Interact with `<canvas>` elements (coordinate-based drawing/clicking) and `<svg>` charts/tooltips.
- [ ] `[Open]` **107.** Scroll and assert items inside a virtualized list (10,000+ rows where only visible DOM nodes are rendered).
- [ ] `[Open]` **108.** Emulate print media (`page.emulateMedia({ media: 'print' })`) and generate/verify PDF output using `page.pdf()`.
- [ ] `[Open]` **109.** Grant `clipboard-read`, `clipboard-write`, and `notifications` permissions via `context.grantPermissions()` and test Web Notifications / Clipboard APIs.
- [ ] `[Open]` **110.** Test HTTP Basic Authentication (`httpCredentials`) and self-signed HTTPS (`ignoreHTTPSErrors: true`) in `browser.newContext()`.

---

## 10. ISTQB CTFL v4.0.1 Test Techniques in Playwright (Questions 111 – 120)

- [ ] `[Open]` **111.** **Equivalence Partitioning (EP):** Design parameterized Playwright tests covering valid and invalid partitions (in isolation to avoid defect masking) and measure Each Choice coverage.
- [ ] `[Open]` **112.** **Boundary Value Analysis (2-value & 3-value BVA):** Test form/API numeric boundaries (`min-1`, `min`, `min+1`, `max-1`, `max`, `max+1`) to catch off-by-one defects.
- [ ] `[Open]` **113.** **Decision Table Testing:** Automate complex business rules (e.g., discount/eligibility matrix) from a minimized decision table covering every feasible column.
- [ ] `[Open]` **114.** **State Transition Testing (0-switch & All Transitions):** Test a multi-step workflow (e.g., Draft → Submitted → Approved → Rejected) including invalid transition attempts.
- [ ] `[Open]` **115.** **White-Box Coverage:** Measure Statement and Branch Coverage of the React/Express SUT during Playwright E2E runs using V8/Istanbul coverage.
- [ ] `[Open]` **116.** **Error Guessing & Fault Attacks:** Write negative Playwright tests for SQL/XSS injection strings, empty payloads, null bytes, and boundary-breaking inputs.
- [ ] `[Open]` **117.** **ATDD & BDD (Given/When/Then):** Translate acceptance criteria into executable Playwright tests using scenario-oriented Given/When/Then structure.
- [ ] `[Open]` **118.** **Confirmation vs Regression Testing:** Tag defect-reproduction tests (`@confirmation`) separately from `@regression` suites and verify fix + zero side effects.
- [ ] `[Open]` **119.** **Shift-Left & Test-First:** Write failing Playwright acceptance tests from user-story acceptance criteria before implementing the UI/API feature.
- [ ] `[Open]` **120.** **Defect Reporting & Traceability:** Auto-attach trace (`trace.zip`), screenshot, console/network logs, and requirement IDs to failed test reports.

---

## 11. ISTQB CTAL-TAE v2.0 & CT-TAS v1.0 Architecture & Strategy (Questions 121 – 130)

- [ ] `[Open]` **121.** **Tri-Layer TAF Architecture:** Separate `Test Scripts` → `Business Logic (Flow Model)` → `Core Libraries` (no direct core calls from test scripts).
- [ ] `[Open]` **122.** **Design Patterns (Facade, Singleton, Flow Model):** Implement a double-facade Flow Model over Page Objects for reusable multi-page user journeys.
- [ ] `[Open]` **123.** **Contract Testing (Consumer/Provider-Driven):** Validate API request/response contracts and JSON schemas between frontend and backend services.
- [ ] `[Open]` **124.** **Testability (Observability & Controllability):** Add `data-qa` attributes, `/api/health`, `/api/db/reset`, and correlation/trace IDs to logs for root-cause analysis.
- [ ] `[Open]` **125.** **Data-Driven (DDT) vs Keyword-Driven (KDT):** Build a keyword-driven action runner on top of JSON/CSV test data tables.
- [ ] `[Open]` **126.** **Shift-Left with Test Doubles vs Shift-Right:** Use mocks/stubs in PR pipelines and repurpose smoke tests for production canary/SLA monitoring.
- [ ] `[Open]` **127.** **Test Pyramid & Distribution Optimization:** Balance unit/component, API/contract, and UI E2E tests to avoid the "Ice Cream Cone" or "Umbrella" anti-patterns.
- [ ] `[Open]` **128.** **Flaky Test Isolation & Test Histogram:** Detect intermittent/race-condition tests, quarantine them from the main CI gate, and track pass-fail trends.
- [ ] `[Open]` **129.** **Static Analysis & Security in TAF:** Run ESLint/TypeScript strict checks on testware and enforce zero plaintext credentials (use `.env` / CI secrets).
- [ ] `[Open]` **130.** **CI/CD Quality Gates & ROI:** Configure `webServer` + parallel sharded workers in GitHub Actions and measure execution time vs manual effort ROI.

---

## 12. DSA, Dynamic Programming & Algorithmic Testing (Questions 131 – 140)

- [ ] `[Open]` **131.** **BFS / DFS DOM & Route Crawler:** Implement a Breadth-First Search crawler in Playwright to visit all internal links, detect 404s, and check console errors.
- [ ] `[Open]` **132.** **Topological Sort (Test Dependency Resolution):** Order dependent test suites/setup steps using Kahn's algorithm or DFS topological sort.
- [ ] `[Open]` **133.** **Dynamic Programming (0/1 Knapsack Test Prioritization):** Given test execution times and risk/coverage weights, select the optimal subset of tests within a CI time budget.
- [ ] `[Open]` **134.** **Dynamic Programming (Edit Distance / LCS):** Compare expected vs actual large text/DOM snapshots using Levenshtein distance or Longest Common Subsequence.
- [ ] `[Open]` **135.** **Sliding Window & Two Pointers:** Validate rate-limiting APIs (e.g., max N requests per T seconds) and streaming/paginated log windows.
- [ ] `[Open]` **136.** **Binary Search in UI/Virtualized Tables:** Locate a target record in a sorted, paginated, or virtualized table in $O(\log N)$ page jumps.
- [ ] `[Open]` **137.** **Hashing & Deduplication:** Detect duplicate records, idempotency-key collisions, and cluster identical failure stack traces using hash maps.
- [ ] `[Open]` **138.** **Graph Cycle Detection:** Validate that navigation menus, state machines, or workflow transitions do not contain unintended infinite redirect loops.
- [ ] `[Open]` **139.** **Trie / Prefix Tree Validation:** Test autocomplete/searchable dropdowns against large dictionaries and verify prefix-matching performance.
- [ ] `[Open]` **140.** **Memoization & Caching in Test Fixtures:** Cache expensive auth tokens and seeded DB snapshots across workers using memoized fixture factories.

---
*Generated for structured Playwright automation mastery.*
