export const APP_NAME = 'PromptTune';
export const CLIENT = 'extension';
export const CLIENT_VERSION = '0.1.0';
export const MAX_LIBRARY_ITEMS = 200;
export const DEFAULT_REVIEW_URL = 'https://chromewebstore.google.com/category/extensions';

export const STORAGE_KEYS = {
  draft: 'prompttune:draft',
  installationId: 'prompttune:installation-id',
  library: 'prompttune:library',
  surfaceMode: 'prompttune:surface-mode',
} as const;
