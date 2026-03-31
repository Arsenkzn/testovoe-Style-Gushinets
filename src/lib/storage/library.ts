import { browser } from '../browser';
import { STORAGE_KEYS } from '../../shared/constants';
import { calculateLibraryStats, createPromptLibraryItem, mergeLibraryItem, sortLibraryItems } from '../../shared/library';
import type { LibraryPayload, PromptLibraryItem, SaveSource } from '../../shared/types';

async function writeLibrary(items: PromptLibraryItem[]): Promise<LibraryPayload> {
  const sorted = sortLibraryItems(items);
  await browser.storage.local.set({ [STORAGE_KEYS.library]: sorted });
  return {
    items: sorted,
    stats: calculateLibraryStats(sorted),
  };
}

export async function getLibrary(): Promise<LibraryPayload> {
  const stored = await browser.storage.local.get(STORAGE_KEYS.library);
  const items = sortLibraryItems((stored[STORAGE_KEYS.library] as PromptLibraryItem[] | undefined) ?? []);
  return {
    items,
    stats: calculateLibraryStats(items),
  };
}

export async function saveLibraryPrompt(input: {
  originalText: string;
  improvedText: string;
  source: SaveSource;
}): Promise<LibraryPayload> {
  const current = await getLibrary();
  const candidate = createPromptLibraryItem(input);
  return writeLibrary(mergeLibraryItem(current.items, candidate));
}

export async function deleteLibraryPrompt(id: string): Promise<LibraryPayload> {
  const current = await getLibrary();
  return writeLibrary(current.items.filter((item) => item.id !== id));
}

export async function markPromptSynced(id: string): Promise<void> {
  const current = await getLibrary();
  const next = current.items.map((item) =>
    item.id === id
      ? {
          ...item,
          syncStatus: 'synced',
        }
      : item,
  );

  await browser.storage.local.set({ [STORAGE_KEYS.library]: next });
}
