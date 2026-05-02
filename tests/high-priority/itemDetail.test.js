const HomePage = require('../../pages/HomePage')
const SearchPage = require('../../pages/SearchPage')
const ItemDetailPage = require('../../pages/ItemDetailPage')
const { search } = require('../../utils/testData')

describe('Item Detail Screen', () => {
  before(async () => {
    await SearchPage.open()
    await SearchPage.search(search.validQuery)
    await SearchPage.tapFirstResult()
  })

  it('TC_005 — item detail screen loads with all key elements', async () => {
    expect(await ItemDetailPage.isAddToCartButtonVisible()).toBe(true)
    expect(await ItemDetailPage.isDetailsSectionVisible()).toBe(true)
    expect(await ItemDetailPage.isIngredientsSectionVisible()).toBe(true)
  })
})
