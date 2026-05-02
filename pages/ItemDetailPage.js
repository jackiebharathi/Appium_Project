const BasePage = require('./BasePage')

class ItemDetailPage extends BasePage {
  // --- Locators ---

  get backButton() {
    return $('~Back')
  }

  get itemName() {
    // Item name is a large TextView in the lower header area (e.g. "Chips")
    // It appears above the price — use the first TextView after the image area
    return $('android=new UiSelector().resourceId("").className("android.widget.TextView").instance(0)')
  }

  get itemPrice() {
    // Price text contains ₹ symbol
    return $('android=new UiSelector().textContains("₹")')
  }

  get seeMoreButton() {
    return $('android=new UiSelector().text("SEE MORE")')
  }

  get quantityMinus() {
    return $('~Decrease')
  }

  get quantityPlus() {
    return $('~Increase')
  }

  get quantityValue() {
    // The qty number sits between Decrease and Increase buttons
    // It's a TextView with a single digit — find by its position sibling to ~Decrease
    return $('android=new UiSelector().text("1")')
  }

  get addToCartButton() {
    return $('android=new UiSelector().text("ADD TO CART")')
  }

  get detailsSectionHeader() {
    return $('android=new UiSelector().text("Details")')
  }

  get ingredientsSectionHeader() {
    return $('android=new UiSelector().text("Ingredients")')
  }

  // --- Actions ---

  async tapBack() {
    await this.waitAndClick(await this.backButton)
  }

  async tapSeeMore() {
    await this.waitAndClick(await this.seeMoreButton)
  }

  async tapAddToCart() {
    await this.waitAndClick(await this.addToCartButton)
  }

  async tapQuantityPlus() {
    await this.waitAndClick(await this.quantityPlus)
  }

  async tapQuantityMinus() {
    await this.waitAndClick(await this.quantityMinus)
  }

  async getQuantity() {
    // Re-query each time so we get the live value after taps
    const el = await $('android=new UiSelector().className("android.widget.TextView").textMatches("^\\d+$")')
    await el.waitForDisplayed({ timeout: 5000 })
    return await el.getText()
  }

  async getItemName() {
    return await this.getText(await this.itemName)
  }

  async isAddToCartButtonVisible() {
    return await this.isDisplayed(await this.addToCartButton)
  }

  async isDetailsSectionVisible() {
    return await this.isDisplayed(await this.detailsSectionHeader)
  }

  async isIngredientsSectionVisible() {
    return await this.isDisplayed(await this.ingredientsSectionHeader)
  }

  async isSeeMoreVisible() {
    return await this.isDisplayed(await this.seeMoreButton)
  }
}

module.exports = new ItemDetailPage()
