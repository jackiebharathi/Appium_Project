const { config: baseConfig } = require('./wdio.config')

exports.config = {
  ...baseConfig,
  specs: ['../tests/high-priority/**/*.test.js'],
}
