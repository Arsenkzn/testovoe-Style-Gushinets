import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';

import { browser } from '../lib/browser';
import { requestImprovement, requestLimits, setUiSurfaceMode, syncLibraryPrompt } from '../lib/messages';
import { getDraft, saveDraft } from '../lib/storage/draft';
import { deleteLibraryPrompt, getLibrary, saveLibraryPrompt } from '../lib/storage/library';
import { copyText } from '../lib/utils/clipboard';
import type { BackgroundErrorShape } from '../shared/contracts';
import type { AppToast, LibraryPayload, PromptLibraryItem, RateLimits, SurfaceMode } from '../shared/types';
import { Header } from './components/Header';
import { LibraryPanel } from './components/LibraryPanel';
import { PromptComposer } from './components/PromptComposer';
import { RateCard } from './components/RateCard';
import { TabBar } from './components/TabBar';
import { ToastViewport } from './components/ToastViewport';

type AppProps = {
  surface: SurfaceMode;
};

type ToastItem = AppToast & {
  onAction?: () => void;
};

const EMPTY_LIBRARY: LibraryPayload = {
  items: [],
  stats: {
    count: 0,
    sizeBytes: 0,
  },
};

function createToast(input: Omit<ToastItem, 'id'>): ToastItem {
  return {
    id: crypto.randomUUID(),
    ...input,
  };
}

function getErrorCopy(error: unknown): { title: string; description: string; tone: ToastItem['tone'] } {
  if (error && typeof error === 'object' && 'code' in error) {
    const shape = error as BackgroundErrorShape;

    switch (shape.code) {
      case 'rate_limit':
        return {
          title: 'Rate limit exceeded',
          description: shape.message || 'You have used all available requests for now.',
          tone: 'error',
        };
      case 'network':
        return {
          title: 'Connection failed',
          description: shape.message || 'Check your internet connection and try again.',
          tone: 'warning',
        };
      case 'auth':
        return {
          title: 'Invalid installation',
          description: shape.message || 'Your login is invalid. Reconnect the extension and try again.',
          tone: 'error',
        };
      case 'validation':
        return {
          title: 'Prompt validation failed',
          description: shape.message || 'Please revise the prompt and try again.',
          tone: 'error',
        };
      default:
        return {
          title: 'Something went wrong',
          description: shape.message || 'Please try again in a moment.',
          tone: 'error',
        };
    }
  }

  return {
    title: 'Unexpected error',
    description: 'Please try again in a moment.',
    tone: 'error',
  };
}

function matchesSearch(item: PromptLibraryItem, query: string): boolean {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return true;
  }

  return (
    item.originalText.toLowerCase().includes(normalized) ||
    item.improvedText.toLowerCase().includes(normalized) ||
    item.source.toLowerCase().includes(normalized)
  );
}

