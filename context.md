# Jetsnack Appium Automation Framework — Agent Context

## Project Overview
Build a complete, production-grade Appium automation framework for the **Jetsnack** Android food delivery app using the Page Object Model pattern.

---

## Device & Environment

| Property | Value |
|---|---|
| OS | Windows 10 |
| Node.js | v22.16.0 |
| Appium | v3.3.1 |
| Appium Driver | UiAutomator2 v7.1.2 |
| Device | Real Android Phone |
| Device ID | `P2229F002298` |
| Android Version | 15.0 |
| APK | Already installed on device manually |
| APK Path | `C:\appium-project\apps\app-debug.apk` |
| Appium Server | `http://127.0.0.1:4723` |

---

## Appium Capabilities

```json
{
  "platformName": "Android",
  "appium:automationName": "UiAutomator2",
  "appium:deviceName": "P2229F002298",
  "appium:platformVersion": "15.0",
  "appium:app": "C:\\appium-project\\apps\\app-debug.apk",
  "appium:noReset": true,
  "appium:autoGrantPermissions": true,
  "appium:uiautomator2ServerInstallTimeout": 60000,
  "appium:adbExecTimeout": 60000,
  "appium:androidInstallTimeout": 90000
}
```

> `noReset: true` — APK is already installed on device. Appium will launch the app without reinstalling.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| JavaScript (Node.js) | Test language |
| WebdriverIO v8 | Test runner + Appium client |
| Mocha | Test framework (describe/it blocks) |
| @wdio/spec-reporter | Terminal test output |
| wdio-appium-service | Auto-starts/stops Appium server |
| Appium v3 + UiAutomator2 | Android automation engine |

---

## Project Structure

```
C:\appium-project\
├── config\
│   └── wdio.config.js          ← WebdriverIO + Appium config
├── pages\
│   ├── BasePage.js             ← Common reusable methods
│   ├── HomePage.js             ← Home screen locators + actions
│   ├── SearchPage.js           ← Search screen locators + actions
│   ├── ItemDetailPage.js       ← Item detail locators + actions
│   ├── CartPage.js             ← Cart screen locators + actions
│   └── ProfilePage.js          ← Profile screen locators + actions
├── tests\
│   ├── high-priority\
│   │   ├── appLaunch.test.js
│   │   ├── homeScreen.test.js
│   │   ├── search.test.js
│   │   ├── itemDetail.test.js
│   │   ├── cart.test.js
│   │   └── navigation.test.js
│   ├── medium-priority\
│   │   ├── filters.test.js
│   │   ├── searchCategories.test.js
│   │   └── itemInteractions.test.js
│   └── low-priority\
│       ├── uiElements.test.js
│       └── profile.test.js
├── utils\
│   └── gestures.js             ← swipe, scroll helpers
└── package.json
```

---

## package.json Dependencies

```json
{
  "name": "jetsnack-appium-tests",
  "version": "1.0.0",
  "scripts": {
    "test": "npx wdio run config/wdio.config.js",
    "test:high": "npx wdio run config/wdio.config.js --spec tests/high-priority/",
    "test:medium": "npx wdio run config/wdio.config.js --spec tests/medium-priority/",
    "test:low": "npx wdio run config/wdio.config.js --spec tests/low-priority/"
  },
  "devDependencies": {
    "@wdio/cli": "^8.0.0",
    "@wdio/local-runner": "^8.0.0",
    "@wdio/mocha-framework": "^8.0.0",
    "@wdio/spec-reporter": "^8.0.0",
    "webdriverio": "^8.0.0",
    "wdio-appium-service": "^4.0.0"
  }
}
```

---

## wdio.config.js Structure

```javascript
exports.config = {
  runner: 'local',
  port: 4723,

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'P2229F002298',
    'appium:platformVersion': '15.0',
    'appium:app': 'C:\\appium-project\\apps\\app-debug.apk',
    'appium:noReset': true,
    'appium:autoGrantPermissions': true,
    'appium:uiautomator2ServerInstallTimeout': 60000,
    'appium:adbExecTimeout': 60000,
    'appium:androidInstallTimeout': 90000,
  }],

  framework: 'mocha',
  mochaOpts: { timeout: 60000 },
  specs: ['./tests/**/*.test.js'],
  reporters: ['spec'],
  services: ['appium'],

  before: async () => {
    await driver.pause(2000)
  }
}
```

---

## Page Object Model Pattern

### BasePage.js — Required Methods

```javascript
class BasePage {
  async waitAndClick(selector)           // wait for element then click
  async waitAndType(selector, text)      // wait for element then type
  async isDisplayed(selector)            // returns true/false
  async getText(selector)                // returns element text
  async waitForDisplayed(selector, ms)  // explicit wait
  async scrollDown()                     // scroll screen down
  async swipeLeft(selector)              // swipe left on element
}
```

