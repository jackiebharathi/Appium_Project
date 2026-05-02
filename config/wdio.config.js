exports.config = {
  runner: 'local',
  maxInstances: 1,
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',

  capabilities: [{
    maxInstances: 1,
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'P2229F002298',
    'appium:platformVersion': '15.0',
    'appium:app': 'C:\\appium-project\\apps\\app-debug.apk',
    'appium:appPackage': 'com.example.jetsnack',
    'appium:appActivity': 'com.example.jetsnack.ui.MainActivity',
    'appium:noReset': true,
    'appium:autoGrantPermissions': true,
    'appium:uiautomator2ServerInstallTimeout': 60000,
    'appium:adbExecTimeout': 60000,
    'appium:androidInstallTimeout': 90000,
  }],

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
    retries: 2, // retry each failing test up to 2 times (3 total attempts), then skip
  },

  specs: ['../tests/**/*.test.js'],
  reporters: ['spec'],

  before: async () => {
    await driver.pause(4000)
  },
}
