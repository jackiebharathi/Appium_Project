const { config: baseConfig } = require('./wdio.config')

exports.config = {
  ...baseConfig,
  specs: ['../tests/low-priority/**/*.test.js'],
}
