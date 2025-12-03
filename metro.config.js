const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ajouter la prise en charge des fichiers .cjs
config.resolver.sourceExts.push('cjs');

module.exports = config;