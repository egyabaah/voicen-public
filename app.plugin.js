module.exports = function withAndroidLegacyExternalStorage(config) {
    return {
      ...config,
      mods: {
        android: {
          manifest: async (config) => {
            const { manifest } = config.modResults;
  
            // Find the <application> tag and add android:requestLegacyExternalStorage
            manifest.application[0]['$']['android:requestLegacyExternalStorage'] = 'true';
  
            return config;
          },
        },
      },
    };
  };