### Selector Strategy Priority
```
1. $('~accessibilityId')                    ← BEST — use first
2. $('id:com.package:id/elementId')         ← SECOND best
3. $('android=new UiSelector().text("X")')  ← THIRD
4. $('//xpath')                             ← LAST RESORT only
```

> ⚠️ Locators cannot be hardcoded without Appium Inspector. Agent must either:
> - Ask user to provide locators from Appium Inspector, OR
> - Use placeholder locators with clear comments marking where real locators go

---

## App Screens — Full Description

### Screen 1: Home Screen
**Elements:**
- Delivery address bar: "Delivery to 1600 Amphitheater Way" + dropdown arrow (▼)
- Filter icon (left side, opens filter panel)
- Horizontal filter tabs: Organic, Gluten-free, Dairy-free, Sweet (scrollable)
- Section: "Android's picks" — horizontal scrollable food cards
- Section: "Popular on Jetsnack" — horizontal scrollable food cards
- Section: "Newly Added" — horizontal scrollable food cards
- Section: "WFH favourites" — horizontal scrollable food cards
- Section: "Only on Jetsnack" — horizontal scrollable food cards
- Each food card: circular/square image + name + tagline
- Bottom navigation: Home (active), Search, Cart, Profile

**Known Bugs on this screen:**
- Delivery dropdown (▼) — tappable but does NOT open address picker
- Filter tabs (Organic, Gluten-free etc.) — tappable and highlight but do NOT filter items
- Food item taglines — all show placeholder "A tag line" instead of real descriptions

### Screen 2: Search Screen
**Elements:**
- Search bar at top: placeholder "Search Jetsnack"
- Categories section: Chips & crackers, Fruit snacks, Desserts, Nuts (2x2 grid, cyan tiles)
- Lifestyles section: Organic, Gluten Free, Paleo, Vegan, Vegetarian, Whole30 (2x3 grid, purple tiles)
- Search results: item count header "X items", list of items with image + name + price + blue + button
- Bottom navigation: Home, Search (active), Cart, Profile

**Known Bugs on this screen:**
- Category tiles — NOT functional (no navigation on tap)
- Lifestyle tiles — NOT functional (no navigation on tap)
- Blue + button on search results — does NOT add item to cart

### Screen 3: Item Detail Screen
**Elements:**
- Back arrow (top left)
- Large food image (top half of screen)
- Food name (bold, large)
- Tagline (italic, below name)
- Price (e.g. ₹2.99)
- "Details" section header
- Description text (truncated with "..." )
- "SEE MORE" button (expands description)
- "Ingredients" section header
- Ingredients text (e.g. Vanilla, Almond Flour, Eggs, Butter, Cream)
- Qty section: minus (−) button + quantity number + plus (+) button (default: 1)
- "ADD TO CART" button (bottom, full width, cyan/gradient)

**Known Bugs on this screen:**
- ADD TO CART button — tappable but does NOT add item to cart

### Screen 4: Cart Screen
**Elements:**
- Delivery address bar (same as home)
- "Order (0 items)" header
- "Summary" section
- Subtotal: ₹0.00
- Shipping & Handling: ₹3.69
- Total: ₹3.69
- "Inspired by your cart" section with recommended items (Cream Sandwich, Jellybean, KitKat)
- "Checkout" button (bottom, full width)
- Bottom navigation: Home, Search, Cart (active), Profile

**Known Bugs on this screen:**
- Cart always shows 0 items because ADD TO CART is broken

### Screen 5: Profile Screen
**Elements:**
- Android mascot illustration with question mark
- Text: "This is currently work in progress"
- Subtitle: "Grab a beverage and check back later!"
- Bottom navigation: Home, Search, Cart, Profile (active)

**Known Bugs on this screen:**
- Entire screen is a placeholder — no real profile functionality

### Filter Panel (overlay on Home Screen)
**Elements:**
- X close button (top left)
- "Filters" title
- Sort section: Android's favorite (default ✓), Rating, Alphabetical
- Price section: $, $$, $$$, $$$$ (pill buttons)
- Category section: Chips & crackers, Fruit snacks, Desserts, Nuts (pill buttons)

---

## Test Cases to Automate

### HIGH PRIORITY

| TC ID | Title | Expected | Bug? |
|---|---|---|---|
| TC_001 | App launches and home screen loads | Home screen visible with all sections | No |
| TC_002 | Home screen sections load correctly | All 5 sections visible on scroll | No |
| TC_003 | Search returns results for "chip" | Shows "2 items" — Chips + Apple chips | No |
| TC_004 | Search returns 0 results for "xyz123" | Empty state or 0 items | No |
| TC_005 | Tapping food item opens detail page | Detail page with all elements visible | No |
| TC_006 | Add to Cart button exists but non-functional | Button present, tap has no effect | **BUG** |
| TC_007 | Cart screen loads with correct summary | Order 0 items, Total ₹3.69 | No |
| TC_008 | Bottom navigation navigates all 4 screens | Each tab navigates correctly | No |
| TC_027 | Category filter tabs do not filter items | Tabs highlight but items unchanged | **BUG** |

