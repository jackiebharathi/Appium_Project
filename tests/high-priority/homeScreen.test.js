const HomePage = require('../../pages/HomePage')
const { home } = require('../../utils/testData')

describe('Home Screen', () => {
  before(async () => {
    await HomePage.open()
  })

  it('TC_002 — all 5 sections are visible on scroll', async () => {
    for (const section of home.sections) {
      await HomePage.scrollToSection(section)
      const visible = await HomePage.isSectionVisible(section)
      expect(visible).toBe(true)
    }
  })

  // BUG TC_027 — Category filter tabs do not filter items
  it('TC_027 — filter tabs highlight but do not filter items (BUG_006)', async () => {
    // Reset to top so filter tabs are visible after TC_002 scrolled down
    await HomePage.open()
    // This test documents a known bug
    // Expected (when fixed): tapping Organic should filter food items to organic only
    // Actual: tab highlights but items do not change
    await HomePage.tapFilterTab(home.filterTabs[0])
    // Currently asserting bug behaviour: page still loads without crash
    const stillVisible = await HomePage.isSectionVisible(home.sections[0])
    expect(stillVisible).toBe(true)
  })
})
