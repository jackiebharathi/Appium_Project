const BasePage = require('./BasePage')
const NavBar = require('./NavBar')

class SearchPage extends BasePage {
  // --- Locators ---

  get searchBar() {
    // android.widget.EditText — only EditText on screen
    return $('android.widget.EditText')
  }

  get searchResultCountHeader() {
    // Shows "X items" after a search — textContains matches any count
    return $('android=new UiSelector().textContains("items")')
  }

  get categoryChipsCrackers() {
    return $('android=new UiSelector().text("Chips & crackers")')
  }

  get categoryFruitSnacks() {
    return $('android=new UiSelector().text("Fruit snacks")')
  }

  get categoryDesserts() {
    return $('android=new UiSelector().text("Desserts")')
  }

  get categoryNuts() {
    return $('android=new UiSelector().text("Nuts")')
  }

  get lifestyleOrganic() {
    return $('android=new UiSelector().text("Organic")')
  }

  get lifestyleGlutenFree() {
    return $('android=new UiSelector().text("Gluten Free")')
  }

  get lifestylePaleo() {
    return $('android=new UiSelector().text("Paleo")')
  }

  get lifestyleVegan() {
    return $('android=new UiSelector().text("Vegan")')
  }

  get lifestyleVegetarian() {
    return $('android=new UiSelector().text("Vegetarian")')
  }

  get lifestyleWhole30() {
    return $('android=new UiSelector().text("Whole30")')
  }

  get categoriesSectionHeader() {
    return $('android=new UiSelector().text("Categories")')
  }

  get lifestylesSectionHeader() {
    return $('android=new UiSelector().text("Lifestyles")')
  }

  get firstSearchResult() {
    // First clickable card in search results — identified by result count appearing first
    return $('android=new UiSelector().textContains("items").fromParent(new UiSelector().clickable(true).instance(0))')
  }

  // --- Actions ---

  async open() {
    await NavBar.tapSearch()
  }

  async search(query) {
    await this.waitAndClick(await this.searchBar)
    await this.waitAndType(await this.searchBar, query)
  }

  async getResultCount() {
    return await this.getText(await this.searchResultCountHeader)
  }

  async tapCategory(categoryText) {
    await this.waitAndClick(`android=new UiSelector().text("${categoryText}")`)
  }

  async tapLifestyle(lifestyleText) {
    await this.waitAndClick(`android=new UiSelector().text("${lifestyleText}")`)
  }

  async isCategorySectionVisible() {
    return await this.isDisplayed(await this.categoriesSectionHeader)
  }

  async isLifestyleSectionVisible() {
    return await this.isDisplayed(await this.lifestylesSectionHeader)
  }

  async tapFirstResult() {
    // After searching, results appear as clickable cards with item name text.
    // Tap the first clickable view that is NOT the search bar area (below y=286)
    const results = await $$('android=new UiSelector().clickable(true).focusable(true)')
    for (const el of results) {
      const loc = await el.getLocation()
      if (loc.y > 300) {
        await el.click()
        return
      }
    }
    throw new Error('No search result found to tap')
  }
}

module.exports = new SearchPage()
