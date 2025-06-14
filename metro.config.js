// This replaces `const { getDefaultConfig } = require('expo/metro-config');`
const { getSentryExpoConfig } = require('@sentry/react-native/metro');

// This replaces `const config = getDefaultConfig(__dirname);`
const config = getSentryExpoConfig(__dirname);

config.resolver.resolveRequest = (context, moduleImport, platform) => {
    // Always import the ESM version of all `@firebase/*` packages
    if (moduleImport.startsWith('@firebase/')) {
        return context.resolveRequest(
            {
                ...context,
                isESMImport: true, // Mark the import method as ESM
            },
            moduleImport,
            platform
        );
    }
    // Use the browser version of the package for React Native
    if (moduleImport === "axios" || moduleImport.startsWith("axios/")) {
        return context.resolveRequest(
            {
                ...context,
                unstable_conditionNames: ["browser"],
            },
            moduleImport,
            platform
        );
    }

    return context.resolveRequest(context, moduleImport, platform);
};

config.resolver.assetExts.push(
    // Adds support for `.db` files for SQLite databases
    'ogg',
    'caf'
);

module.exports = config;
