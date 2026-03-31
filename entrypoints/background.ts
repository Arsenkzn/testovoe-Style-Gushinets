import browser from 'webextension-polyfill';

import { configureSurfaceMode, handleBackgroundMessage } from '../src/lib/background/handlers';
import { getSurfaceMode } from '../src/lib/storage/settings';

async function bootstrapBackground() {
  const mode = await getSurfaceMode();
  await configureSurfaceMode(mode);
}

export default defineBackground({
  type: 'module',
  main() {
    void bootstrapBackground();

    browser.runtime.onInstalled.addListener(() => {
      void bootstrapBackground();
    });

    browser.runtime.onStartup.addListener(() => {
      void bootstrapBackground();
    });

    browser.runtime.onMessage.addListener((message) => handleBackgroundMessage(message));
  },
});
