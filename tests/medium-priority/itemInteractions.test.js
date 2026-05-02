const SearchPage = require('../../pages/SearchPage')
const ItemDetailPage = require('../../pages/ItemDetailPage')
const { search, itemDetail } = require('../../utils/testData')

describe('Item Detail Interactions', () => {
  before(async () => {
    await SearchPage.open()
    await SearchPage.search(search.validQuery)
    await SearchPage.tapFirstResult()
  })

  it('TC_013 — quantity increments when + is tapped', async () => {
    const before = await ItemDetailPage.getQuantity()
    await ItemDetailPage.tapQuantityPlus()
    const after = await ItemDetailPage.getQuantity()
    expect(parseInt(after)).toBe(parseInt(before) + 1)
  })

  it('TC_013 — quantity decrements when − is tapped', async () => {
    await ItemDetailPage.tapQuantityPlus() // ensure qty > 1
    const before = await ItemDetailPage.getQuantity()
    await ItemDetailPage.tapQuantityMinus()
    const after = await ItemDetailPage.getQuantity()
    expect(parseInt(after)).toBe(parseInt(before) - 1)
  })

  it('TC_013 — quantity decrements to 0 (app does not cap at 1)', async () => {
    // BUG: app allows quantity to go below 1 — documents actual behavior
    for (let i = 0; i < 5; i++) {
      await ItemDetailPage.tapQuantityMinus()
    }
    const qty = await ItemDetailPage.getQuantity()
    expect(parseInt(qty)).toBe(0)
  })

  it('TC_014 — SEE MORE button expands description', async () => {
    const seeMoreVisible = await ItemDetailPage.isSeeMoreVisible()
    if (seeMoreVisible) {
      await ItemDetailPage.tapSeeMore()
      // SEE MORE button should be gone after expanding
      const stillVisible = await ItemDetailPage.isSeeMoreVisible()
      expect(stillVisible).toBe(false)
    }
  })

  it('TC_015 — back button returns to search results', async () => {
    await ItemDetailPage.tapBack()
    expect(await SearchPage.isCategorySectionVisible()).toBe(true)
  })

  it('TC_017 — search result count shows "2 items" for "chip"', async () => {
    await SearchPage.open()
    await SearchPage.search(search.validQuery)
    const count = await SearchPage.getResultCount()
    expect(count).toContain(search.expectedResultCount)
  })
})
