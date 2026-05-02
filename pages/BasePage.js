const DEFAULT_TIMEOUT = 10000

class BasePage {
  async waitAndClick(selectorOrEl) {
    try {
      const el = (typeof selectorOrEl === 'string') ? await $(selectorOrEl) : selectorOrEl
      await el.waitForExist({ timeout: DEFAULT_TIMEOUT })
      await el.click()
    } catch (e) {
      throw new Error(`waitAndClick failed: element ("${typeof selectorOrEl === 'string' ? selectorOrEl : 'element'}") still not displayed after ${DEFAULT_TIMEOUT}ms`)
    }
  }

  async waitAndType(selectorOrEl, text) {
    try {
      const el = (typeof selectorOrEl === 'string') ? await $(selectorOrEl) : selectorOrEl
      await el.waitForExist({ timeout: DEFAULT_TIMEOUT })
      await el.setValue(text)
    } catch (e) {
      throw new Error(`waitAndType failed: ${e.message}`)
    }
  }

  async isDisplayed(selectorOrEl) {
    try {
      const el = (typeof selectorOrEl === 'string') ? await $(selectorOrEl) : selectorOrEl
      await el.waitForExist({ timeout: DEFAULT_TIMEOUT })
      return true
    } catch {
      return false
    }
  }

  async getText(selectorOrEl) {
    try {
      const el = (typeof selectorOrEl === 'string') ? await $(selectorOrEl) : selectorOrEl
      await el.waitForExist({ timeout: DEFAULT_TIMEOUT })
      return await el.getText()
    } catch (e) {
      throw new Error(`getText failed: ${e.message}`)
    }
  }

  async waitForDisplayed(selector, ms = DEFAULT_TIMEOUT) {
    try {
      const el = await $(selector)
      await el.waitForExist({ timeout: ms })
      return el
    } catch (e) {
      throw new Error(`waitForDisplayed timed out for selector "${selector}": ${e.message}`)
    }
  }

  async scrollDown() {
    const gestures = require('../utils/gestures')
    await gestures.scrollDown()
  }

  async swipeLeft(selector) {
    try {
      const el = await $(selector)
      await el.waitForDisplayed({ timeout: DEFAULT_TIMEOUT })
      const gestures = require('../utils/gestures')
      await gestures.swipeLeftOnElement(el)
    } catch (e) {
      throw new Error(`swipeLeft failed for selector "${selector}": ${e.message}`)
    }
  }
}

module.exports = BasePage
