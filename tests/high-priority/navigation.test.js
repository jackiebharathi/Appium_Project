const NavBar = require('../../pages/NavBar')
const HomePage = require('../../pages/HomePage')
const SearchPage = require('../../pages/SearchPage')
const CartPage = require('../../pages/CartPage')
const ProfilePage = require('../../pages/ProfilePage')

describe('TC_008 — Bottom Navigation', () => {
  it('navigates to Search tab', async () => {
    await NavBar.tapSearch()
    expect(await SearchPage.isCategorySectionVisible()).toBe(true)
  })

  it('navigates to Cart tab', async () => {
    await NavBar.tapCart()
    expect(await CartPage.isOrderHeaderVisible()).toBe(true)
  })

  it('navigates to Profile tab', async () => {
    await NavBar.tapProfile()
    expect(await ProfilePage.isWipMessageVisible()).toBe(true)
  })

  it('navigates back to Home tab', async () => {
    await NavBar.tapHome()
    expect(await HomePage.isDeliveryAddressVisible()).toBe(true)
  })
})
