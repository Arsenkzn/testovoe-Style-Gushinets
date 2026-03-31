import { browser } from '../browser';
import { STORAGE_KEYS } from '../../shared/constants';
import type { SurfaceMode } from '../../shared/types';

export async function getSurfaceMode(): Promise<SurfaceMode> {
  const stored = await browser.storage.local.get(STORAGE_KEYS.surfaceMode);
  return (stored[STORAGE_KEYS.surfaceMode] as SurfaceMode | undefined) ?? 'popup';
}

export async function setSurfaceMode(mode: SurfaceMode): Promise<void> {
  await browser.storage.local.set({ [STORAGE_KEYS.surfaceMode]: mode });
}
