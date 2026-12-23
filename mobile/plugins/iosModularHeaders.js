// GoogleSignIn pulls in AppCheckCore, a Swift pod whose dependencies define no
// module map: without modular headers `pod install` fails.
const { withPodfile } = require('@expo/config-plugins')

const lines = [
  "  pod 'GoogleUtilities', :modular_headers => true",
  "  pod 'RecaptchaInterop', :modular_headers => true",
].join('\n')

module.exports = (config) => withPodfile(config, (config) => {
  const { contents } = config.modResults
  if (!contents.includes(lines)) {
    const anchor = /^\s*use_expo_modules!.*$/m
    if (!anchor.test(contents)) {
      throw new Error('iosModularHeaders: use_expo_modules! not found in the Podfile')
    }
    config.modResults.contents = contents.replace(anchor, (line) => `${line}\n${lines}`)
  }
  return config
})
