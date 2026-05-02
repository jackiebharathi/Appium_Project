# Jetsnack Appium Test Suite

Automated mobile UI test suite for the **Jetsnack** Android app, built with WebdriverIO v9, Mocha, and Appium v3 on a real Android device.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| WebdriverIO | ^9.0.0 | Test runner & WebDriver client |
| Mocha | via `@wdio/mocha-framework` | Test framework (BDD) |
| Appium | 3.3.1 | Mobile automation server |
| UiAutomator2 | latest | Android driver |
| Node.js | 18+ | Runtime |

---

## Project Structure

```
Appium_project/
├── config/
│   ├── wdio.config.js          # Base config (device, timeouts, retries)
│   ├── wdio.high.config.js     # High-priority suite
│   ├── wdio.medium.config.js   # Medium-priority suite
│   └── wdio.low.config.js      # Low-priority suite
├── pages/                      # Page Object Model
│   ├── BasePage.js             # Shared helper methods
│   ├── NavBar.js               # Bottom navigation bar
│   ├── HomePage.js             # Home screen
│   ├── SearchPage.js           # Search screen
│   ├── CartPage.js             # Cart screen
│   ├── ItemDetailPage.js       # Product detail screen
│   ├── FilterPanel.js          # Filter panel overlay
│   └── ProfilePage.js          # Profile screen
├── tests/
│   ├── high-priority/
│   │   ├── appLaunch.test.js
│   │   ├── homeScreen.test.js
│   │   ├── search.test.js
│   │   ├── itemDetail.test.js
│   │   ├── cart.test.js
│   │   └── navigation.test.js
│   ├── medium-priority/
│   │   ├── filters.test.js
│   │   ├── searchCategories.test.js
│   │   └── itemInteractions.test.js
│   └── low-priority/
│       ├── profile.test.js
│       └── uiElements.test.js
├── utils/
│   ├── gestures.js             # Touch & swipe actions
│   └── testData.js             # Centralized test data
└── package.json
```

---

## Setup

### Prerequisites

- Node.js 18+
- Appium 3.x installed globally (`npm install -g appium`)
- UiAutomator2 driver (`appium driver install uiautomator2`)
- Android device connected via USB with USB debugging enabled
- APK placed at `C:\appium-project\apps\app-debug.apk`

### Install dependencies

```bash
npm install
```

### Start Appium server

```bash
appium --port 4723
```

### Run tests

```bash
npm run test:high      # High-priority tests
npm run test:medium    # Medium-priority tests
npm run test:low       # Low-priority tests
npm test               # All tests
```

---

## Device Configuration

| Setting | Value |
|---------|-------|
| Device ID | P2229F002298 |
| Platform | Android 15.0 |
| App Package | `com.example.jetsnack` |
| App Activity | `com.example.jetsnack.ui.MainActivity` |
| Reset | `noReset: true` (state persists between sessions) |
| Automation | UiAutomator2 |

> **Note:** `noReset: true` means the app keeps its state between test runs. The cart comes pre-loaded with 3 items by default after install.

---

## Test Cases

### High Priority

| TC ID | File | Description |
|-------|------|-------------|
| TC_001 | appLaunch | App launches and home screen loads |
| TC_002 | homeScreen | All 5 content sections are visible on scroll |
| TC_003 | search | Searching "chip" returns 2 items |
| TC_004 | search | Invalid search shows all items — **BUG_002** |
| TC_005 | itemDetail | Item detail screen loads with all key elements |
| TC_006 | cart | ADD TO CART button has no effect — **BUG_001** |
| TC_007 | cart | Cart screen loads and shows order header |
| TC_008 | navigation | Bottom nav tabs (Home / Search / Cart / Profile) all navigate correctly |
| TC_027 | homeScreen | Filter tabs highlight but don't filter items — **BUG_006** |

### Medium Priority

| TC ID | File | Description |
|-------|------|-------------|
| TC_009 | searchCategories | Categories and Lifestyles sections visible on search screen |
| TC_010 | searchCategories | Category tile taps have no effect — **BUG_002** |
| TC_011 | filters | Filter panel opens showing Sort, Price and Category options |
| TC_012 | filters | Filter panel closes on back press |
| TC_013 | itemInteractions | Quantity increments and decrements correctly (app allows qty = 0) |
| TC_014 | itemInteractions | SEE MORE button expands product description |
| TC_015 | itemInteractions | Back button returns to search results |
| TC_017 | itemInteractions | Search result count shows "2 items" for "chip" |
| TC_026 | searchCategories | Delivery address dropdown does not open — **BUG_005** |

