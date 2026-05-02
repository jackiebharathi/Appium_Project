const SearchPage = require('../../pages/SearchPage')
const { search } = require('../../utils/testData')

describe('Search', () => {
  beforeEach(async () => {
    await SearchPage.open()
  })

  it('TC_003 — search for "chip" returns 2 items', async () => {
    await SearchPage.search(search.validQuery)
    const count = await SearchPage.getResultCount()
    expect(count).toContain(search.expectedResultCount)
  })

  // BUG TC_004 — No-results query shows all items instead of empty state
  it('TC_004 — no-result search shows all items (BUG_002)', async () => {
    // Expected (when fixed): searching "xyz123" should show 0 results
    // Actual: app shows all available items (does not filter by invalid query)
    await SearchPage.search(search.noResultQuery)
    const count = await SearchPage.getResultCount()
    const itemCount = parseInt(count.match(/\d+/)?.[0] ?? '0')
    expect(itemCount).toBeGreaterThan(0) // BUG: should be 0 but shows all items
  })
})
