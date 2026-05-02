const HomePage = require('../../pages/HomePage')
const { home } = require('../../utils/testData')

describe('UI Elements — Low Priority', () => {
  before(async () => {
    await HomePage.open()
  })

  it('TC_020 — delivery address bar is visible at top', async () => {
    expect(await HomePage.isDeliveryAddressVisible()).toBe(true)
  })

  it('TC_021 — home screen scrolls through all sections', async () => {
    for (const section of home.sections) {
      await HomePage.scrollToSection(section)
      expect(await HomePage.isSectionVisible(section)).toBe(true)
    }
  })

  it('TC_022 — horizontal list scrolls within a section', async () => {
    await HomePage.open()
    // Swipe left on Android's picks section to reveal more items
    await HomePage.swipeSection(await HomePage.sectionAndroidPicks)
    // After swipe, section should still be visible
    expect(await HomePage.isSectionVisible(home.sections[0])).toBe(true)
  })

  it('TC_025 — filter tags are visible on home screen', async () => {
    await HomePage.open()
    for (const tab of home.filterTabs) {
      const visible = await HomePage.isDisplayed(`android=new UiSelector().text("${tab}")`)
      expect(visible).toBe(true)
    }
  })

  // BUG TC_019 — Placeholder tagline "A tag line" shown on all items
  it('TC_019 — all items show placeholder tagline "A tag line" (BUG_004)', async () => {
    // This test documents a known bug
    // Expected (when fixed): items should show real descriptions
    // Actual: all items show "A tag line" placeholder
    const tagline = await HomePage.getFirstItemTagline()
    expect(tagline).toBe(home.placeholderTagline)
  })
})
