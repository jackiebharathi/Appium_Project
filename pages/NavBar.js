const BasePage = require('./BasePage')

class NavBar extends BasePage {
  get homeTab() {
    return $('~HOME')
  }

  get searchTab() {
    return $('~SEARCH')
  }

  get cartTab() {
    return $('~MY CART')
  }

  get profileTab() {
    return $('~PROFILE')
  }

  async _tapWithRetry(getterFn) {
    for (let i = 0; i < 5; i++) {
      try {
        const el = await getterFn()
        await el.waitForExist({ timeout: 3000 })
        await el.click()
        return
      } catch {
        try {
          const activity = await driver.currentActivity()
          const isJetsnack = activity && activity.includes('jetsnack')
          if (!isJetsnack) {
            await driver.activateApp('com.example.jetsnack')
            await driver.pause(3000)
          } else if (i < 3) {
            await driver.back()
            await driver.pause(1000)
          } else {
            await driver.pause(1500)
          }
        } catch {
          await driver.pause(1500)
        }
      }
    }
    throw new Error('NavBar tab not found after retries')
  }

  async tapHome() {
    await this._tapWithRetry(() => this.homeTab)
  }

  async tapSearch() {
    await this._tapWithRetry(() => this.searchTab)
  }

  async tapCart() {
    await this._tapWithRetry(() => this.cartTab)
  }

  async tapProfile() {
    await this._tapWithRetry(() => this.profileTab)
  }
}

module.exports = new NavBar()
