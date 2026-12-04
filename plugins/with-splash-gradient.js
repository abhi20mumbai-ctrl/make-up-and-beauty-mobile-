const fs = require('node:fs');
const path = require('node:path');

const {
  withAndroidStyles,
  withDangerousMod,
} = require('@expo/config-plugins');

const SPLASH_BACKGROUND_XML = `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
  android:shape="rectangle">
  <gradient
    android:angle="315"
    android:startColor="#86198F"
    android:centerColor="#2F3E8F"
    android:endColor="#2FAF9F"
    android:type="linear" />
</shape>
`;

module.exports = function withSplashGradient(config) {
  config = withAndroidStyles(config, (configMod) => {
    const styles = configMod.modResults.resources.style ?? [];
    const splashStyle = styles.find(
      (style) => style.$?.name === 'Theme.App.SplashScreen',
    );

    if (splashStyle) {
      splashStyle.item = splashStyle.item ?? [];
      const backgroundItem = splashStyle.item.find(
        (item) => item.$?.name === 'windowSplashScreenBackground',
      );

      if (backgroundItem) {
        backgroundItem._ = '@drawable/splashscreen_background';
      } else {
        splashStyle.item.push({
          $: { name: 'windowSplashScreenBackground' },
          _: '@drawable/splashscreen_background',
        });
      }
    }

    return configMod;
  });

  return withDangerousMod(config, [
    'android',
    async (configMod) => {
      const projectRoot = configMod.modRequest.projectRoot;
      const drawableDir = path.join(
        projectRoot,
        'android',
        'app',
        'src',
        'main',
        'res',
        'drawable',
      );
      const stylesPath = path.join(
        projectRoot,
        'android',
        'app',
        'src',
        'main',
        'res',
        'values',
        'styles.xml',
      );

      fs.mkdirSync(drawableDir, { recursive: true });
      fs.writeFileSync(
        path.join(drawableDir, 'splashscreen_background.xml'),
        SPLASH_BACKGROUND_XML,
      );

      if (fs.existsSync(stylesPath)) {
        const styles = fs.readFileSync(stylesPath, 'utf8');
        fs.writeFileSync(
          stylesPath,
          styles.replace(
            '@color/splashscreen_background',
            '@drawable/splashscreen_background',
          ),
        );
      }

      return configMod;
    },
  ]);
};
