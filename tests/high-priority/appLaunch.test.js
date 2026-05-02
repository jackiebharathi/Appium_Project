const HomePage = require('../../pages/HomePage')

describe('TC_001 — App Launch', () => {
  it('app launches and home screen loads', async () => {
    const isVisible = await HomePage.isDeliveryAddressVisible()
    expect(isVisible).toBe(true)
  })
})
