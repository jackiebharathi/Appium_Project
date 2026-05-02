const BasePage = require('./BasePage')
const NavBar = require('./NavBar')

class ProfilePage extends BasePage {
  // --- Locators ---

  get wipMessage() {
    return $('android=new UiSelector().text("This is currently work in progress")')
  }

  get wipSubtitle() {
    return $('android=new UiSelector().text("Grab a beverage and check back later!")')
  }

  // --- Actions ---

  async open() {
    await NavBar.tapProfile()
  }

  async getWipMessage() {
    return await this.getText(await this.wipMessage)
  }

  async getWipSubtitle() {
    return await this.getText(await this.wipSubtitle)
  }

  async isWipMessageVisible() {
    return await this.isDisplayed(await this.wipMessage)
  }

  async isWipSubtitleVisible() {
    return await this.isDisplayed(await this.wipSubtitle)
  }
}

module.exports = new ProfilePage()
