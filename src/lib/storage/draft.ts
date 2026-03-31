import { browser } from '../browser';
import { STORAGE_KEYS } from '../../shared/constants';
import type { AppTab, PromptDraft } from '../../shared/types';

const DEFAULT_DRAFT: PromptDraft = {
  originalText: '',
  improvedText: '',
  activeTab: 'improve',
  updatedAt: new Date(0).toISOString(),
};

export async function getDraft(): Promise<PromptDraft> {
  const stored = await browser.storage.local.get(STORAGE_KEYS.draft);
  const draft = stored[STORAGE_KEYS.draft] as PromptDraft | undefined;
  return draft ?? DEFAULT_DRAFT;
}

export async function saveDraft(input: {
  originalText: string;
  improvedText: string;
  activeTab: AppTab;
}): Promise<void> {
  const draft: PromptDraft = {
    ...input,
    updatedAt: new Date().toISOString(),
  };

  await browser.storage.local.set({ [STORAGE_KEYS.draft]: draft });
}
