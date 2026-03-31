export type SurfaceMode = 'popup' | 'sidepanel';
export type AppTab = 'improve' | 'library';
export type ToastTone = 'error' | 'warning' | 'success' | 'info';
export type RateLimitTone = 'normal' | 'warning' | 'exhausted';
export type SaveSource = 'popup' | 'sidepanel';

export interface RateLimits {
  perMinuteRemaining: number;
  perDayRemaining: number;
  perMinuteTotal: number;
  perDayTotal: number;
}

export interface ImproveResponse {
  requestId: string;
  improvedText: string;
  rateLimit: RateLimits;
}

export interface PromptDraft {
  originalText: string;
  improvedText: string;
  activeTab: AppTab;
  updatedAt: string;
}

export interface PromptLibraryItem {
  id: string;
  originalText: string;
  improvedText: string;
  createdAt: string;
  updatedAt: string;
  source: SaveSource;
  syncStatus: 'local' | 'synced';
}

export interface LibraryStats {
  count: number;
  sizeBytes: number;
}

export interface LibraryPayload {
  items: PromptLibraryItem[];
  stats: LibraryStats;
}

export interface AppToast {
  id: string;
  tone: ToastTone;
  title: string;
  description: string;
  actionLabel?: string;
}