### Low Priority

| TC ID | File | Description |
|-------|------|-------------|
| TC_019 | uiElements | All items show placeholder tagline "A tag line" — **BUG_004** |
| TC_020 | uiElements | Delivery address bar is visible on home screen |
| TC_021 | uiElements | Home screen scrolls through all 5 sections |
| TC_022 | uiElements | Horizontal list scrolls within a section |
| TC_023 | profile | Profile screen shows "work in progress" message |
| TC_024 | profile | Cart shows recommended items in "Inspired by your cart" |
| TC_025 | uiElements | All 4 filter tabs visible (Organic, Gluten-free, Dairy-free, Sweet) |

---

## Known Bugs

| Bug ID | TC | Description |
|--------|----|-------------|
| BUG_001 | TC_006 | ADD TO CART button does not add items to cart |
| BUG_002 | TC_004, TC_010 | Invalid search / category taps show all items instead of filtering |
| BUG_004 | TC_019 | All product cards show placeholder tagline "A tag line" |
| BUG_005 | TC_026 | Delivery address dropdown does not open |
| BUG_006 | TC_027 | Filter tabs (Organic, Gluten-free, etc.) highlight but don't filter |

> Tests for known bugs are written to **assert the broken behavior** so they pass as documentation rather than fail as regressions.

---

## Architecture

### Page Object Model

Each screen has a dedicated page class that extends `BasePage`. Tests only interact with page objects — no raw selectors or driver calls in test files.

```
Test file  →  Page Object  →  BasePage  →  WebdriverIO driver
```

**BasePage** provides shared helpers used by all pages:

| Method | What it does |
|--------|-------------|
| `waitAndClick(el)` | Waits for element to exist, then clicks it |
| `waitAndType(el, text)` | Waits for element, then types into it |
| `isDisplayed(el)` | Returns `true` if element exists within 10s, `false` otherwise |
| `getText(el)` | Waits for element and returns its text |
| `scrollDown()` | Scrolls the screen down one step |
| `swipeLeft(selector)` | Swipes left on a given element |

### NavBar Retry Logic

Tapping a nav tab uses a 6-attempt retry loop that handles:
- App on splash/loading screen → wait for it to settle
- In-app overlay open → press back to dismiss
- App exited to launcher → relaunch with `activateApp`

### Gestures

All touch coordinates are hardcoded for a **1080×2400** screen to avoid calling `getWindowSize()` repeatedly, which can crash the UiAutomator2 instrumentation process.

| Method | Action |
|--------|--------|
| `scrollDown()` | Swipe from y:1700 → y:650 |
| `scrollUp()` | Swipe from y:650 → y:1700 |
| `scrollToTop(n)` | Scrolls up `n` times (default: 2) |
| `scrollToText(text)` | Scrolls down until element with text is visible |
| `swipeLeftOnElement(el)` | Swipes left across an element |
| `swipeRightOnElement(el)` | Swipes right across an element |

---

## Known Automation Challenges

| Challenge | Cause | Mitigation |
|-----------|-------|-----------|
| Elements found but not interactable | Jetpack Compose renders UI asynchronously | Use `waitForExist` instead of `waitForDisplayed`; add pauses after navigation |
| UiAutomator2 instrumentation crashes | Too many rapid commands or repeated `getWindowSize()` calls | Hardcode screen coordinates; reduce scroll repetition; add pauses between actions |
| App state carries over between sessions | `noReset: true` leaves overlays/screens open from previous run | `before` hook presses back twice to clear any open overlay at session start |
| Standard scroll commands don't work | Compose scroll containers are not recognized by UiScrollable | Simulate real finger swipes using W3C pointer actions |
| Slow startup after a crash | UiAutomator2 restart takes 15–20s | NavBar retries with increasing wait intervals before resorting to `activateApp` |
| Some buttons have no accessibility label | Content descriptions not set in the app | Use fallback selectors like `checkable(true).instance(0)` |

---

## Configuration Reference

**Timeouts & Retries** (`wdio.config.js`)

```js
mochaOpts: {
  timeout: 60000,   // 60 seconds per test
  retries: 2        // retry a failing test up to 2 more times (3 total attempts)
}
```

**Sequential execution** is enforced with `maxInstances: 1` — all spec files run one at a time through the single connected device.
