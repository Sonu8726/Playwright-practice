# 📅 5-Day & 10-Day Accelerated Study & Practice Plan

This plan guides you through solving all **100 Playwright questions** ([PLAYWRIGHT_PRACTICE_QUESTIONS.md](file:///d:/playwright-practice/PLAYWRIGHT_PRACTICE_QUESTIONS.md)) and **50 TypeScript questions** ([TYPESCRIPT_PRACTICE_QUESTIONS.md](file:///d:/playwright-practice/TYPESCRIPT_PRACTICE_QUESTIONS.md)).

Choose either the **Aggressive 5-Day Track** (fast-track bootcamp style) or the **Comprehensive 10-Day Track** (balanced mastery).

---

## Tracking Legend
- `[Open]` ⚪ Not started
- `[Doing]` 🟡 In progress
- `[Done]` 🟢 Completed

---

## ⚡ Option A: 5-Day Fast-Track Plan (Intensive)

> **Daily Target:** 20 Playwright Questions + 10 TypeScript Questions per day.  
> **Estimated Daily Commitment:** 4–6 hours.

| Day | Status | Playwright Focus (20 Qs) | TypeScript Focus (10 Qs) | Target Outcome |
| :--- | :---: | :--- | :--- | :--- |
| **Day 1** | `[Open]` | **Qs 1 – 20:** Core navigation, locators (`getBy*`), fill/press, forms, radio/checkbox, dropdowns. | **Qs 1 – 10:** Types, primitives, `any`/`unknown`/`never`, enums, tuples, interface merging. | Rock-solid foundation in browser locators and basic TypeScript typing. |
| **Day 2** | `[Open]` | **Qs 21 – 40:** Gestures, drag-and-drop, sliders, file uploads, dialogs/alerts, tabs, iframes. | **Qs 11 – 20:** Function overloads, type guards (`is`), assertion signatures, discriminated unions. | Handling complex web UI interactions and reliable type narrowing logic. |
| **Day 3** | `[Open]` | **Qs 41 – 60:** Auto-waiting, soft assertions, `expect.poll()`, network interception, API mocking. | **Qs 21 – 30:** Generics, constraints, `keyof`, generic classes (Stack/Queue), Either/Result pattern. | Asynchronous UI synchronization, API mocking, and reusable generic abstractions. |
| **Day 4** | `[Open]` | **Qs 61 – 80:** Direct API requests, downloads, auth storage states (`auth.json`), multi-user context. | **Qs 31 – 40:** Utility types (`Partial`, `Pick`, `Omit`, `Record`), custom `DeepReadonly`, `DeepPartial`. | Advanced auth/session management and utility type manipulation. |
| **Day 5** | `[Open]` | **Qs 81 – 100:** Visual regression, device emulation, POM, custom fixtures, reporters, GitHub Actions CI. | **Qs 41 – 50:** Conditional types, `infer`, template literals, typed event emitter, async pool. | Production-grade automation framework architecture and advanced TS types. |

---

## 🎯 Option B: 10-Day Structured Mastery Plan (Recommended)

> **Daily Target:** 10 Playwright Questions + 5 TypeScript Questions per day.  
> **Estimated Daily Commitment:** 2–3 hours.

| Day | Status | Playwright Practice (10 Qs) | TypeScript Practice (5 Qs) | Focus Milestone |
| :---: | :---: | :--- | :--- | :--- |
| **Day 1** | `[Doing]` | **Playwright Qs 001 – 010:** Page navigation, titles, URLs, viewport screenshots, and primary `getBy*` locators. *(Qs 001–005 Done 🟢)* | **TypeScript Qs 001 – 005:** Primitives, `any` vs `unknown` vs `never`, exhaustive checking, enums, tuples. | Locators & Type Basics |
| **Day 2** | `[Open]` | **Playwright Qs 011 – 020:** Locator filters (`hasText`, `has`), fill vs pressSequentially, clicks, checkboxes, dropdowns. | **TypeScript Qs 006 – 010:** Named tuples, `type` vs `interface`, `readonly`, index signatures, `void` vs `undefined`. | Form Inputs & Interfaces |
| **Day 3** | `[Open]` | **Playwright Qs 021 – 030:** Hover menus, drag-and-drop, sliders, file uploads (input & fileChooser), keyboard shortcuts. | **TypeScript Qs 011 – 015:** Optional/rest params, function overloading, custom type guards (`is`), discriminated unions. | Gestures & Type Narrowing |
| **Day 4** | `[Open]` | **Playwright Qs 031 – 040:** Alerts, confirms, prompts, multiple tabs/pages, single/nested iframes, modals. | **TypeScript Qs 016 – 020:** Narrowing (`typeof`, `instanceof`, `in`), debounce/throttle types, explicit `this`, memoize. | Popups, Frames & Functions |
| **Day 5** | `[Open]` | **Playwright Qs 041 – 050:** Auto-waiting, custom timeouts, soft assertions, element states, text & count assertions. | **TypeScript Qs 021 – 025:** Generics intro, generic Stack & Queue, generic constraints, type-safe `getProperty`. | Assertions & Generics |
| **Day 6** | `[Open]` | **Playwright Qs 051 – 060:** `expect.poll()`, `toPass()`, load states, network interception (`route.abort()`, `route.fulfill()`). | **TypeScript Qs 026 – 030:** `setProperty`, generic factory, Result/Either type, LinkedList, deep clone. | Network Mocking & Patterns |
| **Day 7** | `[Open]` | **Playwright Qs 061 – 070:** Headers modification, HAR recording/replay, direct API testing (`APIRequestContext`), downloads. | **TypeScript Qs 031 – 035:** Built-in utilities (`Partial`, `Required`, `Pick`, `Omit`, `Record`, `Exclude`, `Extract`). | API Testing & Utility Types |
| **Day 8** | `[Open]` | **Playwright Qs 071 – 080:** Storage state (`auth.json`), auth project dependencies, cookies, storage, multi-user context. | **TypeScript Qs 036 – 040:** `Parameters`, `ReturnType`, custom `DeepReadonly`, `DeepPartial`, `RequireAtLeastOne`. | Auth State & Advanced Utils |
| **Day 9** | `[Open]` | **Playwright Qs 081 – 090:** Device emulation, geolocation, dark mode, visual regression (`toHaveScreenshot`), masking. | **TypeScript Qs 041 – 045:** Conditional types, `infer` unpacking, template literal types, typed Event Emitter. | Visual Tests & Type Gymnastics |
| **Day 10** | `[Open]` | **Playwright Qs 091 – 100:** Page Object Model, custom fixtures, tags, reporters, trace viewer, and GitHub Actions CI. | **TypeScript Qs 046 – 050:** Async retry, promise concurrency pool, abstract repository, decorators, typed API client. | Framework, CI/CD & Async TS |

---

## 🛠️ Recommended Daily Practice Workflow

1. **Setup:**
   - Create tests under `tests/playwright/dayX.spec.ts` for Playwright questions.
   - Create code/tests under `tests/typescript/dayX.ts` (or run with `npx ts-node` / `npx vitest`) for TypeScript questions.
2. **Execute:**
   - Run tests: `npx playwright test tests/playwright/dayX.spec.ts --headed`
   - Test TypeScript files: `npx tsx tests/typescript/dayX.ts` or `tsc --noEmit`
3. **Update Status:**
   - In [PLAYWRIGHT_PRACTICE_QUESTIONS.md](file:///d:/playwright-practice/PLAYWRIGHT_PRACTICE_QUESTIONS.md) and [TYPESCRIPT_PRACTICE_QUESTIONS.md](file:///d:/playwright-practice/TYPESCRIPT_PRACTICE_QUESTIONS.md), mark tasks:
     - `[Open]` ⚪ -> `[Doing]` 🟡 while solving.
     - `[Doing]` 🟡 -> `[Done]` 🟢 and check the box `[x]` upon verification.
