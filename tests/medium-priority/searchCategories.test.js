const SearchPage = require('../../pages/SearchPage')

describe('Search Screen — Categories & Lifestyles', () => {
  before(async () => {
    await SearchPage.open()
  })

  it('TC_009 — Categories section is visible', async () => {
    expect(await SearchPage.isCategorySectionVisible()).toBe(true)
  })

  it('TC_009 — Lifestyles section is visible', async () => {
    expect(await SearchPage.isLifestyleSectionVisible()).toBe(true)
  })

  // BUG TC_010 — Category tiles are not functional
  it('TC_010 — category tiles do not navigate on tap (BUG_002)', async () => {
    // This test documents a known bug
    // Expected (when fixed): tapping a category tile should filter/navigate
    // Actual: tap has no effect
    await SearchPage.tapCategory('Chips & crackers')
    // Verify we're still on search screen (no navigation happened)
    expect(await SearchPage.isCategorySectionVisible()).toBe(true)
  })

  // BUG TC_026 — Delivery dropdown does not open
  it('TC_026 — delivery address dropdown does not open (BUG_005)', async () => {
    // This test documents a known bug — tested from home screen
    const HomePage = require('../../pages/HomePage')
    await HomePage.open()
    await HomePage.tapDeliveryAddress()
    // Verify we're still on home screen — no address picker opened
    expect(await HomePage.isDeliveryAddressVisible()).toBe(true)
  })
})
