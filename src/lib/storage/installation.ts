import { browser } from '../browser';
import { STORAGE_KEYS } from '../../shared/constants';

export async function getInstallationId(): Promise<string> {
  const stored = await browser.storage.local.get(STORAGE_KEYS.installationId);
  const current = stored[STORAGE_KEYS.installationId] as string | undefined;

  if (current) {
    return current;
  }

  const next = crypto.randomUUID();
  await browser.storage.local.set({ [STORAGE_KEYS.installationId]: next });
  return next;
}
