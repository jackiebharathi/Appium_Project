const BasePage = require('./BasePage')

class FilterPanel extends BasePage {
  // --- Locators ---

  get closeButton() {
    // The filter panel backdrop is a clickable view that covers the screen.
    // The close affordance is tapping outside/top of panel — or the checkable row at top.
    // From XML: first checkable+clickable view inside the ScrollView is the dismiss handle.
    // Tap the delivery address bar area (top of screen, outside panel) to close.
    // Alternative: press back button.
    return $('android=new UiSelector().checkable(true).clickable(true).instance(0)')
  }

  get filtersTitle() {
    // Filter panel has "Price", "Category", "LifeStyle" sections but no "Filters" title text.
    // Use "Price" as the panel-open indicator instead.
    return $('android=new UiSelector().text("Price")')
  }

  get sortAndroidFavorite() {
    // Sort section is a checkable row at the top of the scroll view
    return $('android=new UiSelector().checkable(true).clickable(true).instance(0)')
  }

  get sortRating() {
    return $('android=new UiSelector().text("Rating")')
  }

  get sortAlphabetical() {
    return $('android=new UiSelector().text("Alphabetical")')
  }

  get priceOneDollar() {
    return $('android=new UiSelector().text("$")')
  }

  get priceTwoDollar() {
    return $('android=new UiSelector().text("$$")')
  }

  get priceThreeDollar() {
    return $('android=new UiSelector().text("$$$")')
  }

  get priceFourDollar() {
    return $('android=new UiSelector().text("$$$$")')
  }

  get categoryChipsCrackers() {
    return $('android=new UiSelector().text("Chips & crackers")')
  }

  // --- Actions ---

  async close() {
    // Press device back button to dismiss the filter panel
    await driver.back()
  }

  async selectSort(option) {
    await this.waitAndClick(`android=new UiSelector().text("${option}")`)
  }

  async selectPriceRange(priceText) {
    await this.waitAndClick(`android=new UiSelector().text("${priceText}")`)
  }

  async isVisible() {
    return await this.isDisplayed(await this.filtersTitle)
  }

  async isNotVisible() {
    return !(await this.isVisible())
  }
}

module.exports = new FilterPanel()
