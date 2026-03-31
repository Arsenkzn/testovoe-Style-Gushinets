import { describe, expect, it } from 'vitest';

import { MAX_LIBRARY_ITEMS } from '../src/shared/constants';
import { calculateLibraryStats, createPromptLibraryItem, mergeLibraryItem } from '../src/shared/library';
import type { PromptLibraryItem } from '../src/shared/types';

function createItem(index: number): PromptLibraryItem {
  return createPromptLibraryItem({
    originalText: `Original ${index}`,
    improvedText: `Improved ${index}`,
    source: 'popup',
    now: `2026-03-31T12:${String(index).padStart(2, '0')}:00.000Z`,
  });
}

describe('library helpers', () => {
  it('moves duplicate prompt pairs to the front instead of duplicating them', () => {
    const first = createItem(1);
    const second = createItem(2);
    const duplicate = createPromptLibraryItem({
      originalText: first.originalText,
      improvedText: first.improvedText,
      source: 'sidepanel',
      now: '2026-03-31T13:00:00.000Z',
    });

    const merged = mergeLibraryItem([first, second], duplicate);

    expect(merged).toHaveLength(2);
    expect(merged[0].id).toBe(first.id);
    expect(merged[0].updatedAt).toBe('2026-03-31T13:00:00.000Z');
    expect(merged[0].source).toBe('sidepanel');
  });

  it('keeps only the latest 200 items', () => {
    const items = Array.from({ length: MAX_LIBRARY_ITEMS }, (_, index) => createItem(index));
    const merged = mergeLibraryItem(items, createItem(999));

    expect(merged).toHaveLength(MAX_LIBRARY_ITEMS);
    expect(merged[0].originalText).toBe('Original 999');
  });

  it('calculates count and byte size for library stats', () => {
    const items = [createItem(1), createItem(2)];
    const stats = calculateLibraryStats(items);

    expect(stats.count).toBe(2);
    expect(stats.sizeBytes).toBeGreaterThan(0);
  });
});
