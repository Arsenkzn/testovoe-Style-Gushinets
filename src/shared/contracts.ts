import type { ImproveResponse, PromptLibraryItem, RateLimits, SurfaceMode } from './types';

export type BackgroundMessage =
  | { type: 'GET_LIMITS' }
  | { type: 'IMPROVE_TEXT'; payload: { text: string } }
  | { type: 'SET_SURFACE_MODE'; payload: { mode: SurfaceMode; openSidePanel?: boolean; windowId?: number } }
  | { type: 'SYNC_PROMPT'; payload: { item: PromptLibraryItem } };

export type BackgroundResponse =
  | { ok: true; data: RateLimits | ImproveResponse | { mode: SurfaceMode } | { promptId?: string } }
  | { ok: false; error: BackgroundErrorShape };

export interface BackgroundErrorShape {
  code: 'network' | 'rate_limit' | 'auth' | 'validation' | 'generic';
  message: string;
  status?: number;
}
