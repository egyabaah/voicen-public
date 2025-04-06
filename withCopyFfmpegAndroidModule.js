const fs = require('fs');
const path = require('path');
const { withAppBuildGradle, createRunOncePlugin } = require('@expo/config-plugins');

const pkg = require('./package.json');

const withFFmpegKit = (config) => {
  return withAppBuildGradle(config, (config) => {
    const androidPath = config.modRequest.projectRoot + '/android';
    const libsPath = path.join(androidPath, 'app/repo');
    const sourceLibsPath = path.join(config.modRequest.projectRoot, 'repo'); // Where your AARs are stored

    // Ensure target directory exists
    if (!fs.existsSync(libsPath)) {
      fs.mkdirSync(libsPath, { recursive: true });
    }

    // Copy the whole directory if it exists
    if (fs.existsSync(sourceLibsPath)) {
      fs.cpSync(sourceLibsPath, libsPath, { recursive: true });
      console.log('✅ Copied all files from assets/libs/ to android/app/libs/');
    } else {
      console.warn('⚠️ assets/libs/ directory not found. Please make sure it exists.');
    }

    // Append necessary Gradle configuration
    // config.modResults.contents += `
    // repositories {
    //     flatDir {
    //         dirs project(':app').file('libs')
    //     }
    // }
    // `;

    return config;
  });
};

module.exports = createRunOncePlugin(withFFmpegKit, pkg.name, pkg.version);
