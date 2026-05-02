const { config: baseConfig } = require('./wdio.config')

exports.config = {
  ...baseConfig,
  specs: ['../tests/medium-priority/**/*.test.js'],
}
