import { MAX_LIBRARY_ITEMS } from './constants';
import type { LibraryStats, PromptLibraryItem, SaveSource } from './types';

export function createPromptLibraryItem(input: {
  originalText: string;
  improvedText: string;
  source: SaveSource;
  now?: string;
}): PromptLibraryItem {
  const timestamp = input.now ?? new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    originalText: input.originalText,
    improvedText: input.improvedText,
    createdAt: timestamp,
    updatedAt: timestamp,
    source: input.source,
    syncStatus: 'local',
  };
}

export function mergeLibraryItem(
  items: PromptLibraryItem[],
  candidate: PromptLibraryItem,
): PromptLibraryItem[] {
  const duplicate = items.find(
    (item) =>
      item.originalText.trim() === candidate.originalText.trim() &&
      item.improvedText.trim() === candidate.improvedText.trim(),
  );

  const nextItem = duplicate
    ? {
        ...duplicate,
        updatedAt: candidate.updatedAt,
        source: candidate.source,
      }
    : candidate;

  const next = [nextItem, ...items.filter((item) => item.id !== nextItem.id)];
  return next.slice(0, MAX_LIBRARY_ITEMS);
}

export function sortLibraryItems(items: PromptLibraryItem[]): PromptLibraryItem[] {
  return [...items].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
}

export function calculateLibraryStats(items: PromptLibraryItem[]): LibraryStats {
  const sizeBytes = new TextEncoder().encode(JSON.stringify(items)).length;
  return {
    count: items.length,
    sizeBytes,
  };
}
