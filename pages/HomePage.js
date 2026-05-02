const BasePage = require('./BasePage')

class HomePage extends BasePage {
  // --- Locators ---

  get deliveryAddressBar() {
    return $('android=new UiSelector().text("Delivery to 1600 Amphitheater Way")')
  }

  get deliveryAddressDropdown() {
    // The ▼ arrow button next to the address
    return $('~Select delivery address')
  }

  get filterIcon() {
    // Filter icon has content-desc="Filters" on the inner icon view;
    // its focusable/clickable parent wraps it — target by content-desc
    return $('~Filters')
  }

  get filterTabOrganic() {
    return $('android=new UiSelector().text("Organic")')
  }

  get filterTabGlutenFree() {
    return $('android=new UiSelector().text("Gluten-free")')
  }

  get filterTabDairyFree() {
    return $('android=new UiSelector().text("Dairy-free")')
  }

  get filterTabSweet() {
    return $('android=new UiSelector().text("Sweet")')
  }

  get sectionAndroidPicks() {
    return $(`android=new UiSelector().text("Android's picks")`)
  }

  get sectionPopularOnJetsnack() {
    return $('android=new UiSelector().text("Popular on Jetsnack")')
  }

  get sectionNewlyAdded() {
    return $('android=new UiSelector().text("Newly Added")')
  }

  get sectionWFHFavourites() {
    return $('android=new UiSelector().text("WFH favourites")')
  }

  get sectionOnlyOnJetsnack() {
    return $('android=new UiSelector().text("Only on Jetsnack")')
  }

  get firstFoodCard() {
    // First clickable food card — contains a child TextView with item name.
    // "Cupcake" is the first visible card in Android's picks section.
    return $('android=new UiSelector().text("Cupcake")')
  }

  get placeholderTagline() {
    return $('android=new UiSelector().text("A tag line")')
  }

  // --- Actions ---

  async open() {
    await this.tapNavHome()
    // Wait for home screen to fully render after navigation
    await this.isDisplayed(await this.deliveryAddressBar)
    // Scroll back to top in case content is scrolled down
    const gestures = require('../utils/gestures')
    await gestures.scrollToTop(3)
  }

  async tapDeliveryAddress() {
    await this.waitAndClick(await this.deliveryAddressDropdown)
  }

  async tapFilterIcon() {
    await this.waitAndClick(await this.filterIcon)
  }

  async tapFilterTab(tabName) {
    await this.waitAndClick(`android=new UiSelector().text("${tabName}")`)
  }

  async tapFirstFoodCard() {
    await this.waitAndClick(await this.firstFoodCard)
  }

  async tapNavHome() {
    const NavBar = require('./NavBar')
    await NavBar.tapHome()
  }

  async isSectionVisible(sectionText) {
    return await this.isDisplayed(`android=new UiSelector().text("${sectionText}")`)
  }

  async isDeliveryAddressVisible() {
    return await this.isDisplayed(await this.deliveryAddressBar)
  }

  async scrollToSection(sectionText) {
    const gestures = require('../utils/gestures')
    await gestures.scrollToText(sectionText)
  }

  async swipeSection(element) {
    const gestures = require('../utils/gestures')
    await gestures.swipeLeftOnElement(element)
  }

  async getFirstItemTagline() {
    return await this.getText(await this.placeholderTagline)
  }
}

module.exports = new HomePage()
