// Config plugin for LOCAL TEST BUILDS ONLY (enabled by LOCAL_ANDROID_CLEARTEXT=true in app.config.ts):
// allows plain-HTTP requests so an Android release build can reach a local API (emulator: http://10.0.2.2:5090).
// Store builds never include it. See docs/LOCAL_ANDROID_TESTING.md.
const { withAndroidManifest } = require('expo/config-plugins');

module.exports = function withLocalCleartext(config) {
  return withAndroidManifest(config, (m) => {
    const app = m.modResults.manifest.application?.[0];
    if (app) app.$['android:usesCleartextTraffic'] = 'true';
    return m;
  });
};
