const BasePage = require('./BasePage')
const NavBar = require('./NavBar')

class CartPage extends BasePage {
  // --- Locators ---

  get orderHeader() {
    // "Order (0 items)" or "Order (3 items)" etc.
    return $('android=new UiSelector().textContains("Order (")')
  }

  get subtotalValue() {
    // Subtotal row label + sibling value — get by label then sibling
    // The subtotal ₹ value is a TextView after the "Subtotal" label
    return $('android=new UiSelector().text("Subtotal").fromParent(new UiSelector().textContains("₹"))')
  }

  get shippingValue() {
    return $('android=new UiSelector().text("₹3.69")')
  }

  get totalValue() {
    // Total label and value share a row — total value is the ₹ text after "Total"
    // Use index 1 to get the second ₹ text (first is subtotal)
    return $('android=new UiSelector().text("Total").fromParent(new UiSelector().textContains("₹"))')
  }

  get checkoutButton() {
    return $('android=new UiSelector().text("Checkout")')
  }

  get summarySection() {
    return $('android=new UiSelector().text("Summary")')
  }

  get inspiredSection() {
    return $('android=new UiSelector().text("Inspired by your cart")')
  }

  // --- Actions ---

  async open() {
    await NavBar.tapCart()
  }

  async getOrderHeaderText() {
    return await this.getText(await this.orderHeader)
  }

  async getItemCount() {
    const headerText = await this.getOrderHeaderText()
    const match = headerText.match(/\((\d+)\s+items?\)/)
    return match ? parseInt(match[1]) : 0
  }

  async getSubtotal() {
    // Get all ₹ TextViews — subtotal is first, shipping second, total third
    const priceEls = await $$('android=new UiSelector().textContains("₹")')
    if (priceEls.length > 0) return await priceEls[0].getText()
    return null
  }

  async getShipping() {
    return await this.getText(await this.shippingValue)
  }

  async getTotal() {
    const priceEls = await $$('android=new UiSelector().textContains("₹")')
    if (priceEls.length > 2) return await priceEls[2].getText()
    return null
  }

  async tapCheckout() {
    await this.waitAndClick(await this.checkoutButton)
  }

  async isInspiredItemVisible(itemName) {
    return await this.isDisplayed(`android=new UiSelector().text("${itemName}")`)
  }

  async isOrderHeaderVisible() {
    return await this.isDisplayed(await this.orderHeader)
  }
}

module.exports = new CartPage()
