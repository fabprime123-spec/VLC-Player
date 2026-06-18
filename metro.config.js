const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config')

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const path = require("path")
const defaultConfig = getDefaultConfig(__dirname)

module.exports = mergeConfig(defaultConfig, {
  watchFolders: [path.resolve(__dirname, "../assets")],
  resolver: {
    assetExts: [
      ...defaultConfig.resolver.assetExts,
      "jpg", "jpeg", "png", "webp", "svg"
    ],
    extraNodeModules: {
      "@assets": path.resolve(__dirname, "../assets")
    }
  }
})