export function App({ surface }: AppProps) {
  const [activeTab, setActiveTab] = useState<'improve' | 'library'>('improve');
  const [originalText, setOriginalText] = useState('');
  const [improvedText, setImprovedText] = useState('');
  const [limits, setLimits] = useState<RateLimits | null>(null);
  const [library, setLibrary] = useState<LibraryPayload>(EMPTY_LIBRARY);
  const [searchValue, setSearchValue] = useState('');
  const [isImproving, setIsImproving] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const deferredSearch = useDeferredValue(searchValue);
  const isInitialLoad = useRef(true);

  const filteredLibraryItems = useMemo(
    () => library.items.filter((item) => matchesSearch(item, deferredSearch)),
    [deferredSearch, library.items],
  );

  const pushToast = useCallback((toast: Omit<ToastItem, 'id'>) => {
    setToasts((current) => [createToast(toast), ...current].slice(0, 3));
  }, []);

  const dismissToast = (id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  useEffect(() => {
    if (toasts.length === 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setToasts((current) => current.slice(0, -1));
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [toasts]);

  const refreshLimits = useCallback(async () => {
    try {
      const nextLimits = await requestLimits();
      setLimits(nextLimits);
    } catch (error) {
      const copy = getErrorCopy(error);
      pushToast({
        tone: copy.tone,
        title: copy.title,
        description: copy.description,
        actionLabel: 'Retry',
        onAction: () => {
          void refreshLimits();
        },
      });
    }
  }, [pushToast]);

  useEffect(() => {
    let isMounted = true;

    async function loadInitialState() {
      const [draft, storedLibrary] = await Promise.all([getDraft(), getLibrary()]);

      if (!isMounted) {
        return;
      }

      setActiveTab(draft.activeTab);
      setOriginalText(draft.originalText);
      setImprovedText(draft.improvedText);
      setLibrary(storedLibrary);
      void refreshLimits();
    }

    void loadInitialState();

    return () => {
      isMounted = false;
    };
  }, [refreshLimits]);

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }

    const timer = window.setTimeout(() => {
      void saveDraft({
        originalText,
        improvedText,
        activeTab,
      });
    }, 220);

    return () => window.clearTimeout(timer);
  }, [activeTab, improvedText, originalText]);

  const handleImprove = async () => {
    const text = originalText.trim();

    if (!text) {
      pushToast({
        tone: 'warning',
        title: 'Prompt required',
        description: 'Add an original prompt before asking for an improvement.',
      });
      return;
    }

    setIsImproving(true);

    try {
      const response = await requestImprovement(text);
      setImprovedText(response.improvedText);
      setLimits(response.rateLimit);
      pushToast({
        tone: 'success',
        title: 'Prompt improved',
        description: 'The improved version is ready to copy or save.',
      });
    } catch (error) {
      const copy = getErrorCopy(error);
      pushToast({
        tone: copy.tone,
        title: copy.title,
        description: copy.description,
        actionLabel: 'Retry',
        onAction: () => {
          void handleImprove();
        },
      });
    } finally {
      setIsImproving(false);
    }
  };

  const handleCopy = async (text: string, successMessage: string) => {
    try {
      await copyText(text);
      pushToast({
        tone: 'success',
        title: 'Copied',
        description: successMessage,
      });
    } catch {
      pushToast({
        tone: 'error',
        title: 'Copy failed',
        description: 'Clipboard access was unavailable. Please try again.',
      });
    }
  };

  const handleSave = async () => {
    if (!originalText.trim() || !improvedText.trim()) {
      return;
    }

    setIsSaving(true);

    try {
      const nextLibrary = await saveLibraryPrompt({
        originalText: originalText.trim(),
        improvedText: improvedText.trim(),
        source: surface,
      });

      setLibrary(nextLibrary);
      setActiveTab('library');

      pushToast({
        tone: 'success',
        title: 'Saved to library',
        description: 'Prompt pair stored locally and ready for reuse.',
      });

      const savedItem = nextLibrary.items[0];
      if (savedItem) {
        void syncLibraryPrompt(savedItem).catch(() => undefined);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (item: PromptLibraryItem) => {
    const nextLibrary = await deleteLibraryPrompt(item.id);
    setLibrary(nextLibrary);
    pushToast({
      tone: 'info',
      title: 'Prompt removed',
      description: 'The saved prompt pair has been deleted from local storage.',
    });
  };

  const handleSwitchSurface = async () => {
    try {
      const currentWindow = await browser.windows.getCurrent();
      const nextMode: SurfaceMode = surface === 'popup' ? 'sidepanel' : 'popup';

      await setUiSurfaceMode({
        mode: nextMode,
        openSidePanel: nextMode === 'sidepanel',
        windowId: currentWindow.id,
      });

      pushToast({
        tone: 'success',
        title: nextMode === 'sidepanel' ? 'Sidebar enabled' : 'Popup restored',
        description:
          nextMode === 'sidepanel'
            ? 'The extension action now opens the side panel.'
            : 'The extension action now opens the popup again.',
      });

      if (surface === 'popup' && nextMode === 'sidepanel') {
        window.close();
      }
    } catch {
      pushToast({
        tone: 'error',
        title: 'Surface switch failed',
        description: 'Unable to update extension surface mode in this browser context.',
      });
    }
  };

  return (
    <div className={`app-shell app-shell--${surface}`}>
      <div className="app-shell__backdrop" />
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />

      <main className="app-frame">
        <Header limits={limits} surface={surface} />
        <TabBar activeTab={activeTab} libraryCount={library.stats.count} onChange={setActiveTab} />

        {activeTab === 'improve' ? (
          <PromptComposer
            originalText={originalText}
            improvedText={improvedText}
            isImproving={isImproving}
            isSaving={isSaving}
            onOriginalChange={setOriginalText}
            onImprove={() => {
              void handleImprove();
            }}
            onCopy={() => {
              void handleCopy(improvedText, 'Improved prompt copied to your clipboard.');
            }}
            onSave={() => {
              void handleSave();
            }}
          />
        ) : (
          <LibraryPanel
            library={library}
            searchValue={searchValue}
            items={filteredLibraryItems}
            onSearchChange={setSearchValue}
            onCopy={(item) => {
              void handleCopy(item.improvedText, 'Saved prompt copied to your clipboard.');
            }}
            onDelete={(item) => {
              void handleDelete(item);
            }}
          />
        )}

        <RateCard surface={surface} onSwitchSurface={() => void handleSwitchSurface()} />
      </main>
    </div>
  );
}
