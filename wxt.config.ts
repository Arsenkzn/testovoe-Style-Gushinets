import { defineConfig } from 'wxt';

export default defineConfig({
  extensionApi: 'chrome',
  modules: ['@wxt-dev/module-react'],
  webExt: {
    disabled: true,
  },
  manifest: {
    name: 'PromptTune',
    description: 'Improve AI prompts with a polished popup, side panel, and local prompt library.',
    permissions: ['storage', 'clipboardWrite'],
    host_permissions: ['http://localhost:8000/*'],
    action: {
      default_title: 'PromptTune',
      default_popup: 'popup.html',
    },
  },
});
