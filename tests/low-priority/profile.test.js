const ProfilePage = require('../../pages/ProfilePage')
const CartPage = require('../../pages/CartPage')
const { profile, cart } = require('../../utils/testData')

describe('Profile Screen — Low Priority', () => {
  before(async () => {
    await ProfilePage.open()
  })

  it('TC_023 — profile shows work in progress message', async () => {
    const msg = await ProfilePage.getWipMessage()
    expect(msg).toBe(profile.wipMessage)
  })

  it('TC_023 — profile shows correct subtitle', async () => {
    const subtitle = await ProfilePage.getWipSubtitle()
    expect(subtitle).toBe(profile.wipSubtitle)
  })

  it('TC_024 — cart shows recommended items in "Inspired by your cart"', async () => {
    await CartPage.open()
    for (const item of cart.inspiredItems) {
      expect(await CartPage.isInspiredItemVisible(item)).toBe(true)
    }
  })
})
