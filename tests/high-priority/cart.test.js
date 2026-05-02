const CartPage = require('../../pages/CartPage')
const ItemDetailPage = require('../../pages/ItemDetailPage')
const SearchPage = require('../../pages/SearchPage')
const { cart, search } = require('../../utils/testData')

describe('Cart Screen', () => {
  before(async () => {
    await CartPage.open()
  })

  it('TC_007 — cart screen loads and shows order header', async () => {
    expect(await CartPage.isOrderHeaderVisible()).toBe(true)
    const headerText = await CartPage.getOrderHeaderText()
    expect(headerText).toMatch(/Order \(\d+ items?\)/)
  })

  // BUG TC_006 — ADD TO CART button does not add item to cart
  it('TC_006 — ADD TO CART button is non-functional — cart count unchanged (BUG_001)', async () => {
    // This test documents a known bug
    // Expected (when fixed): item count should increase after tapping ADD TO CART
    // Actual: button tap has no effect, cart count stays the same
    await CartPage.open()
    const countBefore = await CartPage.getItemCount()
    await SearchPage.open()
    await SearchPage.search(search.validQuery)
    await SearchPage.tapFirstResult()
    await ItemDetailPage.tapAddToCart()
    await ItemDetailPage.tapBack() // nav bar hidden on detail page — go back first
    await CartPage.open()
    const countAfter = await CartPage.getItemCount()
    expect(countAfter).toBe(countBefore) // count unchanged — BUG: ADD TO CART has no effect
  })
})
