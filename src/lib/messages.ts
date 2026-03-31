import type { BackgroundMessage, BackgroundResponse } from '../shared/contracts';
import type { ImproveResponse, PromptLibraryItem, RateLimits, SurfaceMode } from '../shared/types';
import { browser } from './browser';

async function sendMessage<T>(message: BackgroundMessage): Promise<T> {
  const response = (await browser.runtime.sendMessage(message)) as BackgroundResponse;

  if (!response.ok) {
    throw response.error;
  }

  return response.data as T;
}

export function requestLimits(): Promise<RateLimits> {
  return sendMessage<RateLimits>({ type: 'GET_LIMITS' });
}

export function requestImprovement(text: string): Promise<ImproveResponse> {
  return sendMessage<ImproveResponse>({
    type: 'IMPROVE_TEXT',
    payload: { text },
  });
}

export function setUiSurfaceMode(input: {
  mode: SurfaceMode;
  openSidePanel?: boolean;
  windowId?: number;
}): Promise<{ mode: SurfaceMode }> {
  return sendMessage<{ mode: SurfaceMode }>({
    type: 'SET_SURFACE_MODE',
    payload: input,
  });
}

export function syncLibraryPrompt(item: PromptLibraryItem): Promise<{ promptId?: string }> {
  return sendMessage<{ promptId?: string }>({
    type: 'SYNC_PROMPT',
    payload: { item },
  });
}
