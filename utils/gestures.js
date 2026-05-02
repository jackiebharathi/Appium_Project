class Gestures {
  // Fixed coords for 1080x2400 screen — avoids getWindowSize calls that can crash UiAutomator2
  async scrollDown() {
    await driver.action('pointer', {
      type: 'pointer',
      parameters: { pointerType: 'touch' },
      id: 'finger1',
    }).move({ x: 540, y: 1700 })
      .down()
      .pause(200)
      .move({ duration: 800, x: 540, y: 650 })
      .up()
      .perform()
  }

  async scrollUp() {
    await driver.action('pointer', {
      type: 'pointer',
      parameters: { pointerType: 'touch' },
      id: 'finger1',
    }).move({ x: 540, y: 650 })
      .down()
      .pause(200)
      .move({ duration: 800, x: 540, y: 1700 })
      .up()
      .perform()
  }

  async swipeLeftOnElement(element) {
    const loc = await element.getLocation()
    const size = await element.getSize()
    const startX = Math.round(loc.x + size.width * 0.8)
    const endX = Math.round(loc.x + size.width * 0.2)
    const centerY = Math.round(loc.y + size.height / 2)

    await driver.action('pointer', {
      type: 'pointer',
      parameters: { pointerType: 'touch' },
      id: 'finger1',
    }).move({ x: startX, y: centerY })
      .down()
      .pause(100)
      .move({ duration: 500, x: endX, y: centerY })
      .up()
      .perform()
  }

  async swipeRightOnElement(element) {
    const loc = await element.getLocation()
    const size = await element.getSize()
    const startX = Math.round(loc.x + size.width * 0.2)
    const endX = Math.round(loc.x + size.width * 0.8)
    const centerY = Math.round(loc.y + size.height / 2)

    await driver.action('pointer', {
      type: 'pointer',
      parameters: { pointerType: 'touch' },
      id: 'finger1',
    }).move({ x: startX, y: centerY })
      .down()
      .pause(100)
      .move({ duration: 500, x: endX, y: centerY })
      .up()
      .perform()
  }

  // Scroll to top of the screen using fixed coordinates
  async scrollToTop(times = 3) {
    for (let i = 0; i < times; i++) {
      try {
        await driver.action('pointer', {
          type: 'pointer',
          parameters: { pointerType: 'touch' },
          id: 'finger1',
        }).move({ x: 540, y: 650 })
          .down()
          .pause(200)
          .move({ duration: 800, x: 540, y: 1700 })
          .up()
          .perform()
        await driver.pause(400)
      } catch {
        break // stop scrolling if driver error
      }
    }
  }

  // Scroll down until an element with given text is visible (works with Compose lazy lists)
  async scrollToText(text, maxScrolls = 10) {
    for (let i = 0; i < maxScrolls; i++) {
      try {
        const el = await $(`android=new UiSelector().text("${text}")`)
        if (await el.isDisplayed()) return el
      } catch {
        // not visible yet
      }
      await this.scrollDown()
      await driver.pause(400)
    }
    throw new Error(`Could not find element with text "${text}" after ${maxScrolls} scrolls`)
  }
}

module.exports = new Gestures()
