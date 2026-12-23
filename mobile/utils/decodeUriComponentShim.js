// decode-uri-component >= 0.5 (the patched line) is ESM-only, while query-string
// calls require() on it and expects a function. Wired up in metro.config.js.
const decodeUriComponent = require('decode-uri-component')

module.exports = decodeUriComponent.default || decodeUriComponent