### MEDIUM PRIORITY

| TC ID | Title | Expected | Bug? |
|---|---|---|---|
| TC_009 | Search screen shows Categories + Lifestyles | Both sections visible | No |
| TC_010 | Category tiles on search not functional | No navigation on tap | **BUG** |
| TC_011 | Filter panel opens correctly | Sort + Price + Category options visible | No |
| TC_012 | Filter panel closes on X tap | Panel dismissed | No |
| TC_013 | Quantity selector increments/decrements | +/- changes qty correctly, min is 1 | No |
| TC_014 | SEE MORE expands description | Full text shown | No |
| TC_015 | Back button returns to previous screen | Navigates back | No |
| TC_017 | Search result count is correct | Shows "2 items" for "chip" | No |
| TC_026 | Delivery dropdown does not open | Tap has no effect | **BUG** |

### LOW PRIORITY

| TC ID | Title | Expected | Bug? |
|---|---|---|---|
| TC_019 | Placeholder tagline "A tag line" shown | All items show placeholder | **BUG** |
| TC_020 | Delivery address visible at top | Address bar present | No |
| TC_021 | Home screen scrolls through all sections | Smooth vertical scroll | No |
| TC_022 | Horizontal lists scroll within sections | Swipe left shows more items | No |
| TC_023 | Profile shows work in progress message | Correct message displayed | No |
| TC_024 | Inspired by cart shows recommendations | Cream Sandwich, Jellybean, KitKat visible | No |
| TC_025 | Filter tags visible on home screen | Organic, Gluten-free etc. visible | No |

---

## Bug Test Convention

Tests for known bugs should still be written. Use this pattern:

```javascript
it('// BUG TC_006 — ADD TO CART button does not add item to cart', async () => {
  // This test documents a known bug
  // Expected (when fixed): item should be added to cart
  // Actual: button tap has no effect

  await ItemDetailPage.tapAddToCart()
  await CartPage.open()
  const count = await CartPage.getItemCount()
  expect(count).toBe(0) // asserting the bug behaviour
})
```

---

## Known Bugs Summary

| Bug ID | TC | Screen | Description | Priority | Severity |
|---|---|---|---|---|---|
| BUG_001 | TC_006 | Item Detail | ADD TO CART button non-functional | HIGH | CRITICAL |
| BUG_002 | TC_010 | Search | Category & Lifestyle tiles non-functional | MEDIUM | MAJOR |
| BUG_003 | TC_018 | Search | + button on search results non-functional | MEDIUM | MAJOR |
| BUG_004 | TC_019 | Home | Placeholder tagline "A tag line" on all items | LOW | TRIVIAL |
| BUG_005 | TC_026 | Home | Delivery address dropdown non-functional | MEDIUM | MAJOR |
| BUG_006 | TC_027 | Home | Category filter tabs do not filter items | HIGH | MAJOR |

---

## Framework Requirements

### Robustness
- Every element interaction must use explicit waits (`waitForDisplayed` with 10000ms timeout)
- Never use `driver.pause()` except in `before` hook — use proper waits
- All page methods must have try/catch error handling
- Use `isDisplayed()` before asserting element presence

### Scalability
- One page file per screen — no mixing screens in one file
- All locators defined as getters at top of page class — never inline in test
- Test data (search keywords, expected text) in `utils/testData.js` — never hardcoded in tests

### Maintainability
- If a locator changes, fix in ONE page file only
- Tests call page methods only — tests never use raw selectors directly
- Each test must be independent — no test should depend on another test's state

---

## Run Commands

```cmd
# Start Appium server (Terminal 1 — keep running)
appium --allow-cors

# Run all tests (Terminal 2)
npm test

# Run by priority
npm run test:high
npm run test:medium
npm run test:low

# Run single file
npx wdio run config/wdio.config.js --spec tests/high-priority/search.test.js
```

---

## Important Notes for Agent

1. **Locators are unknown** — the agent must use Appium Inspector to find real locators OR use placeholder comments like `// TODO: replace with real accessibility ID from Inspector`

2. **App package name is unknown** — agent should ask user to run:
```cmd
adb shell dumpsys window | findstr "mCurrentFocus"
```
This returns the app package name needed for resource-id selectors like `id:com.jetsnack.app:id/element`

3. **noReset is true** — app is already installed, Appium will just launch it

4. **Real device** — device ID is `P2229F002298`, Android 15

5. **Windows paths** — all file paths use double backslash `C:\\path\\to\\file`

6. **Appium server must be running** before tests — either manually (`appium --allow-cors`) or via `wdio-appium-service` in config

7. **Ask user for locators** — after building the framework skeleton, ask the user to open Appium Inspector, tap each element, and share the accessibility ID or resource-id for each element in each page file