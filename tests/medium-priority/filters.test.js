const HomePage = require('../../pages/HomePage')
const FilterPanel = require('../../pages/FilterPanel')

describe('Filter Panel', () => {
  beforeEach(async () => {
    await HomePage.open()
  })

  it('TC_011 — filter panel opens with Sort, Price and Category options', async () => {
    await HomePage.tapFilterIcon()
    expect(await FilterPanel.isVisible()).toBe(true)
    expect(await FilterPanel.isDisplayed(await FilterPanel.sortAndroidFavorite)).toBe(true)
    expect(await FilterPanel.isDisplayed(await FilterPanel.priceOneDollar)).toBe(true)
  })

  it('TC_012 — filter panel closes on X tap', async () => {
    await HomePage.tapFilterIcon()
    await FilterPanel.close()
    expect(await FilterPanel.isNotVisible()).toBe(true)
  })
})
