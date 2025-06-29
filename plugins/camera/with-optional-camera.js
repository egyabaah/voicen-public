// with-optional-camera-and-mic.js
const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = function withOptionalCameraAndMic(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults;

    // Ensure 'uses-feature' exists
    manifest.manifest['uses-feature'] = manifest.manifest['uses-feature'] || [];

    // Remove existing camera or microphone required declarations
    manifest.manifest['uses-feature'] = manifest.manifest['uses-feature'].filter(
      (f) =>
        !['android.hardware.camera', 'android.hardware.microphone'].includes(f.$['android:name'])
    );

    // Add both as optional
    manifest.manifest['uses-feature'].push(
      {
        $: {
          'android:name': 'android.hardware.camera',
          'android:required': 'false',
        },
      },
      {
        $: {
          'android:name': 'android.hardware.microphone',
          'android:required': 'false',
        },
      }
    );

    return config;
  });
};
